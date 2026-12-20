import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DifficultyLevel, Question } from '../types';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const PracticePage: React.FC = () => {
  const {
    categories,
    questions,
    selectedCategoryId,
    setSelectedCategoryId,
    recordQuestionAnswer,
    userState,
  } = useApp();

  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'todas'>('todas');
  const [onlyUnanswered, setOnlyUnanswered] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [sessionStats, setSessionStats] = useState({ answered: 0, correct: 0 });

  const filteredQuestions = useMemo(() => {
    let list = questions.filter((q) => {
      if (selectedCategoryId !== 'todas' && q.categoryId !== selectedCategoryId) return false;
      if (difficultyFilter !== 'todas' && q.difficulty !== difficultyFilter) return false;
      if (onlyUnanswered && userState.progress.answeredQuestions[q.id]) return false;
      return true;
    });

    if (shuffleSeed > 0) {
      list = [...list].sort((a, b) => {
        const ha = (a.id.charCodeAt(0) * 31 + shuffleSeed * 17) % 97;
        const hb = (b.id.charCodeAt(0) * 31 + shuffleSeed * 17) % 97;
        return ha - hb;
      });
    }
    return list;
  }, [questions, selectedCategoryId, difficultyFilter, onlyUnanswered, shuffleSeed, userState.progress.answeredQuestions]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredQuestions.length - 1));
  const currentQuestion: Question | undefined = filteredQuestions[safeIndex];
  const categoryName =
    categories.find((c) => c.id === currentQuestion?.categoryId)?.name ?? 'Cultura Geral';

  const handleSelectFilterCategory = (id: string | 'todas') => {
    setSelectedCategoryId(id);
    setCurrentIndex(0);
    setSelectedOption(null);
  };

  const handleAnswer = (index: number) => {
    if (!currentQuestion || selectedOption !== null) return;
    setSelectedOption(index);
    const isCorrect = index === currentQuestion.correctIndex;
    recordQuestionAnswer(currentQuestion.id, isCorrect, 10);
    setSessionStats((prev) => ({
      answered: prev.answered + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
    }));
  };

  const handleNext = () => {
    if (safeIndex < filteredQuestions.length - 1) {
      setCurrentIndex(safeIndex + 1);
      setSelectedOption(null);
    }
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
      setSelectedOption(null);
    }
  };

  const handleShuffle = () => {
    setShuffleSeed((s) => s + 1);
    setCurrentIndex(0);
    setSelectedOption(null);
  };

  const handleResetFilters = () => {
    setSelectedCategoryId('todas');
    setDifficultyFilter('todas');
    setOnlyUnanswered(false);
    setShuffleSeed(0);
    setCurrentIndex(0);
    setSelectedOption(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
            Praticar Questões
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Responda a perguntas de escolha múltipla com correção imediata e explicação fundamentada.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="font-mono-tabular">
            Sessão: {sessionStats.correct}/{sessionStats.answered} certas
          </span>
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Baralhar</span>
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleSelectFilterCategory('todas')}
            className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              selectedCategoryId === 'todas'
                ? 'bg-[#0B1F3A] text-white dark:bg-emerald-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            Todas ({questions.length})
          </button>
          {categories.map((cat) => {
            const count = questions.filter((q) => q.categoryId === cat.id).length;
            const active = selectedCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectFilterCategory(cat.id)}
                className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0B1F3A] text-white dark:bg-emerald-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['todas', 'basico', 'intermedio', 'avancado'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => {
                  setDifficultyFilter(level);
                  setCurrentIndex(0);
                  setSelectedOption(null);
                }}
                className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  difficultyFilter === level
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {level === 'todas'
                  ? 'Qualquer nível'
                  : level === 'basico'
                    ? 'Básico'
                    : level === 'intermedio'
                      ? 'Intermédio'
                      : 'Avançado'}
              </button>
            ))}
          </div>

          <label className="flex min-h-[36px] cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={onlyUnanswered}
              onChange={(e) => {
                setOnlyUnanswered(e.target.checked);
                setCurrentIndex(0);
                setSelectedOption(null);
              }}
              className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
            />
            <span>Apenas não respondidas</span>
          </label>
        </div>
      </section>

      {/* Question Card */}
      {!currentQuestion ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-base font-semibold text-[#0B1F3A] dark:text-white">
            Nenhuma pergunta corresponde aos filtros selecionados.
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Experimente limpar os filtros ou selecionar outra categoria de estudo.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E54] dark:bg-emerald-600"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Limpar Filtros</span>
          </button>
        </div>
      ) : (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>
              {categoryName} · Nível{' '}
              {currentQuestion.difficulty === 'basico'
                ? 'Básico'
                : currentQuestion.difficulty === 'intermedio'
                  ? 'Intermédio'
                  : 'Avançado'}{' '}
              ·{' '}
              {currentQuestion.verificationStatus === 'demo'
                ? 'Demonstração'
                : 'Verificada'}
            </span>
            <span className="font-mono-tabular font-semibold text-[#0B1F3A] dark:text-slate-200">
              Questão {safeIndex + 1} de {filteredQuestions.length}
            </span>
          </div>

          <h2 className="mt-5 text-lg font-bold leading-snug text-[#0B1F3A] sm:text-xl dark:text-white">
            {currentQuestion.prompt}
          </h2>

          {/* Options */}
          <div className="mt-6 space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isAnswered = selectedOption !== null;
              const isSelected = selectedOption === idx;
              const isCorrectOption = currentQuestion.correctIndex === idx;

              let buttonStyle =
                'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#0B1F3A] hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-slate-600';

              if (isAnswered) {
                if (isCorrectOption) {
                  buttonStyle =
                    'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100';
                } else if (isSelected) {
                  buttonStyle =
                    'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-100';
                } else {
                  buttonStyle =
                    'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleAnswer(idx)}
                  className={`flex w-full min-h-[52px] items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors ${buttonStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono-tabular mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-[#0B1F3A] shadow-xs dark:bg-slate-900 dark:text-slate-200">
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="leading-relaxed">{option}</span>
                  </div>

                  {isAnswered && isCorrectOption && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="hidden sm:inline">Correta</span>
                    </span>
                  )}

                  {isAnswered && isSelected && !isCorrectOption && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-rose-700 dark:text-rose-400">
                      <XCircle className="h-4 w-4" />
                      <span className="hidden sm:inline">Incorreta</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Explanation */}
          {selectedOption !== null && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="flex items-center gap-2 text-sm font-bold">
                {selectedOption === currentQuestion.correctIndex ? (
                  <span className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-5 w-5" />
                    Resposta Correta! (+10 pts na primeira tentativa)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 text-rose-700 dark:text-rose-400">
                    <XCircle className="h-5 w-5" />
                    Resposta Incorreta — A opção correta é a {OPTION_LETTERS[currentQuestion.correctIndex]}
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {currentQuestion.explanation}
              </p>

              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Fonte: {currentQuestion.source} · Data de verificação: {currentQuestion.verifiedAt}
              </p>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <button
              type="button"
              onClick={handlePrev}
              disabled={safeIndex === 0}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] disabled:opacity-40 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={safeIndex >= filteredQuestions.length - 1}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white disabled:opacity-40 hover:bg-[#132E54] dark:bg-emerald-600 dark:hover:bg-emerald-700"
            >
              <span>Seguinte</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      )}
    </div>
  );
};
