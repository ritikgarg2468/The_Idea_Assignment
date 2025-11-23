import { GoogleGenAI, Type } from "@google/genai";
import { IdeaResult } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is not set in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const refineIdea = async (rawConcept: string): Promise<IdeaResult | null> => {
  const ai = getAiClient();
  if (!ai) return null;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Transform this raw concept into a high-end business architectural summary: "${rawConcept}"`,
      config: {
        systemInstruction: "You are The Golden Architect, a visionary business strategist for the world's elite. You turn simple words into billion-dollar value propositions. Keep it concise, poetic, and extremely lucrative sounding.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A mystical and powerful name for the project" },
            tagline: { type: Type.STRING, description: "A one-sentence hook using sophisticated vocabulary" },
            strategy: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 strategic pillars for execution",
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as IdeaResult;
    }
    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
