import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Flame,
  Info,
  Timer,
  Trophy,
  X,
} from 'lucide-react';
import { CategoryIcon } from '../components/CategoryIcon';
import { useApp } from '../context/AppContext';

export const HomePage: React.FC = () => {
  const {
    categories,
    questions,
    studyModules,
    ebooks,
    userState,
    setActiveTab,
    navigateToStudyCategory,
    navigateToPracticeCategory,
    updatePreferences,
  } = useApp();

  const answeredEntries = Object.values(userState.progress.answeredQuestions);
  const totalAnswered = answeredEntries.length;
  const totalCorrect = answeredEntries.filter((e) => e.lastCorrect).length;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const todayIso = new Date().toISOString().slice(0, 10);
  const todayDone = Boolean(userState.progress.dailyChallenges[todayIso]);

  return (
    <div className="space-y-8">
      {/* Transparent Demonstration Content Banner */}
      {userState.preferences.showDemoNotice && (
        <section
          aria-label="Informação sobre conteúdo demonstrativo"
          className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
            <div className="text-sm text-slate-700 dark:text-slate-200">
              <span className="font-semibold text-[#0B1F3A] dark:text-white">
                Base Inicial de Demonstração:
              </span>{' '}
              As perguntas, resumos e manuais iniciais estão claramente identificados como conteúdo demonstrativo com fonte e data de verificação. Utilize a Área Administrativa para validar, editar ou acrescentar novos conteúdos oficiais.
            </div>
          </div>
          <button
            type="button"
            onClick={() => updatePreferences({ showDemoNotice: false })}
            aria-label="Ocultar aviso"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-end rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 sm:self-center dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
            <span>Ocultar</span>
          </button>
        </section>
      )}

      {/* Hero Split Section */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#0B1F3A] p-6 text-white sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-medium text-emerald-300">
              Preparação para Concursos Públicos · {userState.profile.targetExam}
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Bem-vindo(a), {userState.profile.name}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Estude temas essenciais de Angola com resumos estruturados, perguntas comentadas com referência de fonte, simulados cronometrados e biblioteca offline.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('simulados')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
            >
              <Timer className="h-4 w-4" />
              <span>Iniciar Simulado</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('desafio')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
            >
              <Flame className="h-4 w-4 text-emerald-300" />
              <span>{todayDone ? 'Ver Desafio de Hoje' : 'Desafio Diário'}</span>
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 lg:col-span-5 dark:border-slate-800">
          <div className="relative h-52 w-full sm:h-64 lg:h-full">
            <img
              src="/src/assets/images/hero_cultura_angola_1797603392436.jpg"
              alt="Ilustração editorial de estudo e cultura angolana"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-xs font-medium text-emerald-300">
                {questions.length} questões · {studyModules.length} módulos · {ebooks.length} manuais
              </p>
              <p className="mt-0.5 text-sm font-semibold">
                Disponível para estudo contínuo mesmo sem internet
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Summary Strip */}
      <section aria-label="Resumo do progresso">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Questões praticadas
            </p>
            <p className="mt-1 font-mono-tabular text-2xl font-bold text-[#0B1F3A] dark:text-white">
              {totalAnswered}
              <span className="text-sm font-normal text-slate-400"> / {questions.length}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Taxa de acerto
            </p>
            <p className="mt-1 font-mono-tabular text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {accuracy}%
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Pontuação total
            </p>
            <p className="mt-1 font-mono-tabular text-2xl font-bold text-[#0B1F3A] dark:text-white">
              {userState.progress.totalPoints}
              <span className="text-sm font-normal text-slate-400"> pts</span>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Sequência ativa
            </p>
            <p className="mt-1 font-mono-tabular text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {userState.progress.currentStreakDays}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                {' '}
                {userState.progress.currentStreakDays === 1 ? 'dia' : 'dias'}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Study Categories */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A] dark:text-white">
              Categorias de Estudo
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Escolha uma área temática para ler os resumos ou praticar perguntas comentadas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateToPracticeCategory('todas')}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            <span>Praticar todas as áreas</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const catQuestions = questions.filter((q) => q.categoryId === cat.id);
            const answeredInCat = catQuestions.filter(
              (q) => userState.progress.answeredQuestions[q.id]
            ).length;
            const pct =
              catQuestions.length > 0
                ? Math.round((answeredInCat / catQuestions.length) * 100)
                : 0;

            return (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        cat.accentColor === 'emerald'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-slate-100 text-[#0B1F3A] dark:bg-slate-800 dark:text-slate-100'
                      }`}
                    >
                      <CategoryIcon name={cat.iconName} className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400">
                      {catQuestions.length} questões · {pct}%
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#0B1F3A] dark:text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigateToStudyCategory(cat.id)}
                      className="flex-1 min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                    >
                      Aprender
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToPracticeCategory(cat.id)}
                      className="flex-1 min-h-[40px] rounded-xl bg-[#0B1F3A] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#132E54] dark:bg-emerald-600 dark:hover:bg-emerald-700"
                    >
                      Praticar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() => setActiveTab('aprender')}
          className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0B1F3A] dark:bg-slate-800 dark:text-emerald-400">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Guias de Aprendizagem
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Resumos objetivos com pontos-chave e dicas práticas de exame.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('biblioteca')}
          className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
            <BookMarked className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Biblioteca Digital
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Manuais digitais e eBooks preparados para leitura offline.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('perfil')}
          className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0B1F3A] dark:bg-slate-800 dark:text-emerald-400">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Perfil e Conquistas
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Acompanhe o seu histórico de simulados, domínio e medalhas.
            </p>
          </div>
        </button>
      </section>

      <footer className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
        <span>Cultura Geral Angola · Aplicação Web Progressiva de Preparação</span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className="font-medium text-slate-600 hover:text-[#0B1F3A] dark:text-slate-300 dark:hover:text-white"
          >
            Área Administrativa
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('perfil')}
            className="font-medium text-slate-600 hover:text-[#0B1F3A] dark:text-slate-300 dark:hover:text-white"
          >
            Preferências e Backup
          </button>
        </div>
      </footer>
    </div>
  );
};
