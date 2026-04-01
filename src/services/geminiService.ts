import { GoogleGenAI, Modality } from "@google/genai";

// Lazy initialization of the AI client
let ai: GoogleGenAI | null = null;

function getAI() {
  if (!ai) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("VITE_GEMINI_API_KEY is not set. Please add it to your .env.local file.");
    }
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
}

export async function speakYoruba(text: string): Promise<string | undefined> {
  try {
    const response = await getAI().models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Pronounce this Yoruba word clearly: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  } catch (error) {
    console.error("TTS Error:", error);
    return undefined;
  }
}

export async function checkPronunciation(expected: string, audioBase64: string): Promise<{ score: number, feedback: string }> {
  try {
    const response = await getAI().models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: `The user is trying to pronounce the Yoruba word: "${expected}". 
            Listen to their audio and provide:
            1. A score from 0-100 for accuracy.
            2. Brief feedback in English on what they can improve (e.g., tone, vowel clarity).
            Return the result as JSON with keys "score" and "feedback".` },
            {
              inlineData: {
                mimeType: "audio/webm",
                data: audioBase64
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{"score": 0, "feedback": "Could not analyze audio."}');
  } catch (error) {
    console.error("Pronunciation Check Error:", error);
    return { score: 0, feedback: "Error connecting to evaluation service." };
  }
}
