import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT_CHAT } from "../constants";

// Initialize API
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Note: analyzeVisitor (Text Analysis) is replaced by the interactive "Flux Calibration" game 
// in the frontend to reduce user cognitive load.

export const createChatSession = () => {
  return ai.chats.create({
    model: "gemini-2.5-flash",
    config: {
      systemInstruction: SYSTEM_PROMPT_CHAT,
    },
  });
};