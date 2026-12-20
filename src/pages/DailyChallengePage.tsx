import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Flame, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Question } from '../types';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function getDailySeed(dateStr: string): number {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) % 100000;
  }
  return hash;
}

export const DailyChallengePage: React.FC = () => {
  const { questions, userState, recordDailyChallenge, recordQuestionAnswer } = useApp();

  const todayIso = new Date().toISOString().slice(0, 10);
  const completedRecord = userState.progress.dailyChallenges[todayIso];

  const dailyQuestions = useMemo<Question[]>(() => {
    if (questions.length === 0) return [];
    const seed = getDailySeed(todayIso);
    const ordered = [...questions].sort((a, b) => {
      const va = (a.id.charCodeAt(0) * 19 + a.id.length * 7 + seed) % 101;
      const vb = (b.id.charCodeAt(0) * 19 + b.id.length * 7 + seed) % 101;
      return va - vb;
    });
    return ordered.slice(0, Math.min(5, ordered.length));
  }, [questions, todayIso]);

  const [stepIdx, setStepIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = dailyQuestions[stepIdx];
  const chosenForCurrent = currentQuestion ? selectedAnswers[currentQuestion.id] : undefined;

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion || chosenForCurrent !== undefined) return;
    const isCorrect = optionIdx === currentQuestion.correctIndex;
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
    recordQuestionAnswer(currentQuestion.id, isCorrect, 15);
  };

  const handleNextOrFinish = () => {
    if (stepIdx < dailyQuestions.length - 1) {
      setStepIdx((s) => s + 1);
      return;
    }

    const correctCount = dailyQuestions.filter(
      (q) => selectedAnswers[q.id] === q.correctIndex
    ).length;
    const bonus = correctCount >= 4 ? 25 : 10;

    recordDailyChallenge({
      date: todayIso,
      questionIds: dailyQuestions.map((q) => q.id),
      correctCount,
      totalQuestions: dailyQuestions.length,
      pointsEarned: bonus,
      completedAt: new Date().toISOString(),
    });
    setShowSummary(true);
  };

  if (completedRecord && !showSummary) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
            Desafio Diário
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Série de 5 questões selecionadas diariamente para manter a consistência nos estudos.
          </p>
        </div>

        <section className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 dark:border-emerald-900 dark:bg-slate-900">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Concluído hoje · {todayIso}
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#0B1F3A] dark:text-white">
                  Acertou {completedRecord.correctCount} de {completedRecord.totalQuestions} questões
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Recebeu +{completedRecord.pointsEarned} pontos de bónus diário. Sequência atual:{' '}
                  <strong className="font-mono-tabular">
                    {userState.progress.currentStreakDays}{' '}
                    {userState.progress.currentStreakDays === 1 ? 'dia' : 'dias'}
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Questões do Desafio de Hoje
            </h3>
            <div className="mt-3 space-y-3">
              {dailyQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {idx + 1}. {q.prompt}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Resposta: {OPTION_LETTERS[q.correctIndex]}) {q.options[q.correctIndex]}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {q.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
            Desafio Diário
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Complete as 5 perguntas de hoje ({todayIso}) para ganhar pontos bónus e manter a sua sequência.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] dark:border-slate-800 dark:bg-slate-900 dark:text-white">
          <Flame className="h-4 w-4 text-emerald-600" />
          <span className="font-mono-tabular">
            Sequência: {userState.progress.currentStreakDays}{' '}
            {userState.progress.currentStreakDays === 1 ? 'dia' : 'dias'}
          </span>
        </div>
      </div>

      {showSummary && completedRecord ? (
        <section className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 dark:border-emerald-900 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-[#0B1F3A] dark:text-white">
            Desafio de Hoje Concluído!
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Obteve {completedRecord.correctCount} acertos em {completedRecord.totalQuestions} questões
            e ganhou +{completedRecord.pointsEarned} pontos de bónus diário.
          </p>
          <button
            type="button"
            onClick={() => setShowSummary(false)}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E54] dark:bg-emerald-600"
          >
            Ver Resumo do Dia
          </button>
        </section>
      ) : (
        currentQuestion && (
          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>Desafio de {todayIso}</span>
              <span className="font-mono-tabular">
                Pergunta {stepIdx + 1} de {dailyQuestions.length}
              </span>
            </div>

            <div className="mt-3 flex gap-1.5">
              {dailyQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className={`h-1.5 flex-1 rounded-full ${
                    idx < stepIdx
                      ? 'bg-emerald-600'
                      : idx === stepIdx
                        ? 'bg-[#0B1F3A] dark:bg-emerald-400'
                        : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>

            <h2 className="mt-5 text-lg font-bold text-[#0B1F3A] sm:text-xl dark:text-white">
              {currentQuestion.prompt}
            </h2>

            <div className="mt-5 space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const answered = chosenForCurrent !== undefined;
                const isSelected = chosenForCurrent === idx;
                const isCorrect = currentQuestion.correctIndex === idx;

                let style =
                  'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-100';
                if (answered) {
                  if (isCorrect) {
                    style =
                      'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100';
                  } else if (isSelected) {
                    style =
                      'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-100';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex w-full min-h-[50px] items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors ${style}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-[#0B1F3A] dark:bg-slate-900 dark:text-slate-200">
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span>{option}</span>
                    </div>

                    {answered && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    )}
                    {answered && isSelected && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {chosenForCurrent !== undefined && (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                  <p>{currentQuestion.explanation}</p>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Fonte: {currentQuestion.source} · {currentQuestion.verifiedAt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNextOrFinish}
                  className="w-full min-h-[46px] rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E54] dark:bg-emerald-600 dark:hover:bg-emerald-700"
                >
                  {stepIdx < dailyQuestions.length - 1
                    ? 'Próxima Questão'
                    : 'Finalizar Desafio Diário'}
                </button>
              </div>
            )}
          </article>
        )
      )}
    </div>
  );
};
