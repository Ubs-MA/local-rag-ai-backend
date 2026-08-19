import { Router } from 'express';
import Conversation from '../models/Conversation.js';
import { streamGeminiResponse } from '../services/gemini.service.js';

const router = Router();

// Send a message and stream response
router.post('/:conversationId/messages', async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'message is required' });
    }

    // Fetch conversation or create new
    let conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      conversation = new Conversation({
        title: 'New Conversation',
        messages: []
      });
    }

    // Save user message
    conversation.messages.push({
      role: 'user',
      content: message,
      sources: []
    });
    await conversation.save();

    // Set up SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    let assistantMessage = '';

    try {
      console.log('Starting to stream response for message:', message);
      // Build conversation context from all previous messages
      const conversationContext = conversation.messages
        .slice(0, -1) // Exclude the message we just added
        .map((msg) => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
        .join('\n\n');

      // Combine context with current message for Gemini
      const promptWithContext = conversationContext 
        ? `Previous conversation:\n${conversationContext}\n\nNew question: ${message}`
        : message;

      // Stream response from Gemini with full conversation context
      for await (const chunk of streamGeminiResponse(promptWithContext)) {
        assistantMessage += chunk;
        res.write(`data: ${JSON.stringify({ chunk, conversationId })}\n\n`);
      }

      console.log('Streaming complete, saving message:', assistantMessage.substring(0, 50));
      // Save assistant message after streaming completes
      conversation.messages.push({
        role: 'assistant',
        content: assistantMessage,
        sources: []
      });
      await conversation.save();

      // Send completion event
      res.write(`data: ${JSON.stringify({ done: true, conversationId })}\n\n`);
      res.end();
    } catch (error) {
      console.error('Streaming error:', error);
      res.write(`data: ${JSON.stringify({ error: 'Failed to generate response' })}\n\n`);
      res.end();
    }
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process message' });
  }
});

export default router;