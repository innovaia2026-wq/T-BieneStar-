
import { GoogleGenAI, Type } from "@google/genai";
import { UserData, Recommendation } from "../types";

export const generateWellnessReport = async (userData: UserData): Promise<Recommendation[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Actúa como un experto en nutrición y bienestar físico para un estudiante universitario. 
  Analiza los siguientes datos del usuario y genera recomendaciones personalizadas en 3 categorías: Alimentación, Ejercicio Físico y Bienestar Mental.
  Considera sus alergias (${userData.allergies}), condiciones médicas (${userData.medicalConditions}), impedimentos (${userData.physicalImpediments}) y horas de sueño (${userData.sleepHours}).
  
  Datos del usuario:
  - Edad: ${userData.age}
  - Peso: ${userData.weight} kg
  - Estatura: ${userData.height} cm
  - Estilo de vida: ${userData.lifestyle}
  - Horas de sueño: ${userData.sleepHours}
  
  IMPORTANTE: No emitas diagnósticos clínicos. Sé motivador y preventivo.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, description: 'Categoría de la recomendación' },
            suggestion: { type: Type.STRING, description: 'Resumen de la sugerencia' },
            details: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: 'Pasos o detalles específicos'
            }
          },
          required: ['category', 'suggestion', 'details']
        }
      }
    }
  });

  const jsonStr = response.text.trim();
  return JSON.parse(jsonStr) as Recommendation[];
};
