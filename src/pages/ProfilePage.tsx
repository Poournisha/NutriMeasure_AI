import React, { useState, useEffect } from 'react';
import { User, Save, Calculator, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import AppLayout from '@/components/layouts/AppLayout';
import { calculateBMIResult, BMI_STATUS_CLASS, BMI_COLOR } from '@/lib/bmiCalculator';
import { getUser, upsertUser } from '@/api/api';
import { getOrCreateUserId } from '@/lib/userStore';
import type { ActivityLevel, BMIResult } from '@/types/types';
import { cn } from '@/lib/utils';

const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: 'Sedentary (little/no exercise)',
  light: 'Light (1-3 days/week)',
  moderate: 'Moderate (3-5 days/week)',
  active: 'Active (6-7 days/week)',
  very_active: 'Very Active (2x/day or hard labor)',
};

const BMI_SCALE = [
  { label: 'Underweight', range: '< 18.5', start: 0, end: 18.5, colorClass: 'bg-info' },
  { label: 'Normal', range: '18.5–24.9', start: 18.5, end: 25, colorClass: 'bg-success' },
  { label: 'Overweight', range: '25–29.9', start: 25, end: 30, colorClass: 'bg-warning' },
  { label: 'Obese', range: '≥ 30', start: 30, end: 40, colorClass: 'bg-destructive' },
];

