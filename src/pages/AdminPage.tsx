import React, { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  KeyRound,
  Lock,
  Plus,
  RotateCcw,
  Shield,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { dataService } from '../services/dataService';
import {
  Category,
  DifficultyLevel,
  EbookItem,
  Question,
  VerificationStatus,
} from '../types';

type AdminSection = 'perguntas' | 'categorias' | 'biblioteca' | 'sistema';

export const AdminPage: React.FC = () => {
  const {
    categories,
    questions,
    ebooks,
    saveCategory,
    deleteCategory,
    saveQuestion,
    deleteQuestion,
    saveEbook,
    deleteEbook,
    restoreSeedContent,
  } = useApp();

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [activeSection, setActiveSection] = useState<AdminSection>('perguntas');
  const [feedback, setFeedback] = useState<string | null>(null);

  // Question Form State
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [qCategoryId, setQCategoryId] = useState(categories[0]?.id ?? 'cat-historia');
  const [qPrompt, setQPrompt] = useState('');
  const [qOpt0, setQOpt0] = useState('');
  const [qOpt1, setQOpt1] = useState('');
  const [qOpt2, setQOpt2] = useState('');
  const [qOpt3, setQOpt3] = useState('');
  const [qCorrect, setQCorrect] = useState<0 | 1 | 2 | 3>(0);
  const [qExplanation, setQExplanation] = useState('');
  const [qDifficulty, setQDifficulty] = useState<DifficultyLevel>('basico');
  const [qSource, setQSource] = useState('');
  const [qVerifiedAt, setQVerifiedAt] = useState(new Date().toISOString().slice(0, 10));
  const [qStatus, setQStatus] = useState<VerificationStatus>('verified');
  const [qSearch, setQSearch] = useState('');
  const [confirmDeleteQId, setConfirmDeleteQId] = useState<string | null>(null);

  // Category Form State
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catIcon, setCatIcon] = useState<Category['iconName']>('BookOpen');
  const [catAccent, setCatAccent] = useState<Category['accentColor']>('navy');
  const [catError, setCatError] = useState<string | null>(null);

  // eBook Form State
  const [ebTitle, setEbTitle] = useState('');
  const [ebSubtitle, setEbSubtitle] = useState('');
  const [ebCategoryId, setEbCategoryId] = useState(categories[0]?.id ?? 'cat-historia');
  const [ebFormat, setEbFormat] = useState<EbookItem['format']>('Leitura Offline');
  const [ebExternalUrl, setEbExternalUrl] = useState('');
  const [ebDescription, setEbDescription] = useState('');
  const [ebChapterTitle, setEbChapterTitle] = useState('');
  const [ebChapterBody, setEbChapterBody] = useState('');
  const [ebSource, setEbSource] = useState('');

  // PIN Update State
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmRestore, setConfirmRestore] = useState(false);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 3500);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (dataService.verifyAdminPin(pinInput)) {
      setIsUnlocked(true);
      setPinError('');
      setPinInput('');
    } else {
      setPinError('Código PIN incorreto. Verifique o PIN local de administração.');
    }
  };

  const resetQuestionForm = () => {
    setEditingQuestionId(null);
    setQCategoryId(categories[0]?.id ?? 'cat-historia');
    setQPrompt('');
    setQOpt0('');
    setQOpt1('');
    setQOpt2('');
    setQOpt3('');
    setQCorrect(0);
    setQExplanation('');
    setQDifficulty('basico');
    setQSource('');
    setQVerifiedAt(new Date().toISOString().slice(0, 10));
    setQStatus('verified');
  };

  const startEditQuestion = (q: Question) => {
    setEditingQuestionId(q.id);
    setQCategoryId(q.categoryId);
    setQPrompt(q.prompt);
    setQOpt0(q.options[0]);
    setQOpt1(q.options[1]);
    setQOpt2(q.options[2]);
    setQOpt3(q.options[3]);
    setQCorrect(q.correctIndex);
    setQExplanation(q.explanation);
    setQDifficulty(q.difficulty);
    setQSource(q.source);
    setQVerifiedAt(q.verifiedAt);
    setQStatus(q.verificationStatus);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim() || !qOpt0.trim() || !qOpt1.trim() || !qOpt2.trim() || !qOpt3.trim() || !qSource.trim()) {
      showToast('Preencha o enunciado, as 4 opções e a fonte de verificação.');
      return;
    }

    const now = new Date().toISOString();
    const record: Question = {
      id: editingQuestionId ?? `q-${Date.now()}`,
      categoryId: qCategoryId,
      prompt: qPrompt.trim(),
      options: [qOpt0.trim(), qOpt1.trim(), qOpt2.trim(), qOpt3.trim()],
      correctIndex: qCorrect,
      explanation: qExplanation.trim() || 'Sem explicação adicional registada.',
      difficulty: qDifficulty,
      source: qSource.trim(),
      verifiedAt: qVerifiedAt || now.slice(0, 10),
      verificationStatus: qStatus,
      createdAt: editingQuestionId ? now : now,
      updatedAt: now,
    };

    saveQuestion(record);
    resetQuestionForm();
    showToast(editingQuestionId ? 'Pergunta atualizada com sucesso.' : 'Nova pergunta adicionada ao banco.');
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    const slug = catName
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-');

    const cat: Category = {
      id: editingCatId ?? `cat-${Date.now()}`,
      name: catName.trim(),
      slug,
      description: catDesc.trim() || 'Área temática de estudo.',
      iconName: catIcon,
      accentColor: catAccent,
      order: editingCatId
        ? categories.find((c) => c.id === editingCatId)?.order ?? categories.length + 1
        : categories.length + 1,
    };
    saveCategory(cat);
    setEditingCatId(null);
    setCatName('');
    setCatDesc('');
    setCatError(null);
    showToast('Categoria guardada.');
  };

  const handleAddEbook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ebTitle.trim() || !ebSource.trim()) {
      showToast('Indique pelo menos o título e a fonte do manual.');
      return;
    }

    const item: EbookItem = {
      id: `ebook-${Date.now()}`,
      title: ebTitle.trim(),
      subtitle: ebSubtitle.trim() || 'Material de preparação',
      author: 'Equipa Editorial Local',
      categoryId: ebCategoryId,
      pagesCount: Math.max(4, ebChapterBody.trim() ? 10 : 8),
      format: ebFormat,
      externalUrl: ebExternalUrl.trim() || undefined,
      description: ebDescription.trim() || 'Manual adicionado pela área administrativa.',
      source: ebSource.trim(),
      verifiedAt: new Date().toISOString().slice(0, 10),
      verificationStatus: 'verified',
      chapters: ebChapterBody.trim()
        ? [
            {
              id: `cap-${Date.now()}`,
              title: ebChapterTitle.trim() || 'Capítulo 1 — Conteúdo Principal',
              content: ebChapterBody
                .split('\n\n')
                .map((p) => p.trim())
                .filter(Boolean),
            },
          ]
        : [],
    };
    saveEbook(item);
    setEbTitle('');
    setEbSubtitle('');
    setEbExternalUrl('');
    setEbDescription('');
    setEbChapterTitle('');
    setEbChapterBody('');
    setEbSource('');
    showToast('Material adicionado à Biblioteca Digital.');
  };

  if (!isUnlocked) {
    return (
      <div className="mx-auto max-w-md py-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1F3A] text-white dark:bg-emerald-600">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-[#0B1F3A] dark:text-white">
            Área Administrativa Protegida
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Proteção local por PIN para gerir categorias, perguntas com fonte verificada e biblioteca digital.
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            PIN inicial de acesso local: <strong className="font-mono-tabular">2026</strong> (pode alterar após entrar).
          </p>

          <form onSubmit={handleUnlock} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Código PIN
              </label>
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Introduza o PIN"
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            {pinError && (
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{pinError}</p>
            )}

            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#132E54] dark:bg-emerald-600 dark:hover:bg-emerald-700"
            >
              Desbloquear Administração
            </button>
          </form>
        </div>
      </div>
    );
  }

  const visibleQuestions = questions.filter((q) => {
    const s = qSearch.trim().toLowerCase();
    if (!s) return true;
    return q.prompt.toLowerCase().includes(s) || q.source.toLowerCase().includes(s);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
            Administração de Conteúdos
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Crie, edite e verifique perguntas com fonte oficial, categorias e materiais da biblioteca.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsUnlocked(false)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <Lock className="h-4 w-4" />
          <span>Bloquear Painel</span>
        </button>
      </div>

      {feedback && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200">
          <CheckCircle2 className="h-4 w-4" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Admin Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['perguntas', `Perguntas (${questions.length})`],
            ['categorias', `Categorias (${categories.length})`],
            ['biblioteca', `Biblioteca (${ebooks.length})`],
            ['sistema', 'Segurança e Dados'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveSection(id)}
            className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              activeSection === id
                ? 'bg-[#0B1F3A] text-white dark:bg-emerald-600'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Section: Perguntas */}
      {activeSection === 'perguntas' && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveQuestion}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                {editingQuestionId ? 'Editar Pergunta' : 'Adicionar Nova Pergunta'}
              </h2>
              {editingQuestionId && (
                <button
                  type="button"
                  onClick={resetQuestionForm}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400"
                >
                  Cancelar edição
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Categoria
                </label>
                <select
                  value={qCategoryId}
                  onChange={(e) => setQCategoryId(e.target.value)}
                  className="mt-1 w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Dificuldade
                </label>
                <select
                  value={qDifficulty}
                  onChange={(e) => setQDifficulty(e.target.value as DifficultyLevel)}
                  className="mt-1 w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="basico">Básico</option>
                  <option value="intermedio">Intermédio</option>
                  <option value="avancado">Avançado</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Estado de Verificação
                </label>
                <select
                  value={qStatus}
                  onChange={(e) => setQStatus(e.target.value as VerificationStatus)}
                  className="mt-1 w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="verified">Verificada</option>
                  <option value="demo">Demonstração</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Enunciado da Pergunta
              </label>
              <textarea
                rows={2}
                required
                value={qPrompt}
                onChange={(e) => setQPrompt(e.target.value)}
                placeholder="Escreva a pergunta com clareza..."
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(
                [
                  [0, 'Opção A', qOpt0, setQOpt0],
                  [1, 'Opção B', qOpt1, setQOpt1],
                  [2, 'Opção C', qOpt2, setQOpt2],
                  [3, 'Opção D', qOpt3, setQOpt3],
                ] as const
              ).map(([idx, label, val, setter]) => (
                <div key={idx}>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {label}
                    </label>
                    <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <input
                        type="radio"
                        name="correct-opt"
                        checked={qCorrect === idx}
                        onChange={() => setQCorrect(idx)}
                        className="accent-emerald-600"
                      />
                      <span>Correta</span>
                    </label>
                  </div>
                  <input
                    type="text"
                    required
                    value={val}
                    onChange={(e) => setter(e.target.value)}
                    className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Explicação Pedagógica
              </label>
              <textarea
                rows={2}
                value={qExplanation}
                onChange={(e) => setQExplanation(e.target.value)}
                placeholder="Explique por que razão a resposta é a correta..."
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Fonte de Verificação (Obrigatória)
                </label>
                <input
                  type="text"
                  required
                  value={qSource}
                  onChange={(e) => setQSource(e.target.value)}
                  placeholder="Ex.: Constituição da República de Angola, Art. 18.º"
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Data de Verificação
                </label>
                <input
                  type="date"
                  value={qVerifiedAt}
                  onChange={(e) => setQVerifiedAt(e.target.value)}
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" />
              <span>{editingQuestionId ? 'Guardar Alterações' : 'Adicionar Pergunta'}</span>
            </button>
          </form>

          {/* Existing Questions List */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Banco de Perguntas ({visibleQuestions.length})
              </h3>
              <input
                type="search"
                value={qSearch}
                onChange={(e) => setQSearch(e.target.value)}
                placeholder="Filtrar perguntas..."
                className="min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleQuestions.map((q) => {
                const cat = categories.find((c) => c.id === q.categoryId)?.name ?? 'Sem categoria';
                return (
                  <div
                    key={q.id}
                    className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {cat} · {q.verificationStatus === 'demo' ? 'Demonstração' : 'Verificada'} ·{' '}
                        {q.verifiedAt}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#0B1F3A] dark:text-white">
                        {q.prompt}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                        Fonte: {q.source}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEditQuestion(q)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Editar</span>
                      </button>

                      {confirmDeleteQId === q.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            deleteQuestion(q.id);
                            setConfirmDeleteQId(null);
                            showToast('Pergunta removida.');
                          }}
                          className="min-h-[36px] rounded-lg bg-rose-600 px-3 py-1 text-xs font-semibold text-white"
                        >
                          Confirmar
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteQId(q.id)}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Section: Categorias */}
      {activeSection === 'categorias' && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveCategory}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
              {editingCatId ? 'Editar Categoria' : 'Nova Categoria de Estudo'}
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Nome da Categoria
                </label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Ícone
                </label>
                <select
                  value={catIcon}
                  onChange={(e) => setCatIcon(e.target.value as Category['iconName'])}
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="Landmark">História / Monumento</option>
                  <option value="MapPin">Geografia / Mapa</option>
                  <option value="Scale">Direito / Justiça</option>
                  <option value="TrendingUp">Economia</option>
                  <option value="Music">Cultura e Artes</option>
                  <option value="Building2">Instituições</option>
                  <option value="BookOpen">Livro / Geral</option>
                  <option value="Globe">Atualidade</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Cor de destaque
                </label>
                <select
                  value={catAccent}
                  onChange={(e) => setCatAccent(e.target.value as Category['accentColor'])}
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="navy">Azul-Marinho</option>
                  <option value="emerald">Verde-Esmeralda</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Descrição
              </label>
              <input
                type="text"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="min-h-[42px] rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                {editingCatId ? 'Guardar Categoria' : 'Criar Categoria'}
              </button>
              {editingCatId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCatId(null);
                    setCatName('');
                    setCatDesc('');
                  }}
                  className="text-xs font-semibold text-slate-500"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          {catError && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-300">
              {catError}
            </p>
          )}

          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white p-6 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {categories.map((cat) => {
              const qCount = questions.filter((q) => q.categoryId === cat.id).length;
              return (
                <div key={cat.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {cat.name}{' '}
                      <span className="font-mono-tabular text-xs font-normal text-slate-500">
                        ({qCount} perguntas)
                      </span>
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{cat.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(cat.id);
                        setCatName(cat.name);
                        setCatDesc(cat.description);
                        setCatIcon(cat.iconName);
                        setCatAccent(cat.accentColor);
                      }}
                      className="min-h-[36px] rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const res = deleteCategory(cat.id);
                        if (!res.success && res.error) {
                          setCatError(res.error);
                        } else {
                          setCatError(null);
                          showToast('Categoria removida.');
                        }
                      }}
                      className="min-h-[36px] rounded-lg border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-700 dark:border-rose-900 dark:text-rose-400"
                    >
                      Apagar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Section: Biblioteca */}
      {activeSection === 'biblioteca' && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddEbook}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
              Adicionar eBook ou Manual à Biblioteca Digital
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Título
                </label>
                <input
                  type="text"
                  required
                  value={ebTitle}
                  onChange={(e) => setEbTitle(e.target.value)}
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Subtítulo
                </label>
                <input
                  type="text"
                  value={ebSubtitle}
                  onChange={(e) => setEbSubtitle(e.target.value)}
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Categoria
                </label>
                <select
                  value={ebCategoryId}
                  onChange={(e) => setEbCategoryId(e.target.value)}
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Formato
                </label>
                <select
                  value={ebFormat}
                  onChange={(e) => setEbFormat(e.target.value as EbookItem['format'])}
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="Leitura Offline">Leitura Offline</option>
                  <option value="PDF Preparado">PDF Preparado</option>
                  <option value="EPUB Preparado">EPUB Preparado</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Ligação PDF/EPUB externa (opcional)
                </label>
                <input
                  type="url"
                  value={ebExternalUrl}
                  onChange={(e) => setEbExternalUrl(e.target.value)}
                  placeholder="https://..."
                  className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Descrição e Fonte de Verificação
              </label>
              <div className="mt-1 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={ebDescription}
                  onChange={(e) => setEbDescription(e.target.value)}
                  placeholder="Resumo do conteúdo..."
                  className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <input
                  type="text"
                  required
                  value={ebSource}
                  onChange={(e) => setEbSource(e.target.value)}
                  placeholder="Fonte oficial (obrigatória)"
                  className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Capítulo para Leitura Offline (Opcional)
              </label>
              <input
                type="text"
                value={ebChapterTitle}
                onChange={(e) => setEbChapterTitle(e.target.value)}
                placeholder="Título do capítulo..."
                className="mt-1 w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <textarea
                rows={3}
                value={ebChapterBody}
                onChange={(e) => setEbChapterBody(e.target.value)}
                placeholder="Texto do capítulo para leitura sem internet..."
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" />
              <span>Adicionar à Biblioteca</span>
            </button>
          </form>

          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white p-6 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {ebooks.map((b) => (
              <div key={b.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-bold text-[#0B1F3A] dark:text-white">{b.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {b.format} · {b.source}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    deleteEbook(b.id);
                    showToast('Material removido da biblioteca.');
                  }}
                  className="min-h-[36px] rounded-lg border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-700 dark:border-rose-900 dark:text-rose-400"
                >
                  Remover
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section: Sistema */}
      {activeSection === 'sistema' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-emerald-600" />
              <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Alterar PIN Administrativo Local
              </h2>
            </div>

            <input
              type="password"
              value={oldPin}
              onChange={(e) => setOldPin(e.target.value)}
              placeholder="PIN atual"
              className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <input
              type="password"
              value={newPin}
              onChange={(e) => setNewPin(e.target.value)}
              placeholder="Novo PIN (mínimo 4 dígitos)"
              className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <button
              type="button"
              onClick={() => {
                if (dataService.updateAdminPin(oldPin, newPin)) {
                  setOldPin('');
                  setNewPin('');
                  showToast('PIN administrativo atualizado.');
                } else {
                  showToast('PIN atual inválido ou novo PIN demasiado curto.');
                }
              }}
              className="min-h-[42px] rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white dark:bg-emerald-600"
            >
              Atualizar PIN
            </button>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-[#0B1F3A] dark:text-emerald-400" />
              <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Arquitetura de Dados e Reposição
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Todos os registos estão isolados no serviço <code className="font-mono">dataService</code> em armazenamento local persistente, preparado para migração direta para Firebase Firestore sem reescrever componentes.
            </p>

            {!confirmRestore ? (
              <button
                type="button"
                onClick={() => setConfirmRestore(true)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Repor Base de Demonstração Inicial</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    restoreSeedContent();
                    setConfirmRestore(false);
                    showToast('Conteúdo demonstrativo inicial reposto.');
                  }}
                  className="min-h-[42px] rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  Confirmar Reposição
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRestore(false)}
                  className="min-h-[42px] rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
