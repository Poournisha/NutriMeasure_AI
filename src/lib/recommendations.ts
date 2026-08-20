import type { BMICategory, DeficiencyAlert, NutritionTotals } from '@/types/types';
import { DAILY_RECOMMENDED } from './nutritionData';

interface FoodRecommendation {
  food: string;
  reason: string;
  calories: number;
  protein: number;
  emoji: string;
}

interface MealPlan {
  mealType: string;
  foods: string[];
  nutritionFocus: string;
}

export function getBMIRecommendations(category: BMICategory, activityLevel: string): FoodRecommendation[] {
  switch (category) {
    case 'Underweight':
      return [
        { food: 'Eggs', reason: 'High protein + healthy fats for muscle building', calories: 155, protein: 13, emoji: '🥚' },
        { food: 'Paneer', reason: 'Rich in protein and calcium for weight gain', calories: 265, protein: 18, emoji: '🧀' },
        { food: 'Banana', reason: 'Calorie-dense, quick energy source', calories: 89, protein: 1.1, emoji: '🍌' },
        { food: 'Milk', reason: 'Complete nutrition with calcium and protein', calories: 61, protein: 3.2, emoji: '🥛' },
        { food: 'Dal', reason: 'Plant protein + iron for anemia prevention', calories: 116, protein: 7.6, emoji: '🫘' },
        { food: 'Pongal', reason: 'Energy-dense with protein from lentils', calories: 210, protein: 5, emoji: '🍚' },
      ];
    case 'Overweight':
    case 'Obese':
      return [
        { food: 'Spinach', reason: 'Low calorie, high iron and fiber', calories: 23, protein: 2.9, emoji: '🥬' },
        { food: 'Mixed Vegetables', reason: 'High fiber, low calorie density', calories: 70, protein: 2.5, emoji: '🥗' },
        { food: 'Idli', reason: 'Low fat, steamed — ideal for calorie control', calories: 58, protein: 2, emoji: '🫓' },
        { food: 'Sambar', reason: 'High protein, low calorie with vegetables', calories: 60, protein: 3, emoji: '🍲' },
        { food: 'Egg (boiled)', reason: 'High protein, keeps you full longer', calories: 78, protein: 6, emoji: '🥚' },
        { food: 'Curd Rice', reason: 'Probiotic-rich, moderate calories', calories: 150, protein: 4.5, emoji: '🍚' },
      ];
    case 'Normal':
      if (activityLevel === 'active' || activityLevel === 'very_active') {
        return [
          { food: 'Chicken Curry', reason: 'High protein for muscle recovery', calories: 240, protein: 20, emoji: '🍗' },
          { food: 'Egg', reason: 'Complete amino acid profile', calories: 155, protein: 13, emoji: '🥚' },
          { food: 'Sambar Rice', reason: 'Balanced carbs + protein for energy', calories: 220, protein: 6, emoji: '🍚' },
          { food: 'Paneer', reason: 'Casein protein for sustained recovery', calories: 265, protein: 18, emoji: '🧀' },
          { food: 'Dal', reason: 'Iron + protein for endurance', calories: 116, protein: 7.6, emoji: '🫘' },
          { food: 'Milk', reason: 'Post-workout calcium and protein', calories: 61, protein: 3.2, emoji: '🥛' },
        ];
      }
      return [
        { food: 'Idli + Sambar', reason: 'Balanced macros for maintenance', calories: 118, protein: 5, emoji: '🫓' },
        { food: 'Chapati + Dal', reason: 'Complex carbs + plant protein', calories: 220, protein: 10.7, emoji: '🫓' },
        { food: 'Curd Rice', reason: 'Probiotic gut health support', calories: 150, protein: 4.5, emoji: '🍚' },
        { food: 'Pongal', reason: 'High energy breakfast option', calories: 210, protein: 5, emoji: '🍚' },
        { food: 'Sambar', reason: 'Vegetables + lentils combo', calories: 60, protein: 3, emoji: '🍲' },
        { food: 'Egg', reason: 'Essential vitamins and minerals', calories: 155, protein: 13, emoji: '🥚' },
      ];
    default:
      return [];
  }
}

