import { Router } from "express";
import { generateGeminiResponse } from "../services/gemini.service.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({
        success: false,
        error: "prompt is required"
      });
    }

    const response = await generateGeminiResponse(prompt);

    return res.json({
      success: true,
      response
    });
  } catch (error) {
    console.error("\n========== GEMINI ERROR ==========");

    if (error instanceof Error) {
      console.error("Name:", error.name);
      console.error("Message:", error.message);
      console.error("Stack:", error.stack);
    } else {
      console.error(error);
    }

    console.error("===================================\n");

    return res.status(500).json({
      success: false,
      error: "Failed to generate Gemini response"
    });
  }
});

export default router;