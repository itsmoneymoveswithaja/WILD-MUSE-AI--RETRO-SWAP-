import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const NUM_VARIATIONS = 4; // Generate 4 variations

export const generateOutfit = async (
  base64ImageData: string,
  mimeType: string,
  themePrompt: string,
  animalMuse: string | null
): Promise<string[]> => {
  const model = 'gemini-2.5-flash-image';
  
  let prompt = `Using the person in the provided image as the model, generate a new outfit for them. The style of the outfit should be 'playful retro glam' inspired by the theme: '${themePrompt}'.

**IMPORTANT**: Keep the model's face, skin tone, hair, and physical features exactly the same as in the original image. Do not change the person. Only change their clothes. The final image should be a high-fashion photoshoot on a simple studio background.`;

  if (animalMuse) {
    prompt += ` Subtly incorporate artistic elements inspired by a ${animalMuse}, such as its patterns, colors, or elegant essence, into the new outfit design.`;
  }

  try {
    const generationPromises: Promise<GenerateContentResponse>[] = [];

    for (let i = 0; i < NUM_VARIATIONS; i++) {
        generationPromises.push(
            ai.models.generateContent({
              model: model,
              contents: {
                parts: [
                  {
                    inlineData: {
                      data: base64ImageData,
                      mimeType: mimeType,
                    },
                  },
                  {
                    text: prompt,
                  },
                ],
              },
              config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
              },
            })
        );
    }
    
    // Using Promise.allSettled to ensure we get results even if some promises fail.
    const results = await Promise.allSettled(generationPromises);
    const generatedImages: string[] = [];

    results.forEach(result => {
      if (result.status === 'fulfilled') {
        const response = result.value;
        if (response.candidates && response.candidates.length > 0) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              const base64ImageBytes = part.inlineData.data;
              const imageUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
              generatedImages.push(imageUrl);
            }
          }
        }
      } else {
        // Log the error for debugging but don't crash the app
        console.error("A generation promise failed:", result.reason);
      }
    });
    
    return generatedImages;

  } catch (error) {
    console.error("Error generating outfits with Gemini API:", error);
    throw new Error("Failed to generate outfits.");
  }
};