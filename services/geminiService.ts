import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION_CHAT, SYSTEM_INSTRUCTION_IMAGE } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION_CHAT,
    }
  });
};

export const analyzeImageWithGenAI = async (base64Image: string, mimeType: string): Promise<string> => {
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        {
            inlineData: {
                data: base64Image,
                mimeType: mimeType
            }
        },
        {
            text: "请根据你的系统指令详细分析这张图片。"
        }
      ]
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION_IMAGE
    }
  });
  return response.text || "贫僧无法解析此图。";
};