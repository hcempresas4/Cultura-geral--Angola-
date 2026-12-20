import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EbookItem } from '../types';

export const LibraryPage: React.FC = () => {
  const {
    categories,
    ebooks,
    userState,
    markEbookRead,
    updatePreferences,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCat, setFilterCat] = useState<string | 'todas'>('todas');
  const [activeEbook, setActiveEbook] = useState<EbookItem | null>(null);

  const filteredEbooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ebooks.filter((item) => {
      if (filterCat !== 'todas' && item.categoryId !== filterCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [ebooks, filterCat, searchQuery]);

  const fontSizeClass =
    userState.preferences.readerFontSize === 'sm'
      ? 'text-sm leading-relaxed'
      : userState.preferences.readerFontSize === 'lg'
        ? 'text-lg leading-loose'
        : 'text-base leading-relaxed';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0B1F3A] dark:text-white sm:text-3xl">
          Biblioteca Digital
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Manuais e cadernos digitais preparados para leitura offline e futura expansão com ficheiros PDF e EPUB.
        </p>
      </div>

      {/* Search & Category Filter */}
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Pesquisar título, tema ou descrição..."
            className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          aria-label="Filtrar por categoria"
          className="min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-slate-700 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="todas">Todas as áreas</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </section>

      {/* eBook Cards */}
      {filteredEbooks.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <BookMarked className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-3 text-base font-semibold text-[#0B1F3A] dark:text-white">
            Nenhum material encontrado
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Ajuste os termos de pesquisa ou selecione outra categoria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredEbooks.map((book) => {
            const catName =
              categories.find((c) => c.id === book.categoryId)?.name ?? 'Cultura Geral';
            const isRead = userState.progress.readEbookIds.includes(book.id);

            return (
              <article
                key={book.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white sm:flex-row dark:border-slate-800 dark:bg-slate-900"
              >
                {/* Cover Slot */}
                <div className="relative h-52 w-full shrink-0 bg-[#0B1F3A] sm:h-auto sm:w-44">
                  {book.coverImage ? (
                    <img
                      src={book.coverImage}
                      alt={`Capa de ${book.title}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0B1F3A] to-[#11395E] p-4 text-white">
                      <BookOpen className="h-7 w-7 text-emerald-400" />
                      <div>
                        <p className="text-[11px] font-medium text-emerald-300">{catName}</p>
                        <p className="mt-1 text-sm font-bold leading-snug line-clamp-3">
                          {book.title}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {catName} · {book.format} · {book.pagesCount} págs ·{' '}
                      {book.verificationStatus === 'demo' ? 'Demonstração' : 'Verificado'}
                    </p>
                    <h2 className="mt-1.5 text-base font-bold text-[#0B1F3A] dark:text-white">
                      {book.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {book.subtitle}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {book.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {isRead ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Lido
                        </span>
                      ) : (
                        `Fonte: ${book.source.split('—')[0].trim()}`
                      )}
                    </span>

                    <div className="flex items-center gap-2">
                      {book.externalUrl && (
                        <a
                          href={book.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Ficheiro</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveEbook(book)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-emerald-600 dark:hover:bg-emerald-700"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Ler Manual</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Integrated Offline Reader Modal */}
      {activeEbook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-title"
        >
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div className="min-w-0">
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Leitor Offline · {activeEbook.format}
                </p>
                <h2
                  id="reader-title"
                  className="truncate text-base font-bold text-[#0B1F3A] sm:text-lg dark:text-white"
                >
                  {activeEbook.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="hidden items-center gap-1 rounded-lg bg-slate-100 p-1 sm:flex dark:bg-slate-800">
                  {(['sm', 'md', 'lg'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updatePreferences({ readerFontSize: sz })}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                        userState.preferences.readerFontSize === sz
                          ? 'bg-white text-[#0B1F3A] shadow-xs dark:bg-slate-700 dark:text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveEbook(null)}
                  aria-label="Fechar leitor"
                  className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6 sm:p-8">
              {activeEbook.chapters.length === 0 ? (
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Este registo está preparado para anexar capítulos ou ligação externa na Área Administrativa.
                </p>
              ) : (
                activeEbook.chapters.map((ch) => (
                  <section key={ch.id} className="space-y-3">
                    <h3 className="text-lg font-bold text-[#0B1F3A] dark:text-white">
                      {ch.title}
                    </h3>
                    {ch.content.map((para, idx) => (
                      <p
                        key={idx}
                        className={`${fontSizeClass} text-slate-700 dark:text-slate-200`}
                      >
                        {para}
                      </p>
                    ))}
                  </section>
                ))
              )}

              <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Fonte: {activeEbook.source} · Verificado em {activeEbook.verifiedAt}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setActiveEbook(null)}
                className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Fechar
              </button>

              <button
                type="button"
                onClick={() => {
                  markEbookRead(activeEbook.id);
                  setActiveEbook(null);
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {userState.progress.readEbookIds.includes(activeEbook.id)
                    ? 'Leitura Registada'
                    : 'Concluir Leitura (+20 pts)'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
