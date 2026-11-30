import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { UserMode } from '../../types/lab';
import { PrinciplesSection } from './PrinciplesSection';
import { VisualizationLabSection } from './VisualizationLabSection';
import { ColorLabPart } from './history/ColorLabAndChallengePart';
import { ColorTheoryPart } from './history/ColorTheoryPart';
import { RuleOfThirdsSection } from './RuleOfThirdsSection';
import { AudienceSection } from './AudienceSection';

interface PrinciplesAndColorSectionProps {
  mode: UserMode;
  principleAnswers: Record<string, string>;
  onAnswerPrinciple: (principleId: string, optionId: string) => void;
  onNextSection: () => void;
}

type ModuleTab =
  | 'principles'
  | 'color-theory'
  | 'unified-lab'
  | 'rule-of-thirds'
  | 'audience';

export const PrinciplesAndColorSection: React.FC<PrinciplesAndColorSectionProps> = ({
  mode,
  principleAnswers,
  onAnswerPrinciple,
  onNextSection,
}) => {
  const [tab, setTab] = useState<ModuleTab>('principles');
  const [labMode, setLabMode] = useState<'visual' | 'palettes'>('visual');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5 border-b border-slate-200 pb-4">
        {[
          { id: 'principles', step: '2A', label: 'Principios del Data Storytelling (8)' },
          { id: 'color-theory', step: '2B', label: 'Psicología, color y daltonismo' },
          { id: 'unified-lab', step: '2C', label: 'Laboratorio interactivo (Gráficos y Paletas)' },
          { id: 'rule-of-thirds', step: '2D', label: 'La regla de los tercios (Grilla 3×3)' },
          { id: 'audience', step: '2E', label: 'Audiencia (Adaptación al usuario)' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as ModuleTab)}
            className={`rounded-xl border px-4 py-2.5 text-left transition ${
              tab === t.id
                ? 'border-blue-700 bg-blue-50 text-slate-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span
              className={`font-mono text-[10px] font-bold uppercase ${
                tab === t.id ? 'text-blue-700' : 'text-slate-400'
              }`}
            >
              {t.step}
            </span>
            <p className="mt-0.5 text-xs font-bold">{t.label}</p>
          </button>
        ))}
      </div>

      {tab === 'principles' && (
        <PrinciplesSection
          mode={mode}
          answers={principleAnswers}
          onAnswer={onAnswerPrinciple}
          onNextSection={() => setTab('color-theory')}
          hideNextButton
        />
      )}

      {tab === 'color-theory' && <ColorTheoryPart />}

      {tab === 'unified-lab' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <p className="font-mono text-xs font-bold text-blue-700 uppercase">
                Laboratorio unificado de diseño y color
              </p>
              <p className="text-xs text-slate-600">
                Alterna entre el laboratorio de estructura/eje Y y el laboratorio de paletas y contraste.
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setLabMode('visual')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  labMode === 'visual' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Estructura, eje Y y ruido
              </button>
              <button
                type="button"
                onClick={() => setLabMode('palettes')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  labMode === 'palettes' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Paletas, énfasis y contraste
              </button>
            </div>
          </div>

          {labMode === 'visual' ? (
            <VisualizationLabSection mode={mode} />
          ) : (
            <ColorLabPart mode={mode} />
          )}
        </div>
      )}

      {tab === 'rule-of-thirds' && <RuleOfThirdsSection />}

      {tab === 'audience' && <AudienceSection />}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <div className="flex gap-2">
          {(['principles', 'color-theory', 'unified-lab', 'rule-of-thirds', 'audience'] as const).map((id, idx) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                tab === id
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              2{String.fromCharCode(65 + idx)}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onNextSection}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          <span>Ir a Elección del gráfico</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
