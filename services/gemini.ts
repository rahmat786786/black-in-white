import { GoogleGenAI, Modality } from "@google/genai";

// Ensure API key is present
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("Missing API_KEY in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Colorizes a black and white image using Gemini 2.5 Flash Image.
 * @param base64Image The raw base64 string of the source image.
 * @param mimeType The mime type of the source image.
 * @returns The base64 string of the colorized image.
 */
export const colorizeImage = async (base64Image: string, mimeType: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: 'Colorize this black and white photo. Make it look realistic, vibrant, and high quality. Maintain the original resolution and details as much as possible.',
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No candidates returned from Gemini.");
    }

    const part = candidates[0].content?.parts?.[0];
    
    if (part && part.inlineData && part.inlineData.data) {
      return part.inlineData.data;
    }

    throw new Error("Model did not return an image.");
  } catch (error) {
    console.error("Error in colorizeImage:", error);
    throw error;
  }
};