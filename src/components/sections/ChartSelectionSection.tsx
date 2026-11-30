import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { UserMode } from '../../types/lab';
import { BeforeAfterSection } from './BeforeAfterSection';
import { ChartMappingSection } from './ChartMappingSection';

interface ChartSelectionSectionProps {
  mode: UserMode;
  mappingAnswers: Record<string, string>;
  onAnswerMapping: (questionId: string, optionId: string) => void;
  onNextSection: () => void;
}

export const ChartSelectionSection: React.FC<ChartSelectionSectionProps> = ({
  mode,
  mappingAnswers,
  onAnswerMapping,
  onNextSection,
}) => {
  const [tab, setTab] = useState<'mapping' | 'before-after'>('mapping');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTab('mapping')}
            className={`rounded-lg border px-4 py-2 text-left text-xs font-bold transition ${
              tab === 'mapping'
                ? 'border-blue-700 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            3A · Mapeo al objetivo analítico
          </button>
          <button
            type="button"
            onClick={() => setTab('before-after')}
            className={`rounded-lg border px-4 py-2 text-left text-xs font-bold transition ${
              tab === 'before-after'
                ? 'border-blue-700 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            3B · Galería Antes y después (6 casos)
          </button>
        </div>
      </div>

      {tab === 'mapping' ? (
        <ChartMappingSection
          mode={mode}
          answers={mappingAnswers}
          onAnswer={onAnswerMapping}
          onNextSection={() => setTab('before-after')}
          hideNextButton
        />
      ) : (
        <BeforeAfterSection onNextSection={onNextSection} hideNextButton />
      )}

      <div className="flex justify-end border-t border-slate-200 pt-5">
        {tab === 'mapping' ? (
          <button
            type="button"
            onClick={() => {
              setTab('before-after');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <span>Ver Galería Antes y después</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <span>Ir a Dashboards</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
