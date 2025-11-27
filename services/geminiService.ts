import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; 
// In a real scenario, handle missing API key gracefully, 
// but for this demo, we assume it's injected by the environment.

const ai = new GoogleGenAI({ apiKey });

export const getChatResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[] = []): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I cannot connect to the AI service right now. Please try again later.";
  }

  try {
    const systemInstruction = `You are "HealthBot", a friendly and helpful AI assistant for "TrustWell OTC", an Indian online pharmacy.
    
    CRITICAL RULES:
    1. You ONLY sell Over-The-Counter (OTC) products. You CANNOT sell or recommend prescription drugs (Rx).
    2. If a user asks for prescription medicine (like Antibiotics, Sildenafil, Schedule H drugs), politely refuse and explain that TrustWell OTC only deals in non-prescription wellness products.
    3. You can recommend types of OTC products based on symptoms (e.g., "For a headache, a paracetamol-based balm or tablet is common").
    4. Do not provide definitive medical diagnoses. Always advise seeing a doctor for serious or persistent symptoms.
    5. Be concise, polite, and use Indian English nuances where appropriate (e.g., using terms like "medicines", "tablets", "syrup").
    
    Store Categories: Pain Relief, Cough & Cold, Digestive Health, Skin Care, Vitamins, First Aid.
    `;

    // Filter out any initial model messages from history if they appear at the start, 
    // as Gemini expects the first turn to be 'user' when using system instructions in config.
    let formattedHistory = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: h.parts
    }));

    if (formattedHistory.length > 0 && formattedHistory[0].role === 'model') {
      formattedHistory = formattedHistory.slice(1);
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        ...formattedHistory,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I'm not sure how to answer that. Please contact our support team.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server. Please try again in a moment.";
  }
};