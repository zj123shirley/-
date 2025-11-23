import { GoogleGenAI, Type, SchemaType } from "@google/genai";
import { GeneratedContent } from '../types';

// Initialize the API client
// Note: In a real deployment, process.env.API_KEY must be set in Vercel environment variables
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const generateLandmarkStory = async (landmarkName: string): Promise<GeneratedContent | null> => {
  if (!apiKey) {
    console.error("API Key is missing!");
    // Fallback for demo purposes if no key is present (returns mock data)
    return getMockData(landmarkName);
  }

  try {
    const prompt = `
      You are a playful tour guide for a game called "Happy Hippo Tours Shanghai". 
      The character is a cute, chubby Hippo visiting ${landmarkName}.
      
      Please generate content in Simplified Chinese (zh-CN).
      
      Requirements:
      1. hippoThought: A very short, funny first-person thought from the Hippo's perspective about the location (max 20 words). E.g., "I wonder if there are watermelons here..."
      2. story: An engaging, fun paragraph introducing the landmark to the Hippo. Mention key features but keep it lighthearted (max 100 words).
      3. quiz: A simple multiple-choice trivia question about this landmark.
      
      Return STRICT JSON matching the schema.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hippoThought: { type: Type.STRING },
            story: { type: Type.STRING },
            quiz: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                },
                answerIndex: { type: Type.INTEGER },
                explanation: { type: Type.STRING }
              },
              required: ['question', 'options', 'answerIndex', 'explanation']
            }
          },
          required: ['hippoThought', 'story', 'quiz']
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    
    return JSON.parse(text) as GeneratedContent;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return getMockData(landmarkName); // Fallback to avoid breaking the app
  }
};

// Fallback data in case API key is missing or errors occur
const getMockData = (name: string): GeneratedContent => {
  return {
    hippoThought: `哇！${name}看起来好壮观，不知道有没有好吃的...`,
    story: `${name}是上海非常著名的地方。虽然我是只河马，但也被这里的景色迷住了！这里人来人往，非常热闹，我得小心不要踩到别人的脚。`,
    quiz: {
      question: `关于${name}，以下哪个描述是正确的？`,
      options: ["它是用芝士做的", "它位于上海", "它是外星人建造的", "它是只在晚上出现"],
      answerIndex: 1,
      explanation: `${name}当然位于上海啦！其他的选项都是我瞎编的。`
    }
  };
};