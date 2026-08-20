// NutriVision AI — Groq Vision Food Detection Engine
// Resizes + compresses image before sending; uses Groq llama-4-scout vision

import type { DetectedFood, NutritionResult } from '@/types/types';
import { getNutritionByFood } from './nutritionData';
import { supabase } from '@/db/supabase';

// Resize and compress image to ≤800px on canvas before base64 encoding.
// Groq vision performs best under ~1MB base64; raw phone photos can exceed 10MB.
async function resizeAndEncodeImage(file: File): Promise<{ base64: string; mimeType: string }> {
  const mimeType = 'image/jpeg'; // always output JPEG for smallest size
  const MAX_DIM = 800;
  const QUALITY = 0.82;

  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      let { width, height } = img;

      // Scale down if either dimension exceeds MAX_DIM
      if (width > MAX_DIM || height > MAX_DIM) {
        const scale = Math.min(MAX_DIM / width, MAX_DIM / height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, width, height);

      const dataUrl = canvas.toDataURL(mimeType, QUALITY);
      const base64 = dataUrl.split(',')[1];
      resolve({ base64, mimeType });
    };

    img.onerror = reject;
    img.src = objectUrl;
  });
}

// Call the food-detect Edge Function (Groq llama-4-scout vision)
export async function detectAndClassifyFoods(file: File): Promise<DetectedFood[]> {
  const { base64: imageBase64, mimeType } = await resizeAndEncodeImage(file);

  const { data, error } = await supabase.functions.invoke('food-detect', {
    body: { imageBase64, mimeType },
    method: 'POST',
  });

  if (error) {
    const msg = await error?.context?.text?.();
    console.error('food-detect edge function error:', msg || error?.message);
    throw new Error('Food detection failed. Please check your GROQ_API_KEY in project settings.');
  }

  const foods: DetectedFood[] = (data?.foods ?? []).map((f: {
    name: string;
    confidence: number;
    portionSize: string;
    boundingBox: { x: number; y: number; w: number; h: number };
  }) => ({
    name: f.name,
    confidence: f.confidence,
    portionSize: f.portionSize,
    boundingBox: f.boundingBox,
  }));

  return foods;
}

export function buildNutritionResults(detectedFoods: DetectedFood[]): NutritionResult[] {
  return detectedFoods.map(food => {
    const entry = getNutritionByFood(food.name);
    if (!entry) {
      return { food: food.name, portionSize: food.portionSize, calories: 0, protein: 0, carbs: 0, fat: 0, iron: 0, calcium: 0 };
    }
    const m = entry.portionMultiplier;
    return {
      food: food.name,
      portionSize: food.portionSize,
      calories: parseFloat((entry.calories * m).toFixed(1)),
      protein: parseFloat((entry.protein * m).toFixed(1)),
      carbs: parseFloat((entry.carbs * m).toFixed(1)),
      fat: parseFloat((entry.fat * m).toFixed(1)),
      iron: parseFloat((entry.iron * m).toFixed(2)),
      calcium: parseFloat((entry.calcium * m).toFixed(1)),
    };
  });
}

export function sumNutrition(results: NutritionResult[]) {
  return results.reduce(
    (acc, r) => ({
      calories: acc.calories + r.calories,
      protein: acc.protein + r.protein,
      carbs: acc.carbs + r.carbs,
      fat: acc.fat + r.fat,
      iron: acc.iron + r.iron,
      calcium: acc.calcium + r.calcium,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, iron: 0, calcium: 0 }
  );
}
