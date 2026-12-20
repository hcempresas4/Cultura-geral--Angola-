import React, { useRef, useState } from 'react';
import {
  Award,
  BookCheck,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  Flame,
  RotateCcw,
  ShieldCheck,
  Target,
  Trophy,
  Upload,
} from 'lucide-react';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { useApp } from '../context/AppContext';
import { ACHIEVEMENTS } from '../data/seedData';
import { dataService } from '../services/dataService';
import { AchievementDefinition } from '../types';

const PROVINCES_AO = [
  'Luanda',
  'Bengo',
  'Benguela',
  'Bié',
  'Cabinda',
  'Cuando Cubango',
  'Cuanza Norte',
  'Cuanza Sul',
  'Cunene',
  'Huambo',
  'Huíla',
  'Lunda Norte',
  'Lunda Sul',
  'Malanje',
  'Moxico',
  'Namibe',
  'Uíge',
  'Zaire',
];

function renderAchievementIcon(icon: AchievementDefinition['icon'], unlocked: boolean) {
  const cls = `h-5 w-5 ${unlocked ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400'}`;
  switch (icon) {
    case 'Award':
      return <Award className={cls} />;
    case 'Target':
      return <Target className={cls} />;
    case 'Flame':
      return <Flame className={cls} />;
    case 'BookCheck':
      return <BookCheck className={cls} />;
    case 'Trophy':
      return <Trophy className={cls} />;
    case 'Clock':
      return <Clock className={cls} />;
    case 'Compass':
      return <Compass className={cls} />;
    case 'ShieldCheck':
    default:
      return <ShieldCheck className={cls} />;
  }
}

export const ProfilePage: React.FC = () => {
  const {
    categories,
    questions,
    userState,
    updateProfile,
    updatePreferences,
    resetProgress,
    exportDatabaseJson,
    importDatabaseJson,
  } = useApp();

  const [name, setName] = useState(userState.profile.name);
  const [targetExam, setTargetExam] = useState(userState.profile.targetExam);
  const [province, setProvince] = useState(userState.profile.province);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || 'Candidato(a)',
      targetExam: targetExam.trim() || 'Concurso Público Geral',
      province,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleExport = () => {
    const content = exportDatabaseJson();
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cultura-geral-angola-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importDatabaseJson(String(reader.result ?? ''));
      setImportFeedback(result.message);
      window.setTimeout(() => setImportFeedback(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const unlockedCount = ACHIEVEMENTS.filter((a) => a.checkUnlocked(userState.progress)).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
            Perfil, Progresso e Conquistas
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Personalize os seus dados de estudo, acompanhe o seu domínio por categoria e faça cópias de segurança.
          </p>
        </div>

        <PWAInstallButton />
      </div>

      {/* Candidate Profile Form + Quick Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSaveProfile}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
            Dados do Candidato
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Nome ou alcunha
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Província
              </label>
              <select
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {PROVINCES_AO.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Objetivo de preparação
            </label>
            <input
              type="text"
              value={targetExam}
              onChange={(e) => setTargetExam(e.target.value)}
              placeholder="Ex.: Concurso Público MINFIN / Saúde / Educação"
              className="mt-1.5 w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {savedNotice ? 'Perfil guardado localmente!' : ''}
            </span>
            <button
              type="submit"
              className="min-h-[42px] rounded-xl bg-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#132E54] dark:bg-emerald-600 dark:hover:bg-emerald-700"
            >
              Guardar Perfil
            </button>
          </div>
        </form>

        {/* Progress Overview */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
              Indicadores Pessoais
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Pontuação</p>
                <p className="font-mono-tabular text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                  {userState.progress.totalPoints}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Melhor sequência</p>
                <p className="font-mono-tabular text-2xl font-bold text-[#0B1F3A] dark:text-white">
                  {userState.progress.bestStreakDays} dias
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Simulados feitos</p>
                <p className="font-mono-tabular text-2xl font-bold text-[#0B1F3A] dark:text-white">
                  {userState.progress.simulationHistory.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Conquistas</p>
                <p className="font-mono-tabular text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                  {unlockedCount}/{ACHIEVEMENTS.length}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            Motor de dados: {dataService.getStorageProviderName()}
          </p>
        </div>
      </div>

      {/* Progress by Category */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
          Domínio por Categoria
        </h2>
        <div className="mt-4 space-y-4">
          {categories.map((cat) => {
            const catQs = questions.filter((q) => q.categoryId === cat.id);
            const correctQs = catQs.filter(
              (q) => userState.progress.answeredQuestions[q.id]?.lastCorrect
            ).length;
            const pct = catQs.length > 0 ? Math.round((correctQs / catQs.length) * 100) : 0;

            return (
              <div key={cat.id}>
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#0B1F3A] dark:text-slate-100">{cat.name}</span>
                  <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                    {correctQs}/{catQs.length} dominadas ({pct}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements */}
      <section className="space-y-4">
        <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
          Conquistas ({unlockedCount}/{ACHIEVEMENTS.length})
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = ach.checkUnlocked(userState.progress);
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border p-4 ${
                  unlocked
                    ? 'border-emerald-200 bg-white dark:border-emerald-900 dark:bg-slate-900'
                    : 'border-slate-200 bg-slate-50/70 opacity-75 dark:border-slate-800 dark:bg-slate-900/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  {renderAchievementIcon(ach.icon, unlocked)}
                  <span
                    className={`text-[11px] font-semibold ${
                      unlocked
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-400'
                    }`}
                  >
                    {unlocked ? 'Desbloqueada' : 'Bloqueada'}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#0B1F3A] dark:text-white">
                  {ach.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {ach.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Preferences & Local Backup */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
          Preferências e Cópias de Segurança
        </h2>

        <div className="mt-4 space-y-3">
          <label className="flex min-h-[40px] cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm dark:border-slate-800 dark:bg-slate-800/50">
            <span className="font-medium text-slate-800 dark:text-slate-200">
              Mostrar aviso de conteúdo inicial demonstrativo no Início
            </span>
            <input
              type="checkbox"
              checked={userState.preferences.showDemoNotice}
              onChange={(e) => updatePreferences({ showDemoNotice: e.target.checked })}
              className="h-4 w-4 accent-emerald-600"
            />
          </label>

          <label className="flex min-h-[40px] cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm dark:border-slate-800 dark:bg-slate-800/50">
            <span className="font-medium text-slate-800 dark:text-slate-200">
              Modo Escuro (Tema Noturno)
            </span>
            <input
              type="checkbox"
              checked={userState.preferences.darkMode}
              onChange={(e) => updatePreferences({ darkMode: e.target.checked })}
              className="h-4 w-4 accent-emerald-600"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <Download className="h-4 w-4" />
            <span>Exportar Backup JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <Upload className="h-4 w-4" />
            <span>Importar Backup JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reiniciar Progresso</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[42px] rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirmar Reinício
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[42px] rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>

        {importFeedback && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            <span>{importFeedback}</span>
          </p>
        )}
      </section>
    </div>
  );
};
