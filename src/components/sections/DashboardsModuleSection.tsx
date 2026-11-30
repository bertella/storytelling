import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { UserMode } from '../../types/lab';
import { DashboardDesignAndPredictionSection } from './DashboardDesignAndPredictionSection';
import { EnterpriseDashboardSection } from './EnterpriseDashboardSection';

interface DashboardsModuleSectionProps {
  mode: UserMode;
  designAnswers: Record<string, string>;
  dashboardAnswers: Record<string, string>;
  onAnswerDesign: (questionId: string, optionId: string) => void;
  onAnswerDashboard: (questionId: string, optionId: string) => void;
  onNextSection: () => void;
}

export const DashboardsModuleSection: React.FC<DashboardsModuleSectionProps> = ({
  mode,
  designAnswers,
  dashboardAnswers,
  onAnswerDesign,
  onAnswerDashboard,
  onNextSection,
}) => {
  const [tab, setTab] = useState<'design-principles' | 'live-dashboard'>('design-principles');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-2 sm:inline-grid border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={() => setTab('design-principles')}
          className={`rounded-lg border px-4 py-2 text-left text-xs font-bold transition ${
            tab === 'design-principles'
              ? 'border-blue-700 bg-blue-50 text-blue-800'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          4A · Principios y herramientas de diseño
        </button>
        <button
          type="button"
          onClick={() => setTab('live-dashboard')}
          className={`rounded-lg border px-4 py-2 text-left text-xs font-bold transition ${
            tab === 'live-dashboard'
              ? 'border-blue-700 bg-blue-50 text-blue-800'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          4B · Dashboard empresarial en vivo
        </button>
      </div>

      {tab === 'design-principles' ? (
        <DashboardDesignAndPredictionSection
          mode={mode}
          answers={designAnswers}
          onAnswer={onAnswerDesign}
          onNextSection={() => setTab('live-dashboard')}
          sectionPart="design"
          hideNextButton
        />
      ) : (
        <EnterpriseDashboardSection
          mode={mode}
          answers={dashboardAnswers}
          onAnswer={onAnswerDashboard}
          onNextSection={onNextSection}
          hideNextButton
        />
      )}

      <div className="flex justify-end border-t border-slate-200 pt-5">
        {tab === 'design-principles' ? (
          <button
            type="button"
            onClick={() => {
              setTab('live-dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <span>Explorar Dashboard empresarial en vivo</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <span>Volver al Inicio e Historia</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
