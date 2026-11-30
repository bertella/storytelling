import React, { useState } from 'react';
import { Camera, Grid3X3, LayoutDashboard } from 'lucide-react';

type CompositionMode = 'photo' | 'dashboard';
type PhotoZoneId = 'subject' | 'horizon' | 'negative' | 'counterweight';
type DashZoneId = 'kpis' | 'trend' | 'comparison' | 'whitespace';

interface ZoneDetail {
  id: string;
  order: string;
  title: string;
  gridLocation: string;
  summary: string;
  whyItWorks: string;
}

const PHOTO_ZONES: Record<PhotoZoneId, ZoneDetail> = {
  subject: {
    id: 'subject',
    order: '1.º Foco',
    title: 'Punto de interés (intersección izquierda)',
    gridLocation: 'Cruce 1/3 vertical · 1/3–2/3 horizontal',
    summary:
      'El faro y su haz de luz se apoyan sobre la intersección izquierda de la grilla, evitando el centro geométrico.',
    whyItWorks:
      'Sacar al sujeto del centro genera dinamismo inmediato: el ojo aterriza en el cruce de tercios y recorre naturalmente la escena hacia la derecha.',
  },
  horizon: {
    id: 'horizon',
    order: '2.º Eje',
    title: 'Línea de horizonte en el tercio inferior',
    gridLocation: 'Línea horizontal al 66,7 %',
    summary:
      'El borde del mar descansa exactamente sobre la línea inferior de los tercios en lugar de dividir el encuadre por la mitad.',
    whyItWorks:
      'Dividir un cuadro 50/50 produce rigidez y duda sobre qué es protagonista. Asignar 2/3 al cielo da amplitud y contexto atmosférico.',
  },
  negative: {
    id: 'negative',
    order: '3.º Aire',
    title: 'Espacio negativo (cielo y mar abiertos)',
    gridLocation: 'Tercios central y derecho (66 % libre)',
    summary:
      'Gran parte de la mitad derecha permanece despejada, sin objetos compitiendo con el sujeto principal.',
    whyItWorks:
      'El espacio negativo no es "espacio desperdiciado": aisla al protagonista, reduce la fatiga visual y permite que la mirada descanse.',
  },
  counterweight: {
    id: 'counterweight',
    order: '4.º Detalle',
    title: 'Contrapeso sutil en intersección opuesta',
    gridLocation: 'Cruce 2/3 vertical · 2/3 horizontal',
    summary:
      'Una pequeña embarcación lejana y de bajo contraste equilibra la composición sin robar protagonismo.',
    whyItWorks:
      'Aporta escala y profundidad narrativa como elemento secundario, subordinado al tamaño y contraste del foco principal.',
  },
};

const DASHBOARD_ZONES: Record<DashZoneId, ZoneDetail> = {
  kpis: {
    id: 'kpis',
    order: '1.º Lectura',
    title: 'KPIs principales arriba a la izquierda',
    gridLocation: 'Franja superior (tercios 1 y 2)',
    summary:
      'El usuario lee primero los 3 indicadores clave de negocio antes de interpretar cualquier gráfico detallado.',
    whyItWorks:
      'En lectura occidental (patrón en F y en Z), la esquina superior izquierda concentra la máxima atención inicial: responde en 3 segundos si el negocio va bien o mal.',
  },
  trend: {
    id: 'trend',
    order: '2.º Lectura',
    title: 'Gráfico protagonista de evolución temporal',
    gridLocation: 'Intersección centro-izquierda (2/3 de ancho)',
    summary:
      'La serie mensual ocupa la zona de mayor peso visual y muestra el quiebre de tendencia frente a la meta.',
    whyItWorks:
      'Una vez visto el KPI global, la mirada desciende al tercio medio izquierdo buscando la causa temporal del resultado.',
  },
  comparison: {
    id: 'comparison',
    order: '3.º Lectura',
    title: 'Comparación regional ordenada (acción)',
    gridLocation: 'Tercio derecho (columna de desglose)',
    summary:
      'Las barras ordenadas de mayor a menor destacan únicamente la región Sur en ámbar por su desvío del -18 %.',
    whyItWorks:
      'Actúa como contrapeso informativo: después de ver la tendencia general, el decisor identifica exactamente dónde intervenir.',
  },
  whitespace: {
    id: 'whitespace',
    order: 'Respiro',
    title: 'Espacio de respiro y pie metodológico',
    gridLocation: 'Márgenes, separaciones y tercio inferior derecho',
    summary:
      'Áreas limpias sin tarjetas redundantes, con una nota discreta de fuente, período y moneda.',
    whyItWorks:
      'Equivale al espacio negativo en fotografía: evita saturar el tablero con 12 widgets iguales y multiplica la velocidad de comprensión.',
  },
};

