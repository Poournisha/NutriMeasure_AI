import React, { useState, useEffect } from 'react';
import { TrendingUp, RefreshCw, Calendar, BarChart2, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import AppLayout from '@/components/layouts/AppLayout';
import { getMealsLastNDays, getWeeklyReports, upsertWeeklyReport } from '@/api/api';
import { aggregateDailyNutrition } from '@/api/api';
import { getOrCreateUserId } from '@/lib/userStore';
import { DAILY_RECOMMENDED } from '@/lib/nutritionData';
import type { DailyNutrition, WeeklyReport } from '@/types/types';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

// Generate 7 days of demo data if user has no meals logged
function generateDemoData(): DailyNutrition[] {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const base = { calories: 1900, protein: 65, fat: 55, iron: 10, calcium: 850 };
  return days.map((day, i) => ({
    date: day, day,
    calories: base.calories + (Math.sin(i) * 150) | 0,
    protein: +(base.protein + (Math.cos(i) * 8)).toFixed(1),
    fat: +(base.fat + (Math.sin(i + 1) * 5)).toFixed(1),
    iron: +(base.iron + (Math.cos(i + 2) * 2)).toFixed(1),
    calcium: +(base.calcium + (Math.sin(i + 3) * 80)).toFixed(1),
  }));
}

const CHART_COLORS = {
  calories: '#1B4332',
  protein: '#E85D04',
  fat: '#7c3aed',
  iron: '#0f766e',
  calcium: '#1d4ed8',
};

interface SummaryCardProps {
  label: string;
  avg: number;
  unit: string;
  recommended: number;
  colorClass: string;
}

function SummaryCard({ label, avg, unit, recommended, colorClass }: SummaryCardProps) {
  const pct = Math.min(100, Math.round((avg / recommended) * 100));
  const isGood = pct >= 70 && pct <= 115;
  return (
    <div className="bg-card border border-border p-4 flex flex-col h-full">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className={cn('font-mono font-bold text-xl mb-1 animate-count-up', colorClass)}>
        {avg.toFixed(unit === 'mg' ? 1 : 0)}<span className="text-xs font-normal ml-0.5">{unit}</span>
      </p>
      <p className="text-xs text-muted-foreground mb-2">avg/day · goal {recommended}{unit}</p>
      <div className="w-full bg-muted h-1.5 mt-auto">
        <div
          className={cn('h-full', isGood ? 'bg-success' : pct < 70 ? 'bg-warning' : 'bg-destructive')}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className={cn('font-mono text-xs mt-1', isGood ? 'text-success' : pct < 70 ? 'text-warning' : 'text-destructive')}>
        {pct}% of goal
      </p>
    </div>
  );
}

export default function DashboardPage() {
  const userId = getOrCreateUserId();
  const [dailyData, setDailyData] = useState<DailyNutrition[]>([]);
  const [weeklyReports, setWeeklyReports] = useState<WeeklyReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);

  const load = async () => {
    setLoading(true);
    const [meals, reports] = await Promise.all([
      getMealsLastNDays(userId, 7),
      getWeeklyReports(userId, 8),
    ]);
    if (meals.length > 0) {
      const agg = aggregateDailyNutrition(meals);
      setDailyData(agg);
      setIsDemo(false);

      // Upsert this week's report
      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      const avgCal = agg.reduce((s, d) => s + d.calories, 0) / agg.length;
      const avgPro = agg.reduce((s, d) => s + d.protein, 0) / agg.length;
      const avgFat = agg.reduce((s, d) => s + d.fat, 0) / agg.length;
      const avgIron = agg.reduce((s, d) => s + d.iron, 0) / agg.length;
      const avgCal2 = agg.reduce((s, d) => s + d.calcium, 0) / agg.length;
      await upsertWeeklyReport({
        user_id: userId,
        week_start: weekStart.toISOString().split('T')[0],
        week_no: Math.ceil(new Date().getDate() / 7),
        year: new Date().getFullYear(),
        avg_calories: parseFloat(avgCal.toFixed(1)),
        avg_protein: parseFloat(avgPro.toFixed(1)),
        avg_fat: parseFloat(avgFat.toFixed(1)),
        avg_iron: parseFloat(avgIron.toFixed(2)),
        avg_calcium: parseFloat(avgCal2.toFixed(1)),
        total_meals: meals.length,
      });
    } else {
      setDailyData(generateDemoData());
      setIsDemo(true);
    }
    setWeeklyReports(reports);
    setLoading(false);
  };

  useEffect(() => { load(); }, [userId]);

  const avgCalories = dailyData.length ? dailyData.reduce((s, d) => s + d.calories, 0) / dailyData.length : 0;
  const avgProtein = dailyData.length ? dailyData.reduce((s, d) => s + d.protein, 0) / dailyData.length : 0;
  const avgFat = dailyData.length ? dailyData.reduce((s, d) => s + d.fat, 0) / dailyData.length : 0;
  const avgIron = dailyData.length ? dailyData.reduce((s, d) => s + d.iron, 0) / dailyData.length : 0;
  const avgCalcium = dailyData.length ? dailyData.reduce((s, d) => s + d.calcium, 0) / dailyData.length : 0;

  const tooltipStyle = { background: 'hsl(0 0% 100%)', border: '1px solid hsl(var(--border))', borderRadius: 0, fontSize: 12, fontFamily: 'Roboto Mono, monospace' };

  return (
    <AppLayout>
      <div className="px-4 md:px-8 py-8 max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div className="border-b border-border pb-4 flex items-start justify-between gap-3 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-semibold text-foreground">Weekly Nutrition Dashboard</h1>

            </div>
            <p className="text-muted-foreground text-sm">Interactive 7-day nutrition trend analysis with macro & micronutrient tracking.</p>
          </div>
          <Button variant="outline" onClick={load} disabled={loading} className="rounded-none text-xs">
            <RefreshCw className={cn('w-3.5 h-3.5 mr-1.5', loading && 'animate-spin')} />
            Refresh
          </Button>
        </div>

        {isDemo && (
          <div className="border border-warning/40 bg-warning/5 p-3 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
            <p className="text-xs text-warning">
              Showing demo data. <Link to="/analysis" className="underline font-medium">Log meals</Link> to see your actual nutrition trends.
            </p>
          </div>
        )}

        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground text-sm p-8">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            Loading dashboard...
          </div>
        ) : (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-border border border-border">
              <SummaryCard label="Avg. Calories" avg={avgCalories} unit="kcal" recommended={DAILY_RECOMMENDED.calories.max} colorClass="text-chart-1" />
              <SummaryCard label="Avg. Protein" avg={avgProtein} unit="g" recommended={DAILY_RECOMMENDED.protein.max} colorClass="text-chart-2" />
              <SummaryCard label="Avg. Fat" avg={avgFat} unit="g" recommended={DAILY_RECOMMENDED.fat.max} colorClass="text-chart-4" />
              <SummaryCard label="Avg. Iron" avg={avgIron} unit="mg" recommended={DAILY_RECOMMENDED.iron.max} colorClass="text-chart-3" />
              <SummaryCard label="Avg. Calcium" avg={avgCalcium} unit="mg" recommended={DAILY_RECOMMENDED.calcium.max} colorClass="text-chart-5" />
            </div>

            {/* Charts */}
            <Tabs defaultValue="calories">
              <TabsList className="rounded-none border border-border w-full justify-start flex-wrap h-auto">
                <TabsTrigger value="calories" className="rounded-none text-xs">Calories</TabsTrigger>
                <TabsTrigger value="protein" className="rounded-none text-xs">Protein</TabsTrigger>
                <TabsTrigger value="fat" className="rounded-none text-xs">Fat</TabsTrigger>
                <TabsTrigger value="minerals" className="rounded-none text-xs">Iron & Calcium</TabsTrigger>
                <TabsTrigger value="overview" className="rounded-none text-xs">Overview</TabsTrigger>
              </TabsList>

              {/* Calories */}
              <TabsContent value="calories" className="mt-4">
                <div className="border border-border bg-card p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart2 className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Daily Calorie Intake (7 days)</span>
                    <span className="text-xs font-mono text-muted-foreground ml-auto">Goal: {DAILY_RECOMMENDED.calories.max} kcal</span>
                  </div>
                  <div className="w-full min-w-0 overflow-hidden">
                    <ResponsiveContainer width="100%" height={280}>
                      <BarChart data={dailyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v.toFixed(0)} kcal`, 'Calories']} />
                        <Bar dataKey="calories" fill={CHART_COLORS.calories} radius={0} />
                        <Legend layout="horizontal" wrapperStyle={{ paddingTop: 8 }} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </TabsContent>

              {/* Protein */}
              <TabsContent value="protein" className="mt-4">
                <div className="border border-border bg-card p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm font-medium text-foreground">Daily Protein Intake (g)</span>
                    <span className="text-xs font-mono text-muted-foreground ml-auto">Goal: {DAILY_RECOMMENDED.protein.max}g</span>
                  </div>
                  <div className="w-full min-w-0 overflow-hidden">
                    <ResponsiveContainer width="100%" height={280}>
                      <AreaChart data={dailyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                        <defs>
                          <linearGradient id="proteinGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={CHART_COLORS.protein} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={CHART_COLORS.protein} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v.toFixed(1)}g`, 'Protein']} />
                        <Area type="monotone" dataKey="protein" stroke={CHART_COLORS.protein} fill="url(#proteinGrad)" strokeWidth={2} />
                        <Legend layout="horizontal" wrapperStyle={{ paddingTop: 8 }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </TabsContent>

              {/* Fat */}
              <TabsContent value="fat" className="mt-4">
                <div className="border border-border bg-card p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm font-medium text-foreground">Daily Fat Intake (g)</span>
                    <span className="text-xs font-mono text-muted-foreground ml-auto">Goal: {DAILY_RECOMMENDED.fat.max}g</span>
                  </div>
                  <div className="w-full min-w-0 overflow-hidden">
                    <ResponsiveContainer width="100%" height={280}>
                      <LineChart data={dailyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v.toFixed(1)}g`, 'Fat']} />
                        <Line type="monotone" dataKey="fat" stroke={CHART_COLORS.fat} strokeWidth={2} dot={{ fill: CHART_COLORS.fat, r: 4 }} />
                        <Legend layout="horizontal" wrapperStyle={{ paddingTop: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </TabsContent>

              {/* Iron & Calcium */}
              <TabsContent value="minerals" className="mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { key: 'iron', label: 'Iron (mg)', color: CHART_COLORS.iron, goal: DAILY_RECOMMENDED.iron.max },
                    { key: 'calcium', label: 'Calcium (mg)', color: CHART_COLORS.calcium, goal: DAILY_RECOMMENDED.calcium.max },
                  ].map(m => (
                    <div key={m.key} className="border border-border bg-card p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-foreground">{m.label}</span>
                        <span className="text-xs font-mono text-muted-foreground">Goal: {m.goal}{m.key === 'iron' ? 'mg' : 'mg'}</span>
                      </div>
                      <div className="w-full min-w-0 overflow-hidden">
                        <ResponsiveContainer width="100%" height={200}>
                          <BarChart data={dailyData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v.toFixed(1)}`, m.label]} />
                            <Bar dataKey={m.key} fill={m.color} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Overview — all nutrients */}
              <TabsContent value="overview" className="mt-4">
                <div className="border border-border bg-card p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm font-medium text-foreground">Nutrient Trend Overview (Normalized %)</span>
                  </div>
                  <div className="w-full min-w-0 overflow-hidden">
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart
                        data={dailyData.map(d => ({
                          day: d.day,
                          Calories: Math.round((d.calories / DAILY_RECOMMENDED.calories.max) * 100),
                          Protein: Math.round((d.protein / DAILY_RECOMMENDED.protein.max) * 100),
                          Fat: Math.round((d.fat / DAILY_RECOMMENDED.fat.max) * 100),
                          Iron: Math.round((d.iron / DAILY_RECOMMENDED.iron.max) * 100),
                          Calcium: Math.round((d.calcium / DAILY_RECOMMENDED.calcium.max) * 100),
                        }))}
                        margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} unit="%" domain={[0, 150]} />
                        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`]} />
                        <Legend layout="horizontal" wrapperStyle={{ paddingTop: 8 }} />
                        {Object.entries(CHART_COLORS).map(([key, color]) => (
                          <Line key={key} type="monotone" dataKey={key.charAt(0).toUpperCase() + key.slice(1)} stroke={color} strokeWidth={1.5} dot={false} />
                        ))}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            {/* Historical weekly reports */}
            {weeklyReports.length > 0 && (
              <div className="border border-border bg-card">
                <div className="px-4 py-3 border-b border-border flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Weekly Report History</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted">
                      <tr>
                        {['Week', 'Avg Calories', 'Avg Protein', 'Avg Fat', 'Avg Iron', 'Avg Calcium', 'Meals'].map(h => (
                          <th key={h} className="text-left px-4 py-2 text-xs font-medium text-muted-foreground whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {weeklyReports.map(r => (
                        <tr key={r.id} className="hover:bg-accent">
                          <td className="px-4 py-2 font-mono text-xs text-foreground whitespace-nowrap">W{r.week_no}/{r.year}</td>
                          <td className="px-4 py-2 font-mono text-xs text-foreground whitespace-nowrap">{r.avg_calories.toFixed(0)}</td>
                          <td className="px-4 py-2 font-mono text-xs text-foreground whitespace-nowrap">{r.avg_protein.toFixed(1)}g</td>
                          <td className="px-4 py-2 font-mono text-xs text-foreground whitespace-nowrap">{r.avg_fat.toFixed(1)}g</td>
                          <td className="px-4 py-2 font-mono text-xs text-foreground whitespace-nowrap">{r.avg_iron.toFixed(1)}mg</td>
                          <td className="px-4 py-2 font-mono text-xs text-foreground whitespace-nowrap">{r.avg_calcium.toFixed(0)}mg</td>
                          <td className="px-4 py-2 font-mono text-xs text-muted-foreground whitespace-nowrap">{r.total_meals}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
}
