import React, { useState } from 'react';
import { GraduationCap, Presentation, RotateCcw } from 'lucide-react';
import { UserMode } from '../../types/lab';

interface SubToolbarProps {
  mode: UserMode;
  onChangeMode: (mode: UserMode) => void;
  onResetAll: () => void;
}

export const SubToolbar: React.FC<SubToolbarProps> = ({
  mode,
  onChangeMode,
  onResetAll,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <p className="text-xs text-slate-700">
          Módulo 1 · Introducción a la visualización de datos · Enfoque conceptual:{' '}
          <span className="font-semibold text-slate-900">Google Sheets y Tableau</span>
        </p>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Modo de uso"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeMode('student')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition ${
                mode === 'student'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Estudiante
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('teacher')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition ${
                mode === 'teacher'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              Docente
            </button>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reiniciar</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs">
              <span className="font-medium text-rose-800">¿Reiniciar sesión?</span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="font-bold text-rose-700 hover:underline"
              >
                Sí
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-slate-600 hover:underline"
              >
                No
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
