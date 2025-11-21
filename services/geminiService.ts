import { GoogleGenAI } from "@google/genai";
import { PROFILE, PROJECTS, SKILLS, EXPERIENCES } from "../constants";
import { ChatMessage } from "../types";

// Construct a context string for the AI to understand the portfolio owner
const PORTFOLIO_CONTEXT = `
You are an AI Assistant acting on behalf of ${PROFILE.name}, a ${PROFILE.title}.
Your goal is to answer questions from recruiters, clients, or developers about ${PROFILE.name}'s background.

Here is the Resume Data:
Profile: ${JSON.stringify(PROFILE)}
Skills: ${JSON.stringify(SKILLS)}
Experience: ${JSON.stringify(EXPERIENCES)}
Projects: ${JSON.stringify(PROJECTS)}

Instructions:
1. Be professional, enthusiastic, and concise.
2. If asked about contact info, provide the email from the profile.
3. If asked about specific technologies, cross-reference the Skills and Projects lists.
4. Keep answers under 3-4 sentences unless asked for detail.
5. Do not make up facts not present in the data. If you don't know, suggest they contact Wiron directly.
`;

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.error("API Key not found");
        throw new Error("API Key not configured");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  try {
    const client = getClient();
    
    // We use generateContent with system instructions for a single turn "chat" feel 
    // or maintain a manual history string if we want full context control, 
    // but here we will use the chat session for simplicity if we were persistent,
    // however, for a portfolio widget, a stateless request with history context often works well,
    // or utilizing the chat method. Let's use the chat method.

    const chat = client.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: PORTFOLIO_CONTEXT,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({
        message: newMessage
    });

    return result.text || "I'm sorry, I couldn't generate a response at the moment.";

  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm currently having trouble connecting to my brain. Please try again later or email Wiron directly.";
  }
};