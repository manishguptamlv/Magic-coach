import { GoogleGenAI, Type } from '@google/genai';
import { MagicTrick } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateMagicTrick(items: string): Promise<MagicTrick> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are a professional magician. Create a simple magic trick using the following everyday items: ${items}. Ensure the trick can be performed by a beginner using household objects.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'The title of the trick' },
          description: { type: Type.STRING, description: "A short 1-2 sentence description of the trick's effect" },
          difficulty: { type: Type.STRING, enum: ['Beginner', 'Intermediate', 'Advanced'] },
          requiredItems: { type: Type.ARRAY, items: { type: Type.STRING } },
          setup: { type: Type.STRING, description: 'Setup instructions before performing' },
          performanceSteps: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Step by step performance instructions' },
          secretMethod: { type: Type.STRING, description: 'The secret behind the trick' },
          presentationTips: { type: Type.STRING, description: 'Tips for presentation and acting' },
        },
        required: [
          'title',
          'description',
          'difficulty',
          'requiredItems',
          'setup',
          'performanceSteps',
          'secretMethod',
          'presentationTips',
        ],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error('No response from AI');
  }

  const result = JSON.parse(text);
  return {
    id: crypto.randomUUID(),
    ...result,
  };
}
