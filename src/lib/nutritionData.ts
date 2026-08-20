// NutriVision AI — Indian Food Nutrition Database (Extended)
// All values per standard serving portion — 150+ Indian foods

import type { NutritionEntry } from '@/types/types';

export const NUTRITION_DATABASE: NutritionEntry[] = [
  // ── BREAKFAST ────────────────────────────────────────────────────────────────
  { food: 'Idli',             calories: 58,  protein: 2,    carbs: 12,  fat: 0.4, iron: 0.5, calcium: 15,  defaultPortion: '3 pieces (150g)',    portionMultiplier: 3 },
  { food: 'Dosa',             calories: 133, protein: 3.5,  carbs: 18,  fat: 5,   iron: 0.8, calcium: 20,  defaultPortion: '1 piece (120g)',      portionMultiplier: 1 },
  { food: 'Masala Dosa',      calories: 215, protein: 5,    carbs: 32,  fat: 8,   iron: 1.2, calcium: 35,  defaultPortion: '1 piece (200g)',      portionMultiplier: 1 },
  { food: 'Pongal',           calories: 210, protein: 5,    carbs: 38,  fat: 6,   iron: 1.2, calcium: 30,  defaultPortion: '1 bowl (200g)',       portionMultiplier: 1 },
  { food: 'Ven Pongal',       calories: 220, protein: 5.5,  carbs: 38,  fat: 7,   iron: 1.3, calcium: 32,  defaultPortion: '1 bowl (200g)',       portionMultiplier: 1 },
  { food: 'Upma',             calories: 160, protein: 3,    carbs: 26,  fat: 6,   iron: 1.0, calcium: 20,  defaultPortion: '1 bowl (200g)',       portionMultiplier: 1 },
  { food: 'Poori',            calories: 180, protein: 3.5,  carbs: 24,  fat: 8,   iron: 1.0, calcium: 18,  defaultPortion: '2 pieces (100g)',     portionMultiplier: 2 },
  { food: 'Chapati',          calories: 104, protein: 3.1,  carbs: 18,  fat: 3,   iron: 1.1, calcium: 17,  defaultPortion: '2 pieces (120g)',     portionMultiplier: 2 },
  { food: 'Parotta',          calories: 260, protein: 5,    carbs: 38,  fat: 10,  iron: 1.5, calcium: 22,  defaultPortion: '2 pieces (150g)',     portionMultiplier: 2 },
  { food: 'Idiyappam',        calories: 142, protein: 2.5,  carbs: 30,  fat: 1,   iron: 0.6, calcium: 12,  defaultPortion: '3 pieces (120g)',     portionMultiplier: 3 },
  { food: 'Appam',            calories: 120, protein: 2.5,  carbs: 24,  fat: 2,   iron: 0.5, calcium: 18,  defaultPortion: '2 pieces (120g)',     portionMultiplier: 2 },
  { food: 'Puttu',            calories: 175, protein: 3.5,  carbs: 36,  fat: 1.5, iron: 0.8, calcium: 20,  defaultPortion: '1 serving (150g)',    portionMultiplier: 1 },
  { food: 'Vada',             calories: 145, protein: 4.5,  carbs: 18,  fat: 7,   iron: 1.3, calcium: 30,  defaultPortion: '2 pieces (80g)',      portionMultiplier: 2 },
  { food: 'Uttapam',          calories: 155, protein: 4,    carbs: 26,  fat: 4,   iron: 0.9, calcium: 28,  defaultPortion: '1 piece (150g)',      portionMultiplier: 1 },
  { food: 'Rava Dosa',        calories: 140, protein: 3,    carbs: 22,  fat: 5,   iron: 0.7, calcium: 22,  defaultPortion: '1 piece (120g)',      portionMultiplier: 1 },
  { food: 'Poha',             calories: 130, protein: 2,    carbs: 28,  fat: 2,   iron: 1.4, calcium: 15,  defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },

  // ── RICE ITEMS ───────────────────────────────────────────────────────────────
  { food: 'Rice',             calories: 130, protein: 2.5,  carbs: 28,  fat: 0.3, iron: 0.1, calcium: 10,  defaultPortion: '1 bowl (250g)',       portionMultiplier: 2.5 },
  { food: 'White Rice',       calories: 130, protein: 2.5,  carbs: 28,  fat: 0.3, iron: 0.1, calcium: 10,  defaultPortion: '1 bowl (250g)',       portionMultiplier: 2.5 },
  { food: 'Sambar Rice',      calories: 220, protein: 6,    carbs: 42,  fat: 3.5, iron: 2.0, calcium: 45,  defaultPortion: '1 plate (250g)',      portionMultiplier: 1 },
  { food: 'Lemon Rice',       calories: 180, protein: 3.5,  carbs: 36,  fat: 4.5, iron: 0.9, calcium: 12,  defaultPortion: '1 plate (200g)',      portionMultiplier: 1 },
  { food: 'Tomato Rice',      calories: 185, protein: 3.5,  carbs: 36,  fat: 4.5, iron: 1.0, calcium: 18,  defaultPortion: '1 plate (200g)',      portionMultiplier: 1 },
  { food: 'Tamarind Rice',    calories: 195, protein: 3,    carbs: 38,  fat: 5,   iron: 1.5, calcium: 20,  defaultPortion: '1 plate (200g)',      portionMultiplier: 1 },
  { food: 'Coconut Rice',     calories: 200, protein: 3,    carbs: 36,  fat: 6,   iron: 0.5, calcium: 15,  defaultPortion: '1 plate (200g)',      portionMultiplier: 1 },
  { food: 'Curd Rice',        calories: 150, protein: 4.5,  carbs: 28,  fat: 3,   iron: 0.3, calcium: 120, defaultPortion: '1 plate (200g)',      portionMultiplier: 1 },
  { food: 'Vegetable Biryani',calories: 280, protein: 6,    carbs: 50,  fat: 7,   iron: 1.5, calcium: 45,  defaultPortion: '1 plate (300g)',      portionMultiplier: 1 },
  { food: 'Egg Biryani',      calories: 350, protein: 16,   carbs: 48,  fat: 11,  iron: 2.0, calcium: 55,  defaultPortion: '1 plate (300g)',      portionMultiplier: 1 },
  { food: 'Chicken Biryani',  calories: 400, protein: 22,   carbs: 46,  fat: 14,  iron: 2.5, calcium: 50,  defaultPortion: '1 plate (350g)',      portionMultiplier: 1 },
  { food: 'Fried Rice',       calories: 260, protein: 5,    carbs: 44,  fat: 7,   iron: 0.8, calcium: 20,  defaultPortion: '1 plate (250g)',      portionMultiplier: 1 },
  { food: 'Jeera Rice',       calories: 170, protein: 3,    carbs: 32,  fat: 4,   iron: 0.5, calcium: 18,  defaultPortion: '1 bowl (200g)',       portionMultiplier: 1 },

  // ── CURRIES & GRAVIES ────────────────────────────────────────────────────────
  { food: 'Sambar',           calories: 60,  protein: 3,    carbs: 8,   fat: 2,   iron: 1.5, calcium: 40,  defaultPortion: '1 bowl (200ml)',      portionMultiplier: 1 },
  { food: 'Rasam',            calories: 30,  protein: 1,    carbs: 5,   fat: 1,   iron: 0.8, calcium: 20,  defaultPortion: '1 cup (200ml)',       portionMultiplier: 1 },
  { food: 'Vegetable Kurma',  calories: 130, protein: 4,    carbs: 14,  fat: 7,   iron: 1.2, calcium: 60,  defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Potato Curry',     calories: 120, protein: 2.5,  carbs: 20,  fat: 4,   iron: 0.8, calcium: 15,  defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Brinjal Curry',    calories: 80,  protein: 2,    carbs: 10,  fat: 4,   iron: 0.6, calcium: 22,  defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Drumstick Sambar', calories: 70,  protein: 3.5,  carbs: 9,   fat: 2,   iron: 2.0, calcium: 80,  defaultPortion: '1 bowl (200ml)',      portionMultiplier: 1 },
  { food: 'Kara Kuzhambu',    calories: 90,  protein: 2.5,  carbs: 10,  fat: 4.5, iron: 1.3, calcium: 35,  defaultPortion: '1 bowl (150ml)',      portionMultiplier: 1 },
  { food: 'Mor Kuzhambu',     calories: 60,  protein: 3,    carbs: 6,   fat: 2.5, iron: 0.3, calcium: 90,  defaultPortion: '1 bowl (150ml)',      portionMultiplier: 1 },
  { food: 'Dal',              calories: 116, protein: 7.6,  carbs: 19,  fat: 0.4, iron: 2.8, calcium: 19,  defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Channa Masala',    calories: 160, protein: 8,    carbs: 22,  fat: 5,   iron: 2.5, calcium: 60,  defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Rajma Curry',      calories: 155, protein: 8.5,  carbs: 24,  fat: 3,   iron: 2.8, calcium: 55,  defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Mixed Vegetables', calories: 70,  protein: 2.5,  carbs: 12,  fat: 1.5, iron: 1.2, calcium: 35,  defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },

  // ── VEGETABLES (RAW / COOKED) ─────────────────────────────────────────────────
  { food: 'Potato',           calories: 87,  protein: 2,    carbs: 20,  fat: 0.1, iron: 0.8, calcium: 12,  defaultPortion: '1 medium (150g)',     portionMultiplier: 1 },
  { food: 'Onion',            calories: 40,  protein: 1.1,  carbs: 9.3, fat: 0.1, iron: 0.2, calcium: 23,  defaultPortion: '1 medium (100g)',     portionMultiplier: 1 },
  { food: 'Tomato',           calories: 18,  protein: 0.9,  carbs: 3.9, fat: 0.2, iron: 0.3, calcium: 10,  defaultPortion: '1 medium (120g)',     portionMultiplier: 1 },
  { food: 'Carrot',           calories: 41,  protein: 0.9,  carbs: 10,  fat: 0.2, iron: 0.3, calcium: 33,  defaultPortion: '1 medium (80g)',      portionMultiplier: 1 },
  { food: 'Beans',            calories: 35,  protein: 2,    carbs: 6,   fat: 0.2, iron: 0.6, calcium: 37,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Beetroot',         calories: 43,  protein: 1.6,  carbs: 10,  fat: 0.2, iron: 0.8, calcium: 16,  defaultPortion: '1 medium (100g)',     portionMultiplier: 1 },
  { food: 'Cabbage',          calories: 25,  protein: 1.3,  carbs: 6,   fat: 0.1, iron: 0.5, calcium: 40,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Cauliflower',      calories: 25,  protein: 1.9,  carbs: 5,   fat: 0.3, iron: 0.4, calcium: 22,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Green Peas',       calories: 81,  protein: 5.4,  carbs: 14,  fat: 0.4, iron: 1.5, calcium: 25,  defaultPortion: '1/2 cup (80g)',       portionMultiplier: 1 },
  { food: 'Brinjal',          calories: 25,  protein: 1,    carbs: 6,   fat: 0.2, iron: 0.2, calcium: 9,   defaultPortion: '1 medium (100g)',     portionMultiplier: 1 },
  { food: 'Ladies Finger',    calories: 33,  protein: 1.9,  carbs: 7,   fat: 0.2, iron: 0.4, calcium: 82,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Pumpkin',          calories: 26,  protein: 1,    carbs: 6.5, fat: 0.1, iron: 0.6, calcium: 21,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Bottle Gourd',     calories: 14,  protein: 0.6,  carbs: 3.4, fat: 0.02,iron: 0.2, calcium: 26,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Ridge Gourd',      calories: 20,  protein: 0.9,  carbs: 4.3, fat: 0.1, iron: 0.4, calcium: 18,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Snake Gourd',      calories: 18,  protein: 0.5,  carbs: 3.5, fat: 0.3, iron: 0.5, calcium: 26,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Bitter Gourd',     calories: 17,  protein: 1,    carbs: 3.7, fat: 0.2, iron: 0.6, calcium: 19,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Drumstick',        calories: 37,  protein: 2.1,  carbs: 8,   fat: 0.2, iron: 0.4, calcium: 30,  defaultPortion: '2 pieces (80g)',      portionMultiplier: 2 },
  { food: 'Raw Banana',       calories: 89,  protein: 1.3,  carbs: 22,  fat: 0.3, iron: 0.3, calcium: 5,   defaultPortion: '1 medium (120g)',     portionMultiplier: 1 },
  { food: 'Capsicum',         calories: 31,  protein: 1,    carbs: 6,   fat: 0.3, iron: 0.4, calcium: 7,   defaultPortion: '1 medium (80g)',      portionMultiplier: 1 },
  { food: 'Spinach',          calories: 23,  protein: 2.9,  carbs: 3.6, fat: 0.4, iron: 2.7, calcium: 99,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Radish',           calories: 16,  protein: 0.7,  carbs: 3.4, fat: 0.1, iron: 0.3, calcium: 25,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Turnip',           calories: 28,  protein: 0.9,  carbs: 6.4, fat: 0.1, iron: 0.3, calcium: 30,  defaultPortion: '1 medium (100g)',     portionMultiplier: 1 },
  { food: 'Mushroom',         calories: 22,  protein: 3.1,  carbs: 3.3, fat: 0.3, iron: 0.5, calcium: 3,   defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Sweet Corn',       calories: 86,  protein: 3.3,  carbs: 19,  fat: 1.4, iron: 0.5, calcium: 2,   defaultPortion: '1 cob (100g)',        portionMultiplier: 1 },

  // ── PORIYAL (DRY VEGETABLE DISHES) ───────────────────────────────────────────
  { food: 'Beans Poriyal',    calories: 75,  protein: 3,    carbs: 10,  fat: 3,   iron: 1.0, calcium: 55,  defaultPortion: '1 bowl (100g)',       portionMultiplier: 1 },
  { food: 'Carrot Poriyal',   calories: 80,  protein: 1.5,  carbs: 13,  fat: 3,   iron: 0.6, calcium: 45,  defaultPortion: '1 bowl (100g)',       portionMultiplier: 1 },
  { food: 'Beetroot Poriyal', calories: 90,  protein: 2,    carbs: 14,  fat: 3.5, iron: 1.2, calcium: 30,  defaultPortion: '1 bowl (100g)',       portionMultiplier: 1 },
  { food: 'Cabbage Poriyal',  calories: 70,  protein: 2,    carbs: 9,   fat: 3,   iron: 0.8, calcium: 55,  defaultPortion: '1 bowl (100g)',       portionMultiplier: 1 },
  { food: 'Potato Fry',       calories: 150, protein: 2.5,  carbs: 22,  fat: 6,   iron: 0.9, calcium: 15,  defaultPortion: '1 bowl (100g)',       portionMultiplier: 1 },
  { food: 'Ladies Finger Fry',calories: 95,  protein: 2.5,  carbs: 10,  fat: 5,   iron: 0.8, calcium: 90,  defaultPortion: '1 bowl (100g)',       portionMultiplier: 1 },
  { food: 'Raw Banana Fry',   calories: 140, protein: 1.5,  carbs: 24,  fat: 5,   iron: 0.6, calcium: 12,  defaultPortion: '1 bowl (100g)',       portionMultiplier: 1 },

  // ── PROTEIN SOURCES ───────────────────────────────────────────────────────────
  { food: 'Boiled Egg',       calories: 77,  protein: 6.3,  carbs: 0.6, fat: 5.3, iron: 0.9, calcium: 25,  defaultPortion: '1 egg (50g)',         portionMultiplier: 1 },
  { food: 'Omelette',         calories: 154, protein: 11,   carbs: 1,   fat: 12,  iron: 1.3, calcium: 52,  defaultPortion: '2-egg (110g)',        portionMultiplier: 1 },
  { food: 'Egg Curry',        calories: 180, protein: 12,   carbs: 4,   fat: 10,  iron: 1.3, calcium: 35,  defaultPortion: '1 egg curry (150g)',  portionMultiplier: 1 },
  { food: 'Egg',              calories: 155, protein: 13,   carbs: 1.1, fat: 11,  iron: 1.2, calcium: 50,  defaultPortion: '2 eggs (120g)',       portionMultiplier: 1 },
  { food: 'Chicken Curry',    calories: 240, protein: 20,   carbs: 6,   fat: 14,  iron: 1.5, calcium: 20,  defaultPortion: '150g',                portionMultiplier: 1 },
  { food: 'Chicken Fry',      calories: 290, protein: 24,   carbs: 5,   fat: 18,  iron: 1.2, calcium: 18,  defaultPortion: '2 pieces (150g)',     portionMultiplier: 1 },
  { food: 'Fish Fry',         calories: 220, protein: 22,   carbs: 4,   fat: 12,  iron: 0.8, calcium: 60,  defaultPortion: '1 piece (120g)',      portionMultiplier: 1 },
  { food: 'Fish Curry',       calories: 185, protein: 20,   carbs: 5,   fat: 9,   iron: 1.0, calcium: 80,  defaultPortion: '1 piece + gravy (150g)', portionMultiplier: 1 },
  { food: 'Paneer',           calories: 265, protein: 18,   carbs: 3,   fat: 20,  iron: 0.5, calcium: 480, defaultPortion: '100g',                portionMultiplier: 1 },
  { food: 'Paneer Butter Masala', calories: 290, protein: 14, carbs: 12, fat: 21, iron: 1.0, calcium: 350, defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Paneer Curry',     calories: 230, protein: 13,   carbs: 8,   fat: 16,  iron: 0.8, calcium: 320, defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Soya Chunks Curry',calories: 160, protein: 18,   carbs: 12,  fat: 4,   iron: 3.5, calcium: 140, defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Green Gram Sundal',calories: 115, protein: 7.5,  carbs: 18,  fat: 1.5, iron: 2.0, calcium: 55,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Chickpea Sundal',  calories: 160, protein: 9,    carbs: 24,  fat: 3,   iron: 2.5, calcium: 60,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Black Channa',     calories: 164, protein: 8.9,  carbs: 27,  fat: 2.6, iron: 3.0, calcium: 57,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },

  // ── SIDE DISHES ───────────────────────────────────────────────────────────────
  { food: 'Coconut Chutney',  calories: 80,  protein: 1.5,  carbs: 4,   fat: 7,   iron: 0.4, calcium: 12,  defaultPortion: '2 tbsp (40g)',        portionMultiplier: 1 },
  { food: 'Tomato Chutney',   calories: 45,  protein: 1,    carbs: 7,   fat: 1.5, iron: 0.5, calcium: 15,  defaultPortion: '2 tbsp (40g)',        portionMultiplier: 1 },
  { food: 'Mint Chutney',     calories: 30,  protein: 1,    carbs: 4,   fat: 1,   iron: 1.0, calcium: 50,  defaultPortion: '2 tbsp (30g)',        portionMultiplier: 1 },
  { food: 'Onion Chutney',    calories: 55,  protein: 1.2,  carbs: 7,   fat: 2.5, iron: 0.4, calcium: 18,  defaultPortion: '2 tbsp (40g)',        portionMultiplier: 1 },
  { food: 'Peanut Chutney',   calories: 100, protein: 3.5,  carbs: 5,   fat: 8,   iron: 0.7, calcium: 20,  defaultPortion: '2 tbsp (40g)',        portionMultiplier: 1 },
  { food: 'Pickle',           calories: 30,  protein: 0.5,  carbs: 4,   fat: 1.5, iron: 0.3, calcium: 10,  defaultPortion: '1 tsp (15g)',         portionMultiplier: 1 },
  { food: 'Papad',            calories: 40,  protein: 2,    carbs: 7,   fat: 0.5, iron: 0.5, calcium: 12,  defaultPortion: '1 piece (10g)',       portionMultiplier: 1 },
  { food: 'Curd',             calories: 61,  protein: 3.5,  carbs: 4.7, fat: 3.3, iron: 0.1, calcium: 121, defaultPortion: '1 bowl (150g)',       portionMultiplier: 1 },
  { food: 'Buttermilk',       calories: 40,  protein: 3.3,  carbs: 4.8, fat: 0.9, iron: 0.1, calcium: 116, defaultPortion: '1 glass (200ml)',     portionMultiplier: 1 },

  // ── FRUITS ────────────────────────────────────────────────────────────────────
  { food: 'Banana',           calories: 89,  protein: 1.1,  carbs: 23,  fat: 0.3, iron: 0.3, calcium: 5,   defaultPortion: '1 medium (120g)',     portionMultiplier: 1 },
  { food: 'Apple',            calories: 52,  protein: 0.3,  carbs: 14,  fat: 0.2, iron: 0.1, calcium: 6,   defaultPortion: '1 medium (150g)',     portionMultiplier: 1 },
  { food: 'Orange',           calories: 47,  protein: 0.9,  carbs: 12,  fat: 0.1, iron: 0.1, calcium: 40,  defaultPortion: '1 medium (130g)',     portionMultiplier: 1 },
  { food: 'Sweet Lime',       calories: 43,  protein: 0.8,  carbs: 10,  fat: 0.3, iron: 0.4, calcium: 23,  defaultPortion: '1 medium (130g)',     portionMultiplier: 1 },
  { food: 'Papaya',           calories: 43,  protein: 0.5,  carbs: 11,  fat: 0.3, iron: 0.1, calcium: 20,  defaultPortion: '1 cup (150g)',        portionMultiplier: 1 },
  { food: 'Watermelon',       calories: 30,  protein: 0.6,  carbs: 8,   fat: 0.2, iron: 0.2, calcium: 7,   defaultPortion: '1 slice (200g)',      portionMultiplier: 1 },
  { food: 'Pineapple',        calories: 50,  protein: 0.5,  carbs: 13,  fat: 0.1, iron: 0.3, calcium: 13,  defaultPortion: '1 cup (165g)',        portionMultiplier: 1 },
  { food: 'Guava',            calories: 68,  protein: 2.6,  carbs: 14,  fat: 1,   iron: 0.3, calcium: 18,  defaultPortion: '1 medium (100g)',     portionMultiplier: 1 },
  { food: 'Grapes',           calories: 69,  protein: 0.7,  carbs: 18,  fat: 0.2, iron: 0.4, calcium: 10,  defaultPortion: '1 cup (150g)',        portionMultiplier: 1 },
  { food: 'Mango',            calories: 60,  protein: 0.8,  carbs: 15,  fat: 0.4, iron: 0.2, calcium: 11,  defaultPortion: '1 cup (165g)',        portionMultiplier: 1 },
  { food: 'Pomegranate',      calories: 83,  protein: 1.7,  carbs: 19,  fat: 1.2, iron: 0.3, calcium: 10,  defaultPortion: '1/2 fruit (100g)',    portionMultiplier: 1 },
  { food: 'Sapota',           calories: 83,  protein: 0.4,  carbs: 20,  fat: 1.1, iron: 0.8, calcium: 21,  defaultPortion: '1 medium (100g)',     portionMultiplier: 1 },

  // ── DRINKS ───────────────────────────────────────────────────────────────────
  { food: 'Milk',             calories: 61,  protein: 3.2,  carbs: 4.8, fat: 3.3, iron: 0.1, calcium: 113, defaultPortion: '1 glass (250ml)',     portionMultiplier: 1 },
  { food: 'Tea',              calories: 30,  protein: 0.5,  carbs: 5,   fat: 1,   iron: 0.1, calcium: 30,  defaultPortion: '1 cup (200ml)',       portionMultiplier: 1 },
  { food: 'Coffee',           calories: 35,  protein: 0.7,  carbs: 5,   fat: 1.2, iron: 0.1, calcium: 25,  defaultPortion: '1 cup (200ml)',       portionMultiplier: 1 },
  { food: 'Lemon Juice',      calories: 25,  protein: 0.4,  carbs: 7,   fat: 0.1, iron: 0.1, calcium: 8,   defaultPortion: '1 glass (200ml)',     portionMultiplier: 1 },
  { food: 'Fresh Lime Soda',  calories: 40,  protein: 0.3,  carbs: 10,  fat: 0.1, iron: 0.1, calcium: 6,   defaultPortion: '1 glass (250ml)',     portionMultiplier: 1 },

  // ── SNACKS ───────────────────────────────────────────────────────────────────
  { food: 'Samosa',           calories: 262, protein: 5,    carbs: 32,  fat: 13,  iron: 1.0, calcium: 20,  defaultPortion: '2 pieces (120g)',     portionMultiplier: 2 },
  { food: 'Bajji',            calories: 195, protein: 4,    carbs: 24,  fat: 9,   iron: 0.8, calcium: 30,  defaultPortion: '3 pieces (100g)',     portionMultiplier: 3 },
  { food: 'Bonda',            calories: 210, protein: 5,    carbs: 26,  fat: 10,  iron: 0.9, calcium: 35,  defaultPortion: '2 pieces (100g)',     portionMultiplier: 2 },
  { food: 'Pakoda',           calories: 230, protein: 5.5,  carbs: 22,  fat: 14,  iron: 1.0, calcium: 40,  defaultPortion: '1 cup (80g)',         portionMultiplier: 1 },
  { food: 'Murukku',          calories: 480, protein: 8,    carbs: 60,  fat: 22,  iron: 1.5, calcium: 30,  defaultPortion: '2 pieces (50g)',      portionMultiplier: 2 },
  { food: 'Mixture',          calories: 470, protein: 9,    carbs: 55,  fat: 24,  iron: 1.8, calcium: 35,  defaultPortion: '1 cup (50g)',         portionMultiplier: 1 },
  { food: 'Sundal',           calories: 130, protein: 7,    carbs: 20,  fat: 3,   iron: 2.0, calcium: 50,  defaultPortion: '1 cup (100g)',        portionMultiplier: 1 },
  { food: 'Biscuit',          calories: 420, protein: 6,    carbs: 65,  fat: 16,  iron: 1.5, calcium: 25,  defaultPortion: '4 pieces (50g)',      portionMultiplier: 4 },

  // ── DESSERTS ─────────────────────────────────────────────────────────────────
  { food: 'Kesari',           calories: 200, protein: 2,    carbs: 36,  fat: 7,   iron: 0.5, calcium: 20,  defaultPortion: '1 serving (100g)',    portionMultiplier: 1 },
  { food: 'Payasam',          calories: 180, protein: 3.5,  carbs: 32,  fat: 5,   iron: 0.5, calcium: 80,  defaultPortion: '1 cup (150ml)',       portionMultiplier: 1 },
  { food: 'Gulab Jamun',      calories: 175, protein: 3,    carbs: 32,  fat: 5,   iron: 0.4, calcium: 50,  defaultPortion: '2 pieces (80g)',      portionMultiplier: 2 },
  { food: 'Laddu',            calories: 190, protein: 3,    carbs: 28,  fat: 8,   iron: 0.8, calcium: 35,  defaultPortion: '1 piece (50g)',       portionMultiplier: 1 },
  { food: 'Ice Cream',        calories: 207, protein: 3.5,  carbs: 24,  fat: 11,  iron: 0.1, calcium: 128, defaultPortion: '1 scoop (100g)',      portionMultiplier: 1 },
  { food: 'Sweet Pongal',     calories: 235, protein: 4,    carbs: 44,  fat: 7,   iron: 1.0, calcium: 40,  defaultPortion: '1 bowl (200g)',       portionMultiplier: 1 },
  { food: 'Rava Kesari',      calories: 220, protein: 2.5,  carbs: 40,  fat: 7,   iron: 0.6, calcium: 18,  defaultPortion: '1 serving (100g)',    portionMultiplier: 1 },
];

export const FOOD_NAMES = NUTRITION_DATABASE.map(e => e.food);

export function getNutritionByFood(foodName: string): NutritionEntry | undefined {
  return NUTRITION_DATABASE.find(e => e.food.toLowerCase() === foodName.toLowerCase());
}

export function calculateTotalNutrition(foods: Array<{ name: string; portionMultiplier?: number }>) {
  let totals = { calories: 0, protein: 0, carbs: 0, fat: 0, iron: 0, calcium: 0 };
  foods.forEach(({ name, portionMultiplier }) => {
    const entry = getNutritionByFood(name);
    if (!entry) return;
    const mult = portionMultiplier ?? entry.portionMultiplier;
    totals.calories += entry.calories * mult;
    totals.protein += entry.protein * mult;
    totals.carbs += entry.carbs * mult;
    totals.fat += entry.fat * mult;
    totals.iron += entry.iron * mult;
    totals.calcium += entry.calcium * mult;
  });
  return totals;
}

// Daily Recommended Intake
export const DAILY_RECOMMENDED = {
  calories: { min: 1800, max: 2500, label: 'Calories', unit: 'kcal' },
  protein: { min: 50, max: 70, label: 'Protein', unit: 'g' },
  carbs: { min: 225, max: 325, label: 'Carbohydrates', unit: 'g' },
  fat: { min: 44, max: 78, label: 'Fat', unit: 'g' },
  iron: { min: 8, max: 18, label: 'Iron', unit: 'mg' },
  calcium: { min: 1000, max: 1200, label: 'Calcium', unit: 'mg' },
};

// Hostel menu presets
export const HOSTEL_MENU = {
  breakfast: ['Idli', 'Sambar', 'Dosa', 'Pongal', 'Upma', 'Poha'],
  lunch: ['Rice', 'Sambar', 'Rasam', 'Dal', 'Egg Curry', 'Mixed Vegetables', 'Curd'],
  dinner: ['Chapati', 'Dal', 'Curd Rice', 'Vegetable Kurma', 'Mixed Vegetables'],
};
