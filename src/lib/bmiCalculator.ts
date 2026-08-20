import type { ActivityLevel, BMICategory, BMIResult } from '@/types/types';

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export function calculateBMR(weightKg: number, heightCm: number, age: number, gender: string): number {
  // Mifflin-St Jeor Equation
  if (gender === 'male') {
    return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  }
  return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
}

export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

export function getBMICategory(bmi: number): BMICategory {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

export function getProteinGoal(weightKg: number, activityLevel: ActivityLevel): number {
  const multipliers: Record<ActivityLevel, number> = {
    sedentary: 0.8,
    light: 1.0,
    moderate: 1.2,
    active: 1.5,
    very_active: 1.8,
  };
  return Math.round(weightKg * multipliers[activityLevel]);
}

export function calculateBMIResult(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: string,
  activityLevel: ActivityLevel
): BMIResult {
  const bmi = parseFloat(calculateBMI(weightKg, heightCm).toFixed(1));
  const category = getBMICategory(bmi);
  const bmr = calculateBMR(weightKg, heightCm, age, gender);
  const tdee = calculateTDEE(bmr, activityLevel);
  const proteinGoal = getProteinGoal(weightKg, activityLevel);

  return { bmi, category, tdee, proteinGoal, calorieGoal: tdee };
}

export const BMI_COLOR: Record<BMICategory, string> = {
  Underweight: 'text-info',
  Normal: 'text-success',
  Overweight: 'text-warning',
  Obese: 'text-destructive',
};

export const BMI_STATUS_CLASS: Record<BMICategory, string> = {
  Underweight: 'status-info',
  Normal: 'status-normal',
  Overweight: 'status-warning',
  Obese: 'status-danger',
};
