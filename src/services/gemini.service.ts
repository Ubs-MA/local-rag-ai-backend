import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env.js";

const ai = new GoogleGenAI({
  apiKey: env.geminiApiKey
});

export const generateGeminiResponse = async (
  prompt: string
): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
    systemInstruction: "You are a helpful AI assistant. When asked to summarize a conversation, provide a clear and concise summary. Remember and reference previous answers when relevant to the current question."
  });

  return response.text ?? "";
};

// Streaming response generator - simulates streaming by yielding chunks
export async function* streamGeminiResponse(prompt: string): AsyncGenerator<string, void, unknown> {
  try {
    const fullResponse = await generateGeminiResponse(prompt);
    
    // Stream by character to simulate real streaming
    const chars = fullResponse.split('');
    for (const char of chars) {
      yield char;
    }
  } catch (error) {
    console.error("Streaming error:", error);
    throw error;
  }
}