import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { STORYTELLING_PRINCIPLES } from '../../data/curriculum';
import { PrincipleItem, UserMode } from '../../types/lab';

interface PrinciplesSectionProps {
  mode: UserMode;
  answers: Record<string, string>;
  onAnswer: (principleId: string, optionId: string) => void;
  onNextSection: () => void;
  hideNextButton?: boolean;
}

export const PrinciplesSection: React.FC<PrinciplesSectionProps> = ({
  mode,
  answers,
  onAnswer,
  onNextSection,
  hideNextButton = false,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = STORYTELLING_PRINCIPLES[selectedIdx] ?? STORYTELLING_PRINCIPLES[0];
  const savedOption = answers[current.id];
  const isCorrect = savedOption === current.practice.correctId;

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
          02 · Principios del Data Storytelling
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Ocho decisiones visuales para transformar datos en argumentos claros
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Navigation Rail: 8 Principles */}
        <div className="space-y-1.5 lg:col-span-4">
          {STORYTELLING_PRINCIPLES.map((item, idx) => {
            const active = idx === selectedIdx;
            const answered = Boolean(answers[item.id]);
            const ok = answers[item.id] === item.practice.correctId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-3 text-left transition ${
                  active
                    ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`font-mono text-xs font-bold shrink-0 ${
                      active ? 'text-blue-700' : 'text-slate-400'
                    }`}
                  >
                    0{item.order}
                  </span>
                  <span className="truncate text-sm font-semibold">{item.title}</span>
                </div>
                {answered && (
                  <span className="shrink-0">
                    {ok ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600" />
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Stage: Visual Diagram + Brief Explanation + Business Example + Practice */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <span className="font-mono text-xs font-semibold text-blue-700">
                Principio {current.order} de {STORYTELLING_PRINCIPLES.length} ·{' '}
                {current.businessExample.domain}
              </span>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                {current.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {current.briefExplanation}
              </p>
            </div>

            {/* Visual Demonstration Stage */}
            <PrincipleMicroVisual kind={current.visualKind} />

            {/* Business Example & Tool Tip */}
            <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 md:grid-cols-2">
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Ejemplo empresarial
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-800">
                  {current.businessExample.context}
                </p>
              </div>
              <div className="border-t border-slate-200 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
                <p className="text-[11px] font-bold text-blue-800 uppercase">
                  Aplicación Google Sheets / Tableau
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {current.businessExample.toolTip}
                </p>
              </div>
            </div>

            {/* Interactive Practice */}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              <p className="text-xs font-bold text-slate-500 uppercase">Actividad práctica</p>
              <p className="text-sm font-semibold text-slate-900">{current.practice.prompt}</p>
              <div className="space-y-2">
                {current.practice.options.map((opt) => {
                  const isSelected = savedOption === opt.id;
                  const isTrueOpt = current.practice.correctId === opt.id;
                  let cls = 'border-slate-200 bg-white hover:bg-slate-50';
                  if (savedOption) {
                    if (isSelected && isCorrect) cls = 'border-emerald-500 bg-emerald-50';
                    else if (isSelected && !isCorrect) cls = 'border-rose-400 bg-rose-50';
                    else if (isTrueOpt && !isCorrect) cls = 'border-emerald-300 bg-emerald-50/40';
                  } else if (mode === 'teacher' && isTrueOpt) {
                    cls = 'border-blue-300 bg-blue-50/50';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onAnswer(current.id, opt.id)}
                      className={`flex w-full items-start gap-2.5 rounded-lg border p-3 text-left text-sm transition ${cls}`}
                    >
                      <span className="font-mono text-xs font-bold text-slate-500 uppercase">
                        {opt.id})
                      </span>
                      <span className="text-slate-800">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {savedOption && (
                <div
                  className={`flex items-start gap-2.5 rounded-lg border p-3 text-xs ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-rose-200 bg-rose-50 text-rose-900'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                  )}
                  <span>
                    {isCorrect
                      ? current.practice.feedbackCorrect
                      : current.practice.feedbackIncorrect}
                  </span>
                </div>
              )}

              {mode === 'teacher' && (
                <p className="rounded-md bg-blue-50/70 px-3 py-2 text-xs text-slate-800">
                  <strong className="text-blue-900">Guía docente: </strong>
                  {current.teacherNote}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={selectedIdx === 0}
              onClick={() => setSelectedIdx((i) => Math.max(0, i - 1))}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              ← Principio anterior
            </button>

            {selectedIdx < STORYTELLING_PRINCIPLES.length - 1 ? (
              <button
                type="button"
                onClick={() => setSelectedIdx((i) => i + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                <span>Siguiente principio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : !hideNextButton ? (
              <button
                type="button"
                onClick={onNextSection}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <span>Ir a Historia y Teoría del Color</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

/* Crisp Interactive / Visual Micro-Diagrams for each Principle */
const PrincipleMicroVisual: React.FC<{ kind: PrincipleItem['visualKind'] }> = ({ kind }) => {
  if (kind === 'context-audience') {
    return (
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
        <div className="rounded-md border border-slate-200 bg-white p-3">
          <p className="font-mono text-[11px] font-bold text-slate-500 uppercase">
            Exploratorio (Para ti)
          </p>
          <svg viewBox="0 0 220 75" className="mt-2 h-16 w-full">
            <polyline fill="none" stroke="#94A3B8" strokeWidth="1.5" points="10,55 45,30 80,48 115,20 150,40 185,25 210,45" />
            <polyline fill="none" stroke="#CBD5E1" strokeWidth="1.2" points="10,25 45,45 80,22 115,52 150,28 185,55 210,30" />
            <polyline fill="none" stroke="#CBD5E1" strokeWidth="1.2" points="10,40 45,58 80,35 115,44 150,58 185,35 210,60" />
          </svg>
          <p className="text-[11px] text-slate-600">Múltiples cruces e hipótesis en Google Sheets / Tableau.</p>
        </div>
        <div className="rounded-md border border-blue-200 bg-white p-3">
          <p className="font-mono text-[11px] font-bold text-blue-700 uppercase">
            Explicativo (Para quien decide)
          </p>
          <svg viewBox="0 0 220 75" className="mt-2 h-16 w-full">
            <polyline fill="none" stroke="#1D4ED8" strokeWidth="3" points="10,48 55,44 100,46 145,22 205,18" />
            <circle cx="145" cy="22" r="4" fill="#D97706" />
          </svg>
          <p className="text-[11px] text-slate-700">Solo la señal clave que respalda la decisión.</p>
        </div>
      </div>
    );
  }

  if (kind === 'main-message') {
    return (
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-md border border-slate-200 bg-white p-3">
            <span className="font-bold text-slate-500 uppercase">Título descriptivo (débil)</span>
            <p className="mt-1 font-medium text-slate-600">"Embudo de compras móviles Q3"</p>
          </div>
          <div className="rounded-md border border-blue-200 bg-white p-3">
            <span className="font-bold text-blue-700 uppercase">Mensaje principal (fuerte)</span>
            <p className="mt-1 font-semibold text-slate-900">
              "El 42 % abandona al ver el envío al final: mostrarlo en el carrito recupera $28 k/mes."
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'declutter-noise') {
    return (
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
        <div className="rounded border-2 border-slate-700 bg-white p-3">
          <p className="text-[11px] font-semibold text-slate-500">Con ruido visual</p>
          <svg viewBox="0 0 200 75" className="mt-1 h-16 w-full">
            {[15, 35, 55].map((y) => (
              <line key={y} x1="10" y1={y} x2="190" y2={y} stroke="#475569" strokeWidth="1.2" />
            ))}
            <rect x="25" y="25" width="24" height="40" fill="#EF4444" stroke="#000" />
            <rect x="70" y="18" width="24" height="47" fill="#10B981" stroke="#000" />
            <rect x="115" y="32" width="24" height="33" fill="#8B5CF6" stroke="#000" />
          </svg>
        </div>
        <div className="rounded border border-slate-200 bg-white p-3">
          <p className="text-[11px] font-semibold text-blue-700">Sin bordes ni grilla densa</p>
          <svg viewBox="0 0 200 75" className="mt-1 h-16 w-full">
            <line x1="10" y1="65" x2="190" y2="65" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="25" y="25" width="24" height="40" rx="2" fill="#CBD5E1" />
            <rect x="70" y="18" width="24" height="47" rx="2" fill="#1D4ED8" />
            <rect x="115" y="32" width="24" height="33" rx="2" fill="#CBD5E1" />
          </svg>
        </div>
      </div>
    );
  }

  if (kind === 'intentional-color' || kind === 'direct-attention') {
    const vals = [32, 29, 34, 31, 68];
    return (
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-semibold text-slate-800">
          Display Programático duplica el CAC promedio frente al resto de campañas
        </p>
        <svg viewBox="0 0 420 95" className="mt-2 h-24 w-full">
          <line x1="20" y1="80" x2="400" y2="80" stroke="#CBD5E1" />
          {vals.map((v, i) => {
            const h = (v / 80) * 60;
            const alert = i === 4;
            return (
              <g key={i}>
                <rect
                  x={40 + i * 74}
                  y={80 - h}
                  width="42"
                  height={h}
                  rx="2"
                  fill={alert ? '#D97706' : '#CBD5E1'}
                />
                <text
                  x={61 + i * 74}
                  y={74 - h}
                  textAnchor="middle"
                  className={`font-mono text-[10px] font-bold ${
                    alert ? 'fill-amber-800' : 'fill-slate-600'
                  }`}
                >
                  ${v}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (kind === 'visual-hierarchy') {
    const sorted = [
      { name: 'Norte', val: 92 },
      { name: 'Centro', val: 78 },
      { name: 'Cuyo', val: 54 },
      { name: 'Sur', val: 31 },
    ];
    return (
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
        {sorted.map((r, i) => (
          <div key={r.name} className="grid grid-cols-12 items-center gap-2 text-xs">
            <span className="col-span-2 text-right font-semibold text-slate-700">{r.name}</span>
            <div className="col-span-8 h-4 rounded-xs bg-slate-200">
              <div
                className={`h-full rounded-xs ${i === 0 ? 'bg-blue-700' : 'bg-slate-500'}`}
                style={{ width: `${r.val}%` }}
              />
            </div>
            <span className="col-span-2 font-mono font-bold text-slate-800">{r.val}%</span>
          </div>
        ))}
      </div>
    );
  }

  if (kind === 'choose-chart') {
    return (
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3 text-xs">
        <div className="rounded border border-slate-200 bg-white p-3">
          <p className="font-bold text-blue-800">Tendencia temporal</p>
          <p className="mt-1 text-slate-600">Líneas continuas con intervalos regulares.</p>
        </div>
        <div className="rounded border border-slate-200 bg-white p-3">
          <p className="font-bold text-blue-800">Comparar categorías</p>
          <p className="mt-1 text-slate-600">Barras desde 0 % (horizontales para nombres largos).</p>
        </div>
        <div className="rounded border border-slate-200 bg-white p-3">
          <p className="font-bold text-blue-800">Relación / Margen</p>
          <p className="mt-1 text-slate-600">Dispersión para 2 variables; Cascada para rentabilidad.</p>
        </div>
      </div>
    );
  }

  // titles-annotations
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-bold text-slate-900">
        Las entregas demoradas duplicaron reclamos desde julio
      </p>
      <svg viewBox="0 0 380 85" className="mt-2 h-20 w-full overflow-visible">
        <polyline fill="none" stroke="#94A3B8" strokeWidth="2.5" points="20,62 90,58 160,55 230,28 300,20" />
        <circle cx="230" cy="28" r="5" fill="#D97706" />
        <line x1="230" y1="28" x2="250" y2="14" stroke="#D97706" strokeDasharray="2 2" />
        <text x="255" y="17" className="fill-amber-800 text-[10px] font-bold">
          Cambio de operador logístico
        </text>
      </svg>
    </div>
  );
};
