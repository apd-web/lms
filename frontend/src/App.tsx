import { useState } from 'react';
import { useEffect } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { getInitialTheme, setThemeMode, type ThemeMode } from '@/lib/theme';
import { RegistrationForm } from '@/components/auth/registration-form';
import { Sidebar } from '@/components/layout/sidebar';
import { DashboardPage } from '@/pages/dashboard';
import { CatalogPage } from '@/pages/catalog';
import { MembersPage } from '@/pages/members';
import { CirculationPage } from '@/pages/circulation';
import { AnalyticsPage } from '@/pages/analytics';
import { SettingsPage } from '@/pages/settings';
import { SunMedium, MoonStar } from 'lucide-react';

export default function App() {
  const { user, loading, institutionId } = useAuth();
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    setThemeMode(theme);
  }, [theme]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900 dark:border-slate-800 dark:border-t-white" />
      </div>
    );
  }

  if (!user || !institutionId) {
    return (
      <div className="min-h-screen bg-slate-50 p-8 dark:bg-slate-950">
        <RegistrationForm />
      </div>
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'catalog':
        return <CatalogPage />;
      case 'members':
        return <MembersPage />;
      case 'circulation':
        return <CirculationPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(139,92,246,0.05),transparent_50%)]" />
      </div>

      {/* Sidebar */}
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      {/* Main Content */}
      <div className="flex-1 lg:ml-72">
        <div className="min-h-screen">
          {/* Top Bar */}
          <div className="sticky top-0 z-20 border-b border-white/10 bg-gradient-to-r from-slate-950/80 via-slate-900/80 to-slate-950/80 backdrop-blur-xl">
            <div className="flex items-center justify-between px-6 py-4 lg:px-8">
              <div>
                <h2 className="text-2xl font-bold text-white">Atlas Library</h2>
              </div>
              <button
                onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-all hover:bg-white/10"
              >
                {theme === 'dark' ? (
                  <>
                    <SunMedium className="h-4 w-4" />
                    Light
                  </>
                ) : (
                  <>
                    <MoonStar className="h-4 w-4" />
                    Dark
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Page Content */}
          <div className="p-6 lg:p-8">
            {renderPage()}
          </div>
        </div>
      </div>
    </div>
  );
}
