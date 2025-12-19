
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askAssistant(prompt: string, context: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Context: You are a smart shift management assistant for Thepsatri Hospital.
      You help with nurse scheduling questions. 
      Nurses current context: ${JSON.stringify(context)}
      User prompt: ${prompt}`,
      config: {
        systemInstruction: "You are a professional medical administrative assistant. Answer concisely in Thai. If the user asks about schedules, use the provided context. If they ask for changes, remind them that only the head nurse can approve swaps.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "ขออภัย ระบบผู้ช่วยอัจฉริยะขัดข้องชั่วคราว";
  }
}
