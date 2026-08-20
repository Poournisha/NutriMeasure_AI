// Core domain types for NutriVision AI

export interface User {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height_cm: number;
  weight_kg: number;
  activity_level: ActivityLevel;
  bmi: number | null;
  calorie_goal: number;
  protein_goal: number;
  created_at: string;
  updated_at: string;
}

export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export type BMICategory = 'Underweight' | 'Normal' | 'Overweight' | 'Obese';

export interface Meal {
  id: string;
  user_id: string;
  food_name: string;
  portion_size: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  iron: number;
  calcium: number;
  meal_type: MealType;
  logged_at: string;
  created_at: string;
}

export interface WeeklyReport {
  id: string;
  user_id: string;
  week_start: string;
  week_no: number;
  year: number;
  avg_calories: number;
  avg_protein: number;
  avg_fat: number;
  avg_iron: number;
  avg_calcium: number;
  total_meals: number;
  created_at: string;
}

// Nutrition data per 100g (or per piece for items like idli)
export interface NutritionEntry {
  food: string;
  calories: number;    // kcal
  protein: number;     // g
  carbs: number;       // g
  fat: number;         // g
  iron: number;        // mg
  calcium: number;     // mg
  defaultPortion: string;
  portionMultiplier: number; // how to scale from the per-100g entry
}

export interface DetectedFood {
  name: string;
  confidence: number;
  portionSize: string;
  boundingBox: { x: number; y: number; w: number; h: number };
}

export interface NutritionResult {
  food: string;
  portionSize: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  iron: number;
  calcium: number;
}

export interface NutritionTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  iron: number;
  calcium: number;
}

export interface BMIResult {
  bmi: number;
  category: BMICategory;
  tdee: number;
  proteinGoal: number;
  calorieGoal: number;
}

export interface DeficiencyAlert {
  nutrient: string;
  current: number;
  required: number;
  unit: string;
  percentage: number;
  recommendations: string[];
  severity: 'low' | 'medium' | 'high';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface DailyNutrition {
  date: string;
  day: string;
  calories: number;
  protein: number;
  fat: number;
  iron: number;
  calcium: number;
}
