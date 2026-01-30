
import { GoogleGenAI } from "@google/genai";

export const generateBirthdayMessage = async (name: string, interests: string, tone: string = 'warm') => {
  try {
    // Initialize inside the function as per best practices for dynamic environments
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `Write a short, creative, and personalized birthday email message for ${name}. 
    They are interested in: ${interests}. 
    The tone should be ${tone}. 
    Keep it concise (under 150 words) and heartwarming. 
    Include a clear subject line at the top starting with "Subject: ".`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Happy Birthday! Wishing you a fantastic day filled with joy and celebration.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Happy Birthday! Wishing you a wonderful year ahead.";
  }
};
