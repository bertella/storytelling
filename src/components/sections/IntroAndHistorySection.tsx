import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { UserMode } from '../../types/lab';
import { IntroSection } from './IntroSection';
import { HistoryTimelinePart } from './history/HistoryTimelinePart';

interface IntroAndHistorySectionProps {
  mode: UserMode;
  historyAnswers: Record<string, string>;
  onAnswerHistory: (questionId: string, optionId: string) => void;
  onNextSection: () => void;
}

export const IntroAndHistorySection: React.FC<IntroAndHistorySectionProps> = ({
  mode,
  historyAnswers,
  onAnswerHistory,
  onNextSection,
}) => {
  const [tab, setTab] = useState<'compare' | 'history'>('compare');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="grid grid-cols-2 gap-2 sm:w-auto">
          <button
            type="button"
            onClick={() => setTab('compare')}
            className={`rounded-lg border px-4 py-2 text-left text-xs font-bold transition ${
              tab === 'compare'
                ? 'border-blue-700 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            1A · Comparación inicial
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`rounded-lg border px-4 py-2 text-left text-xs font-bold transition ${
              tab === 'history'
                ? 'border-blue-700 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            1B · Evolución histórica (Minard 1869)
          </button>
        </div>

        <button
          type="button"
          onClick={tab === 'compare' ? () => setTab('history') : onNextSection}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          <span>
            {tab === 'compare' ? 'Continuar con Historia de los gráficos' : 'Ir a Principios y Color'}
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {tab === 'compare' ? (
        <IntroSection mode={mode} onNextSection={() => setTab('history')} hideNextButton />
      ) : (
        <HistoryTimelinePart mode={mode} answers={historyAnswers} onAnswer={onAnswerHistory} />
      )}

      <div className="flex justify-end border-t border-slate-200 pt-5">
        {tab === 'compare' ? (
          <button
            type="button"
            onClick={() => {
              setTab('history');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <span>Explorar Historia (Playfair, Nightingale y Minard)</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <span>Ir a Principios y Color</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
