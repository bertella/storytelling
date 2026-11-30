import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { BEFORE_AFTER_CASES } from '../../data/curriculum';
import { BeforeAfterCase } from '../../types/lab';

interface BeforeAfterSectionProps {
  onNextSection: () => void;
  hideNextButton?: boolean;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  onNextSection,
  hideNextButton = false,
}) => {
  const [activeId, setActiveId] = useState<string>(BEFORE_AFTER_CASES[0].id);
  const [view, setView] = useState<'both' | 'before' | 'after'>('both');

  const current = BEFORE_AFTER_CASES.find((c) => c.id === activeId) ?? BEFORE_AFTER_CASES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
            03 · Galería Antes y después
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Seis transformaciones visuales en escenarios empresariales reales
          </h1>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
          {[
            { id: 'both', label: 'Lado a lado' },
            { id: 'before', label: 'Solo Antes (A)' },
            { id: 'after', label: 'Solo Después (B)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id as 'both' | 'before' | 'after')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
                view === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6 Domain Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {BEFORE_AFTER_CASES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
              activeId === item.id
                ? 'border-blue-700 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {item.domain}
          </button>
        ))}
      </div>

      {/* Main A / B Visual Comparison */}
      <div
        className={`grid gap-6 ${
          view === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {(view === 'both' || view === 'before') && (
          <div className="rounded-xl border border-slate-300 bg-slate-100 p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-700 uppercase">
              <XCircle className="h-4 w-4" />
              <span>A. Visualización poco efectiva</span>
            </div>
            <div className="rounded-lg border-2 border-slate-700 bg-white p-4">
              <BeforeAfterVisual caseId={current.id} variant="before" />
            </div>
            <p className="text-xs leading-relaxed text-slate-700">{current.badSummary}</p>
          </div>
        )}

        {(view === 'both' || view === 'after') && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase">
              <CheckCircle2 className="h-4 w-4" />
              <span>B. Versión mejorada</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/40 p-4">
              <BeforeAfterVisual caseId={current.id} variant="after" />
            </div>
            <p className="text-xs leading-relaxed text-slate-700">{current.goodSummary}</p>
          </div>
        )}
      </div>

      {/* C. Changes Made & D. Insight Unlocked */}
      <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-6">
          <p className="text-xs font-bold text-slate-500 uppercase">
            C. Cambios realizados en el rediseño
          </p>
          <ul className="space-y-2">
            {current.changesMade.map((ch, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="font-mono text-xs font-bold text-blue-700">0{idx + 1}.</span>
                <span>{ch}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-4 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <div>
            <p className="text-xs font-bold text-amber-800 uppercase">
              D. Insight que ahora identifica el usuario
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{current.insightUnlocked}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            <strong className="text-slate-800">Google Sheets / Tableau: </strong>
            {current.toolBridge}
          </div>
        </div>
      </div>

      {!hideNextButton && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <span>Ir a Dashboards</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};

/* Crisp Domain-Specific Before/After SVG Charts */
const BeforeAfterVisual: React.FC<{ caseId: BeforeAfterCase['id']; variant: 'before' | 'after' }> = ({
  caseId,
  variant,
}) => {
  if (caseId === 'ba-sales') {
    const months = ['May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct'];
    const vals = [295, 305, 298, 232, 224, 240];
    if (variant === 'before') {
      const colors = ['#EF4444', '#F59E0B', '#10B981', '#06B6D4', '#6366F1', '#EC4899'];
      return (
        <div>
          <p className="text-xs font-bold text-slate-900">Ventas Mensuales ($k)</p>
          <svg viewBox="0 0 360 135" className="mt-2 h-32 w-full">
            {[200, 250, 300].map((v) => {
              const y = 105 - ((v - 180) / 140) * 85;
              return <line key={v} x1="32" y1={y} x2="340" y2={y} stroke="#475569" strokeWidth="1" />;
            })}
            {vals.map((v, i) => {
              const h = ((v - 180) / 140) * 85;
              return (
                <g key={months[i]}>
                  <rect x={45 + i * 50} y={105 - h} width="26" height={h} fill={colors[i]} stroke="#000" />
                  <text x={58 + i * 50} y="122" textAnchor="end" transform={`rotate(-30 ${58 + i * 50} 122)`} className="fill-slate-800 text-[10px]">
                    {months[i]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      );
    }
    return (
      <div>
        <p className="text-xs font-bold text-slate-900">
          Las ventas cayeron -19 % bajo meta desde agosto por quiebre de proveedor
        </p>
        <svg viewBox="0 0 360 135" className="mt-2 h-32 w-full">
          <line x1="35" y1="38" x2="340" y2="38" stroke="#94A3B8" strokeDasharray="4 3" />
          <text x="340" y="33" textAnchor="end" className="fill-slate-500 font-mono text-[9px]">
            Meta $280k
          </text>
          <polyline
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="2.8"
            points={vals.map((v, i) => `${55 + i * 54},${108 - (v / 340) * 85}`).join(' ')}
          />
          {vals.map((v, i) => {
            const x = 55 + i * 54;
            const y = 108 - (v / 340) * 85;
            const alert = i >= 3;
            return (
              <g key={months[i]}>
                <circle cx={x} cy={y} r={alert ? 5 : 3.5} fill={alert ? '#D97706' : '#1D4ED8'} />
                <text x={x} y="124" textAnchor="middle" className="fill-slate-600 text-[10px]">
                  {months[i]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (caseId === 'ba-customers') {
    if (variant === 'before') {
      return (
        <div>
          <p className="text-xs font-bold text-slate-900">Altas (Izq.) vs. Tasa Churn % (Der.)</p>
          <svg viewBox="0 0 360 130" className="mt-2 h-32 w-full">
            <line x1="32" y1="105" x2="325" y2="105" stroke="#475569" />
            <text x="26" y="25" textAnchor="end" className="fill-blue-700 font-mono text-[9px]">1200</text>
            <text x="354" y="25" textAnchor="end" className="fill-rose-700 font-mono text-[9px]">20%</text>
            <polyline fill="none" stroke="#1D4ED8" strokeWidth="2.5" points="45,45 120,40 200,32 290,30" />
            <polyline fill="none" stroke="#DC2626" strokeWidth="2.5" points="45,88 120,82 200,45 290,26" />
          </svg>
        </div>
      );
    }
    return (
      <div>
        <p className="text-xs font-bold text-slate-900">
          El salto de bajas al 7,8 % en Q3 frenó el crecimiento neto de clientes
        </p>
        <div className="mt-3 space-y-2.5 text-xs">
          {[
            { q: 'Q1', net: 310, churn: '3,1 %', alert: false },
            { q: 'Q2', net: 340, churn: '3,2 %', alert: false },
            { q: 'Q3', net: 45, churn: '7,8 %', alert: true },
            { q: 'Q4', net: 62, churn: '7,4 %', alert: true },
          ].map((r) => (
            <div key={r.q} className="grid grid-cols-12 items-center gap-2">
              <span className="col-span-2 font-mono font-bold text-slate-700">{r.q}</span>
              <div className="col-span-6 h-5 rounded-xs bg-slate-100">
                <div
                  className={`h-full rounded-xs ${r.alert ? 'bg-amber-600' : 'bg-blue-700'}`}
                  style={{ width: `${(r.net / 360) * 100}%` }}
                />
              </div>
              <span className="col-span-4 font-mono text-[11px] text-slate-700 tabular-nums">
                +{r.net} netos · Churn {r.churn}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (caseId === 'ba-commercial') {
    if (variant === 'before') {
      return (
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 110 110" className="h-28 w-28 shrink-0">
            <circle cx="55" cy="55" r="45" fill="#64748B" />
            <path d="M55,55 L55,10 A45,45 0 0,1 98,42 Z" fill="#EF4444" />
            <path d="M55,55 L98,42 A45,45 0 0,1 80,92 Z" fill="#F59E0B" />
            <path d="M55,55 L80,92 A45,45 0 0,1 25,88 Z" fill="#10B981" />
            <path d="M55,55 L25,88 A45,45 0 0,1 14,38 Z" fill="#3B82F6" />
          </svg>
          <div className="text-[11px] text-slate-600 space-y-1">
            <p className="font-bold text-slate-800">Participación por equipo (Torta)</p>
            <p>■ Norte · ■ Centro · ■ Cuyo · ■ Sur · ■ Litoral</p>
            <p className="text-slate-500">Difícil comparar porcentajes cercanos y sin referencia de cuota.</p>
          </div>
        </div>
      );
    }
    return (
      <div className="space-y-2">
        <p className="text-xs font-bold text-slate-900">
          Sur Mayorista (68 %) y Litoral (79 %) concentran el desvío de cuota
        </p>
        {[
          { team: 'Norte', pct: 118, alert: false },
          { team: 'Centro', pct: 109, alert: false },
          { team: 'Cuyo', pct: 101, alert: false },
          { team: 'Litoral', pct: 79, alert: true },
          { team: 'Sur Mayorista', pct: 68, alert: true },
        ].map((t) => (
          <div key={t.team} className="grid grid-cols-12 items-center gap-2 text-xs">
            <span className="col-span-4 text-right font-medium text-slate-700">{t.team}</span>
            <div className="col-span-6 h-4 rounded-xs bg-slate-100">
              <div
                className={`h-full rounded-xs ${t.alert ? 'bg-amber-600' : 'bg-slate-400'}`}
                style={{ width: `${(t.pct / 125) * 100}%` }}
              />
            </div>
            <span className="col-span-2 font-mono font-bold text-slate-800 tabular-nums">
              {t.pct}%
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (caseId === 'ba-marketing') {
    if (variant === 'before') {
      return (
        <table className="w-full border border-slate-700 text-[11px] tabular-nums">
          <thead className="bg-slate-200">
            <tr>
              <th className="border border-slate-500 px-2 py-1">Campaña</th>
              <th className="border border-slate-500 px-2 py-1 text-right">Inv.</th>
              <th className="border border-slate-500 px-2 py-1 text-right">CAC</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-slate-400 px-2 py-1">Email</td><td className="border border-slate-400 px-2 py-1 text-right">$8k</td><td className="border border-slate-400 px-2 py-1 text-right">$14</td></tr>
            <tr><td className="border border-slate-400 px-2 py-1">Search</td><td className="border border-slate-400 px-2 py-1 text-right">$48k</td><td className="border border-slate-400 px-2 py-1 text-right">$22</td></tr>
            <tr><td className="border border-slate-400 px-2 py-1">Display</td><td className="border border-slate-400 px-2 py-1 text-right">$42k</td><td className="border border-slate-400 px-2 py-1 text-right">$78</td></tr>
          </tbody>
        </table>
      );
    }
    return (
      <div>
        <p className="text-xs font-bold text-slate-900">
          Display ($42k inv.) duplica el límite rentable de CAC ($40)
        </p>
        <svg viewBox="0 0 340 120" className="mt-2 h-28 w-full">
          <line x1="35" y1="98" x2="320" y2="98" stroke="#94A3B8" />
          <line x1="35" y1="15" x2="35" y2="98" stroke="#94A3B8" />
          <line x1="35" y1="55" x2="320" y2="55" stroke="#D97706" strokeDasharray="4 3" />
          <text x="318" y="51" textAnchor="end" className="fill-amber-700 font-mono text-[9px]">
            Meta CAC $40
          </text>
          <circle cx="80" cy="84" r="4.5" fill="#94A3B8" />
          <circle cx="275" cy="76" r="4.5" fill="#1D4ED8" />
          <circle cx="195" cy="64" r="4.5" fill="#94A3B8" />
          <circle cx="245" cy="24" r="6.5" fill="#D97706" />
          <text x="245" y="15" textAnchor="middle" className="fill-amber-800 text-[9px] font-bold">
            Display ($78)
          </text>
        </svg>
      </div>
    );
  }

  if (caseId === 'ba-profitability') {
    if (variant === 'before') {
      return (
        <div>
          <p className="text-xs font-bold text-slate-900">Ingresos y Costos agrupados</p>
          <svg viewBox="0 0 340 115" className="mt-2 h-28 w-full">
            <line x1="25" y1="95" x2="320" y2="95" stroke="#475569" />
            <rect x="40" y="15" width="32" height="80" fill="#3B82F6" />
            <rect x="90" y="45" width="32" height="50" fill="#EF4444" />
            <rect x="140" y="72" width="32" height="23" fill="#F59E0B" />
            <rect x="190" y="80" width="32" height="15" fill="#8B5CF6" />
            <rect x="240" y="83" width="32" height="12" fill="#10B981" />
          </svg>
        </div>
      );
    }
    return (
      <div>
        <p className="text-xs font-bold text-slate-900">
          Cascada: los descuentos (-$68k) reducen el margen neto a 14,4 %
        </p>
        <svg viewBox="0 0 360 120" className="mt-2 h-28 w-full">
          <line x1="20" y1="98" x2="340" y2="98" stroke="#CBD5E1" />
          <rect x="30" y="18" width="42" height="80" fill="#1D4ED8" rx="2" />
          <rect x="92" y="18" width="42" height="42" fill="#94A3B8" rx="2" />
          <rect x="154" y="60" width="42" height="14" fill="#94A3B8" rx="2" />
          <rect x="216" y="74" width="42" height="12" fill="#D97706" rx="2" />
          <rect x="278" y="86" width="42" height="12" fill="#059669" rx="2" />
          <text x="51" y="14" textAnchor="middle" className="fill-slate-700 font-mono text-[9px]">$500k</text>
          <text x="237" y="70" textAnchor="middle" className="fill-amber-800 font-mono text-[9px] font-bold">-$68k</text>
          <text x="299" y="82" textAnchor="middle" className="fill-emerald-800 font-mono text-[9px] font-bold">$72k</text>
        </svg>
      </div>
    );
  }

  // ba-satisfaction
  if (variant === 'before') {
    return (
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 110 110" className="h-28 w-28 shrink-0">
          <circle cx="55" cy="55" r="44" fill="none" stroke="#64748B" strokeWidth="18" />
          <circle cx="55" cy="55" r="44" fill="none" stroke="#EF4444" strokeWidth="18" strokeDasharray="75 210" />
          <circle cx="55" cy="55" r="44" fill="none" stroke="#F59E0B" strokeWidth="18" strokeDasharray="60 220" strokeDashoffset="-75" />
          <circle cx="55" cy="55" r="44" fill="none" stroke="#10B981" strokeWidth="18" strokeDasharray="48 230" strokeDashoffset="-135" />
        </svg>
        <p className="text-xs text-slate-600">
          Anillo multicolor con 6 porciones cercanas: cuesta notar qué porcentaje agrupa la causa logística.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      <p className="text-xs font-bold text-slate-900">
        48 % de los reclamos proviene de demoras de entrega y quiebre de stock
      </p>
      {[
        { label: 'Demora en entrega', pct: 26, focus: true },
        { label: 'Quiebre de stock', pct: 22, focus: true },
        { label: 'Error de facturación', pct: 18, focus: false },
        { label: 'Embalaje / Otros', pct: 34, focus: false },
      ].map((r) => (
        <div key={r.label} className="grid grid-cols-12 items-center gap-2 text-xs">
          <span className="col-span-5 text-right font-medium text-slate-700">{r.label}</span>
          <div className="col-span-5 h-4 rounded-xs bg-slate-100">
            <div
              className={`h-full rounded-xs ${r.focus ? 'bg-amber-600' : 'bg-slate-400'}`}
              style={{ width: `${(r.pct / 36) * 100}%` }}
            />
          </div>
          <span className="col-span-2 font-mono font-bold text-slate-800">{r.pct}%</span>
        </div>
      ))}
    </div>
  );
};
