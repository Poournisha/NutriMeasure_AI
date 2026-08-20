import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home, Upload, BarChart3, Lightbulb, TrendingUp, MessageSquare, User,
  Brain, Menu, X, ChevronRight,
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/upload', label: 'Upload Food Image', icon: Upload },
  { path: '/analysis', label: 'Nutrition Analysis', icon: BarChart3 },
  { path: '/recommendations', label: 'Recommendations', icon: Lightbulb },
  { path: '/dashboard', label: 'Weekly Dashboard', icon: TrendingUp },
  { path: '/chatbot', label: 'AI Chatbot', icon: MessageSquare },
  { path: '/profile', label: 'User Profile', icon: User },
];

function SidebarContent({ onNavClick }: { onNavClick?: () => void }) {
  return (
    <div className="flex flex-col h-full bg-sidebar">
      {/* Brand */}
      <div className="px-4 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-sidebar-primary flex items-center justify-center">
            <Brain className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <p className="text-sidebar-foreground font-semibold text-sm leading-tight">NutriVision AI</p>
            <p className="text-sidebar-foreground/50 text-xs">AI Nutrition Tracker</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-sidebar-foreground/40 text-xs font-mono uppercase px-2 pb-2">Modules</p>
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            onClick={onNavClick}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 text-sm transition-colors min-h-12',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1 min-w-0 truncate">{label}</span>
                {isActive && <ChevronRight className="w-3 h-3 shrink-0" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-sidebar-border">
        <p className="text-sidebar-foreground/40 text-xs">
          NutriVision AI · Smart Nutrition
        </p>
      </div>
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Main Content — full width, sidebar is always a drawer */}
      <div className="flex-1 min-w-0 overflow-x-hidden flex flex-col">
        {/* Top Header — always visible */}
        <header className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card sticky top-0 z-40">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="text-foreground hover:bg-accent p-2 shrink-0"
                aria-label="Open navigation"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64 bg-sidebar border-r border-sidebar-border">
              <SidebarContent onNavClick={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Brain className="w-5 h-5 text-primary shrink-0" />
            <span className="font-semibold text-foreground truncate text-sm">NutriVision AI</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
