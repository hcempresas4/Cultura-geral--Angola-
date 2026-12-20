import React, { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>{compact ? 'Instalar' : 'Instalar Aplicação'}</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuideModal(true)}
        className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
      >
        <Smartphone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        <span>{compact ? 'Instalar' : isIOS ? 'Instalar no iPhone' : 'Modo App'}</span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="pwa-guide-title"
                  className="text-lg font-bold text-[#0B1F3A] dark:text-white"
                >
                  Instalar Cultura Geral Angola
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Aceda rapidamente aos simulados e estude sem ligação à internet.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Fechar instruções de instalação"
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400">
                    1.
                  </span>
                  <span>
                    Toque no botão <strong className="inline-flex items-center gap-1">Partilhar <Share className="h-3.5 w-3.5" /></strong> na barra do Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400">
                    2.
                  </span>
                  <span>
                    Deslize para baixo e selecione <strong>Adicionar ao Ecrã Principal</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400">
                    3.
                  </span>
                  <span>Toque em <strong>Adicionar</strong> para concluir a instalação.</span>
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400">
                    1.
                  </span>
                  <span>
                    No Chrome, Edge ou navegador Android, abra o menu do navegador (ícone de três pontos ou barra de endereço).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400">
                    2.
                  </span>
                  <span>
                    Escolha <strong>Instalar aplicação</strong> ou <strong>Adicionar ao ecrã inicial</strong>.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-5 w-full min-h-[44px] rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132E54] dark:bg-emerald-600 dark:hover:bg-emerald-700"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};
