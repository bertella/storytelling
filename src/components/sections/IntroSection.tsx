import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, XCircle } from 'lucide-react';
import { UserMode } from '../../types/lab';

interface IntroSectionProps {
  mode: UserMode;
  onNextSection: () => void;
  hideNextButton?: boolean;
}

const INTRO_DATA = [
  { label: 'Norte · Retail', margin: 24.2 },
  { label: 'Centro · Retail', margin: 23.5 },
  { label: 'Norte · E-comm', margin: 21.8 },
  { label: 'Cuyo · E-comm', margin: 21.0 },
  { label: 'Centro · E-comm', margin: 20.1 },
  { label: 'Sur · Mayorista', margin: 6.4, alert: true },
];

type FocusAspect = 'all' | 'axis' | 'noise' | 'color' | 'title';

export const IntroSection: React.FC<IntroSectionProps> = ({
  mode,
  onNextSection,
  hideNextButton = false,
}) => {
  const [viewMode, setViewMode] = useState<'compare' | 'bad' | 'good'>('compare');
  const [aspect, setAspect] = useState<FocusAspect>('all');
  const [discovered, setDiscovered] = useState<string[]>([]);

  const toggleDiscover = (id: string) => {
    setDiscovered((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="space-y-8">
      {/* Opening Question Hero */}
      <div className="space-y-4">
        <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
          01 · Introducción a la visualización de datos
        </p>
        <h1 className="max-w-4xl font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          ¿Por qué algunos gráficos nos ayudan a entender un negocio y otros nos confunden?
        </h1>
        <p className="max-w-3xl text-base text-slate-600">
          Observa ambos gráficos construidos exactamente con los mismos datos de margen neto
          empresarial. Compara cuánto tarda tu vista en detectar dónde está el problema.
        </p>
      </div>

      {/* View & Difference Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 py-3">
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode('compare')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
              viewMode === 'compare'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Comparar lado a lado
          </button>
          <button
            type="button"
            onClick={() => setViewMode('bad')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
              viewMode === 'bad'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Solo mal diseñado
          </button>
          <button
            type="button"
            onClick={() => setViewMode('good')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
              viewMode === 'good'
                ? 'bg-blue-700 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Solo bien diseñado
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-slate-500">Inspeccionar diferencia:</span>
          {[
            { id: 'all', label: 'Vista completa' },
            { id: 'title', label: 'Título' },
            { id: 'noise', label: 'Ruido visual' },
            { id: 'color', label: 'Uso del color' },
            { id: 'axis', label: 'Escala y orden' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setAspect(item.id as FocusAspect);
                if (item.id !== 'all') toggleDiscover(item.id);
              }}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition ${
                aspect === item.id
                  ? 'border-blue-700 bg-blue-50 text-blue-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Visual Stage: Large Charts Centerpiece */}
      <div
        className={`grid gap-6 ${
          viewMode === 'compare' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {/* BAD CHART */}
        {(viewMode === 'compare' || viewMode === 'bad') && (
          <div className="rounded-xl border border-slate-300 bg-slate-100 p-6">
            <div className="flex items-center justify-between gap-2 pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 uppercase">
                <XCircle className="h-4 w-4" />
                Diseño que confunde
              </span>
              <span className="font-mono text-xs text-slate-500">Versión saturada</span>
            </div>

            <div className="rounded-lg border-2 border-slate-800 bg-white p-4">
              <p
                className={`text-sm font-bold text-slate-900 ${
                  aspect === 'title' ? 'rounded bg-rose-100 px-2 py-1 text-rose-900' : ''
                }`}
              >
                Reporte de Margen Neto Q3 (%)
              </p>

              <svg viewBox="0 0 460 225" className="mt-3 w-full overflow-visible">
                {/* Heavy Gridlines */}
                {[5, 10, 15, 20, 25].map((v) => {
                  const y = 165 - ((v - 4) / 22) * 135;
                  return (
                    <g key={v}>
                      <line
                        x1="44"
                        y1={y}
                        x2="435"
                        y2={y}
                        stroke={aspect === 'noise' ? '#DC2626' : '#475569'}
                        strokeWidth={aspect === 'noise' ? 1.8 : 1}
                      />
                      <text
                        x="38"
                        y={y + 4}
                        textAnchor="end"
                        className={`font-mono text-[10px] ${
                          aspect === 'axis' ? 'fill-rose-700 font-bold' : 'fill-slate-700'
                        }`}
                      >
                        {v}.00%
                      </text>
                    </g>
                  );
                })}
                {/* Truncated baseline indicator at 4% */}
                <line x1="44" y1="165" x2="435" y2="165" stroke="#0F172A" strokeWidth="1.5" />
                <text
                  x="38"
                  y="168"
                  textAnchor="end"
                  className={`font-mono text-[10px] ${
                    aspect === 'axis' ? 'fill-rose-700 font-bold' : 'fill-slate-600'
                  }`}
                >
                  4%
                </text>

                {/* Unsorted rainbow bars */}
                {[
                  { label: 'Sur Mayorista', margin: 6.4, color: '#8B5CF6' },
                  { label: 'Norte Retail', margin: 24.2, color: '#EF4444' },
                  { label: 'Cuyo E-comm', margin: 21.0, color: '#10B981' },
                  { label: 'Centro Retail', margin: 23.5, color: '#F59E0B' },
                  { label: 'Centro E-comm', margin: 20.1, color: '#EC4899' },
                  { label: 'Norte E-comm', margin: 21.8, color: '#06B6D4' },
                ].map((d, i) => {
                  const x = 62 + i * 62;
                  const h = ((d.margin - 4) / 22) * 135;
                  return (
                    <g key={d.label}>
                      <rect
                        x={x}
                        y={165 - h}
                        width="36"
                        height={h}
                        fill={d.color}
                        stroke="#0F172A"
                        strokeWidth="1.5"
                      />
                      <text
                        x={x + 18}
                        y="180"
                        textAnchor="end"
                        transform={`rotate(-35 ${x + 18} 180)`}
                        className="fill-slate-800 text-[10px] font-medium"
                      >
                        {d.label}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <p className="mt-2 text-xs text-slate-600">
                {aspect === 'title' && 'Título meramente descriptivo: no dice qué pasó ni qué importa.'}
                {aspect === 'noise' && 'Grilla densa, bordes oscuros y decimales (.00%) compiten con los datos.'}
                {aspect === 'color' && '6 colores brillantes sin jerarquía obligan a leer todo por igual.'}
                {aspect === 'axis' && 'Eje truncado en 4 % y orden arbitrario: hace parecer diminuto el 6,4 % frente al 24 %.'}
                {aspect === 'all' &&
                  'Exige esfuerzo visual para comparar: textos inclinados, eje cortado en 4 % y paleta sin intención.'}
              </p>
            </div>
          </div>
        )}

        {/* GOOD CHART */}
        {(viewMode === 'compare' || viewMode === 'good') && (
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-2 pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 uppercase">
                <CheckCircle2 className="h-4 w-4" />
                Diseño que comunica al instante
              </span>
              <span className="font-mono text-xs text-slate-500">Versión Story-driven</span>
            </div>

            <div className="p-2">
              <p
                className={`text-base font-bold text-slate-900 ${
                  aspect === 'title' ? 'rounded bg-blue-50 px-2 py-1 text-blue-900' : ''
                }`}
              >
                Sur · Mayorista explica el desplome de margen (6,4 % frente a &gt;20 % en el resto)
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Margen neto Q3 por segmento (base 0 %, ordenado de mayor a menor)
              </p>

              <div className="mt-5 space-y-3.5">
                {INTRO_DATA.map((row) => {
                  const pctWidth = (row.margin / 28) * 100;
                  const isAlert = Boolean(row.alert);
                  return (
                    <div key={row.label} className="grid grid-cols-12 items-center gap-3">
                      <span
                        className={`col-span-4 text-right text-xs ${
                          isAlert ? 'font-bold text-amber-800' : 'font-medium text-slate-700'
                        }`}
                      >
                        {row.label}
                      </span>
                      <div className="col-span-6 h-7 rounded-sm bg-slate-100">
                        <div
                          className={`flex h-full items-center justify-end rounded-sm pr-2 transition-all ${
                            isAlert ? 'bg-amber-600' : 'bg-slate-400'
                          }`}
                          style={{ width: `${pctWidth}%` }}
                        />
                      </div>
                      <span
                        className={`col-span-2 font-mono text-xs font-bold tabular-nums ${
                          isAlert ? 'text-amber-800' : 'text-slate-700'
                        }`}
                      >
                        {row.margin.toFixed(1)} %
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
                <strong>Anotación directa:</strong> El descuento promedio del 26,5 % en Sur ·
                Mayorista redujo su margen a menos de un tercio del promedio de la empresa.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Discovery Summary + Tools Framing */}
      <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase">
            <Eye className="h-4 w-4 text-blue-700" />
            <span>Qué acabas de descubrir ({discovered.length}/4 aspectos inspeccionados)</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            Visualizar datos no consiste en decorar números, sino en reducir la carga mental del
            lector para que comprenda la situación, detecte anomalías y tome una decisión con
            seguridad.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <p className="font-bold text-slate-900 uppercase">Flujo de trabajo del curso</p>
          <p>
            <strong className="text-slate-800">Google Sheets:</strong> organiza tablas planas limpias
            (sin celdas combinadas ni subtotales mezclados).
          </p>
          <p>
            <strong className="text-slate-800">Tableau:</strong> transforma esa tabla limpia en
            gráficos intencionales y dashboards ejecutivos.
          </p>
        </div>
      </div>

      {mode === 'teacher' && (
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-slate-800">
          <strong className="text-blue-950 uppercase">Nota docente (15 min): </strong>
          Pida a los alumnos que primero observen el gráfico de la izquierda durante 5 segundos y
          traten de identificar qué segmento tiene mejor y peor margen. Luego pase a los botones de
          inspección uno a uno.
        </div>
      )}

      {!hideNextButton && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <span>Explorar los 8 Principios del Data Storytelling</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
