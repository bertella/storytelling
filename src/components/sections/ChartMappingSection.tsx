import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  Presentation,
  XCircle,
} from 'lucide-react';
import { UserMode } from '../../types/lab';

interface ChartMappingSectionProps {
  mode: UserMode;
  answers: Record<string, string>;
  onAnswer: (questionId: string, optionId: string) => void;
  onNextSection: () => void;
  hideNextButton?: boolean;
}

type ObjectiveId = 'trends' | 'compare' | 'distribution' | 'correlation';
type BestPracticeId = 'labels' | 'formats';

const MAPPING_QUIZ = [
  {
    id: 'mq-1',
    prompt:
      '1. Necesitas descomponer paso a paso cómo un ingreso bruto de $500 k terminó en $92 k de beneficio neto tras restar costos, logística y descuentos. ¿Qué gráfico eliges?',
    options: [
      { id: 'a', label: 'Histograma de frecuencias' },
      { id: 'b', label: 'Gráfico de Cascada (Waterfall)' },
      { id: 'c', label: 'Mapa de calor (Heatmap)' },
    ],
    correctId: 'b',
    explanation:
      'El gráfico de cascada muestra cómo un valor inicial cambia a través de incrementos y disminuciones secuenciales hasta llegar al resultado final.',
  },
  {
    id: 'mq-2',
    prompt:
      '2. Quieres detectar en qué franjas de día y hora se concentran más pedidos de soporte o ventas web en una matriz de dos dimensiones. ¿Qué visualización facilita el patrón al instante?',
    options: [
      { id: 'a', label: 'Mapa de calor (Heatmap)' },
      { id: 'b', label: 'Gráfico circular con 12 porciones' },
      { id: 'c', label: 'Tabla de texto sin formato condicional' },
    ],
    correctId: 'a',
    explanation:
      'El mapa de calor representa valores matriciales mediante intensidad de color, haciendo visibles concentraciones y picos sin leer celda por celda.',
  },
  {
    id: 'mq-3',
    prompt:
      '3. Para evitar confusión por daltonismo y saturación visual en un gráfico de barras con una categoría destacada, ¿qué combinación es recomendable?',
    options: [
      { id: 'a', label: 'Rojo brillante y verde esmeralda con efecto 3D.' },
      { id: 'b', label: 'Base en gris neutro con tono accesible azul cobalto o naranja/ámbar para el foco.' },
      { id: 'c', label: 'Un color saturado distinto para cada una de las 10 categorías.' },
    ],
    correctId: 'b',
    explanation:
      'Combinar base neutra con azul/naranja evita distorsiones para personas con daltonismo, elimina efectos 3D y destaca únicamente la información clave.',
  },
];