export default function ProfilePage() {
  const userId = getOrCreateUserId();

  const [form, setForm] = useState({
    name: '',
    age: 20,
    gender: 'male' as 'male' | 'female' | 'other',
    height_cm: 170,
    weight_kg: 65,
    activity_level: 'moderate' as ActivityLevel,
  });
  const [bmiResult, setBmiResult] = useState<BMIResult | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUser(userId).then(u => {
      if (u) {
        setForm({
          name: u.name,
          age: u.age,
          gender: u.gender,
          height_cm: u.height_cm,
          weight_kg: u.weight_kg,
          activity_level: u.activity_level,
        });
        if (u.bmi) {
          setBmiResult(calculateBMIResult(u.weight_kg, u.height_cm, u.age, u.gender, u.activity_level));
        }
      }
      setLoading(false);
    });
  }, [userId]);

  const set = (key: string, val: string | number) =>
    setForm(prev => ({ ...prev, [key]: val }));

  const handleCalculate = () => {
    const result = calculateBMIResult(
      Number(form.weight_kg), Number(form.height_cm),
      Number(form.age), form.gender, form.activity_level
    );
    setBmiResult(result);
  };

  const handleSave = async () => {
    setSaving(true);
    const result = calculateBMIResult(
      Number(form.weight_kg), Number(form.height_cm),
      Number(form.age), form.gender, form.activity_level
    );
    setBmiResult(result);
    await upsertUser({
      id: userId,
      ...form,
      age: Number(form.age),
      height_cm: Number(form.height_cm),
      weight_kg: Number(form.weight_kg),
      bmi: result.bmi,
      calorie_goal: result.calorieGoal,
      protein_goal: result.proteinGoal,
    });
    toast.success('Profile saved successfully!');
    setSaving(false);
  };

  // BMI gauge position (0–40 scale mapped to 0–100%)
  const bmiGaugePct = bmiResult ? Math.min(100, Math.max(0, ((bmiResult.bmi - 10) / 35) * 100)) : null;

  return (
    <AppLayout>
      <div className="px-4 md:px-8 py-8 max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <div className="border-b border-border pb-4">
          <div className="flex items-center gap-2 mb-1">
            <User className="w-5 h-5 text-primary" />
            <h1 className="text-lg font-semibold text-foreground">User Profile & BMI Calculator</h1>

          </div>
          <p className="text-muted-foreground text-sm">Enter your body metrics to calculate BMI, TDEE, and personalized nutrition goals.</p>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground text-sm p-8">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            Loading profile...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Form */}
            <div className="border border-border bg-card p-5 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-border">
                <User className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Body Metrics</span>
              </div>

              <div>
                <Label className="text-sm font-normal">Full Name</Label>
                <Input value={form.name} onChange={e => set('name', e.target.value)}
                  placeholder="Enter your name" className="rounded-none mt-1" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-sm font-normal">Age (years)</Label>
                  <Input type="number" min={10} max={100} value={form.age}
                    onChange={e => set('age', Number(e.target.value))}
                    className="rounded-none mt-1 font-mono" />
                </div>
                <div>
                  <Label className="text-sm font-normal">Gender</Label>
                  <Select value={form.gender} onValueChange={v => set('gender', v)}>
                    <SelectTrigger className="rounded-none mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-sm font-normal">Height (cm)</Label>
                  <Input type="number" min={100} max={250} value={form.height_cm}
                    onChange={e => set('height_cm', Number(e.target.value))}
                    className="rounded-none mt-1 font-mono" />
                </div>
                <div>
                  <Label className="text-sm font-normal">Weight (kg)</Label>
                  <Input type="number" min={30} max={300} value={form.weight_kg}
                    onChange={e => set('weight_kg', Number(e.target.value))}
                    className="rounded-none mt-1 font-mono" />
                </div>
              </div>

              <div>
                <Label className="text-sm font-normal">Activity Level</Label>
                <Select value={form.activity_level} onValueChange={v => set('activity_level', v as ActivityLevel)}>
                  <SelectTrigger className="rounded-none mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.entries(ACTIVITY_LABELS) as [ActivityLevel, string][]).map(([val, label]) => (
                      <SelectItem key={val} value={val}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 pt-2">
                <Button onClick={handleCalculate}
                  variant="outline" className="flex-1 rounded-none">
                  <Calculator className="w-4 h-4 mr-2" />
                  Calculate
                </Button>
                <Button onClick={handleSave} disabled={saving}
                  className="flex-1 rounded-none bg-primary text-primary-foreground hover:bg-primary/90">
                  {saving
                    ? <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                    : <Save className="w-4 h-4 mr-2" />}
                  Save Profile
                </Button>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-4">
              {bmiResult ? (
                <>
                  {/* BMI display */}
                  <div className="border border-border bg-card p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Calculator className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-foreground">BMI Result</span>
                      </div>
                      <Badge className={cn('font-mono text-xs', BMI_STATUS_CLASS[bmiResult.category])}>
                        {bmiResult.category}
                      </Badge>
                    </div>

                    <div className="text-center mb-5">
                      <span className={cn('font-mono text-5xl font-bold animate-count-up', BMI_COLOR[bmiResult.category])}>
                        {bmiResult.bmi}
                      </span>
                      <p className="text-muted-foreground text-xs mt-1 font-mono">kg/m²</p>
                    </div>

                    {/* BMI gauge */}
                    <div className="mb-4">
                      <div className="flex h-3 overflow-hidden border border-border">
                        {BMI_SCALE.map(s => (
                          <div key={s.label} className={cn('flex-1 relative', s.colorClass, 'opacity-30')} />
                        ))}
                      </div>
                      {bmiGaugePct !== null && (
                        <div className="relative h-3 -mt-3 pointer-events-none">
                          <div
                            className="absolute top-0 w-0.5 h-4 bg-foreground -mt-0.5"
                            style={{ left: `${bmiGaugePct}%`, transform: 'translateX(-50%)' }}
                          />
                        </div>
                      )}
                      <div className="flex justify-between text-xs font-mono text-muted-foreground mt-1">
                        {BMI_SCALE.map(s => (
                          <span key={s.label}>{s.range}</span>
                        ))}
                      </div>
                    </div>

                    {/* Category legend */}
                    <div className="grid grid-cols-2 gap-1">
                      {BMI_SCALE.map(s => (
                        <div key={s.label}
                          className={cn('flex items-center gap-2 px-2 py-1.5',
                            bmiResult.category === s.label ? 'border border-border bg-secondary' : ''
                          )}>
                          <div className={cn('w-2.5 h-2.5 shrink-0', s.colorClass)} />
                          <span className="text-xs text-foreground">{s.label}</span>
                          <span className="font-mono text-xs text-muted-foreground ml-auto">{s.range}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* TDEE & Goals */}
                  <div className="border border-border bg-card p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <Activity className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-foreground">Daily Goals</span>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {[
                        { label: 'Total Daily Energy Expenditure (TDEE)', value: `${bmiResult.tdee} kcal/day`, sub: 'Calories to maintain current weight' },
                        { label: 'Daily Calorie Goal', value: `${bmiResult.calorieGoal} kcal`, sub: 'Based on activity level' },
                        { label: 'Daily Protein Goal', value: `${bmiResult.proteinGoal} g`, sub: 'Based on body weight & activity' },
                      ].map(g => (
                        <div key={g.label} className="bg-secondary p-3 border border-border">
                          <p className="text-xs text-muted-foreground mb-0.5">{g.label}</p>
                          <p className="font-mono font-bold text-primary text-lg animate-count-up">{g.value}</p>
                          <p className="text-xs text-muted-foreground">{g.sub}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Formula info */}
                  <div className="border border-border bg-card p-4">
                    <p className="text-xs font-mono text-muted-foreground mb-2">Calculation Method</p>
                    <p className="text-xs text-muted-foreground">
                      BMI: weight(kg) ÷ height(m)² · TDEE: Mifflin-St Jeor BMR × Activity Multiplier
                    </p>
                  </div>
                </>
              ) : (
                <div className="border border-border bg-card p-8 flex flex-col items-center gap-4 text-center">
                  <Calculator className="w-10 h-10 text-muted-foreground" />
                  <p className="text-foreground font-medium">Enter your metrics and click Calculate</p>
                  <p className="text-muted-foreground text-sm">Your BMI, TDEE, and daily nutrition goals will appear here.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
