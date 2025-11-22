import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Sender, Message } from '../types';

let chatSession: Chat | null = null;

const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
You are the Game Master for a text-based adventure game featuring Astro Bot (from PlayStation 5). 
The user is Astro's new companion.
The setting is a chaotic mix of the "Google Serververse", "Microsoft Azure Kingdom", and "Roblox Obby Plains".
Astro speaks in cute robotic noises ("Beep boop!"), but you translate his intent enthusiastically.

Rules:
1. Keep responses concise (under 80 words usually).
2. Be playful, energetic, and use emojis. 
3. The goal is to recover 3 CPU components scattered across these three realms.
4. Always offer the user 2 or 3 distinct choices at the end of your turn using bullet points.
5. Start the game by having Astro crash land his Dual Speeder in front of the user.
6. Do not break character.
`;

export const startChat = async (): Promise<string> => {
  try {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
      },
    });

    const response: GenerateContentResponse = await chatSession.sendMessage({
      message: "Start the adventure now. Introduce Astro and the situation."
    });
    return response.text || "Astro looks confused. (Error starting game)";
  } catch (error) {
    console.error("Failed to start chat:", error);
    return "System Malfunction: Unable to connect to the Multiverse Core (API Error). Check your connection key.";
  }
};

export const sendMessage = async (userMessage: string): Promise<string> => {
  if (!chatSession) {
    return "Game session not initialized.";
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({
      message: userMessage
    });
    return response.text || "...";
  } catch (error) {
    console.error("Error sending message:", error);
    return "Connection interrupt! Astro can't hear you.";
  }
};