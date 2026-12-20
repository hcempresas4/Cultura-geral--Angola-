import React from 'react';
import { AppShell } from './components/AppShell';
import { AppProvider, useApp } from './context/AppContext';
import { AdminPage } from './pages/AdminPage';
import { DailyChallengePage } from './pages/DailyChallengePage';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { LibraryPage } from './pages/LibraryPage';
import { PracticePage } from './pages/PracticePage';
import { ProfilePage } from './pages/ProfilePage';
import { SimulationsPage } from './pages/SimulationsPage';

const PageRouter: React.FC = () => {
  const { activeTab } = useApp();

  switch (activeTab) {
    case 'aprender':
      return <LearnPage />;
    case 'praticar':
      return <PracticePage />;
    case 'simulados':
      return <SimulationsPage />;
    case 'desafio':
      return <DailyChallengePage />;
    case 'biblioteca':
      return <LibraryPage />;
    case 'perfil':
      return <ProfilePage />;
    case 'admin':
      return <AdminPage />;
    case 'inicio':
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <AppShell>
        <PageRouter />
      </AppShell>
    </AppProvider>
  );
}