export function getHostelMealPlan(bmiCategory: BMICategory): MealPlan[] {
  if (bmiCategory === 'Underweight') {
    return [
      { mealType: 'Breakfast', foods: ['3 Idli + Sambar', 'Milk (1 glass)', 'Banana'], nutritionFocus: 'High calorie start' },
      { mealType: 'Lunch', foods: ['Rice + Egg Curry', 'Dal', 'Sambar'], nutritionFocus: 'Protein + carb loading' },
      { mealType: 'Dinner', foods: ['2 Chapati + Paneer', 'Dal', 'Milk'], nutritionFocus: 'Protein for overnight recovery' },
    ];
  }
  if (bmiCategory === 'Overweight' || bmiCategory === 'Obese') {
    return [
      { mealType: 'Breakfast', foods: ['2 Idli + Sambar (no chutney)', 'Green tea'], nutritionFocus: 'Low fat, high fiber' },
      { mealType: 'Lunch', foods: ['Small Rice + Sambar + Spinach', 'Curd'], nutritionFocus: 'Portion control + fiber' },
      { mealType: 'Dinner', foods: ['2 Chapati + Dal', 'Mixed Vegetables'], nutritionFocus: 'Low GI, high protein' },
    ];
  }
  return [
    { mealType: 'Breakfast', foods: ['Pongal or Dosa + Sambar', 'Milk'], nutritionFocus: 'Balanced start' },
    { mealType: 'Lunch', foods: ['Rice + Sambar + Dal', 'Egg Curry (optional)'], nutritionFocus: 'Complete macro balance' },
    { mealType: 'Dinner', foods: ['2 Chapati + Dal', 'Curd Rice'], nutritionFocus: 'Light, digestible dinner' },
  ];
}

export function detectDeficiencies(totals: NutritionTotals, calorieGoal: number): DeficiencyAlert[] {
  const alerts: DeficiencyAlert[] = [];
  const proteinRequired = calorieGoal * 0.25 / 4; // 25% of calories from protein
  const ironRequired = DAILY_RECOMMENDED.iron.min;
  const calciumRequired = DAILY_RECOMMENDED.calcium.min;

  if (totals.protein < proteinRequired * 0.7) {
    alerts.push({
      nutrient: 'Protein',
      current: parseFloat(totals.protein.toFixed(1)),
      required: parseFloat(proteinRequired.toFixed(1)),
      unit: 'g',
      percentage: Math.round((totals.protein / proteinRequired) * 100),
      recommendations: ['Egg Curry', 'Dal', 'Paneer', 'Chicken Curry', 'Milk'],
      severity: totals.protein < proteinRequired * 0.4 ? 'high' : 'medium',
    });
  }

  if (totals.iron < ironRequired * 0.6) {
    alerts.push({
      nutrient: 'Iron',
      current: parseFloat(totals.iron.toFixed(2)),
      required: ironRequired,
      unit: 'mg',
      percentage: Math.round((totals.iron / ironRequired) * 100),
      recommendations: ['Spinach', 'Dal', 'Egg', 'Sambar', 'Dates'],
      severity: totals.iron < ironRequired * 0.3 ? 'high' : 'low',
    });
  }

  if (totals.calcium < calciumRequired * 0.5) {
    alerts.push({
      nutrient: 'Calcium',
      current: parseFloat(totals.calcium.toFixed(1)),
      required: calciumRequired,
      unit: 'mg',
      percentage: Math.round((totals.calcium / calciumRequired) * 100),
      recommendations: ['Milk', 'Curd Rice', 'Paneer', 'Idli', 'Ragi'],
      severity: totals.calcium < calciumRequired * 0.25 ? 'high' : 'medium',
    });
  }

  return alerts;
}

export function getGymRecommendations(weightKg: number) {
  const proteinGoal = Math.round(weightKg * 1.6);
  const calorieGoal = Math.round(weightKg * 35);
  return {
    proteinGoal,
    calorieGoal,
    preWorkout: ['Banana', 'Pongal', 'Milk with Banana'],
    postWorkout: ['Egg (boiled)', 'Paneer', 'Milk', 'Chicken Curry'],
    meals: ['High Protein Sambar Rice', 'Egg Curry + Rice', 'Paneer Dal + Chapati'],
  };
}
