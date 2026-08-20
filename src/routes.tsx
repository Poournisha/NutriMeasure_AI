import type { ReactNode } from 'react';
import HomePage from './pages/HomePage';
import UploadPage from './pages/UploadPage';
import AnalysisPage from './pages/AnalysisPage';
import RecommendationsPage from './pages/RecommendationsPage';
import DashboardPage from './pages/DashboardPage';
import ChatbotPage from './pages/ChatbotPage';
import ProfilePage from './pages/ProfilePage';

export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
  public?: boolean;
}

export const routes: RouteConfig[] = [
  { name: 'Home', path: '/', element: <HomePage />, public: true },
  { name: 'Upload Food Image', path: '/upload', element: <UploadPage />, public: true },
  { name: 'Nutrition Analysis', path: '/analysis', element: <AnalysisPage />, public: true },
  { name: 'Recommendations', path: '/recommendations', element: <RecommendationsPage />, public: true },
  { name: 'Weekly Dashboard', path: '/dashboard', element: <DashboardPage />, public: true },
  { name: 'AI Chatbot', path: '/chatbot', element: <ChatbotPage />, public: true },
  { name: 'User Profile', path: '/profile', element: <ProfilePage />, public: true },
];
