import React, { useState } from 'react';
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  Flame,
  Home,
  Menu,
  Moon,
  Shield,
  Sun,
  Timer,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppTab } from '../types';
import { OfflineIndicator } from './OfflineIndicator';
import { PWAInstallButton } from './PWAInstallButton';

interface NavItem {
  id: AppTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DESKTOP_NAV: NavItem[] = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'aprender', label: 'Aprender', icon: BookOpen },
  { id: 'praticar', label: 'Praticar', icon: CheckCircle2 },
  { id: 'simulados', label: 'Simulados', icon: Timer },
  { id: 'desafio', label: 'Desafio Diário', icon: Flame },
  { id: 'biblioteca', label: 'Biblioteca Digital', icon: BookMarked },
  { id: 'perfil', label: 'Perfil e Progresso', icon: User },
  { id: 'admin', label: 'Administração', icon: Shield },
];

const MOBILE_PRIMARY_TABS: NavItem[] = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'aprender', label: 'Aprender', icon: BookOpen },
  { id: 'praticar', label: 'Praticar', icon: CheckCircle2 },
  { id: 'simulados', label: 'Simulados', icon: Timer },
];

const MOBILE_MORE_TABS: NavItem[] = [
  { id: 'desafio', label: 'Desafio Diário', icon: Flame },
  { id: 'biblioteca', label: 'Biblioteca Digital', icon: BookMarked },
  { id: 'perfil', label: 'Perfil e Conquistas', icon: User },
  { id: 'admin', label: 'Área Administrativa', icon: Shield },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeTab, setActiveTab, userState, updatePreferences } = useApp();
  const [moreOpen, setMoreOpen] = useState(false);

  const handleSelectTab = (tab: AppTab) => {
    setActiveTab(tab);
    setMoreOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isMoreActive = MOBILE_MORE_TABS.some((item) => item.id === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#071324] dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white dark:lg:border-slate-800 dark:lg:bg-[#0B1F3A]">
        <div className="flex h-16 items-center border-b border-slate-200 px-6 dark:border-slate-800">
          <button
            type="button"
            onClick={() => handleSelectTab('inicio')}
            className="text-left text-base font-bold tracking-tight text-[#0B1F3A] dark:text-white whitespace-nowrap shrink-0"
          >
            Cultura Geral Angola
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Navegação principal">
          {DESKTOP_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`flex w-full min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white dark:bg-emerald-600'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-emerald-400 dark:text-white' : 'text-slate-400 dark:text-slate-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Pontuação atual</span>
            <span className="font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400">
              {userState.progress.totalPoints} pts
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updatePreferences({ darkMode: !userState.preferences.darkMode })}
              className="flex flex-1 min-h-[40px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {userState.preferences.darkMode ? (
                <>
                  <Sun className="h-4 w-4 text-amber-400" />
                  <span>Tema Claro</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[#0B1F3A]" />
                  <span>Tema Escuro</span>
                </>
              )}
            </button>
          </div>

          <div className="flex justify-stretch">
            <PWAInstallButton />
          </div>
        </div>
      </aside>

      {/* Mobile Header (non-sticky so mobile fixed chrome stays <= 15% of viewport) */}
      <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-[#0B1F3A]">
        <button
          type="button"
          onClick={() => handleSelectTab('inicio')}
          className="text-left text-base font-bold tracking-tight text-[#0B1F3A] dark:text-white whitespace-nowrap shrink-0"
        >
          Cultura Geral Angola
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton compact />
          <button
            type="button"
            onClick={() => updatePreferences({ darkMode: !userState.preferences.darkMode })}
            aria-label={userState.preferences.darkMode ? 'Ativar tema claro' : 'Ativar tema escuro'}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {userState.preferences.darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-[#0B1F3A]" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="lg:pl-64">
        <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 lg:px-10 lg:pb-12 lg:pt-8">
          {children}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (height 64px <= 15% viewport) */}
      <nav
        aria-label="Navegação inferior"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe lg:hidden dark:border-slate-800 dark:bg-[#0B1F3A]/95"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {MOBILE_PRIMARY_TABS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 px-1 transition-colors ${
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-500 hover:text-[#0B1F3A] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[11px] font-medium tracking-tight truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 px-1 transition-colors ${
              moreOpen || isMoreActive
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-slate-500 hover:text-[#0B1F3A] dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {moreOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="text-[11px] font-medium tracking-tight">Mais</span>
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Sheet for More Sections */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl border-t border-slate-200 bg-white p-5 pb-8 shadow-2xl dark:border-slate-800 dark:bg-[#0B1F3A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Mais secções
              </h2>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Fechar menu"
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {MOBILE_MORE_TABS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    className={`flex min-h-[48px] items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0B1F3A] text-white dark:bg-emerald-600'
                        : 'bg-slate-50 text-slate-800 hover:bg-slate-100 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <OfflineIndicator />
    </div>
  );
};
