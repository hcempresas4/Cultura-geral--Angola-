import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Lightbulb } from 'lucide-react';
import { CategoryIcon } from '../components/CategoryIcon';
import { useApp } from '../context/AppContext';

export const LearnPage: React.FC = () => {
  const {
    categories,
    studyModules,
    selectedCategoryId,
    setSelectedCategoryId,
    userState,
    toggleModuleCompleted,
    navigateToPracticeCategory,
  } = useApp();

  const activeCategory =
    selectedCategoryId === 'todas'
      ? categories[0]
      : categories.find((c) => c.id === selectedCategoryId) ?? categories[0];

  const activeModules = studyModules.filter((m) => m.categoryId === activeCategory?.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
          Página de Aprendizagem
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Estude os resumos estruturados por área temática antes de responder aos simulados.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isSelected = activeCategory?.id === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                isSelected
                  ? 'bg-[#0B1F3A] text-white dark:bg-emerald-600'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <CategoryIcon name={cat.iconName} className="h-4 w-4" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Study Modules for Selected Category */}
      {activeModules.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-3 text-base font-semibold text-[#0B1F3A] dark:text-white">
            Ainda não existem módulos registados nesta categoria
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Pode praticar diretamente as perguntas disponíveis ou adicionar novos conteúdos na administração.
          </p>
          {activeCategory && (
            <button
              type="button"
              onClick={() => navigateToPracticeCategory(activeCategory.id)}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <span>Ir para Prática</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {activeModules.map((mod) => {
            const isCompleted = userState.progress.completedModuleIds.includes(mod.id);

            return (
              <article
                key={mod.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start dark:border-slate-800">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {activeCategory?.name} · Leitura estimada: {mod.estimatedMinutes} min ·{' '}
                      {mod.verificationStatus === 'demo'
                        ? 'Conteúdo de Demonstração'
                        : 'Verificado'}
                    </p>
                    <h2 className="mt-1.5 text-xl font-bold text-[#0B1F3A] dark:text-white">
                      {mod.title}
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {mod.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleModuleCompleted(mod.id)}
                    className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isCompleted
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{isCompleted ? 'Estudo Concluído' : 'Marcar como Concluído'}</span>
                  </button>
                </div>

                <div className="mt-6 space-y-6">
                  {mod.sections.map((sec) => (
                    <div key={sec.id} className="space-y-3">
                      <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                        {sec.heading}
                      </h3>
                      <p className="max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-200">
                        {sec.content}
                      </p>
                      {sec.keyPoints.length > 0 && (
                        <ul className="space-y-1.5 pt-1">
                          {sec.keyPoints.map((kp, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                              <span>{kp}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
                        Nota para Concursos Públicos
                      </p>
                      <p className="mt-1 text-sm text-emerald-950 dark:text-emerald-100">
                        {mod.examTip}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center dark:border-slate-800">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    <span>
                      Fonte: {mod.source} · Verificado em {mod.verifiedAt}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateToPracticeCategory(mod.categoryId)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132E54] dark:bg-emerald-600 dark:hover:bg-emerald-700"
                  >
                    <span>Praticar Questões desta Categoria</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
