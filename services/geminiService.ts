
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Language, Lesson, QuestionType, ImageSize } from "../types";

// Note: process.env.API_KEY is handled by the environment
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLessonData = async (targetLanguage: Language): Promise<Lesson> => {
  const ai = getAI();
  const prompt = `Create a fun, beginner-level language lesson for learning ${targetLanguage}. 
  The lesson should have 5 diverse questions. 
  Each question needs a prompt (e.g., "Select the correct word for 'Apple'"), 4 multiple choice options, a correct answer, and a highly descriptive image prompt for an AI image generator to create a visual for that specific word or phrase.
  The image prompt should be colorful and educational.
  Return the result in valid JSON.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                prompt: { type: Type.STRING },
                type: { type: Type.STRING, enum: [QuestionType.MultipleChoice, QuestionType.Translation] },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctAnswer: { type: Type.STRING },
                imagePrompt: { type: Type.STRING }
              },
              required: ["prompt", "type", "options", "correctAnswer", "imagePrompt"]
            }
          }
        },
        required: ["title", "questions"]
      }
    }
  });

  const rawJson = JSON.parse(response.text || "{}");
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    language: targetLanguage,
    title: rawJson.title || `Intro to ${targetLanguage}`,
    questions: (rawJson.questions || []).map((q: any, idx: number) => ({
      ...q,
      id: `q-${idx}`
    }))
  };
};

export const generateQuestionImage = async (prompt: string, size: ImageSize): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: `A clean, 3D animated style educational illustration of: ${prompt}. Solid background, vibrant colors, child-friendly.` }]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: size
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("No image generated");
};
