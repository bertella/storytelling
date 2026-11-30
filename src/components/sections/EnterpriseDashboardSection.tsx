import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Info, XCircle } from 'lucide-react';
import { DASHBOARD_QUESTIONS, DASHBOARD_RECORDS } from '../../data/curriculum';
import { UserMode } from '../../types/lab';

interface EnterpriseDashboardSectionProps {
  mode: UserMode;
  answers: Record<string, string>;
  onAnswer: (questionId: string, optionId: string) => void;
  onNextSection: () => void;
  hideNextButton?: boolean;
}

export const EnterpriseDashboardSection: React.FC<EnterpriseDashboardSectionProps> = ({
  mode,
  answers,
  onAnswer,
  onNextSection,
  hideNextButton = false,
}) => {
  const [quarterFilter, setQuarterFilter] = useState<string>('Todos');
  const [regionFilter, setRegionFilter] = useState<string>('Todas');
  const [channelFilter, setChannelFilter] = useState<string>('Todos');
  const [showRationale, setShowRationale] = useState<boolean>(true);

  const filtered = useMemo(() => {
    return DASHBOARD_RECORDS.filter((r) => {
      if (quarterFilter !== 'Todos' && r.quarter !== quarterFilter) return false;
      if (regionFilter !== 'Todas' && r.region !== regionFilter) return false;
      if (channelFilter !== 'Todos' && r.channel !== channelFilter) return false;
      return true;
    });
  }, [quarterFilter, regionFilter, channelFilter]);

  const kpis = useMemo(() => {
    if (filtered.length === 0) {
      return { revenue: 0, margin: 0, conversion: 0, csat: 0 };
    }
    const revenue = filtered.reduce((s, r) => s + r.revenueK, 0);
    const margin = filtered.reduce((s, r) => s + r.netMarginPct, 0) / filtered.length;
    const conversion = filtered.reduce((s, r) => s + r.conversionPct, 0) / filtered.length;
    const csat = filtered.reduce((s, r) => s + r.csat, 0) / filtered.length;
    return { revenue, margin, conversion, csat };
  }, [filtered]);

  const timeSeries = useMemo(() => {
    const quarters: ('Q1' | 'Q2' | 'Q3' | 'Q4')[] = ['Q1', 'Q2', 'Q3', 'Q4'];
    return quarters
      .filter((q) => quarterFilter === 'Todos' || q === quarterFilter)
      .map((q) => {
        const subset = filtered.filter((r) => r.quarter === q);
        const rev = subset.reduce((s, r) => s + r.revenueK, 0);
        const margin =
          subset.length > 0 ? subset.reduce((s, r) => s + r.netMarginPct, 0) / subset.length : 0;
        return { quarter: q, revenue: rev, margin };
      });
  }, [filtered, quarterFilter]);

  const regionRanking = useMemo(() => {
    const regions: ('Norte' | 'Centro' | 'Cuyo' | 'Sur')[] = ['Norte', 'Centro', 'Cuyo', 'Sur'];
    return regions
      .map((reg) => {
        const subset = filtered.filter((r) => r.region === reg);
        const rev = subset.reduce((s, r) => s + r.revenueK, 0);
        const margin =
          subset.length > 0 ? subset.reduce((s, r) => s + r.netMarginPct, 0) / subset.length : 0;
        return { region: reg, revenue: rev, margin, count: subset.length };
      })
      .filter((r) => r.count > 0)
      .sort((a, b) => b.revenue - a.revenue);
  }, [filtered]);

  const maxRegionRev = Math.max(1, ...regionRanking.map((r) => r.revenue));
  const maxSeriesRev = Math.max(1, ...timeSeries.map((t) => t.revenue));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
            04 · Dashboard empresarial · Andes Commerce S.A.
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Explora los datos, interpreta tendencias y comprende por qué funciona este diseño
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowRationale((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Info className="h-3.5 w-3.5 text-blue-700" />
          {showRationale ? 'Ocultar decisiones de diseño' : 'Ver por qué se eligió cada gráfico'}
        </button>
      </div>

      {/* Interactive Filter Strip */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <span className="text-xs font-bold text-slate-500 uppercase">Filtros del tablero:</span>
        <select
          aria-label="Filtrar por trimestre"
          value={quarterFilter}
          onChange={(e) => setQuarterFilter(e.target.value)}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800"
        >
          <option value="Todos">Trimestre: Todos (Q1–Q4)</option>
          <option value="Q1">Q1</option>
          <option value="Q2">Q2</option>
          <option value="Q3">Q3</option>
          <option value="Q4">Q4</option>
        </select>

        <select
          aria-label="Filtrar por región"
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value)}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800"
        >
          <option value="Todas">Región: Todas</option>
          <option value="Norte">Norte</option>
          <option value="Centro">Centro</option>
          <option value="Sur">Sur</option>
          <option value="Cuyo">Cuyo</option>
        </select>

        <select
          aria-label="Filtrar por canal"
          value={channelFilter}
          onChange={(e) => setChannelFilter(e.target.value)}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800"
        >
          <option value="Todos">Canal: Todos</option>
          <option value="Tienda Física">Tienda Física</option>
          <option value="E-commerce">E-commerce</option>
          <option value="Mayorista">Mayorista</option>
        </select>

        {(quarterFilter !== 'Todos' || regionFilter !== 'Todas' || channelFilter !== 'Todos') && (
          <button
            type="button"
            onClick={() => {
              setQuarterFilter('Todos');
              setRegionFilter('Todas');
              setChannelFilter('Todos');
            }}
            className="text-xs font-semibold text-blue-700 hover:underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Empty Filter State */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-800">
            No existen registros para la combinación exacta de filtros seleccionada.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuarterFilter('Todos');
              setRegionFilter('Todas');
              setChannelFilter('Todos');
            }}
            className="mt-3 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white"
          >
            Restablecer vista completa
          </button>
        </div>
      ) : (
        <>
          {/* KPI Row (Top-Left Z-Pattern Entry) */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Ventas Acumuladas</p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                ${kpis.revenue.toLocaleString('es-AR')} k
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Margen Neto Promedio</p>
              <p
                className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                  kpis.margin < 15 ? 'text-amber-700' : 'text-slate-900'
                }`}
              >
                {kpis.margin.toFixed(1)} %
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Conversión Promedio</p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {kpis.conversion.toFixed(2)} %
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Satisfacción CSAT</p>
              <p
                className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                  kpis.csat < 3.6 ? 'text-amber-700' : 'text-slate-900'
                }`}
              >
                {kpis.csat.toFixed(1)} / 5
              </p>
            </div>
          </div>

          {/* Main Dashboard Charts Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 1. Temporal Evolution (Line Chart) */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
              <h2 className="text-sm font-bold text-slate-900">
                Evolución trimestral de ingresos ($k) y margen (%)
              </h2>
              <p className="text-xs text-slate-500">
                Serie continua temporal · Eje base cero para ingresos
              </p>
              <svg viewBox="0 0 480 185" className="mt-3 h-48 w-full overflow-visible">
                <line x1="46" y1="150" x2="450" y2="150" stroke="#CBD5E1" />
                <text x="40" y="154" textAnchor="end" className="fill-slate-400 font-mono text-[10px]">
                  $0
                </text>
                <text x="40" y="30" textAnchor="end" className="fill-slate-400 font-mono text-[10px]">
                  ${Math.ceil(maxSeriesRev * 1.1)}k
                </text>

                {timeSeries.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    points={timeSeries
                      .map((t, i) => {
                        const x = 85 + i * (330 / Math.max(1, timeSeries.length - 1));
                        const y = 150 - (t.revenue / (maxSeriesRev * 1.1)) * 120;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                )}

                {timeSeries.map((t, i) => {
                  const x =
                    timeSeries.length === 1
                      ? 250
                      : 85 + i * (330 / Math.max(1, timeSeries.length - 1));
                  const y = 150 - (t.revenue / (maxSeriesRev * 1.1)) * 120;
                  const lowMargin = t.margin < 18;
                  return (
                    <g key={t.quarter}>
                      <circle
                        cx={x}
                        cy={y}
                        r="5.5"
                        fill={lowMargin ? '#D97706' : '#1D4ED8'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={x}
                        y={y - 12}
                        textAnchor="middle"
                        className="fill-slate-900 font-mono text-[10px] font-bold"
                      >
                        ${t.revenue}k ({t.margin.toFixed(1)}%)
                      </text>
                      <text x={x} y="170" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
                        {t.quarter}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* 2. Regional Comparison (Sorted Horizontal Bars) */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
              <h2 className="text-sm font-bold text-slate-900">
                Comparación regional ordenada por ingresos
              </h2>
              <p className="text-xs text-slate-500">
                Destaque en ámbar cuando el margen neto cae bajo 15 %
              </p>

              <div className="mt-5 space-y-4">
                {regionRanking.map((reg) => {
                  const alert = reg.margin < 15;
                  return (
                    <div key={reg.region} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className={alert ? 'font-bold text-amber-800' : 'font-semibold text-slate-800'}>
                          {reg.region}
                        </span>
                        <span className="font-mono text-slate-700 tabular-nums">
                          ${reg.revenue} k · Margen {reg.margin.toFixed(1)} %
                        </span>
                      </div>
                      <div className="h-5 w-full rounded-sm bg-slate-100">
                        <div
                          className={`h-full rounded-sm transition-all duration-300 ${
                            alert ? 'bg-amber-600' : 'bg-slate-500'
                          }`}
                          style={{ width: `${(reg.revenue / maxRegionRev) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Commercial Performance Scatter: Discount vs Margin */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-12">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Rendimiento comercial: relación entre Descuento (%) y Margen Neto (%)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Cada punto es una combinación Trimestre–Región–Canal del dataset filtrado
                  </p>
                </div>
                <span className="text-xs font-medium text-amber-800">
                  ● Puntos en ámbar: descuento &gt;20 % con margen crítico
                </span>
              </div>

              <svg viewBox="0 0 640 165" className="mt-3 h-40 w-full overflow-visible">
                <line x1="50" y1="135" x2="610" y2="135" stroke="#CBD5E1" />
                <line x1="50" y1="15" x2="50" y2="135" stroke="#CBD5E1" />
                {[0, 10, 20, 30].map((d) => {
                  const x = 50 + (d / 30) * 540;
                  return (
                    <text key={d} x={x} y="152" textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">
                      Desc. {d}%
                    </text>
                  );
                })}
                {[0, 15, 30].map((m) => {
                  const y = 135 - (m / 30) * 115;
                  return (
                    <text key={m} x="42" y={y + 3} textAnchor="end" className="fill-slate-500 font-mono text-[10px]">
                      {m}%
                    </text>
                  );
                })}

                {filtered.map((rec, i) => {
                  const x = 50 + (rec.discountPct / 30) * 540;
                  const y = 135 - (rec.netMarginPct / 30) * 115;
                  const alert = rec.discountPct > 20;
                  return (
                    <circle
                      key={`${rec.quarter}-${rec.region}-${i}`}
                      cx={x}
                      cy={y}
                      r={alert ? 6 : 4.5}
                      fill={alert ? '#D97706' : '#1D4ED8'}
                      fillOpacity={0.85}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </>
      )}

      {/* Design Rationale Panel (Why each chart was chosen & data architecture) */}
      {showRationale && (
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-3">
          <div>
            <p className="text-xs font-bold text-blue-800 uppercase">1. Por qué cada gráfico</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              Tarjetas KPI arriba para lectura rápida en Z; línea continua para tendencia temporal;
              barras horizontales ordenadas para nombres regionales y dispersión para probar la
              relación inversa entre descuento y margen.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-blue-800 uppercase">2. Organización del dato</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              Consolidado desde tablas relacionales en una hoja plana de Google Sheets (1 fila por
              Trimestre–Región–Canal) y modelado en Tableau separando Dimensiones (Trimestre, Región,
              Canal) de Medidas (Ingresos, Margen, CSAT).
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-blue-800 uppercase">3. Qué decisiones habilita</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              Permite aislar que el deterioro de margen y CSAT ocurre exclusivamente en Mayorista Sur
              (Q3–Q4), evitando frenar la inversión en E-commerce que crece con margen sano.
            </p>
          </div>
        </div>
      )}

      {/* Exploration Questions */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Preguntas de exploración guiada
        </h2>
        <div className="space-y-4">
          {DASHBOARD_QUESTIONS.map((dq) => {
            const saved = answers[dq.id];
            const isOk = saved === dq.correctId;
            return (
              <div key={dq.id} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
                <p className="text-sm font-bold text-slate-900">{dq.prompt}</p>
                <div className="space-y-1.5">
                  {dq.options.map((opt) => {
                    const selected = saved === opt.id;
                    const right = dq.correctId === opt.id;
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
                        onClick={() => onAnswer(dq.id, opt.id)}
                        className={`flex w-full items-start gap-2 rounded-md border p-2.5 text-left text-xs transition ${cls}`}
                      >
                        <span className="font-mono font-bold text-slate-500 uppercase">{opt.id})</span>
                        <span className="text-slate-800">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
                {saved && (
                  <div
                    className={`flex items-start gap-2 rounded-md p-2.5 text-xs ${
                      isOk ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
                    }`}
                  >
                    {isOk ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                    )}
                    <span>{dq.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {!hideNextButton && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <span>Volver al Inicio e Historia</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
