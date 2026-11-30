import React from 'react';
import { Clock, RotateCcw, X } from 'lucide-react';
import { ClassTimeBlock, LabSectionId, UserMode } from '../../types/lab';

interface EffectiveBlock extends ClassTimeBlock {
  minutes: number;
}

interface ScheduleDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  mode: UserMode;
  blocks: EffectiveBlock[];
  totalMinutes: number;
  onUpdateMinutes: (blockId: string, minutes: number) => void;
  onResetDefaults: () => void;
  onNavigateSection: (sectionId: LabSectionId) => void;
}

export const ScheduleDrawer: React.FC<ScheduleDrawerProps> = ({
  isOpen,
  onClose,
  mode,
  blocks,
  totalMinutes,
  onUpdateMinutes,
  onResetDefaults,
  onNavigateSection,
}) => {
  if (!isOpen) return null;

  const byCategory = blocks.reduce<Record<string, number>>((acc, b) => {
    acc[b.category] = (acc[b.category] ?? 0) + b.minutes;
    return acc;
  }, {});

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Distribución de la clase de 120 minutos"
    >
      <div className="flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Clock className="h-5 w-5 text-blue-700" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Guía de clase · 120 minutos
              </h2>
              <p className="text-xs text-slate-500">
                Distribución en bloques de aprendizaje, demostración y práctica visual.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            aria-label="Cerrar guía de clase"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-4">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase">Total</p>
              <p className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                {totalMinutes} min
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase">Demostración</p>
              <p className="font-mono text-base font-bold text-blue-700 tabular-nums">
                {byCategory['Demostración'] ?? 0} min
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase">Aprendizaje</p>
              <p className="font-mono text-base font-bold text-slate-800 tabular-nums">
                {byCategory['Aprendizaje'] ?? 0} min
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase">Práctica</p>
              <p className="font-mono text-base font-bold text-emerald-700 tabular-nums">
                {byCategory['Práctica'] ?? 0} min
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {blocks.map((block) => (
              <div
                key={block.id}
                className="rounded-lg border border-slate-200 bg-white p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
                      {block.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigateSection(block.sectionId);
                        onClose();
                      }}
                      className="block text-left text-sm font-bold text-slate-900 hover:text-blue-700"
                    >
                      {block.label}
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      type="number"
                      min={5}
                      max={60}
                      step={5}
                      value={block.minutes}
                      onChange={(e) => onUpdateMinutes(block.id, Number(e.target.value) || 5)}
                      aria-label={`Minutos para ${block.label}`}
                      className="w-16 rounded-md border border-slate-300 px-2 py-1 text-right font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none"
                    />
                    <span className="text-xs text-slate-500">min</span>
                  </div>
                </div>

                {mode === 'teacher' && (
                  <p className="rounded-md bg-blue-50/70 px-3 py-2 text-xs text-slate-700">
                    <strong className="text-blue-900">Guía docente: </strong>
                    {block.teacherCue}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar 120 min
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
