import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Question, SimulationAnswerRecord, SimulationAttempt } from '../types';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

type SimPhase = 'setup' | 'running' | 'review';

interface SimPreset {
  id: string;
  title: string;
  questionCount: number;
  minutes: number;
  description: string;
}

const PRESETS: SimPreset[] = [
  {
    id: 'rapido',
    title: 'Simulado Rápido',
    questionCount: 8,
    minutes: 8,
    description: 'Treino ágil para revisão rápida de conhecimentos gerais.',
  },
  {
    id: 'concurso',
    title: 'Simulado Concurso Público',
    questionCount: 15,
    minutes: 18,
    description: 'Prova completa com tempo controlado semelhante ao exame real.',
  },
  {
    id: 'intensivo',
    title: 'Maratona Geral',
    questionCount: 24,
    minutes: 30,
    description: 'Avaliação abrangente cobrindo todo o banco disponível.',
  },
];

function formatSeconds(totalSec: number): string {
  const m = Math.floor(Math.max(0, totalSec) / 60);
  const s = Math.max(0, totalSec) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const SimulationsPage: React.FC = () => {
  const { categories, questions, userState, recordSimulationAttempt } = useApp();

  const [phase, setPhase] = useState<SimPhase>('setup');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('concurso');
  const [categoryId, setCategoryId] = useState<string | 'todas'>('todas');

  const [simQuestions, setSimQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timeLimitSeconds, setTimeLimitSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lastAttempt, setLastAttempt] = useState<SimulationAttempt | null>(null);

  const finishCalledRef = useRef(false);

  const finishSimulation = () => {
    if (finishCalledRef.current || simQuestions.length === 0) return;
    finishCalledRef.current = true;

    const records: SimulationAnswerRecord[] = simQuestions.map((q) => {
      const sel = answers[q.id] ?? null;
      return {
        questionId: q.id,
        selectedIndex: sel,
        isCorrect: sel !== null && sel === q.correctIndex,
      };
    });

    const correctCount = records.filter((r) => r.isCorrect).length;
    const scorePercent = Math.round((correctCount / simQuestions.length) * 100);
    const durationSeconds = Math.max(1, timeLimitSeconds - secondsLeft);
    const preset = PRESETS.find((p) => p.id === selectedPresetId) ?? PRESETS[1];

    const attempt: SimulationAttempt = {
      id: `sim-${Date.now()}`,
      modeTitle: preset.title,
      categoryId,
      totalQuestions: simQuestions.length,
      correctAnswers: correctCount,
      scorePercent,
      durationSeconds,
      timeLimitSeconds,
      completedAt: new Date().toISOString(),
      answers: records,
    };

    recordSimulationAttempt(attempt);
    setLastAttempt(attempt);
    setPhase('review');
  };

  useEffect(() => {
    if (phase !== 'running' || isPaused) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase, isPaused]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0 && !finishCalledRef.current) {
      finishSimulation();
    }
  });

  const startSimulation = () => {
    const preset = PRESETS.find((p) => p.id === selectedPresetId) ?? PRESETS[1];
    const pool =
      categoryId === 'todas'
        ? [...questions]
        : questions.filter((q) => q.categoryId === categoryId);

    if (pool.length === 0) return;

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, Math.min(preset.questionCount, shuffled.length));
    const limitSec = Math.max(60, Math.round((chosen.length / preset.questionCount) * preset.minutes * 60));

    finishCalledRef.current = false;
    setSimQuestions(chosen);
    setAnswers({});
    setCurrentIdx(0);
    setTimeLimitSeconds(limitSec);
    setSecondsLeft(limitSec);
    setIsPaused(false);
    setLastAttempt(null);
    setPhase('running');
  };

  if (phase === 'setup') {
    const availableCount =
      categoryId === 'todas'
        ? questions.length
        : questions.filter((q) => q.categoryId === categoryId).length;

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
            Simulados com Cronómetro
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Treine em condições reais de concurso público com gestão de tempo e revisão comentada.
          </p>
        </div>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PRESETS.map((preset) => {
            const active = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedPresetId(preset.id)}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors ${
                  active
                    ? 'border-emerald-600 bg-emerald-50/60 dark:border-emerald-500 dark:bg-emerald-950/30'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Timer className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                    <span className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {Math.min(preset.questionCount, availableCount)} questões · {preset.minutes} min
                    </span>
                  </div>
                  <h2 className="mt-3 text-base font-bold text-[#0B1F3A] dark:text-white">
                    {preset.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    {preset.description}
                  </p>
                </div>
              </button>
            );
          })}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
            Área temática do simulado
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategoryId('todas')}
              className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                categoryId === 'todas'
                  ? 'bg-[#0B1F3A] text-white dark:bg-emerald-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              Todas as categorias ({questions.length})
            </button>
            {categories.map((cat) => {
              const count = questions.filter((q) => q.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryId(cat.id)}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    categoryId === cat.id
                      ? 'bg-[#0B1F3A] text-white dark:bg-emerald-600'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {availableCount} questões disponíveis para esta seleção.
            </p>
            <button
              type="button"
              disabled={availableCount === 0}
              onClick={startSimulation}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-40"
            >
              <Play className="h-4 w-4" />
              <span>Começar Simulado Agora</span>
            </button>
          </div>
        </section>

        {/* Recent Simulations */}
        {userState.progress.simulationHistory.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
              Últimos Simulados Realizados
            </h3>
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {userState.progress.simulationHistory.slice(0, 5).map((sim) => (
                <div
                  key={sim.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#0B1F3A] dark:text-white">
                      {sim.modeTitle}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(sim.completedAt).toLocaleDateString('pt-AO')} · Tempo:{' '}
                      {formatSeconds(sim.durationSeconds)}
                    </p>
                  </div>
                  <div className="font-mono-tabular text-right">
                    <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {sim.scorePercent}%
                    </span>
                    <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                      ({sim.correctAnswers}/{sim.totalQuestions})
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (phase === 'running') {
    const activeQ = simQuestions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const isLowTime = secondsLeft <= 60;

    return (
      <div className="space-y-6">
        {/* Top Timer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-2 rounded-xl px-3 py-2 font-mono-tabular text-base font-bold ${
                isLowTime
                  ? 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  : 'bg-slate-100 text-[#0B1F3A] dark:bg-slate-800 dark:text-white'
              }`}
            >
              {isLowTime ? (
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              ) : (
                <Clock className="h-4 w-4 text-emerald-600" />
              )}
              <span>{formatSeconds(secondsLeft)}</span>
            </div>
            {isLowTime && (
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                Tempo a terminar
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              <span>{isPaused ? 'Retomar' : 'Pausar'}</span>
            </button>

            <button
              type="button"
              onClick={finishSimulation}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <span>Entregar Prova ({answeredCount}/{simQuestions.length})</span>
            </button>
          </div>
        </div>

        {/* Question Map */}
        <div className="flex flex-wrap gap-1.5">
          {simQuestions.map((q, idx) => {
            const isCurr = idx === currentIdx;
            const isAnswered = answers[q.id] !== undefined;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`font-mono-tabular flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                  isCurr
                    ? 'bg-[#0B1F3A] text-white dark:bg-emerald-500'
                    : isAnswered
                      ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {isPaused ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <Pause className="mx-auto h-8 w-8 text-[#0B1F3A] dark:text-emerald-400" />
            <h2 className="mt-3 text-lg font-bold text-[#0B1F3A] dark:text-white">
              Simulado em Pausa
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              O cronómetro está pausado. Clique em retomar para continuar a prova.
            </p>
            <button
              type="button"
              onClick={() => setIsPaused(false)}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Play className="h-4 w-4" />
              <span>Retomar Simulado</span>
            </button>
          </div>
        ) : (
          activeQ && (
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400">
                Questão {currentIdx + 1} de {simQuestions.length}
              </p>
              <h2 className="mt-3 text-lg font-bold text-[#0B1F3A] sm:text-xl dark:text-white">
                {activeQ.prompt}
              </h2>

              <div className="mt-6 space-y-3">
                {activeQ.options.map((opt, idx) => {
                  const chosen = answers[activeQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [activeQ.id]: idx }))}
                      className={`flex w-full min-h-[52px] items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors ${
                        chosen
                          ? 'border-[#0B1F3A] bg-slate-100 text-[#0B1F3A] dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-white'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span
                        className={`font-mono-tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          chosen
                            ? 'bg-[#0B1F3A] text-white dark:bg-emerald-600'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0B1F3A] disabled:opacity-40 dark:border-slate-700 dark:text-white"
                >
                  Anterior
                </button>
                {currentIdx < simQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => i + 1)}
                    className="min-h-[44px] rounded-xl bg-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#132E54] dark:bg-emerald-600"
                  >
                    Seguinte
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishSimulation}
                    className="min-h-[44px] rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Concluir e Corrigir
                  </button>
                )}
              </div>
            </article>
          )
        )}
      </div>
    );
  }

  // Review Phase
  return (
    <div className="space-y-6">
      {lastAttempt && (
        <section className="rounded-2xl border border-slate-200 bg-[#0B1F3A] p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium text-emerald-300">
                Resultado do {lastAttempt.modeTitle}
              </p>
              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                Pontuação: {lastAttempt.scorePercent}% ({lastAttempt.correctAnswers}/
                {lastAttempt.totalQuestions})
              </h1>
              <p className="mt-2 text-sm text-slate-200">
                Tempo utilizado: {formatSeconds(lastAttempt.durationSeconds)} ·{' '}
                {lastAttempt.scorePercent >= 70
                  ? 'Excelente desempenho para nível de concurso!'
                  : 'Continue a rever os módulos de estudo para reforçar os pontos falhados.'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Trophy className="h-10 w-10 text-emerald-400" />
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Novo Simulado</span>
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#0B1F3A] dark:text-white">
          Correção Detalhada
        </h2>
        {simQuestions.map((q, idx) => {
          const sel = answers[q.id];
          const isCorrect = sel !== undefined && sel === q.correctIndex;
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono-tabular font-semibold text-slate-500 dark:text-slate-400">
                  Questão {idx + 1}
                </span>
                {isCorrect ? (
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Acertou
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-400">
                    <XCircle className="h-4 w-4" />
                    {sel === undefined ? 'Não respondida' : 'Errou'}
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm font-bold text-[#0B1F3A] dark:text-white">{q.prompt}</p>

              <div className="mt-3 space-y-1 text-xs">
                {sel !== undefined && (
                  <p className="text-slate-600 dark:text-slate-300">
                    Sua resposta:{' '}
                    <strong>
                      {OPTION_LETTERS[sel]}) {q.options[sel]}
                    </strong>
                  </p>
                )}
                <p className="text-emerald-700 dark:text-emerald-400">
                  Resposta correta:{' '}
                  <strong>
                    {OPTION_LETTERS[q.correctIndex]}) {q.options[q.correctIndex]}
                  </strong>
                </p>
              </div>

              <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                {q.explanation} — <span className="text-slate-500 dark:text-slate-400">{q.source}</span>
              </p>
            </div>
          );
        })}
      </section>
    </div>
  );
};
