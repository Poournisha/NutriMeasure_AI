import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { BarChart3, CheckCircle, Save, Trash2, PlusCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import AppLayout from '@/components/layouts/AppLayout';
import { NUTRITION_DATABASE, DAILY_RECOMMENDED } from '@/lib/nutritionData';
import { insertMeal, getMealsByUser } from '@/api/api';
import { getOrCreateUserId } from '@/lib/userStore';
import type { NutritionResult, MealType, Meal } from '@/types/types';
import { cn } from '@/lib/utils';

const NUTRIENT_CONFIG = [
  { key: 'calories', label: 'Calories', unit: 'kcal', color: 'bg-chart-1', rec: DAILY_RECOMMENDED.calories },
  { key: 'protein', label: 'Protein', unit: 'g', color: 'bg-chart-2', rec: DAILY_RECOMMENDED.protein },
  { key: 'carbs', label: 'Carbohydrates', unit: 'g', color: 'bg-chart-3', rec: DAILY_RECOMMENDED.carbs },
  { key: 'fat', label: 'Fat', unit: 'g', color: 'bg-chart-4', rec: DAILY_RECOMMENDED.fat },
  { key: 'iron', label: 'Iron', unit: 'mg', color: 'bg-chart-5', rec: DAILY_RECOMMENDED.iron },
  { key: 'calcium', label: 'Calcium', unit: 'mg', color: 'bg-primary', rec: DAILY_RECOMMENDED.calcium },
] as const;

function NutrientBar({ value, max, colorClass }: { value: number; max: number; colorClass: string }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full bg-muted h-2 overflow-hidden">
      <div className={cn('h-full transition-all', colorClass, 'animate-fill-bar')} style={{ width: `${pct}%` }} />
    </div>
  );
}

