
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateRoomDescription(roomType: string, price: number, capacity: number): Promise<string> {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate a short, appealing, and professional marketing description for a hotel room.
            The description should be about 20-30 words.
            Room Details:
            - Type: ${roomType}
            - Price: $${price} per night
            - Capacity: ${capacity} guests
            
            Focus on creating a sense of comfort, luxury, or value depending on the details. Do not include the price or capacity in the description itself.`,
            config: {
                temperature: 0.7,
                maxOutputTokens: 100,
            },
        });
        const text = response.text;
        if (text) {
            return text.trim();
        }
        // Handle cases where the API returns a successful response but no text.
        console.warn("Gemini API returned a response without text content.");
        return "A comfortable and well-appointed room, perfect for your stay."; // Fallback
    } catch (error) {
        console.error("Error generating room description:", error);
        return "A comfortable and well-appointed room, perfect for your stay."; // Fallback
    }
}