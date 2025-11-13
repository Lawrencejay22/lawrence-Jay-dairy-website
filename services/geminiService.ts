
import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available in the environment variables
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("Gemini API key not found. Summarization feature will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const summarizeEntry = async (text: string): Promise<string> => {
    if (!API_KEY) {
        return "Gemini API key is not configured. Please set the API_KEY environment variable.";
    }
    
    try {
        const model = 'gemini-2.5-flash';
        const prompt = `You are a helpful assistant. Summarize the following diary entry into a single, insightful sentence.
        
        Diary Entry:
        ---
        ${text}
        ---
        
        Summary:`;

        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate summary from Gemini API.");
    }
};
