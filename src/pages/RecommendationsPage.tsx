import React, { useState, useEffect } from 'react';
import { Lightbulb, AlertTriangle, Utensils, Dumbbell, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import AppLayout from '@/components/layouts/AppLayout';
import { getUser, getMealsLastNDays } from '@/api/api';
import { getOrCreateUserId } from '@/lib/userStore';
import { calculateBMIResult, BMI_STATUS_CLASS } from '@/lib/bmiCalculator';
import {
  getBMIRecommendations, getHostelMealPlan, detectDeficiencies, getGymRecommendations,
} from '@/lib/recommendations';
import type { BMIResult, DeficiencyAlert } from '@/types/types';
import { Link } from 'react-router-dom';

const SEVERITY_CLASS: Record<DeficiencyAlert['severity'], string> = {
  low: 'status-info',
  medium: 'status-warning',
  high: 'status-danger',
};
const SEVERITY_LABEL: Record<DeficiencyAlert['severity'], string> = {
  low: 'Low', medium: 'Medium', high: 'Critical',
};

export default function RecommendationsPage() {
  const userId = getOrCreateUserId();
  const [bmiResult, setBmiResult] = useState<BMIResult | null>(null);
  const [deficiencies, setDeficiencies] = useState<DeficiencyAlert[]>([]);
  const [weightKg, setWeightKg] = useState(65);
  const [activityLevel, setActivityLevel] = useState('moderate');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [user, meals] = await Promise.all([getUser(userId), getMealsLastNDays(userId, 1)]);
      if (user) {
        const result = calculateBMIResult(user.weight_kg, user.height_cm, user.age, user.gender, user.activity_level);
        setBmiResult(result);
        setWeightKg(user.weight_kg);
        setActivityLevel(user.activity_level);

        if (meals.length > 0) {
          const totals = meals.reduce(
            (acc, m) => ({ calories: acc.calories + m.calories, protein: acc.protein + m.protein, carbs: acc.carbs + m.carbs, fat: acc.fat + m.fat, iron: acc.iron + m.iron, calcium: acc.calcium + m.calcium }),
            { calories: 0, protein: 0, carbs: 0, fat: 0, iron: 0, calcium: 0 }
          );
          setDeficiencies(detectDeficiencies(totals, result.calorieGoal));
        }
      }
      setLoading(false);
    }
    load();
  }, [userId]);

  const recommendations = bmiResult ? getBMIRecommendations(bmiResult.category, activityLevel) : [];
  const hostelPlan = bmiResult ? getHostelMealPlan(bmiResult.category) : [];
  const gymRec = getGymRecommendations(weightKg);

  return (
    <AppLayout>
      <div className="px-4 md:px-8 py-8 max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="border-b border-border pb-4">
          <div className="flex items-center gap-2 mb-1">
            <Lightbulb className="w-5 h-5 text-primary" />
            <h1 className="text-lg font-semibold text-foreground">Personalized Recommendations</h1>

          </div>
          <p className="text-muted-foreground text-sm">BMI-based food recommendations, hostel meal planning, and nutrient deficiency detection.</p>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground text-sm p-8">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            Loading recommendations...
          </div>
        ) : !bmiResult ? (
          <div className="border border-border bg-card p-8 flex flex-col items-center gap-4 text-center">
            <AlertTriangle className="w-10 h-10 text-warning" />
            <p className="font-medium text-foreground">Profile not set up</p>
            <p className="text-muted-foreground text-sm">Please complete your profile to receive personalized recommendations.</p>
            <Button asChild className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90">
              <Link to="/profile">Set Up Profile</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* BMI status bar */}
            <div className="border border-border bg-card p-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary flex items-center justify-center">
                  <span className="font-mono font-bold text-primary-foreground text-sm">{bmiResult.bmi}</span>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Your BMI</p>
                  <Badge className={cn('font-mono text-xs', BMI_STATUS_CLASS[bmiResult.category])}>
                    {bmiResult.category}
                  </Badge>
                </div>
              </div>
              <div className="h-8 w-px bg-border hidden md:block" />
              {[
                { label: 'Calorie Goal', value: `${bmiResult.calorieGoal} kcal/day` },
                { label: 'Protein Goal', value: `${bmiResult.proteinGoal} g/day` },
                { label: 'TDEE', value: `${bmiResult.tdee} kcal` },
              ].map(s => (
                <div key={s.label}>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="font-mono font-semibold text-sm text-foreground">{s.value}</p>
                </div>
              ))}
              <Button asChild variant="outline" className="rounded-none ml-auto text-xs">
                <Link to="/profile"><RefreshCw className="w-3 h-3 mr-1" />Update Profile</Link>
              </Button>
            </div>

            <Tabs defaultValue="foods">
              <TabsList className="rounded-none border border-border w-full justify-start">
                <TabsTrigger value="foods" className="rounded-none text-xs">Food Recommendations</TabsTrigger>
                <TabsTrigger value="hostel" className="rounded-none text-xs">Hostel Meal Plan</TabsTrigger>
                <TabsTrigger value="deficiency" className="rounded-none text-xs">
                  Deficiency Alerts
                  {deficiencies.length > 0 && (
                    <Badge className="ml-1 bg-destructive/10 text-destructive border-destructive/30 font-mono text-xs">{deficiencies.length}</Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="gym" className="rounded-none text-xs">Gym Students</TabsTrigger>
              </TabsList>

              {/* Food Recommendations */}
              <TabsContent value="foods" className="mt-4">
                <div className="border border-border bg-card">
                  <div className="px-4 py-3 border-b border-border">
                    <p className="text-sm font-medium text-foreground">
                      Recommended Foods for <span className="text-primary">{bmiResult.category}</span> BMI
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
                    {recommendations.map(r => (
                      <div key={r.food} className="bg-card p-4 flex items-start gap-3">
                        <span className="text-2xl shrink-0">{r.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground text-sm">{r.food}</p>
                          <p className="text-muted-foreground text-xs text-pretty">{r.reason}</p>
                          <div className="flex gap-3 mt-1">
                            <span className="font-mono text-xs text-muted-foreground">{r.calories} kcal</span>
                            <span className="font-mono text-xs text-muted-foreground">{r.protein}g protein</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Hostel Meal Plan */}
              <TabsContent value="hostel" className="mt-4">
                <div className="border border-border bg-card">
                  <div className="px-4 py-3 border-b border-border">
                    <p className="text-sm font-medium text-foreground">Hostel Mess Meal Plan</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Optimized for {bmiResult.category} BMI — based on common hostel mess menu</p>
                  </div>
                  <div className="divide-y divide-border">
                    {hostelPlan.map(plan => (
                      <div key={plan.mealType} className="p-4 flex flex-col md:flex-row md:items-start gap-3">
                        <div className="w-20 shrink-0">
                          <Badge variant="outline" className="font-mono text-xs">{plan.mealType}</Badge>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap gap-1.5 mb-2">
                            {plan.foods.map(f => (
                              <span key={f} className="bg-secondary text-secondary-foreground text-xs px-2 py-0.5 border border-border font-medium">{f}</span>
                            ))}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            <span className="text-primary font-medium">Focus:</span> {plan.nutritionFocus}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Deficiency Alerts */}
              <TabsContent value="deficiency" className="mt-4">
                {deficiencies.length === 0 ? (
                  <div className="border border-border bg-card p-8 flex flex-col items-center gap-3 text-center">
                    <div className="w-12 h-12 bg-success/10 flex items-center justify-center">
                      <Utensils className="w-6 h-6 text-success" />
                    </div>
                    <p className="font-medium text-foreground">No deficiencies detected</p>
                    <p className="text-muted-foreground text-sm">Your today's meals meet the minimum nutrient thresholds. Keep it up!</p>
                    <p className="text-xs text-muted-foreground">Log more meals on the <Link to="/analysis" className="text-primary underline">Analysis page</Link> to get daily deficiency checks.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {deficiencies.map(d => (
                      <div key={d.nutrient} className="border border-border bg-card">
                        <div className="px-4 py-3 border-b border-border flex items-center justify-between flex-wrap gap-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-destructive" />
                            <span className="font-medium text-foreground text-sm">{d.nutrient} Deficiency</span>
                          </div>
                          <Badge className={cn('font-mono text-xs', SEVERITY_CLASS[d.severity])}>
                            {SEVERITY_LABEL[d.severity]} Severity
                          </Badge>
                        </div>
                        <div className="p-4 space-y-3">
                          <div>
                            <div className="flex justify-between text-xs font-mono mb-1">
                              <span className="text-muted-foreground">Current: <span className="text-foreground">{d.current}{d.unit}</span></span>
                              <span className="text-muted-foreground">Required: <span className="text-foreground">{d.required}{d.unit}</span></span>
                            </div>
                            <Progress value={d.percentage} className="h-2" />
                            <p className="text-xs text-muted-foreground font-mono mt-1">{d.percentage}% of daily requirement met</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-foreground mb-2">Recommended foods to address this deficiency:</p>
                            <div className="flex flex-wrap gap-1.5">
                              {d.recommendations.map(rec => (
                                <span key={rec} className="bg-secondary text-secondary-foreground text-xs px-2 py-0.5 border border-border">{rec}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Gym Students */}
              <TabsContent value="gym" className="mt-4">
                <div className="border border-border bg-card">
                  <div className="px-4 py-3 border-b border-border flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 text-primary" />
                    <p className="text-sm font-medium text-foreground">Gym & Active Students Plan</p>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="grid grid-cols-2 gap-px bg-border border border-border">
                      <div className="bg-card p-4 text-center">
                        <p className="font-mono font-bold text-primary text-2xl">{gymRec.proteinGoal}g</p>
                        <p className="text-xs text-muted-foreground">Daily Protein Goal</p>
                        <p className="text-xs text-muted-foreground font-mono mt-0.5">1.6g × {weightKg}kg</p>
                      </div>
                      <div className="bg-card p-4 text-center">
                        <p className="font-mono font-bold text-primary text-2xl">{gymRec.calorieGoal}</p>
                        <p className="text-xs text-muted-foreground">Daily Calorie Goal (kcal)</p>
                        <p className="text-xs text-muted-foreground font-mono mt-0.5">35 × {weightKg}kg</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { label: 'Pre-Workout Foods', items: gymRec.preWorkout, icon: '⚡' },
                        { label: 'Post-Workout Foods', items: gymRec.postWorkout, icon: '💪' },
                      ].map(section => (
                        <div key={section.label} className="border border-border p-4">
                          <p className="text-sm font-medium text-foreground mb-2">{section.icon} {section.label}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {section.items.map(item => (
                              <span key={item} className="bg-primary/10 text-primary text-xs px-2 py-0.5 border border-primary/20">{item}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border border-border p-4">
                      <p className="text-sm font-medium text-foreground mb-2">🍽️ Recommended High-Protein Meals</p>
                      <div className="space-y-1.5">
                        {gymRec.meals.map(meal => (
                          <div key={meal} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 bg-primary shrink-0" />
                            <span className="text-foreground">{meal}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </AppLayout>
  );
}
