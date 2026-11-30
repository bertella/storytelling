import React, { useMemo, useState } from 'react';
import { CheckCircle2, Download, FileSpreadsheet, XCircle } from 'lucide-react';
import { FINAL_CHALLENGE_DATA, FINAL_CHALLENGE_STEPS } from '../../data/curriculum';
import { UserMode } from '../../types/lab';

interface FinalChallengeSectionProps {
  mode: UserMode;
  answers: Record<string, string>;
  conclusionDraft: string;
  decisionDraft: string;
  onAnswerStep: (stepId: string, optionId: string) => void;
  onUpdateDrafts: (patch: {
    challengeConclusionDraft?: string;
    challengeDecisionDraft?: string;
  }) => void;
}

export const FinalChallengeSection: React.FC<FinalChallengeSectionProps> = ({
  mode,
  answers,
  conclusionDraft,
  decisionDraft,
  onAnswerStep,
  onUpdateDrafts,
}) => {
  const [sortBy, setSortBy] = useState<'revDiff' | 'margin'>('revDiff');

  const sortedRows = useMemo(() => {
    return [...FINAL_CHALLENGE_DATA].sort((a, b) => {
      if (sortBy === 'margin') return a.marginPct - b.marginPct;
      return (a.revQ3 - a.revQ2) / a.revQ2 - (b.revQ3 - b.revQ2) / b.revQ2;
    });
  }, [sortBy]);

  const handleDownloadSummary = () => {
    const step1 = FINAL_CHALLENGE_STEPS[0].options.find((o) => o.id === answers['fc-1'])?.label ?? 'Sin responder';
    const step2 = FINAL_CHALLENGE_STEPS[1].options.find((o) => o.id === answers['fc-2'])?.label ?? 'Sin responder';
    const step3 = FINAL_CHALLENGE_STEPS[2].options.find((o) => o.id === answers['fc-3'])?.label ?? 'Sin responder';

    const md = `# Desafío Final · DATA STORYTELLING LAB

## 1. Hallazgo identificado
${step1}

## 2. Visualización seleccionada para Tableau
${step2}

## 3. Conclusión ejecutiva (Gran Idea)
${conclusionDraft || '(Pendiente de redactar)'}

## 4. Decisión empresarial seleccionada y justificación
- **Opción:** ${step3}
- **Fundamentación propia:** ${decisionDraft || '(Pendiente de redactar)'}
`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'desafio-final-data-storytelling-lab.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
          06 · Desafío final integrado
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Caso empresarial: diagnosticar, visualizar y decidir
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          La dirección comercial detectó que las ventas digitales crecen, pero la rentabilidad total
          de la empresa cayó en Q3 y los reclamos subieron. Analiza la tabla preparada en Google
          Sheets y resuelve paso a paso cómo presentarlo en Tableau y qué decisión recomendar.
        </p>
      </div>

      {/* Step 1: Data Analysis Table */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-bold text-slate-900 uppercase">
              Paso 1 · Analizar los datos (Tabla limpia en Google Sheets)
            </h2>
          </div>

          <div className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setSortBy('revDiff')}
              className={`rounded-sm px-2.5 py-1 font-semibold ${
                sortBy === 'revDiff' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              Ordenar por variación Q2→Q3
            </button>
            <button
              type="button"
              onClick={() => setSortBy('margin')}
              className={`rounded-sm px-2.5 py-1 font-semibold ${
                sortBy === 'margin' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              Ordenar por margen neto
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
              <tr>
                <th className="px-4 py-2.5">Segmento</th>
                <th className="px-3 py-2.5 text-right">Ingresos Q2 ($k)</th>
                <th className="px-3 py-2.5 text-right">Ingresos Q3 ($k)</th>
                <th className="px-3 py-2.5 text-right">Var. %</th>
                <th className="px-3 py-2.5 text-right">Descuento</th>
                <th className="px-3 py-2.5 text-right">Margen Neto</th>
                <th className="px-4 py-2.5 text-right">CSAT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {sortedRows.map((r) => {
                const delta = ((r.revQ3 - r.revQ2) / r.revQ2) * 100;
                return (
                  <tr key={r.segment} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 font-medium text-slate-900">{r.segment}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-slate-600">${r.revQ2}</td>
                    <td className="px-3 py-2.5 text-right font-mono font-semibold text-slate-900">
                      ${r.revQ3}
                    </td>
                    <td
                      className={`px-3 py-2.5 text-right font-mono font-semibold ${
                        delta < -10 ? 'text-rose-700' : 'text-emerald-700'
                      }`}
                    >
                      {delta >= 0 ? `+${delta.toFixed(1)}%` : `${delta.toFixed(1)}%`}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-slate-700">
                      {r.discountPct.toFixed(1)}%
                    </td>
                    <td
                      className={`px-3 py-2.5 text-right font-mono font-semibold ${
                        r.marginPct < 10 ? 'text-rose-700' : 'text-slate-900'
                      }`}
                    >
                      {r.marginPct.toFixed(1)}%
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-700">
                      {r.csat.toFixed(1)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Steps 2, 3, and 5 Decision Checkpoints */}
      <div className="space-y-5">
        {FINAL_CHALLENGE_STEPS.map((step) => {
          const saved = answers[step.id];
          const isOk = saved === step.correctId;
          return (
            <section
              key={step.id}
              className="rounded-xl border border-slate-200 bg-white p-6 space-y-3"
            >
              <p className="font-mono text-xs font-bold text-blue-700 uppercase">
                Paso {step.stepNumber + 1} · {step.title}
              </p>
              <h3 className="text-base font-bold text-slate-900">{step.prompt}</h3>

              <div className="space-y-2">
                {step.options.map((opt) => {
                  const selected = saved === opt.id;
                  const right = step.correctId === opt.id;
                  let cls = 'border-slate-200 bg-white hover:bg-slate-50';
                  if (saved) {
                    if (selected && isOk) cls = 'border-emerald-500 bg-emerald-50';
                    else if (selected && !isOk) cls = 'border-rose-400 bg-rose-50';
                    else if (right && !isOk) cls = 'border-emerald-300 bg-emerald-50/40';
                  } else if (mode === 'teacher' && right) {
                    cls = 'border-blue-300 bg-blue-50/50';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onAnswerStep(step.id, opt.id)}
                      className={`flex w-full items-start gap-2.5 rounded-lg border p-3.5 text-left text-sm transition ${cls}`}
                    >
                      <span className="font-mono text-xs font-bold text-slate-500 uppercase">
                        {opt.id})
                      </span>
                      <span className="text-slate-900">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {saved && (
                <div
                  className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-xs ${
                    isOk
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-rose-200 bg-rose-50 text-rose-900'
                  }`}
                >
                  {isOk ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                  )}
                  <span>{isOk ? step.feedbackCorrect : step.feedbackIncorrect}</span>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Step 4 & Export: Communicate Conclusion & Business Decision */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <p className="font-mono text-xs font-bold text-blue-700 uppercase">
            Paso 5 · Comunicar conclusión y fundamentar decisión
          </p>
          <h2 className="mt-1 font-display text-lg font-bold text-slate-900">
            Redacta tu título conclusivo para Tableau y tu propuesta ejecutiva
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="fc-conclusion"
              className="block text-xs font-bold text-slate-700 uppercase"
            >
              Título de acción / Conclusión principal (1 oración)
            </label>
            <input
              id="fc-conclusion"
              type="text"
              value={conclusionDraft}
              onChange={(e) => onUpdateDrafts({ challengeConclusionDraft: e.target.value })}
              placeholder="Ej.: El sobredescuento del 26,5 % en Sur B2B hundió su margen a 6,4 % sin frenar la caída de ventas"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="fc-decision"
              className="block text-xs font-bold text-slate-700 uppercase"
            >
              Justificación de la decisión empresarial
            </label>
            <textarea
              id="fc-decision"
              rows={3}
              value={decisionDraft}
              onChange={(e) => onUpdateDrafts({ challengeDecisionDraft: e.target.value })}
              placeholder="Explica qué medida comercial propones, por qué mantienes la inversión en canales digitales y qué KPI monitorearás en Q4..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs text-slate-500">
            Tu análisis queda guardado en este navegador.
          </span>
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <Download className="h-4 w-4" />
            Descargar informe del desafío (.md)
          </button>
        </div>

        {mode === 'teacher' && (
          <div className="rounded-lg bg-blue-50/70 p-4 text-xs text-slate-800">
            <strong className="text-blue-950 uppercase">Síntesis docente de cierre: </strong>
            Cierre la clase reforzando la idea central: el mejor gráfico no es el más complejo ni
            colorido, sino el que revela la causa raíz (Sur B2B) y habilita una acción concreta sin
            castigar los segmentos rentables.
          </div>
        )}
      </section>
    </div>
  );
};