export const ChartMappingSection: React.FC<ChartMappingSectionProps> = ({
  mode,
  answers,
  onAnswer,
  onNextSection,
  hideNextButton = false,
}) => {
  const [activeObjective, setActiveObjective] = useState<ObjectiveId>('trends');
  const [activeAdvanced, setActiveAdvanced] = useState<'waterfall' | 'treemap'>('waterfall');
  const [showAdvancedMistake, setShowAdvancedMistake] = useState<boolean>(false);
  const [activePractice, setActivePractice] = useState<BestPracticeId>('labels');
  const [showPracticeMistake, setShowPracticeMistake] = useState<boolean>(false);
  const [hoveredWaterfallIdx, setHoveredWaterfallIdx] = useState<number | null>(null);

  return (
    <div className="space-y-10">
      {/* 1. Introduction */}
      <div className="space-y-4">
        <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
          03 · Mapeo de tipos de gráficos al objetivo analítico
        </p>
        <h1 className="max-w-4xl font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          ¿Alguna vez te has preguntado por qué algunos gráficos comunican mejor que otros?
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Elegir el gráfico correcto desde el primer intento transforma números en decisiones
          claras. Explora de manera visual qué gráfico responde a cada objetivo analítico —tendencias,
          comparaciones, distribuciones o correlaciones— y cómo aplicar gráficos avanzados y
          mejores prácticas sin confundir a tu audiencia.
        </p>
      </div>

      {/* 2. Mapeo por Objetivo Analítico (4 Objetivos + Gráficos Interactivos) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Guía visual: qué gráfico usar según tu objetivo analítico
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Considera siempre el propósito del análisis, la audiencia y el contexto empresarial.
            </p>
          </div>
        </div>

        {/* 4 Objective Selector Buttons */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { id: 'trends', num: '01', title: 'Mostrar tendencias en series temporales' },
            { id: 'compare', num: '02', title: 'Comparar categorías o valores' },
            { id: 'distribution', num: '03', title: 'Analizar distribución de datos' },
            { id: 'correlation', num: '04', title: 'Explorar correlaciones o relaciones' },
          ].map((obj) => {
            const active = activeObjective === obj.id;
            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => setActiveObjective(obj.id as ObjectiveId)}
                className={`rounded-lg border p-3.5 text-left transition ${
                  active
                    ? 'border-blue-700 bg-blue-50/70'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold ${
                    active ? 'text-blue-700' : 'text-slate-600'
                  }`}
                >
                  Objetivo {obj.num}
                </span>
                <p className="mt-1 text-sm font-bold text-slate-900">{obj.title}</p>
              </button>
            );
          })}
        </div>

        {/* Visual Showcase per Selected Objective */}
        {activeObjective === 'trends' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Line Chart */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Gráfico de líneas
                </h3>
                <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
                  Series temporales
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                Ideal para visualizar cómo cambia una o varias variables a lo largo del tiempo,
                detectando patrones continuos, picos o caídas.
              </p>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs font-semibold text-slate-800">
                  Ingresos mensuales ($k) · Picos en campañas y caída en Ago
                </p>
                <svg viewBox="0 0 380 130" className="mt-2 h-32 w-full overflow-visible">
                  <line x1="35" y1="105" x2="360" y2="105" stroke="#CBD5E1" />
                  <polyline
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    points="50,78 100,66 150,40 200,52 250,86 300,60 350,35"
                  />
                  {[
                    { m: 'Ene', x: 50, y: 78 },
                    { m: 'Feb', x: 100, y: 66 },
                    { m: 'Mar', x: 150, y: 40, tag: 'Pico' },
                    { m: 'Abr', x: 200, y: 52 },
                    { m: 'May', x: 250, y: 86, tag: 'Caída' },
                    { m: 'Jun', x: 300, y: 60 },
                    { m: 'Jul', x: 350, y: 35 },
                  ].map((p) => (
                    <g key={p.m}>
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={p.tag ? 5 : 3.5}
                        fill={p.tag === 'Caída' ? '#D97706' : '#1D4ED8'}
                      />
                      {p.tag && (
                        <text
                          x={p.x}
                          y={p.y - 10}
                          textAnchor="middle"
                          className={`text-[10px] font-bold ${
                            p.tag === 'Caída' ? 'fill-amber-700' : 'fill-blue-700'
                          }`}
                        >
                          {p.tag}
                        </text>
                      )}
                      <text x={p.x} y="122" textAnchor="middle" className="fill-slate-500 text-[10px]">
                        {p.m}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Area Chart */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Gráfico de áreas
                </h3>
                <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
                  Volumen acumulado
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                Similar al de líneas, pero enfatiza el volumen total acumulado o el aporte de cada
                categoría a lo largo del tiempo.
              </p>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs font-semibold text-slate-800">
                  Volumen mensual acumulado por canal (E-commerce + Retail)
                </p>
                <svg viewBox="0 0 380 130" className="mt-2 h-32 w-full overflow-visible">
                  <line x1="35" y1="105" x2="360" y2="105" stroke="#CBD5E1" />
                  <polygon
                    fill="#CBD5E1"
                    fillOpacity="0.55"
                    points="50,105 50,62 110,58 170,55 230,52 290,48 350,45 350,105"
                  />
                  <polygon
                    fill="#1D4ED8"
                    fillOpacity="0.25"
                    points="50,62 110,58 170,55 230,52 290,48 350,45 350,22 290,26 230,34 170,40 110,46 50,52"
                  />
                  <polyline
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="2.5"
                    points="50,52 110,46 170,40 230,34 290,26 350,22"
                  />
                  {['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'].map((m, i) => (
                    <text
                      key={m}
                      x={50 + i * 60}
                      y="122"
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px]"
                    >
                      {m}
                    </text>
                  ))}
                  <text x="348" y="38" textAnchor="end" className="fill-blue-800 text-[10px] font-bold">
                    E-commerce
                  </text>
                  <text x="348" y="88" textAnchor="end" className="fill-slate-700 text-[10px] font-semibold">
                    Retail Físico
                  </text>
                </svg>
              </div>
            </div>
          </div>
        )}

        {activeObjective === 'compare' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Bar Chart */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Gráfico de barras
                </h3>
                <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
                  Comparación directa
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                Efectivo para comparar magnitudes entre distintos grupos o categorías de forma clara
                y directa usando una línea base común en cero.
              </p>
              <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2.5">
                {[
                  { cat: 'Electrónica', val: 420, focus: true },
                  { cat: 'Hogar', val: 315, focus: false },
                  { cat: 'Indumentaria', val: 260, focus: false },
                  { cat: 'Accesorios', val: 145, focus: false },
                ].map((b) => (
                  <div key={b.cat} className="grid grid-cols-12 items-center gap-2 text-xs">
                    <span className="col-span-4 text-right font-medium text-slate-700">{b.cat}</span>
                    <div className="col-span-6 h-5 rounded-xs bg-slate-100">
                      <div
                        className={`h-full rounded-xs ${b.focus ? 'bg-blue-700' : 'bg-slate-400'}`}
                        style={{ width: `${(b.val / 450) * 100}%` }}
                      />
                    </div>
                    <span className="col-span-2 font-mono font-bold text-slate-800 tabular-nums">
                      ${b.val}k
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Table */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Tabla resumida
                </h3>
                <span className="font-mono text-[11px] font-semibold text-emerald-700 uppercase">
                  Precisión numérica
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                Útil cuando la audiencia necesita leer valores exactos y comparar múltiples métricas
                detalladas fila por fila (por ejemplo, desde Google Sheets), aunque menos visual.
              </p>
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="bg-slate-50 text-[11px] font-semibold text-slate-600 uppercase">
                    <tr>
                      <th className="px-3 py-2">Categoría</th>
                      <th className="px-3 py-2 text-right">Ventas</th>
                      <th className="px-3 py-2 text-right">Margen</th>
                      <th className="px-3 py-2 text-right">Unidades</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-3 py-2 font-medium text-slate-900">Electrónica</td>
                      <td className="px-3 py-2 text-right font-mono">$420.150</td>
                      <td className="px-3 py-2 text-right font-mono">19,4 %</td>
                      <td className="px-3 py-2 text-right font-mono">1.840</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium text-slate-900">Hogar</td>
                      <td className="px-3 py-2 text-right font-mono">$315.400</td>
                      <td className="px-3 py-2 text-right font-mono">24,1 %</td>
                      <td className="px-3 py-2 text-right font-mono">2.310</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium text-slate-900">Indumentaria</td>
                      <td className="px-3 py-2 text-right font-mono">$260.080</td>
                      <td className="px-3 py-2 text-right font-mono">28,5 %</td>
                      <td className="px-3 py-2 text-right font-mono">4.120</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeObjective === 'distribution' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Histogram */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900">Histograma</h3>
                <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
                  Frecuencia por intervalos
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                Muestra cuántos casos caen dentro de intervalos numéricos continuos, revelando
                concentración, dispersión y colas atípicas (ej. ticket promedio de compra).
              </p>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs font-semibold text-slate-800">
                  Distribución del valor de compra por pedido (USD)
                </p>
                <svg viewBox="0 0 380 130" className="mt-2 h-32 w-full overflow-visible">
                  <line x1="28" y1="104" x2="360" y2="104" stroke="#CBD5E1" />
                  {[
                    { range: '$0-25', h: 24, focus: false },
                    { range: '$25-50', h: 52, focus: false },
                    { range: '$50-75', h: 82, focus: true },
                    { range: '$75-100', h: 68, focus: true },
                    { range: '$100-125', h: 36, focus: false },
                    { range: '$125+', h: 14, focus: false },
                  ].map((bin, idx) => {
                    const x = 38 + idx * 52;
                    return (
                      <g key={bin.range}>
                        <rect
                          x={x}
                          y={104 - bin.h}
                          width="49"
                          height={bin.h}
                          fill={bin.focus ? '#1D4ED8' : '#CBD5E1'}
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <text x={x + 24} y="120" textAnchor="middle" className="fill-slate-600 font-mono text-[9px]">
                          {bin.range}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Heatmap */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Mapa de calor (Heatmap)
                </h3>
                <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
                  Matriz de intensidad
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                Representa valores en una matriz mediante saturación de color, facilitando la
                detección instantánea de patrones o zonas calientes.
              </p>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs font-semibold text-slate-800">
                  Concentración de pedidos digitales por Día y Franja Horaria
                </p>
                <div className="mt-2.5 grid grid-cols-5 gap-1.5 text-center font-mono text-[10px]">
                  <div />
                  <div className="font-bold text-slate-500">09–12h</div>
                  <div className="font-bold text-slate-500">12–15h</div>
                  <div className="font-bold text-slate-500">15–18h</div>
                  <div className="font-bold text-slate-500">18–21h</div>

                  {[
                    { day: 'Lun', vals: [25, 48, 42, 74] },
                    { day: 'Mié', vals: [31, 56, 49, 88] },
                    { day: 'Vie', vals: [44, 68, 72, 95] },
                    { day: 'Sáb', vals: [52, 79, 64, 41] },
                  ].map((row) => (
                    <React.Fragment key={row.day}>
                      <div className="flex items-center justify-end pr-2 font-sans font-bold text-slate-700">
                        {row.day}
                      </div>
                      {row.vals.map((v, i) => {
                        const cls =
                          v >= 85
                            ? 'bg-blue-700 text-white font-bold'
                            : v >= 60
                              ? 'bg-blue-400 text-white font-semibold'
                              : v >= 40
                                ? 'bg-blue-200 text-slate-900'
                                : 'bg-slate-100 text-slate-600';
                        return (
                          <div key={i} className={`rounded-sm py-2 ${cls}`}>
                            {v}
                          </div>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeObjective === 'correlation' && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-900">
                Diagrama de dispersión (Scatter Plot)
              </h3>
              <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
                Relación entre dos variables cuantitativas
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Visualiza la relación simultánea entre dos métricas numéricas (ej. Inversión en
              Publicidad vs. Ingresos Generados, o Descuento % vs. Margen %), revelando tendencia,
              agrupamientos y valores atípicos (outliers).
            </p>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-slate-800">
                Descuento otorgado (%) vs. Margen Neto (%) por segmento comercial
              </p>
              <svg viewBox="0 0 520 175" className="mt-2 h-44 w-full overflow-visible">
                <line x1="45" y1="145" x2="495" y2="145" stroke="#94A3B8" />
                <line x1="45" y1="18" x2="45" y2="145" stroke="#94A3B8" />
                <line
                  x1="60"
                  y1="38"
                  x2="450"
                  y2="130"
                  stroke="#CBD5E1"
                  strokeDasharray="4 4"
                  strokeWidth="1.5"
                />
                <text x="270" y="168" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  Porcentaje de descuento aplicado (5 % → 30 %)
                </text>
                <text x="15" y="82" textAnchor="middle" transform="rotate(-90 15 82)" className="fill-slate-500 text-[10px]">
                  Margen Neto %
                </text>

                {[
                  { x: 95, y: 36, label: 'Grupo sano (bajo desc.)', alert: false },
                  { x: 120, y: 42, alert: false },
                  { x: 145, y: 48, alert: false },
                  { x: 175, y: 55, alert: false },
                  { x: 190, y: 60, alert: false },
                  { x: 430, y: 122, label: 'Outlier: Mayorista Sur (26,5% desc. → 6,4% margen)', alert: true },
                ].map((pt, i) => (
                  <g key={i}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={pt.alert ? 7 : 5}
                      fill={pt.alert ? '#D97706' : '#1D4ED8'}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    {pt.label && (
                      <text
                        x={pt.alert ? pt.x - 10 : pt.x + 10}
                        y={pt.alert ? pt.y - 10 : pt.y + 4}
                        textAnchor={pt.alert ? 'end' : 'start'}
                        className={`text-[10px] font-bold ${
                          pt.alert ? 'fill-amber-800' : 'fill-blue-800'
                        }`}
                      >
                        {pt.label}
                      </text>
                    )}
                  </g>
                ))}
              </svg>
            </div>
          </div>
        )}
      </section>

      {/* 3. Gráficos Avanzados: Cascada & Treemap */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
              Gráficos Avanzados en Business Analytics
            </p>
            <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900">
              Cascada (Waterfall) y Diagramas de Jerarquía (Treemap)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
              <button
                type="button"
                onClick={() => setActiveAdvanced('waterfall')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  activeAdvanced === 'waterfall'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Gráfico de Cascada
              </button>
              <button
                type="button"
                onClick={() => setActiveAdvanced('treemap')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  activeAdvanced === 'treemap'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Treemap (Jerarquía)
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowAdvancedMistake((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                showAdvancedMistake
                  ? 'border-rose-300 bg-rose-50 text-rose-800'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {showAdvancedMistake ? 'Viendo error a evitar' : 'Simular error común'}
            </button>
          </div>
        </div>

        {activeAdvanced === 'waterfall' ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 lg:col-span-8">
              <p className="text-sm font-bold text-slate-900">
                Descomposición de Ingreso Bruto ($500 k) a Beneficio Neto ($92 k)
              </p>
              <p className="text-xs text-slate-500">
                Pasa el cursor sobre cada bloque para inspeccionar su impacto secuencial.
              </p>

              <svg viewBox="0 0 540 215" className="mt-4 h-52 w-full overflow-visible">
                <line x1="35" y1="175" x2="520" y2="175" stroke="#CBD5E1" />
                {[
                  { label: 'Ingreso Bruto', start: 0, end: 500, val: '+$500k', type: 'start' },
                  { label: 'Costo Directo', start: 500, end: 270, val: '-$230k', type: 'neg' },
                  { label: 'Logística', start: 270, end: 205, val: '-$65k', type: 'neg' },
                  { label: 'Promociones', start: 205, end: 120, val: '-$85k', type: 'alert' },
                  { label: 'Devoluciones', start: 120, end: 92, val: '-$28k', type: 'neg' },
                  { label: 'Beneficio Neto', start: 0, end: 92, val: '$92k', type: 'end' },
                ].map((bar, idx) => {
                  const x = 48 + idx * 78;
                  const topVal = Math.max(bar.start, bar.end);
                  const botVal = Math.min(bar.start, bar.end);
                  const yTop = 175 - (topVal / 540) * 145;
                  const h = Math.max(6, ((topVal - botVal) / 540) * 145);
                  const fill =
                    bar.type === 'start'
                      ? '#1D4ED8'
                      : bar.type === 'end'
                        ? '#059669'
                        : bar.type === 'alert'
                          ? '#D97706'
                          : '#94A3B8';
                  const hovered = hoveredWaterfallIdx === idx;
                  return (
                    <g
                      key={bar.label}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredWaterfallIdx(idx)}
                      onMouseLeave={() => setHoveredWaterfallIdx(null)}
                    >
                      <rect
                        x={x}
                        y={yTop}
                        width="48"
                        height={h}
                        rx="2"
                        fill={fill}
                        opacity={hovered ? 1 : 0.9}
                        stroke={hovered ? '#0F172A' : 'none'}
                        strokeWidth="1.5"
                      />
                      {!showAdvancedMistake && (
                        <>
                          <text
                            x={x + 24}
                            y={yTop - 7}
                            textAnchor="middle"
                            className="fill-slate-900 font-mono text-[10px] font-bold"
                          >
                            {bar.val}
                          </text>
                          <text
                            x={x + 24}
                            y="194"
                            textAnchor="middle"
                            className="fill-slate-700 text-[10px] font-medium"
                          >
                            {bar.label.split(' ')[0]}
                          </text>
                          <text
                            x={x + 24}
                            y="205"
                            textAnchor="middle"
                            className="fill-slate-500 text-[9px]"
                          >
                            {bar.label.split(' ')[1] ?? ''}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>

              {showAdvancedMistake && (
                <p className="mt-2 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
                  <strong>Error común:</strong> Sin etiquetas de valor ni nombres claros por
                  segmento, resulta imposible entender qué representa cada escalón de la cascada.
                </p>
              )}
            </div>

            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 space-y-2">
                <p className="font-bold text-slate-900 uppercase">¿Para qué sirve?</p>
                <p>
                  Muestra cómo evoluciona un valor inicial a través de incrementos y disminuciones
                  secuenciales hasta construir el resultado final.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700 space-y-1.5">
                <p className="font-bold text-blue-800 uppercase">Usos en negocios</p>
                <p>• Análisis financiero: composición del beneficio neto.</p>
                <p>• Gestión de costos: impacto de cada gasto en el margen.</p>
                <p>• Seguimiento de ingresos: efecto de promociones y descuentos.</p>
              </div>
              <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-4 text-xs text-rose-950">
                <strong>Evitar:</strong> No etiquetar correctamente los segmentos y variaciones.
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 lg:col-span-8">
              <p className="text-sm font-bold text-slate-900">
                Portafolio de Productos · Tamaño = Ventas ($k) · Color = Rentabilidad (%)
              </p>
              <p className="text-xs text-slate-500">
                Rectángulos anidados que muestran jerarquía y peso relativo de cada línea.
              </p>

              {!showAdvancedMistake ? (
                <div className="mt-4 grid h-56 grid-cols-12 gap-1.5 rounded-lg border border-slate-200 bg-white p-2">
                  {/* Electronics */}
                  <div className="col-span-6 flex flex-col gap-1.5">
                    <div className="flex flex-1 flex-col justify-between rounded-md bg-blue-700 p-3 text-white">
                      <span className="text-xs font-bold">Electrónica · Notebooks</span>
                      <span className="font-mono text-xs">$280 k · Margen 22 %</span>
                    </div>
                    <div className="flex h-20 flex-col justify-between rounded-md bg-blue-500 p-2.5 text-white">
                      <span className="text-xs font-bold">Electrónica · Audio</span>
                      <span className="font-mono text-[11px]">$140 k · Margen 26 %</span>
                    </div>
                  </div>
                  {/* Home & Apparel */}
                  <div className="col-span-6 flex flex-col gap-1.5">
                    <div className="flex h-28 flex-col justify-between rounded-md bg-slate-600 p-3 text-white">
                      <span className="text-xs font-bold">Hogar · Electrodomésticos</span>
                      <span className="font-mono text-xs">$240 k · Margen 18 %</span>
                    </div>
                    <div className="grid flex-1 grid-cols-2 gap-1.5">
                      <div className="flex flex-col justify-between rounded-md bg-amber-600 p-2.5 text-white">
                        <span className="text-xs font-bold">Mayorista Packs</span>
                        <span className="font-mono text-[11px]">$110 k · 6 %</span>
                      </div>
                      <div className="flex flex-col justify-between rounded-md bg-slate-400 p-2.5 text-slate-900">
                        <span className="text-xs font-bold">Accesorios</span>
                        <span className="font-mono text-[11px]">$95 k · 31 %</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-2">
                  <div className="grid h-52 grid-cols-6 gap-1 rounded-lg border border-rose-300 bg-white p-2 text-[9px] text-white">
                    {Array.from({ length: 18 }).map((_, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-center rounded-xs bg-slate-500 p-1 text-center"
                        style={{
                          backgroundColor: ['#EF4444', '#F59E0B', '#10B981', '#6366F1', '#06B6D4', '#EC4899'][i % 6],
                        }}
                      >
                        SKU_{i + 101}
                      </div>
                    ))}
                  </div>
                  <p className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
                    <strong>Error común:</strong> Usar demasiados niveles de jerarquía o decenas de
                    rectángulos diminutos vuelve ilegible el Treemap.
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 space-y-2">
                <p className="font-bold text-slate-900 uppercase">¿Qué son?</p>
                <p>
                  Representan datos jerárquicos mediante rectángulos anidados, donde el tamaño y el
                  color reflejan dos variables diferentes a la vez.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700 space-y-1.5">
                <p className="font-bold text-blue-800 uppercase">Usos en negocios</p>
                <p>• Análisis de portafolio: distribución de líneas de producto.</p>
                <p>• Segmentación de clientes: nivel de gasto y frecuencia.</p>
                <p>• Distribución de presupuesto y costos organizacionales.</p>
              </div>
              <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-4 text-xs text-rose-950">
                <strong>Evitar:</strong> Demasiados niveles de jerarquía que fragmentan la lectura.
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 4. Etiquetas, unidades y límite de categorías */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
              Criterios de formato al elegir el gráfico
            </p>
            <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900">
              Etiquetas claras, unidades homogéneas y límite de 5–7 categorías
            </h2>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setShowPracticeMistake(false)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                !showPracticeMistake
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Buena práctica
            </button>
            <button
              type="button"
              onClick={() => setShowPracticeMistake(true)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                showPracticeMistake
                  ? 'bg-rose-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Error común
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'labels', label: '1. Etiquetas, unidades y abreviaciones' },
            { id: 'formats', label: '2. Formatos y límite de 5–7 categorías' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActivePractice(tab.id as BestPracticeId)}
              className={`rounded-lg border px-3 py-2.5 text-xs font-bold transition ${
                activePractice === tab.id
                  ? 'border-blue-700 bg-blue-50 text-blue-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Visual Example */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 lg:col-span-7">
            {activePractice === 'labels' && (
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-900">
                  {showPracticeMistake
                    ? 'Error: Abreviaciones crípticas, unidades mezcladas y ejes sin etiquetar'
                    : 'Acierto: Ejes etiquetados, unidades homogéneas (%) y cero redundancia'}
                </p>
                <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2.5 text-xs">
                  {showPracticeMistake ? (
                    <div className="space-y-2 text-rose-900">
                      <p className="font-mono">Gráfico: MKT_Q3_v2 (Sin unidad)</p>
                      <div className="flex justify-between border-b pb-1 font-mono"><span>C_G1</span><span>0.184</span></div>
                      <div className="flex justify-between border-b pb-1 font-mono"><span>C_M2</span><span>22%</span></div>
                      <div className="flex justify-between font-mono"><span>OTR</span><span>14.5</span></div>
                    </div>
                  ) : (
                    <div className="space-y-2 text-slate-800">
                      <p className="font-bold">Tasa de Conversión por Canal (Octubre 2025 · %)</p>
                      <div className="flex justify-between border-b border-slate-100 pb-1"><span>Google Search</span><span className="font-mono font-bold">3,8 %</span></div>
                      <div className="flex justify-between border-b border-slate-100 pb-1"><span>Email Marketing</span><span className="font-mono font-bold">4,2 %</span></div>
                      <div className="flex justify-between"><span>Redes Sociales</span><span className="font-mono font-bold">2,1 %</span></div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activePractice === 'formats' && (
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-900">
                  {showPracticeMistake
                    ? 'Error: Sobrecargar un gráfico circular con 10 categorías indistinguibles'
                    : 'Acierto: Limitar a 5–7 categorías agrupando el resto en "Otros"'}
                </p>
                {showPracticeMistake ? (
                  <div className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4">
                    <svg viewBox="0 0 100 100" className="h-28 w-28 shrink-0">
                      <circle cx="50" cy="50" r="42" fill="#64748B" />
                      <path d="M50,50 L50,8 A42,42 0 0,1 85,28 Z" fill="#EF4444" />
                      <path d="M50,50 L85,28 A42,42 0 0,1 91,62 Z" fill="#F59E0B" />
                      <path d="M50,50 L91,62 A42,42 0 0,1 62,90 Z" fill="#10B981" />
                      <path d="M50,50 L62,90 A42,42 0 0,1 25,84 Z" fill="#06B6D4" />
                      <path d="M50,50 L25,84 A42,42 0 0,1 10,48 Z" fill="#8B5CF6" />
                      <path d="M50,50 L10,48 A42,42 0 0,1 28,15 Z" fill="#EC4899" />
                    </svg>
                    <p className="text-xs text-rose-900">
                      Demasiadas porciones pequeñas impiden comparar proporciones con precisión.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2 text-xs">
                    {[
                      { name: 'Producto A', pct: 36 },
                      { name: 'Producto B', pct: 27 },
                      { name: 'Producto C', pct: 18 },
                      { name: 'Producto D', pct: 11 },
                      { name: 'Otros (6 SKUs)', pct: 8 },
                    ].map((it, idx) => (
                      <div key={it.name} className="grid grid-cols-12 items-center gap-2">
                        <span className="col-span-4 text-right font-medium text-slate-700">{it.name}</span>
                        <div className="col-span-6 h-4 rounded-xs bg-slate-100">
                          <div
                            className={`h-full rounded-xs ${idx === 0 ? 'bg-blue-700' : 'bg-slate-400'}`}
                            style={{ width: `${(it.pct / 40) * 100}%` }}
                          />
                        </div>
                        <span className="col-span-2 font-mono font-bold text-slate-800">{it.pct}%</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-3 lg:col-span-5">
            {activePractice === 'labels' && (
              <div className="space-y-2 text-xs text-slate-700">
                <p className="font-bold text-slate-900 uppercase">Reglas clave</p>
                <p>• Etiqueta ejes y categorías con precisión evitando abreviaciones confusas.</p>
                <p>• Mantén consistencia en fechas, unidades de medida y porcentajes.</p>
                <p>• Evita repetir información redundante cuando las etiquetas directas bastan.</p>
              </div>
            )}
            {activePractice === 'formats' && (
              <div className="space-y-2 text-xs text-slate-700">
                <p className="font-bold text-slate-900 uppercase">Guía rápida de formatos</p>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
                  <p><strong>Comparaciones:</strong> Barras, columnas o líneas.</p>
                  <p><strong>Relaciones:</strong> Gráficos de dispersión.</p>
                  <p><strong>Proporciones:</strong> Barras 100 % o áreas (evitar tortas cargadas).</p>
                  <p><strong>Tendencias:</strong> Líneas o áreas apiladas.</p>
                </div>
                <p>• Mantén orden visual y no superes 5–7 categorías por gráfico.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Quick Mapping Check + Conclusion */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Chequeo rápido: elige el gráfico adecuado
          </h2>
          <p className="text-xs text-slate-600">
            Pon en práctica el mapeo antes de pasar al Laboratorio interactivo.
          </p>
        </div>

        <div className="space-y-4">
          {MAPPING_QUIZ.map((q) => {
            const saved = answers[q.id];
            const isOk = saved === q.correctId;
            return (
              <div key={q.id} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
                <p className="text-sm font-bold text-slate-900">{q.prompt}</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {q.options.map((opt) => {
                    const selected = saved === opt.id;
                    const right = q.correctId === opt.id;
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
                        onClick={() => onAnswer(q.id, opt.id)}
                        className={`rounded-md border p-3 text-left text-xs font-medium transition ${cls}`}
                      >
                        <span className="font-mono font-bold text-slate-500 uppercase mr-1.5">
                          {opt.id})
                        </span>
                        {opt.label}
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
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-4 text-sm text-slate-800">
          <strong>Conclusión:</strong> Un buen diseño de visualización facilita la comprensión y
          permite tomar mejores decisiones basadas en evidencia. Aplicando este mapeo y las reglas
          de claridad cromática, etiquetas y contexto, logras comunicación precisa en Business
          Analytics.
        </div>

        {mode === 'teacher' && (
          <div className="flex items-start gap-2.5 rounded-lg bg-blue-50/70 p-4 text-xs text-slate-800">
            <Presentation className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" />
            <div>
              <strong className="text-blue-950 uppercase">Guía docente (20 min): </strong>
              Alterne entre Cascada y Treemap activando el botón &ldquo;Simular error común&rdquo;
              para mostrar en vivo cómo la falta de etiquetas o el exceso de jerarquías arruinan un
              gráfico avanzado.
            </div>
          </div>
        )}
      </section>

      {!hideNextButton && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <span>Explorar Galería Antes y después</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