const COMPARISON_ROWS = [
  {
    criterion: 'Ubicación del foco principal',
    photo: 'En una intersección de la grilla (1/3), evitando centrar todo por defecto.',
    dashboard: 'KPI clave arriba a la izquierda y gráfico protagonista en los 2/3 izquierdos.',
  },
  {
    criterion: 'Líneas guía y estructura',
    photo: 'Horizonte alineado al tercio superior o inferior para ordenar cielo y suelo.',
    dashboard: 'Franjas claras: resumen ejecutivo (1/3 sup.) y análisis visual (2/3 inf.).',
  },
  {
    criterion: 'Espacio negativo / respiro',
    photo: 'Zonas abiertas que aíslan al sujeto y dan dirección a la escena.',
    dashboard: 'Márgenes amplios y blancos intencionales que separan bloques y evitan ruido.',
  },
  {
    criterion: 'Elementos secundarios',
    photo: 'Detalles de bajo contraste en el tercio opuesto que aportan escala.',
    dashboard: 'Desgloses complementarios (barras regionales, notas de corte) en el tercio derecho.',
  },
  {
    criterion: 'Recorrido de la mirada',
    photo: 'Punto de interés → horizonte → espacio abierto.',
    dashboard: 'KPIs generales → evolución temporal → comparación accionable (lectura en Z/F).',
  },
];

const MONTHLY_TREND = [
  { m: 'Ene', val: 185 },
  { m: 'Feb', val: 192 },
  { m: 'Mar', val: 198 },
  { m: 'Abr', val: 204 },
  { m: 'May', val: 212 },
  { m: 'Jun', val: 219 },
  { m: 'Jul', val: 215 },
  { m: 'Ago', val: 226 },
  { m: 'Sep', val: 231 },
  { m: 'Oct', val: 248 },
  { m: 'Nov', val: 242 },
  { m: 'Dic', val: 254 },
];

const REGION_BARS = [
  { name: 'Centro', value: 890, alert: false },
  { name: 'Norte', value: 680, alert: false },
  { name: 'Cuyo', value: 498, alert: false },
  { name: 'Sur (-18 %)', value: 412, alert: true },
];

