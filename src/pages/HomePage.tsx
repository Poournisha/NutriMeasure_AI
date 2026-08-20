import { Link } from 'react-router-dom';
import {
  Upload, BarChart3, Lightbulb, TrendingUp,
  MessageSquare, User, ArrowRight, Camera,
  Sparkles, Target, Heart, CheckCircle2, Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import AppLayout from '@/components/layouts/AppLayout';

const FEATURES = [
  {
    icon: Camera,
    title: 'Snap & Analyse',
    desc: 'Photo your meal and get an instant breakdown of every food item on your plate.',
    href: '/upload',
    gradient: 'from-success/20 to-success/5',
    iconBg: 'bg-success/15 text-success',
    badge: 'Most Used',
  },
  {
    icon: BarChart3,
    title: 'Nutrition Insights',
    desc: 'Detailed calories, protein, carbs, fat, iron and calcium for each meal you log.',
    href: '/analysis',
    gradient: 'from-info/20 to-info/5',
    iconBg: 'bg-info/15 text-info',
    badge: null,
  },
  {
    icon: Target,
    title: 'BMI & Goals',
    desc: 'Calculate your BMI, daily calorie target and macro goals tailored to your body.',
    href: '/profile',
    gradient: 'from-chart-4/20 to-chart-4/5',
    iconBg: 'bg-chart-4/15 text-chart-4',
    badge: null,
  },
  {
    icon: Lightbulb,
    title: 'Smart Recommendations',
    desc: 'Get personalised suggestions based on deficiencies detected in your hostel diet.',
    href: '/recommendations',
    gradient: 'from-warning/20 to-warning/5',
    iconBg: 'bg-warning/15 text-warning',
    badge: null,
  },
  {
    icon: TrendingUp,
    title: 'Weekly Trends',
    desc: 'Track your nutrition over time with interactive charts and progress summaries.',
    href: '/dashboard',
    gradient: 'from-destructive/20 to-destructive/5',
    iconBg: 'bg-destructive/15 text-destructive',
    badge: null,
  },
  {
    icon: MessageSquare,
    title: 'AI Nutrition Coach',
    desc: 'Ask anything about food, diet or health and get instant AI-powered guidance.',
    href: '/chatbot',
    gradient: 'from-primary/20 to-primary/5',
    iconBg: 'bg-primary/15 text-primary',
    badge: 'AI Powered',
  },
];

const STEPS = [
  { num: '1', icon: Camera, title: 'Snap a photo', desc: 'Take a quick picture of your meal — thali, tiffin, snack or drink.' },
  { num: '2', icon: Zap, title: 'AI detects foods', desc: 'AI identifies every item and estimates portion sizes instantly.' },
  { num: '3', icon: BarChart3, title: 'View nutrition', desc: 'Get calories, macros and micronutrient data in seconds.' },
  { num: '4', icon: TrendingUp, title: 'Track & improve', desc: 'Log meals daily, view trends and act on recommendations.' },
];

const STATS = [
  { value: '150+', label: 'Indian Foods', sub: 'in our database' },
  { value: '6', label: 'Nutrients', sub: 'tracked per meal' },
  { value: 'AI', label: 'Powered', sub: 'food detection' },
  { value: '100%', label: 'Free', sub: 'to use always' },
];

const PERKS = [
  'Instant calorie counts from a photo',
  'Personalised daily nutrition goals',
  'Deficiency alerts & smart suggestions',
  'Weekly progress charts & insights',
];

export default function HomePage() {
  return (
    <AppLayout>
      <div className="min-w-0 overflow-x-hidden">

        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-sidebar border-b border-border">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sidebar-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-primary/10 blur-2xl" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-14 md:py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              {/* Left — copy */}
              <div className="animate-fade-in">
                <span className="inline-flex items-center gap-1.5 bg-sidebar-primary/20 text-sidebar-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
                  <Sparkles className="w-3.5 h-3.5" />
                  AI-Powered Nutrition Tracker
                </span>
                <h1 className="text-3xl md:text-5xl font-bold text-sidebar-foreground leading-tight text-balance mb-5">
                  Know exactly<br />
                  <span className="text-sidebar-primary">what you eat</span>
                </h1>
                <p className="text-sidebar-foreground/70 text-base md:text-lg text-pretty max-w-md mb-6 leading-relaxed">
                  Snap a photo of your hostel meal and instantly see the calories, proteins, vitamins and minerals — then get personalised advice to eat better every day.
                </p>
                {/* Perks list */}
                <ul className="space-y-2 mb-8">
                  {PERKS.map(p => (
                    <li key={p} className="flex items-center gap-2 text-sidebar-foreground/80 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-sidebar-primary shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Button asChild size="lg" className="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 shadow-lg shadow-sidebar-primary/25 transition-all hover:scale-105">
                    <Link to="/upload">
                      <Upload className="w-4 h-4 mr-2" />
                      Analyse My Meal
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="ghost" className="border border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                    <Link to="/chatbot">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Ask AI Coach
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Right — food image with overlay card */}
              <div className="relative flex justify-center md:justify-end animate-slide-in">
                <div className="relative w-full max-w-sm">
                  {/* Main image */}
                  <div className="rounded-2xl overflow-hidden border-2 border-sidebar-border shadow-2xl aspect-[4/3]">
                    <img
                      src="https://ik.imagekit.io/mckfoods/products/images%20(5).jpeg"
                      alt="Colorful Indian food thali"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Floating nutrition card */}
                  <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl px-4 py-3 shadow-xl flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-success/15 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-success" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">Meal Analysed</p>
                      <p className="text-xs text-muted-foreground">15 foods · 1,495 kcal</p>
                    </div>
                  </div>
                  {/* Floating AI badge */}
                  <div className="absolute -top-3 -right-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    AI Vision
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats bar ────────────────────────────────────────────── */}
        <section className="bg-card border-b border-border">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} className={`px-6 py-6 flex flex-col items-center text-center ${i < 3 ? 'border-r border-border' : ''}`}>
                <span className="text-3xl md:text-4xl font-bold text-primary animate-count-up">{s.value}</span>
                <span className="text-foreground font-semibold text-sm mt-1">{s.label}</span>
                <span className="text-muted-foreground text-xs mt-0.5">{s.sub}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Features grid ────────────────────────────────────────── */}
        <section className="bg-background px-6 md:px-12 py-16 max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">Features</span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-3">
              Everything you need to eat well
            </h2>
            <p className="text-muted-foreground text-pretty max-w-lg mx-auto">
              Six powerful tools that turn a quick photo into a full picture of your daily nutrition.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(f => (
              <Link
                key={f.href}
                to={f.href}
                className={`group relative bg-gradient-to-br ${f.gradient} border border-border rounded-2xl p-6 hover:shadow-lg hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-4 overflow-hidden`}
              >
                {f.badge && (
                  <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {f.badge}
                  </span>
                )}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${f.iconBg}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground text-base mb-1.5 text-balance">{f.title}</h3>
                  <p className="text-muted-foreground text-sm text-pretty leading-relaxed">{f.desc}</p>
                </div>
                <span className="flex items-center text-primary text-sm font-semibold mt-auto">
                  Open
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────────────── */}
        <section className="border-t border-border bg-muted/20 px-6 md:px-12 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12 text-center">
              <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">How It Works</span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-3">
                From photo to nutrition in seconds
              </h2>
              <p className="text-muted-foreground text-pretty max-w-md mx-auto">Four simple steps to better nutrition awareness.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              {/* Connector line (desktop) */}
              <div className="hidden lg:block absolute top-8 left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px bg-gradient-to-r from-border via-primary/30 to-border pointer-events-none" />
              {STEPS.map((s, i) => (
                <div key={s.num} className="relative bg-card border border-border rounded-2xl p-6 flex flex-col items-center text-center hover:border-primary/30 hover:shadow-md transition-all">
                  {/* Number bubble */}
                  <div className="relative z-10 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mb-4 shadow-md shadow-primary/20">
                    {s.num}
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center mb-3">
                    <s.icon className="w-4 h-4 text-secondary-foreground" />
                  </div>
                  <h3 className="font-bold text-foreground text-sm mb-2 text-balance">{s.title}</h3>
                  <p className="text-muted-foreground text-sm text-pretty leading-relaxed">{s.desc}</p>
                  {i < STEPS.length - 1 && (
                    <ArrowRight className="absolute -right-3 top-8 w-5 h-5 text-muted-foreground hidden lg:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ───────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-sidebar border-t border-border">
          <div className="pointer-events-none absolute inset-0">
            <img
              src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_76b92482-1111-42a3-b901-a75e2f101d65.jpg"
              alt=""
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sidebar via-sidebar/95 to-sidebar/80" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-16 text-center">
            <div className="w-14 h-14 bg-sidebar-primary/20 rounded-full flex items-center justify-center mx-auto mb-5">
              <Heart className="w-7 h-7 text-sidebar-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-sidebar-foreground text-balance mb-4">
              Ready to eat smarter?
            </h2>
            <p className="text-sidebar-foreground/70 text-base md:text-lg text-pretty max-w-md mx-auto mb-8">
              Upload your first meal photo and discover the nutrition hiding in your everyday hostel food.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" className="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 shadow-lg shadow-sidebar-primary/25 hover:scale-105 transition-all">
                <Link to="/upload">
                  <Camera className="w-4 h-4 mr-2" />
                  Upload a Meal Photo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="border border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                <Link to="/profile">
                  <User className="w-4 h-4 mr-2" />
                  Set Up My Profile
                </Link>
              </Button>
            </div>
          </div>
        </section>

      </div>
    </AppLayout>
  );
}
