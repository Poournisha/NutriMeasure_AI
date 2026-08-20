// NutriVision AI — Supabase API Layer

import { supabase } from '@/db/supabase';
import type { User, Meal, WeeklyReport, MealType, ActivityLevel } from '@/types/types';

// ─── Users ────────────────────────────────────────────────────────────────────

export async function getUser(userId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error) { console.error('getUser error:', error); return null; }
  return data;
}

export async function upsertUser(user: Partial<User> & { id: string }): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .upsert({ ...user, updated_at: new Date().toISOString() }, { onConflict: 'id' })
    .select()
    .maybeSingle();
  if (error) { console.error('upsertUser error:', error); return null; }
  return data;
}

// ─── Meals ─────────────────────────────────────────────────────────────────────

export async function insertMeal(meal: {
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
}): Promise<void> {
  const { error } = await supabase.from('meals').insert(meal);
  if (error) console.error('insertMeal error:', error);
}

export async function getMealsByUser(userId: string, limit = 50): Promise<Meal[]> {
  const { data, error } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', userId)
    .order('logged_at', { ascending: false })
    .limit(limit);
  if (error) { console.error('getMealsByUser error:', error); return []; }
  return Array.isArray(data) ? data : [];
}

export async function getMealsLastNDays(userId: string, days: number): Promise<Meal[]> {
  const since = new Date();
  since.setDate(since.getDate() - days);
  const { data, error } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', userId)
    .gte('logged_at', since.toISOString())
    .order('logged_at', { ascending: true })
    .limit(200);
  if (error) { console.error('getMealsLastNDays error:', error); return []; }
  return Array.isArray(data) ? data : [];
}

export async function deleteMeal(mealId: string): Promise<void> {
  const { error } = await supabase.from('meals').delete().eq('id', mealId);
  if (error) console.error('deleteMeal error:', error);
}

// ─── Weekly Reports ────────────────────────────────────────────────────────────

export async function getWeeklyReports(userId: string, limit = 8): Promise<WeeklyReport[]> {
  const { data, error } = await supabase
    .from('weekly_reports')
    .select('*')
    .eq('user_id', userId)
    .order('week_start', { ascending: false })
    .limit(limit);
  if (error) { console.error('getWeeklyReports error:', error); return []; }
  return Array.isArray(data) ? data : [];
}

export async function upsertWeeklyReport(report: {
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
}): Promise<void> {
  const { error } = await supabase
    .from('weekly_reports')
    .upsert(report, { onConflict: 'user_id,week_start' });
  if (error) console.error('upsertWeeklyReport error:', error);
}

// ─── AI Chatbot ────────────────────────────────────────────────────────────────

export async function sendChatMessage(
  message: string,
  history: Array<{ role: string; content: string }>
): Promise<string> {
  const { data, error } = await supabase.functions.invoke('nutri-chatbot', {
    body: { message, history },
    method: 'POST',
  });
  if (error) {
    const msg = await error?.context?.text?.();
    console.error('sendChatMessage error:', msg || error?.message);
    return 'Sorry, I encountered an error. Please try again.';
  }
  return (data as { reply: string })?.reply ?? 'No response received.';
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function buildDefaultUser(id: string): Partial<User> & { id: string } {
  return {
    id,
    name: 'Guest User',
    age: 20,
    gender: 'male',
    height_cm: 170,
    weight_kg: 65,
    activity_level: 'moderate' as ActivityLevel,
    bmi: null,
    calorie_goal: 2000,
    protein_goal: 70,
  };
}

// Build daily nutrition aggregates from meals for the last 7 days
export function aggregateDailyNutrition(meals: Meal[]) {
  const dayMap = new Map<string, { calories: number; protein: number; fat: number; iron: number; calcium: number; day: string }>();

  meals.forEach(meal => {
    const date = meal.logged_at.split('T')[0];
    const dayLabel = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
    if (!dayMap.has(date)) {
      dayMap.set(date, { calories: 0, protein: 0, fat: 0, iron: 0, calcium: 0, day: dayLabel });
    }
    const entry = dayMap.get(date)!;
    entry.calories += meal.calories;
    entry.protein += meal.protein;
    entry.fat += meal.fat;
    entry.iron += meal.iron;
    entry.calcium += meal.calcium;
  });

  return Array.from(dayMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, v]) => ({
      date,
      day: v.day,
      calories: parseFloat(v.calories.toFixed(1)),
      protein: parseFloat(v.protein.toFixed(1)),
      fat: parseFloat(v.fat.toFixed(1)),
      iron: parseFloat(v.iron.toFixed(2)),
      calcium: parseFloat(v.calcium.toFixed(1)),
    }));
}
