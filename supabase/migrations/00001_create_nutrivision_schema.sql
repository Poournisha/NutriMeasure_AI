
-- Users table
CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Guest User',
  age integer NOT NULL DEFAULT 20,
  gender text NOT NULL DEFAULT 'male' CHECK (gender IN ('male', 'female', 'other')),
  height_cm numeric(5,2) NOT NULL DEFAULT 170,
  weight_kg numeric(5,2) NOT NULL DEFAULT 65,
  activity_level text NOT NULL DEFAULT 'moderate' CHECK (activity_level IN ('sedentary', 'light', 'moderate', 'active', 'very_active')),
  bmi numeric(5,2),
  calorie_goal integer DEFAULT 2000,
  protein_goal integer DEFAULT 70,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Meals table
CREATE TABLE meals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  food_name text NOT NULL,
  portion_size text NOT NULL,
  calories numeric(7,2) NOT NULL DEFAULT 0,
  protein numeric(6,2) NOT NULL DEFAULT 0,
  carbs numeric(6,2) NOT NULL DEFAULT 0,
  fat numeric(6,2) NOT NULL DEFAULT 0,
  iron numeric(6,2) NOT NULL DEFAULT 0,
  calcium numeric(7,2) NOT NULL DEFAULT 0,
  meal_type text NOT NULL DEFAULT 'lunch' CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
  logged_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Weekly reports table
CREATE TABLE weekly_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  week_start date NOT NULL,
  week_no integer NOT NULL,
  year integer NOT NULL,
  avg_calories numeric(7,2) NOT NULL DEFAULT 0,
  avg_protein numeric(6,2) NOT NULL DEFAULT 0,
  avg_fat numeric(6,2) NOT NULL DEFAULT 0,
  avg_iron numeric(6,2) NOT NULL DEFAULT 0,
  avg_calcium numeric(7,2) NOT NULL DEFAULT 0,
  total_meals integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, week_start)
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_reports ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users (open access - no auth)
CREATE POLICY "anon_select_users" ON users FOR SELECT TO anon USING (true);
CREATE POLICY "anon_insert_users" ON users FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_update_users" ON users FOR UPDATE TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_delete_users" ON users FOR DELETE TO anon USING (true);

-- RLS Policies for meals
CREATE POLICY "anon_select_meals" ON meals FOR SELECT TO anon USING (true);
CREATE POLICY "anon_insert_meals" ON meals FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_update_meals" ON meals FOR UPDATE TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_delete_meals" ON meals FOR DELETE TO anon USING (true);

-- RLS Policies for weekly_reports
CREATE POLICY "anon_select_weekly_reports" ON weekly_reports FOR SELECT TO anon USING (true);
CREATE POLICY "anon_insert_weekly_reports" ON weekly_reports FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_update_weekly_reports" ON weekly_reports FOR UPDATE TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_delete_weekly_reports" ON weekly_reports FOR DELETE TO anon USING (true);

-- Index for performance
CREATE INDEX idx_meals_user_id ON meals(user_id);
CREATE INDEX idx_meals_logged_at ON meals(logged_at);
CREATE INDEX idx_weekly_reports_user_id ON weekly_reports(user_id);