export default function AnalysisPage() {
  const location = useLocation();
  const passedResults: NutritionResult[] = location.state?.nutritionResults ?? [];
  const [results, setResults] = useState<NutritionResult[]>(passedResults);
  const [mealType, setMealType] = useState<MealType>('lunch');
  const [saving, setSaving] = useState(false);
  const [recentMeals, setRecentMeals] = useState<Meal[]>([]);
  const [addFood, setAddFood] = useState('');

  useEffect(() => {
    const uid = getOrCreateUserId();
    getMealsByUser(uid, 20).then(setRecentMeals);
  }, []);

  const totals = results.reduce(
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

  const handleSave = async () => {
    if (!results.length) { toast.error('No food items to log.'); return; }
    setSaving(true);
    const uid = getOrCreateUserId();
    try {
      await Promise.all(
        results.map(r =>
          insertMeal({
            user_id: uid,
            food_name: r.food,
            portion_size: r.portionSize,
            calories: r.calories,
            protein: r.protein,
            carbs: r.carbs,
            fat: r.fat,
            iron: r.iron,
            calcium: r.calcium,
            meal_type: mealType,
          })
        )
      );
      toast.success(`${results.length} food item(s) logged to ${mealType}!`);
      const updated = await getMealsByUser(uid, 20);
      setRecentMeals(updated);
    } finally {
      setSaving(false);
    }
  };

  const handleAddFood = () => {
    if (!addFood) return;
    const entry = NUTRITION_DATABASE.find(e => e.food === addFood);
    if (!entry) return;
    const m = entry.portionMultiplier;
    setResults(prev => [
      ...prev,
      {
        food: entry.food,
        portionSize: entry.defaultPortion,
        calories: parseFloat((entry.calories * m).toFixed(1)),
        protein: parseFloat((entry.protein * m).toFixed(1)),
        carbs: parseFloat((entry.carbs * m).toFixed(1)),
        fat: parseFloat((entry.fat * m).toFixed(1)),
        iron: parseFloat((entry.iron * m).toFixed(2)),
        calcium: parseFloat((entry.calcium * m).toFixed(1)),
      },
    ]);
    setAddFood('');
  };

  const removeFood = (idx: number) => setResults(prev => prev.filter((_, i) => i !== idx));

  return (
    <AppLayout>
      <div className="px-4 md:px-8 py-8 max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="border-b border-border pb-4">
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h1 className="text-lg font-semibold text-foreground">Nutrition Analysis</h1>

          </div>
          <p className="text-muted-foreground text-sm">Complete macro & micronutrient breakdown from detected foods. Log meals to your daily tracker.</p>
        </div>

        {results.length === 0 ? (
          <div className="border border-border bg-card p-8 flex flex-col items-center gap-4">
            <AlertCircle className="w-10 h-10 text-muted-foreground" />
            <p className="text-foreground font-medium">No food items detected yet</p>
            <p className="text-muted-foreground text-sm">Go to the Upload page to analyze a food image, or add foods manually below.</p>
            <Button asChild variant="outline" className="rounded-none">
              <Link to="/upload">Upload Food Image</Link>
            </Button>
          </div>
        ) : null}

        {/* Add Food Manually */}
        <div className="border border-border bg-card p-4">
          <p className="text-sm font-medium text-foreground mb-3">Add Food Manually</p>
          <div className="flex gap-2">
            <Select value={addFood} onValueChange={setAddFood}>
              <SelectTrigger className="flex-1 rounded-none">
                <SelectValue placeholder="Select a food item..." />
              </SelectTrigger>
              <SelectContent>
                {NUTRITION_DATABASE.map(e => (
                  <SelectItem key={e.food} value={e.food}>{e.food} — {e.defaultPortion}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={handleAddFood} disabled={!addFood} className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90">
              <PlusCircle className="w-4 h-4 mr-1" /> Add
            </Button>
          </div>
        </div>

        {results.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: per-food breakdown */}
            <div className="space-y-4">
              <div className="border border-border bg-card divide-y divide-border">
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Food Breakdown</span>
                  <Badge className="font-mono text-xs">{results.length} items</Badge>
                </div>
                {results.map((r, i) => (
                  <div key={`${r.food}-${i}`} className="px-4 py-3 flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium text-foreground truncate">{r.food}</p>
                        <span className="text-xs text-muted-foreground font-mono shrink-0">{r.portionSize}</span>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                        {[
                          { label: 'Cal', value: r.calories, unit: '' },
                          { label: 'Pro', value: r.protein, unit: 'g' },
                          { label: 'Carb', value: r.carbs, unit: 'g' },
                          { label: 'Fat', value: r.fat, unit: 'g' },
                        ].map(n => (
                          <span key={n.label} className="font-mono text-xs text-muted-foreground">
                            {n.label}: <span className="text-foreground">{n.value.toFixed(1)}{n.unit}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                    <button onClick={() => removeFood(i)} className="text-muted-foreground hover:text-destructive shrink-0 mt-0.5">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Meal type + log */}
              <div className="border border-border bg-card p-4 flex flex-col gap-3">
                <p className="text-sm font-medium text-foreground">Log This Meal</p>
                <Select value={mealType} onValueChange={v => setMealType(v as MealType)}>
                  <SelectTrigger className="rounded-none">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="breakfast">Breakfast</SelectItem>
                    <SelectItem value="lunch">Lunch</SelectItem>
                    <SelectItem value="dinner">Dinner</SelectItem>
                    <SelectItem value="snack">Snack</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleSave} disabled={saving} className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90">
                  {saving ? <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                  Save to Daily Log
                </Button>
              </div>
            </div>

            {/* Right: totals + nutrient bars */}
            <div className="space-y-4">
              {/* Total macros highlight */}
              <div className="border border-border bg-card p-4">
                <p className="text-sm font-medium text-foreground mb-4">Meal Totals</p>
                <div className="grid grid-cols-2 gap-px bg-border border border-border">
                  {[
                    { label: 'Calories', val: `${totals.calories.toFixed(0)} kcal` },
                    { label: 'Protein', val: `${totals.protein.toFixed(1)} g` },
                    { label: 'Carbs', val: `${totals.carbs.toFixed(1)} g` },
                    { label: 'Fat', val: `${totals.fat.toFixed(1)} g` },
                    { label: 'Iron', val: `${totals.iron.toFixed(2)} mg` },
                    { label: 'Calcium', val: `${totals.calcium.toFixed(1)} mg` },
                  ].map(m => (
                    <div key={m.label} className="bg-card px-3 py-3 text-center">
                      <p className="font-mono font-bold text-primary text-base animate-count-up">{m.val}</p>
                      <p className="text-xs text-muted-foreground">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nutrient bars vs DRI */}
              <div className="border border-border bg-card p-4">
                <p className="text-sm font-medium text-foreground mb-4">vs. Daily Recommended Intake</p>
                <div className="space-y-3">
                  {NUTRIENT_CONFIG.map(n => {
                    const val = totals[n.key];
                    const pct = Math.round((val / n.rec.max) * 100);
                    return (
                      <div key={n.key}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-foreground">{n.label}</span>
                          <span className="font-mono text-xs text-muted-foreground">
                            {val.toFixed(n.unit === 'mg' ? 1 : 0)}{n.unit} / {n.rec.max}{n.unit}
                            <span className={cn('ml-1', pct > 100 ? 'text-destructive' : pct >= 70 ? 'text-success' : 'text-warning')}>
                              ({pct}%)
                            </span>
                          </span>
                        </div>
                        <NutrientBar value={val} max={n.rec.max} colorClass={n.color} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent meal log */}
        {recentMeals.length > 0 && (
          <div className="border border-border bg-card">
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span className="text-sm font-medium text-foreground">Recent Meals (Last 20)</span>
              </div>
              <Badge variant="outline" className="font-mono text-xs">{recentMeals.length} logged</Badge>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    {['Food', 'Portion', 'Type', 'Cal', 'Protein', 'Date'].map(h => (
                      <th key={h} className="text-left px-4 py-2 text-xs font-medium text-muted-foreground whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentMeals.map(m => (
                    <tr key={m.id} className="hover:bg-accent">
                      <td className="px-4 py-2 text-sm text-foreground whitespace-nowrap">{m.food_name}</td>
                      <td className="px-4 py-2 text-xs text-muted-foreground font-mono whitespace-nowrap">{m.portion_size}</td>
                      <td className="px-4 py-2 whitespace-nowrap"><Badge variant="outline" className="font-mono text-xs capitalize">{m.meal_type}</Badge></td>
                      <td className="px-4 py-2 font-mono text-xs text-foreground whitespace-nowrap">{m.calories.toFixed(0)}</td>
                      <td className="px-4 py-2 font-mono text-xs text-foreground whitespace-nowrap">{m.protein.toFixed(1)}g</td>
                      <td className="px-4 py-2 font-mono text-xs text-muted-foreground whitespace-nowrap">{new Date(m.logged_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
