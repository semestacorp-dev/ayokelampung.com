
import { GoogleGenAI } from "@google/genai";
import { GroundingSource, MapSource } from "../types";

/**
 * Service to provide tourism recommendations for Lampung using Gemini's Google Search grounding.
 */
export const getTourismRecommendations = async (
  query: string, 
  lang: 'id' | 'en' = 'id'
): Promise<{ text: string; sources: GroundingSource[] }> => {
  // Use process.env.API_KEY directly when initializing the GoogleGenAI client instance
  if (!process.env.API_KEY) return { text: "AI features are currently unavailable.", sources: [] };

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const languageInstruction = lang === 'id' 
    ? 'Gunakan bahasa Indonesia yang menarik dan santai.' 
    : 'Use engaging and professional English.';

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Berikan rekomendasi pariwisata di Lampung berdasarkan permintaan ini: "${query}". ${languageInstruction}`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || (lang === 'id' ? "Maaf, kami tidak dapat menemukan rekomendasi saat ini." : "Sorry, we couldn't find any recommendations at this time.");
    const sources: GroundingSource[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || (lang === 'id' ? "Sumber" : "Source"),
      uri: chunk.web?.uri || "#",
    })) || [];

    return { text, sources };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: lang === 'id' ? "Terjadi kesalahan saat mengambil informasi." : "An error occurred while fetching information.", sources: [] };
  }
};

/**
 * Service to discover specific places using Google Maps grounding.
 */
export const searchPlaces = async (
  query: string, 
  location?: { latitude: number; longitude: number },
  lang: 'id' | 'en' = 'id'
): Promise<{ text: string; maps: MapSource[] }> => {
  // Use process.env.API_KEY directly when initializing the GoogleGenAI client instance
  if (!process.env.API_KEY) return { text: "Map discovery is currently unavailable.", maps: [] };

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const languageInstruction = lang === 'id' 
    ? 'Jelaskan dalam bahasa Indonesia.' 
    : 'Explain in English.';

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Cari tempat-tempat spesifik di Lampung berdasarkan permintaan ini: "${query}". ${languageInstruction}`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: location ? {
          retrievalConfig: {
            latLng: location
          }
        } : undefined
      },
    });

    const text = response.text || (lang === 'id' ? "Maaf, kami tidak dapat menemukan lokasi tersebut." : "Sorry, we couldn't find that location.");
    
    const maps: MapSource[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.filter((chunk: any) => chunk.maps)
      ?.map((chunk: any) => ({
        title: chunk.maps.title || (lang === 'id' ? "Lihat di Peta" : "View on Map"),
        uri: chunk.maps.uri || "#",
        snippets: chunk.maps.placeAnswerSources?.reviewSnippets
      })) || [];

    return { text, maps };
  } catch (error) {
    console.error("Gemini Maps Error:", error);
    return { text: lang === 'id' ? "Terjadi kesalahan saat mencari lokasi." : "An error occurred while searching for the location.", maps: [] };
  }
};
