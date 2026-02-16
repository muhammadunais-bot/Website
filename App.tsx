
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const analyzeText = async (text: string, type: 'literary' | 'linguistic') => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analyze the following text from a ${type} research perspective. 
    If literary, focus on themes, motifs, and narrative structure. 
    If linguistic, focus on syntax, phonology, and discourse markers.
    Provide a professional, academic response.
    
    Text: "${text}"`,
    config: {
        thinkingConfig: { thinkingBudget: 10000 }
    }
  });

  const response = await model;
  return response.text;
};

export const chatWithResearchAssistant = async (history: {role: 'user' | 'model', parts: {text: string}[]}[], message: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: "You are the HumanitiesRead Research Assistant, an expert in literature and linguistics. You provide deep, scholarly insights and help users refine their academic writing and research questions. Always maintain a sophisticated, objective, and encouraging academic tone.",
    }
  });

  // Since we use the direct chat object, we don't pass history here if we are starting fresh, 
  // but for this app we'll just send the message.
  const response = await chat.sendMessage({ message });
  return response.text;
};