export const RuleOfThirdsSection: React.FC = () => {
  const [mode, setMode] = useState<CompositionMode>('photo');
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [activePhotoZone, setActivePhotoZone] = useState<PhotoZoneId>('subject');
  const [activeDashZone, setActiveDashZone] = useState<DashZoneId>('kpis');

  const currentDetail =
    mode === 'photo' ? PHOTO_ZONES[activePhotoZone] : DASHBOARD_ZONES[activeDashZone];

  const zoneButtons =
    mode === 'photo'
      ? (Object.values(PHOTO_ZONES) as ZoneDetail[])
      : (Object.values(DASHBOARD_ZONES) as ZoneDetail[]);

  const activeZoneId = mode === 'photo' ? activePhotoZone : activeDashZone;

  const handleSelectZone = (id: string) => {
    if (mode === 'photo') {
      setActivePhotoZone(id as PhotoZoneId);
    } else {
      setActiveDashZone(id as DashZoneId);
    }
  };

  // Build SVG polyline points for Dashboard BI trend chart (box 0..380 x 0..115)
  const trendPoints = MONTHLY_TREND.map((d, idx) => {
    const x = 18 + (idx / (MONTHLY_TREND.length - 1)) * 344;
    const y = 102 - ((d.val - 170) / 95) * 86;
    return { x, y, ...d };
  });
  const polylineStr = trendPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="space-y-8">
      {/* 1. Concise Editorial Header */}
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
          Composición visual · La regla de los tercios
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Dejar de centrar todo por defecto para guiar la mirada con intención
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Una grilla de 3×3 divide cualquier lienzo en zonas de distinta fuerza visual. En
          fotografía evita encuadres estáticos; en Business Intelligence ordena qué métrica ve
          primero el decisor, dónde profundiza y cuánto aire necesita para no saturarse.
        </p>
      </div>

      {/* 2 & 3. Interactive 3x3 Stage + Mode & Grid Controls */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        {/* Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div
            role="tablist"
            aria-label="Modo de composición"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'photo'}
              onClick={() => setMode('photo')}
              className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition ${
                mode === 'photo'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Camera className="h-3.5 w-3.5" />
              <span>Fotografía</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'dashboard'}
              onClick={() => setMode('dashboard')}
              className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition ${
                mode === 'dashboard'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Dashboard BI</span>
            </button>
          </div>

          <button
            type="button"
            aria-pressed={showGrid}
            onClick={() => setShowGrid((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap transition ${
              showGrid
                ? 'border-blue-700 bg-blue-50 text-blue-800 hover:bg-blue-100'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            <span>{showGrid ? 'Ocultar grilla 3×3' : 'Mostrar grilla 3×3'}</span>
          </button>
        </div>

        {/* Two-column Interactive Stage + Explanation Deck */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive 3x3 Frame (8 cols) */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-900 select-none">
              {mode === 'photo' ? (
                /* Photographic Editorial Scene aligned mathematically to 3x3 thirds */
                <div className="relative h-full w-full">
                  <svg
                    viewBox="0 0 900 562.5"
                    className="h-full w-full object-cover"
                    role="img"
                    aria-label="Composición fotográfica costera alineada con la regla de los tercios"
                  >
                    <defs>
                      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1E293B" />
                        <stop offset="52%" stopColor="#475569" />
                        <stop offset="85%" stopColor="#CBD5E1" />
                        <stop offset="100%" stopColor="#F1F5F9" />
                      </linearGradient>
                      <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#334155" />
                        <stop offset="100%" stopColor="#0F172A" />
                      </linearGradient>
                      <radialGradient id="beaconGlow" cx="33.3%" cy="35%" r="28%">
                        <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
                        <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.14" />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Upper 2/3 sky */}
                    <rect x="0" y="0" width="900" height="375" fill="url(#skyGrad)" />
                    <rect x="0" y="0" width="900" height="375" fill="url(#beaconGlow)" />

                    {/* Soft distant atmospheric cloud bands in negative space */}
                    <path
                      d="M420 115 Q560 95 720 118 T890 110 L890 155 Q720 142 540 162 Z"
                      fill="#E2E8F0"
                      opacity="0.16"
                    />
                    <path
                      d="M490 215 Q640 198 830 220 L830 245 Q650 232 490 242 Z"
                      fill="#F8FAFC"
                      opacity="0.12"
                    />

                    {/* Subtle distant headland fading into right negative space */}
                    <path
                      d="M0 375 L0 336 Q135 322 250 342 Q345 358 430 375 Z"
                      fill="#1E293B"
                      opacity="0.72"
                    />

                    {/* Lower 1/3 sea (horizon strictly at y = 375 = 66.67%) */}
                    <rect x="0" y="375" width="900" height="187.5" fill="url(#seaGrad)" />
                    <line
                      x1="0"
                      y1="375"
                      x2="900"
                      y2="375"
                      stroke="#E2E8F0"
                      strokeWidth="1.5"
                      opacity="0.65"
                    />

                    {/* Water reflections */}
                    <rect x="288" y="388" width="24" height="3" rx="1.5" fill="#FDE68A" opacity="0.5" />
                    <rect x="278" y="404" width="44" height="3" rx="1.5" fill="#FDE68A" opacity="0.35" />
                    <rect x="284" y="422" width="32" height="2.5" rx="1.2" fill="#FDE68A" opacity="0.22" />

                    {/* Coastal cliff & Lighthouse precisely on left 1/3 vertical line (x = 300) */}
                    <path d="M180 375 L252 332 L345 335 L395 375 Z" fill="#0F172A" />
                    <polygon points="282,334 290,204 310,204 318,334" fill="#F8FAFC" />
                    <polygon points="286,274 314,274 315,294 285,294" fill="#DC2626" opacity="0.88" />
                    <rect x="287" y="186" width="26" height="18" fill="#1E293B" />
                    <circle cx="300" cy="195" r="6" fill="#FEF3C7" />
                    <polygon points="284,186 300,170 316,186" fill="#0F172A" />
                    {/* Directional beam opening toward negative space */}
                    <polygon points="310,192 840,115 840,248 310,198" fill="#FEF3C7" opacity="0.11" />

                    {/* Secondary counterweight: tiny sailboat at lower-right intersection (600, 375) */}
                    <g transform="translate(592, 353)" opacity="0.85">
                      <polygon points="8,22 20,22 17,26 11,26" fill="#0F172A" />
                      <polygon points="14,3 14,20 22,20" fill="#E2E8F0" />
                      <polygon points="13,7 13,20 6,20" fill="#CBD5E1" />
                    </g>
                  </svg>

                  {/* Interactive Photo Hotspots */}
                  <button
                    type="button"
                    onClick={() => setActivePhotoZone('subject')}
                    aria-label="Inspeccionar punto de interés principal"
                    className={`absolute left-[33.33%] top-[34%] -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-semibold backdrop-blur-xs transition ${
                      activePhotoZone === 'subject'
                        ? 'border-amber-300 bg-slate-900/90 text-amber-200 ring-2 ring-amber-400/70'
                        : 'border-white/40 bg-slate-900/65 text-white hover:bg-slate-900/85'
                    }`}
                  >
                    1.º Sujeto (1/3)
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhotoZone('negative')}
                    aria-label="Inspeccionar espacio negativo"
                    className={`absolute left-[72%] top-[34%] -translate-x-1/2 -translate-y-1/2 rounded-lg border px-3 py-1.5 text-[11px] font-semibold backdrop-blur-xs transition ${
                      activePhotoZone === 'negative'
                        ? 'border-amber-300 bg-slate-900/90 text-amber-200 ring-2 ring-amber-400/70'
                        : 'border-white/35 bg-slate-900/55 text-white hover:bg-slate-900/80'
                    }`}
                  >
                    3.º Espacio negativo
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhotoZone('horizon')}
                    aria-label="Inspeccionar línea de horizonte"
                    className={`absolute left-[22%] top-[66.67%] -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs transition ${
                      activePhotoZone === 'horizon'
                        ? 'border-amber-300 bg-slate-900/90 text-amber-200 ring-2 ring-amber-400/70'
                        : 'border-white/35 bg-slate-900/55 text-white hover:bg-slate-900/80'
                    }`}
                  >
                    2.º Horizonte (66,7 %)
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhotoZone('counterweight')}
                    aria-label="Inspeccionar contrapeso secundario"
                    className={`absolute left-[66.67%] top-[66.67%] -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs transition ${
                      activePhotoZone === 'counterweight'
                        ? 'border-amber-300 bg-slate-900/90 text-amber-200 ring-2 ring-amber-400/70'
                        : 'border-white/35 bg-slate-900/55 text-white hover:bg-slate-900/80'
                    }`}
                  >
                    4.º Contrapeso
                  </button>
                </div>
              ) : (
                /* Realistic BI Dashboard Layout mapped onto the exact same 3x3 canvas */
                <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-2.5 bg-slate-50 p-3 sm:p-4 text-slate-900">
                  {/* Top Left + Center (Row 1, Cols 1-2): Primary KPIs */}
                  <button
                    type="button"
                    onClick={() => setActiveDashZone('kpis')}
                    className={`col-span-2 row-span-1 flex flex-col justify-between rounded-lg border bg-white p-3 text-left transition ${
                      activeDashZone === 'kpis'
                        ? 'border-blue-700 ring-2 ring-blue-700/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-blue-700 uppercase">
                        1.º Lectura · Pulso ejecutivo Q4
                      </span>
                      <span className="text-[10px] text-slate-400">Andes Retail</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:gap-4">
                      <div>
                        <p className="text-[10px] text-slate-500">Ingresos netos</p>
                        <p className="font-mono text-sm sm:text-lg font-bold text-slate-900 tabular-nums">
                          $2,48 M
                        </p>
                        <p className="font-mono text-[10px] font-semibold text-emerald-700 tabular-nums">
                          +14,2 % vs Q3
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500">Margen bruto</p>
                        <p className="font-mono text-sm sm:text-lg font-bold text-slate-900 tabular-nums">
                          22,4 %
                        </p>
                        <p className="font-mono text-[10px] font-semibold text-amber-700 tabular-nums">
                          -0,8 pp
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500">Retención B2B</p>
                        <p className="font-mono text-sm sm:text-lg font-bold text-slate-900 tabular-nums">
                          91,5 %
                        </p>
                        <p className="font-mono text-[10px] font-semibold text-emerald-700 tabular-nums">
                          +2,1 pp
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Top Right + Mid Right (Rows 1-2, Col 3): Actionable Comparison */}
                  <button
                    type="button"
                    onClick={() => setActiveDashZone('comparison')}
                    className={`col-span-1 row-span-2 flex flex-col justify-between rounded-lg border bg-white p-3 text-left transition ${
                      activeDashZone === 'comparison'
                        ? 'border-blue-700 ring-2 ring-blue-700/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[10px] font-bold text-blue-700 uppercase">
                        3.º Lectura · Regiones
                      </span>
                      <p className="mt-0.5 text-xs font-bold text-slate-900">
                        Ventas por zona ($ k)
                      </p>
                    </div>

                    <div className="space-y-2.5 my-auto">
                      {REGION_BARS.map((r) => (
                        <div key={r.name} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-medium">
                            <span className={r.alert ? 'font-bold text-amber-800' : 'text-slate-700'}>
                              {r.name}
                            </span>
                            <span className="font-mono tabular-nums text-slate-600">
                              ${r.value}k
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-xs bg-slate-100">
                            <div
                              className={`h-2 rounded-xs ${
                                r.alert ? 'bg-amber-600' : 'bg-slate-400'
                              }`}
                              style={{ width: `${Math.round((r.value / 890) * 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="text-[10px] text-amber-800 font-medium">
                      Sur concentra el desvío de margen
                    </p>
                  </button>

                  {/* Middle & Bottom Left (Rows 2-3, Cols 1-2): Main Trend Chart */}
                  <button
                    type="button"
                    onClick={() => setActiveDashZone('trend')}
                    className={`col-span-2 row-span-2 flex flex-col justify-between rounded-lg border bg-white p-3 text-left transition ${
                      activeDashZone === 'trend'
                        ? 'border-blue-700 ring-2 ring-blue-700/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-blue-700 uppercase">
                          2.º Lectura · Gráfico protagonista
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-slate-900">
                          Evolución mensual de ingresos vs. meta ($210 k)
                        </p>
                      </div>
                      <span className="font-mono text-[10px] font-semibold text-slate-500">
                        Ene–Dic
                      </span>
                    </div>

                    <svg viewBox="0 0 380 120" className="w-full h-28 sm:h-36">
                      {/* Subtle baseline & target threshold */}
                      <line
                        x1="18"
                        y1="66"
                        x2="362"
                        y2="66"
                        stroke="#CBD5E1"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                      />
                      <text x="20" y="61" fill="#64748B" fontSize="9" fontFamily="monospace">
                        Meta $210k
                      </text>
                      <line x1="18" y1="104" x2="362" y2="104" stroke="#E2E8F0" strokeWidth="1" />

                      <polyline
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={polylineStr}
                      />

                      {/* Highlighted Oct inflection point */}
                      <circle
                        cx={trendPoints[9].x}
                        cy={trendPoints[9].y}
                        r="4"
                        fill="#1D4ED8"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <text
                        x={trendPoints[9].x - 14}
                        y={trendPoints[9].y - 8}
                        fill="#1E3A8A"
                        fontSize="9"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        $248k
                      </text>

                      {trendPoints
                        .filter((_, idx) => idx % 2 === 0 || idx === 11)
                        .map((pt) => (
                          <text
                            key={pt.m}
                            x={pt.x}
                            y="116"
                            textAnchor="middle"
                            fill="#64748B"
                            fontSize="8.5"
                            fontFamily="monospace"
                          >
                            {pt.m}
                          </text>
                        ))}
                    </svg>
                  </button>

                  {/* Bottom Right (Row 3, Col 3): Breathing Whitespace & Context */}
                  <button
                    type="button"
                    onClick={() => setActiveDashZone('whitespace')}
                    className={`col-span-1 row-span-1 flex flex-col justify-between rounded-lg border border-dashed p-3 text-left transition ${
                      activeDashZone === 'whitespace'
                        ? 'border-blue-700 bg-blue-50/40 ring-2 ring-blue-700/20'
                        : 'border-slate-300 bg-slate-50/70 hover:bg-white'
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold text-slate-600 uppercase">
                      Espacio de respiro
                    </span>
                    <p className="text-[10px] leading-snug text-slate-500">
                      Sin widgets extra: 1.420 órdenes cerradas · Corte 30/11 · USD.
                    </p>
                  </button>
                </div>
              )}

              {/* Toggleable 3x3 Rule-of-Thirds Overlay */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
                  showGrid ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {/* Vertical Thirds */}
                <div
                  className={`absolute inset-y-0 left-1/3 w-px ${
                    mode === 'photo'
                      ? 'bg-amber-300/80 shadow-[0_0_2px_rgba(0,0,0,0.6)]'
                      : 'bg-blue-600/70'
                  }`}
                />
                <div
                  className={`absolute inset-y-0 left-2/3 w-px ${
                    mode === 'photo'
                      ? 'bg-amber-300/80 shadow-[0_0_2px_rgba(0,0,0,0.6)]'
                      : 'bg-blue-600/70'
                  }`}
                />
                {/* Horizontal Thirds */}
                <div
                  className={`absolute inset-x-0 top-1/3 h-px ${
                    mode === 'photo'
                      ? 'bg-amber-300/80 shadow-[0_0_2px_rgba(0,0,0,0.6)]'
                      : 'bg-blue-600/70'
                  }`}
                />
                <div
                  className={`absolute inset-x-0 top-2/3 h-px ${
                    mode === 'photo'
                      ? 'bg-amber-300/80 shadow-[0_0_2px_rgba(0,0,0,0.6)]'
                      : 'bg-blue-600/70'
                  }`}
                />

                {/* 4 Power Points (Intersections) */}
                {[
                  { left: '33.3333%', top: '33.3333%' },
                  { left: '66.6667%', top: '33.3333%' },
                  { left: '33.3333%', top: '66.6667%' },
                  { left: '66.6667%', top: '66.6667%' },
                ].map((pt, i) => (
                  <span
                    key={i}
                    style={{ left: pt.left, top: pt.top }}
                    className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border ${
                      mode === 'photo'
                        ? 'border-slate-900 bg-amber-300'
                        : 'border-white bg-blue-700'
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="mt-2.5 text-xs text-slate-500">
              {mode === 'photo'
                ? 'Haz clic sobre los puntos del encuadre o en la lista lateral para inspeccionar cómo la grilla distribuye la atención.'
                : 'Haz clic en cualquier bloque del tablero para ver el orden de lectura ejecutiva y por qué el tercio inferior derecho queda libre.'}
            </p>
          </div>

          {/* Right Inspection Deck (4 cols) */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="space-y-2">
              <p className="font-mono text-[11px] font-semibold text-slate-500 uppercase">
                Zonas en {mode === 'photo' ? 'Fotografía' : 'Dashboard BI'}
              </p>
              <div className="space-y-1.5">
                {zoneButtons.map((z) => {
                  const isActive = z.id === activeZoneId;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => handleSelectZone(z.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs transition ${
                        isActive
                          ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-semibold">{z.title}</span>
                      <span
                        className={`shrink-0 font-mono text-[11px] font-bold ${
                          isActive ? 'text-blue-700' : 'text-slate-400'
                        }`}
                      >
                        {z.order}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Zone Explanation */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span className="font-mono font-bold text-blue-700 uppercase">
                  {currentDetail.order}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentDetail.gridLocation}</span>
              </div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                {currentDetail.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-700">{currentDetail.summary}</p>
              <div className="border-t border-slate-200 pt-2.5">
                <p className="text-[11px] font-bold text-slate-900">¿Por qué funciona?</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {currentDetail.whyItWorks}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Concise Comparison Table */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h3 className="font-display text-base font-bold text-slate-900">
            Paralelo directo: Fotografía vs. Dashboard BI
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Las mismas leyes de jerarquía visual que ordenan una escena fotográfica gobiernan un
            tablero ejecutivo claro.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600 uppercase">
                <th className="px-6 py-3">Criterio de composición</th>
                <th className="px-6 py-3">En Fotografía</th>
                <th className="px-6 py-3">En Dashboard BI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="hover:bg-slate-50/70">
                  <td className="px-6 py-3.5 font-semibold text-slate-900">{row.criterion}</td>
                  <td className="px-6 py-3.5 text-slate-600">{row.photo}</td>
                  <td className="px-6 py-3.5 text-slate-700">{row.dashboard}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
