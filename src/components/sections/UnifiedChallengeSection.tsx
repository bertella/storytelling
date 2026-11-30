import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { UserMode } from '../../types/lab';
import { FinalChallengeSection } from './FinalChallengeSection';
import { DesignChallengePart } from './history/ColorLabAndChallengePart';

interface UnifiedChallengeSectionProps {
  mode: UserMode;
  auditAnswers: Record<string, string>;
  onAnswerAudit: (questionId: string, optionId: string) => void;
  challengeAnswers: Record<string, string>;
  conclusionDraft: string;
  decisionDraft: string;
  onAnswerStep: (stepId: string, optionId: string) => void;
  onUpdateDrafts: (patch: {
    challengeConclusionDraft?: string;
    challengeDecisionDraft?: string;
  }) => void;
}

export const UnifiedChallengeSection: React.FC<UnifiedChallengeSectionProps> = ({
  mode,
  auditAnswers,
  onAnswerAudit,
  challengeAnswers,
  conclusionDraft,
  decisionDraft,
  onAnswerStep,
  onUpdateDrafts,
}) => {
  const [tab, setTab] = useState<'audit' | 'business-case'>('audit');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={() => setTab('audit')}
          className={`rounded-xl border px-4 py-2.5 text-left transition ${
            tab === 'audit'
              ? 'border-blue-700 bg-blue-50 text-slate-900'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <span
            className={`font-mono text-[10px] font-bold uppercase ${
              tab === 'audit' ? 'text-blue-700' : 'text-slate-400'
            }`}
          >
            Parte A · Diseño de información
          </span>
          <p className="mt-0.5 text-xs font-bold">Auditar y rediseñar un dashboard fallido</p>
        </button>

        <button
          type="button"
          onClick={() => setTab('business-case')}
          className={`rounded-xl border px-4 py-2.5 text-left transition ${
            tab === 'business-case'
              ? 'border-blue-700 bg-blue-50 text-slate-900'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <span
            className={`font-mono text-[10px] font-bold uppercase ${
              tab === 'business-case' ? 'text-blue-700' : 'text-slate-400'
            }`}
          >
            Parte B · Decisión de negocio
          </span>
          <p className="mt-0.5 text-xs font-bold">Caso comercial Andes Commerce y entrega (.md)</p>
        </button>
      </div>

      {tab === 'audit' ? (
        <>
          <DesignChallengePart mode={mode} answers={auditAnswers} onAnswer={onAnswerAudit} />
          <div className="flex justify-end border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={() => {
                setTab('business-case');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <span>Continuar con la Parte B · Caso comercial</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </>
      ) : (
        <FinalChallengeSection
          mode={mode}
          answers={challengeAnswers}
          conclusionDraft={conclusionDraft}
          decisionDraft={decisionDraft}
          onAnswerStep={onAnswerStep}
          onUpdateDrafts={onUpdateDrafts}
        />
      )}
    </div>
  );
};
