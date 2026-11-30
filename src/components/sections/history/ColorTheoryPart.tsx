import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, Eye } from 'lucide-react';

const WHEEL_COLORS = [
  { name: 'Rojo', hex: '#DC2626', type: 'Primario', temp: 'Cálido', comp: 'Verde / Cian' },
  { name: 'Rojo-Naranja', hex: '#EA580C', type: 'Terciario', temp: 'Cálido', comp: 'Azul verdoso' },
  { name: 'Naranja', hex: '#D97706', type: 'Secundario', temp: 'Cálido', comp: 'Azul' },
  { name: 'Ámbar', hex: '#EAB308', type: 'Terciario', temp: 'Cálido', comp: 'Violeta azulado' },
  { name: 'Amarillo', hex: '#FACC15', type: 'Primario', temp: 'Cálido', comp: 'Violeta' },
  { name: 'Lima', hex: '#84CC16', type: 'Terciario', temp: 'Cálido', comp: 'Magenta' },
  { name: 'Verde', hex: '#16A34A', type: 'Secundario', temp: 'Frío', comp: 'Rojo' },
  { name: 'Turquesa', hex: '#0D9488', type: 'Terciario', temp: 'Frío', comp: 'Rojo-Naranja' },
  { name: 'Cian', hex: '#0284C7', type: 'Terciario', temp: 'Frío', comp: 'Naranja' },
  { name: 'Azul', hex: '#1D4ED8', type: 'Primario', temp: 'Frío', comp: 'Naranja' },
  { name: 'Índigo', hex: '#4F46E5', type: 'Terciario', temp: 'Frío', comp: 'Amarillo' },
  { name: 'Violeta', hex: '#7C3AED', type: 'Secundario', temp: 'Frío', comp: 'Amarillo' },
];

const PSYCHOLOGY_ITEMS = [
  {
    name: 'Rojo',
    swatch: '#DC2626',
    commonUse: 'Alerta, pérdida o caída crítica en reportes occidentales.',
    contextCaveat: 'En mercados bursátiles de China indica alza; en marcas de consumo transmite energía o urgencia promocional.',
    example: 'Ej: morosidad > 15 días o quiebre de stock en almacén.',
  },
  {
    name: 'Azul',
    swatch: '#1D4ED8',
    commonUse: 'Confianza, estabilidad y color base profesional en Business Analytics.',
    contextCaveat: 'Funciona como foco seguro y accesible; un exceso de tonos azules muy parecidos puede reducir contraste.',
    example: 'Ej: línea principal de ingresos acumulados o KPI de cumplimiento.',
  },
  {
    name: 'Verde',
    swatch: '#16A34A',
    commonUse: 'Cumplimiento de meta o variación positiva frente a presupuesto.',
    contextCaveat: 'Combinado solo con rojo excluye a personas con daltonismo rojo-verde si faltan iconos o etiquetas.',
    example: 'Ej: ahorro de costos logísticos (+9 % sobre objetivo).',
  },
  {
    name: 'Amarillo',
    swatch: '#EAB308',
    commonUse: 'Advertencia temprana o punto de atención intermedia.',
    contextCaveat: 'Sobre fondo blanco tiene muy bajo contraste; conviene usar ámbar oscuro para texto y barras legibles.',
    example: 'Ej: sucursales en zona amarilla (entre 90 % y 95 % de meta).',
  },
  {
    name: 'Naranja',
    swatch: '#D97706',
    commonUse: 'Énfasis de alerta o desvío accesible junto al azul cobalto.',
    contextCaveat: 'Reemplaza con ventaja al rojo puro en dashboards accesibles porque se distingue bien frente al azul.',
    example: 'Ej: canal con aumento atípico de CAC en el trimestre.',
  },
  {
    name: 'Gris',
    swatch: '#94A3B8',
    commonUse: 'Contexto neutro, datos históricos o categorías secundarias.',
    contextCaveat: 'Es el pilar de la jerarquía visual: vuelve protagonista al único dato destacado en color.',
    example: 'Ej: ventas del año pasado o categorías sin variación relevante.',
  },
];

export const ColorTheoryPart: React.FC = () => {
  const [selectedHueIdx, setSelectedHueIdx] = useState<number>(9); // Azul
  const [saturation, setSaturation] = useState<number>(85);
  const [lightness, setLightness] = useState<number>(48);
  const [appType, setAppType] = useState<'categorical' | 'sequential' | 'diverging' | 'emphasis'>(
    'emphasis',
  );
  const [showControlledDash, setShowControlledDash] = useState<boolean>(true);
  const [simulateDaltonism, setSimulateDaltonism] = useState<boolean>(false);

  const selectedHue = WHEEL_COLORS[selectedHueIdx];
  const hueDeg = selectedHueIdx * 30;
  const dynamicHsl = `hsl(${hueDeg}, ${saturation}%, ${lightness}%)`;

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
          Parte 2 · Psicología y teoría del color
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
          El poder del color: cómo influye en la interpretación de los datos
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          El color no es decoración: organiza categorías, codifica magnitudes, crea jerarquía y
          dirige la atención antes de leer una sola cifra.
        </p>
      </div>

      {/* 1. Interactive Color Wheel & Properties */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <h3 className="font-display text-lg font-bold text-slate-900">
          1. Rueda cromática interactiva y propiedades del color
        </h3>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Interactive SVG Color Wheel */}
          <div className="flex flex-col items-center lg:col-span-5">
            <svg viewBox="0 0 240 240" className="h-56 w-56">
              {WHEEL_COLORS.map((c, idx) => {
                const startAngle = ((idx * 30 - 15 - 90) * Math.PI) / 180;
                const endAngle = (((idx + 1) * 30 - 15 - 90) * Math.PI) / 180;
                const rOuter = 104;
                const rInner = 48;
                const x1 = 120 + rOuter * Math.cos(startAngle);
                const y1 = 120 + rOuter * Math.sin(startAngle);
                const x2 = 120 + rOuter * Math.cos(endAngle);
                const y2 = 120 + rOuter * Math.sin(endAngle);
                const x3 = 120 + rInner * Math.cos(endAngle);
                const y3 = 120 + rInner * Math.sin(endAngle);
                const x4 = 120 + rInner * Math.cos(startAngle);
                const y4 = 120 + rInner * Math.sin(startAngle);
                const isSelected = idx === selectedHueIdx;

                return (
                  <path
                    key={c.name}
                    d={`M ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 0 0 ${x4} ${y4} Z`}
                    fill={c.hex}
                    stroke={isSelected ? '#0F172A' : '#FFFFFF'}
                    strokeWidth={isSelected ? 3 : 1.5}
                    className="cursor-pointer transition-opacity hover:opacity-90"
                    onClick={() => setSelectedHueIdx(idx)}
                  />
                );
              })}
              <circle cx="120" cy="120" r="36" fill={dynamicHsl} stroke="#E2E8F0" strokeWidth="2" />
            </svg>
            <p className="mt-1 text-xs text-slate-500">
              Haz clic en un segmento de la rueda para inspeccionar su perfil
            </p>
          </div>

          {/* Sliders & Concepts */}
          <div className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-4">
              <div>
                <p className="text-slate-500 uppercase">Color</p>
                <p className="mt-0.5 font-bold text-slate-900">{selectedHue.name}</p>
              </div>
              <div>
                <p className="text-slate-500 uppercase">Clasificación</p>
                <p className="mt-0.5 font-bold text-slate-900">{selectedHue.type}</p>
              </div>
              <div>
                <p className="text-slate-500 uppercase">Temperatura</p>
                <p className="mt-0.5 font-bold text-slate-900">{selectedHue.temp}</p>
              </div>
              <div>
                <p className="text-slate-500 uppercase">Complementario</p>
                <p className="mt-0.5 font-bold text-slate-900">{selectedHue.comp}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 p-3.5">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <label htmlFor="sat-slider">Saturación (intensidad)</label>
                  <span className="font-mono">{saturation}%</span>
                </div>
                <input
                  id="sat-slider"
                  type="range"
                  min={15}
                  max={100}
                  value={saturation}
                  onChange={(e) => setSaturation(Number(e.target.value))}
                  className="mt-2 w-full accent-blue-700"
                />
              </div>

              <div className="rounded-lg border border-slate-200 p-3.5">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <label htmlFor="light-slider">Luminosidad (claro/oscuro)</label>
                  <span className="font-mono">{lightness}%</span>
                </div>
                <input
                  id="light-slider"
                  type="range"
                  min={22}
                  max={82}
                  value={lightness}
                  onChange={(e) => setLightness(Number(e.target.value))}
                  className="mt-2 w-full accent-blue-700"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5">
              <div className="flex items-center gap-3">
                <div className="h-8 w-20 rounded-sm" style={{ backgroundColor: dynamicHsl }} />
                <span className="text-xs font-medium text-slate-700">
                  Muestra sobre fondo blanco (prueba de contraste)
                </span>
              </div>
              <span
                className={`font-mono text-xs font-semibold ${
                  lightness > 68 ? 'text-rose-700' : 'text-emerald-700'
                }`}
              >
                {lightness > 68 ? '▲ Bajo contraste en blanco' : '● Contraste legible'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="font-bold text-slate-900">Ejemplo práctico · Complementarios</p>
                <p className="mt-1 text-slate-600">
                  Azul (frío) para ingresos reales y Naranja (cálido) para alertas de gasto: máximo contraste visual sin ruido.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="font-bold text-slate-900">Ejemplo práctico · Saturación</p>
                <p className="mt-1 text-slate-600">
                  Baja saturación en el promedio histórico (25%) y alta saturación (90%) solo en el mes con desvío.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Psychology & Context Caveat */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">
            2. Psicología del color y dependencia del contexto
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            Las asociaciones psicológicas no son reglas universales: cambian según la cultura, la
            industria y el contraste con el entorno del tablero.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PSYCHOLOGY_ITEMS.map((item) => (
            <div key={item.name} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-4 w-4 rounded-sm border border-slate-300"
                  style={{ backgroundColor: item.swatch }}
                />
                <span className="text-sm font-bold text-slate-900">{item.name}</span>
              </div>
              <p className="mt-2 text-xs text-slate-800">{item.commonUse}</p>
              <p className="mt-1.5 text-[11px] text-slate-500">
                <strong>Contexto:</strong> {item.contextCaveat}
              </p>
              <p className="mt-1.5 rounded bg-white px-2 py-1 text-[11px] font-medium text-blue-900 border border-slate-200">
                {item.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Application in Dashboards (A, B, C, D) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-slate-900">
            3. Cuatro formas correctas de aplicar el color en dashboards
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'categorical', label: 'A. Categóricos' },
              { id: 'sequential', label: 'B. Secuenciales' },
              { id: 'diverging', label: 'C. Divergentes' },
              { id: 'emphasis', label: 'D. Color de énfasis' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  setAppType(t.id as 'categorical' | 'sequential' | 'diverging' | 'emphasis')
                }
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                  appType === t.id
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          {appType === 'categorical' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-700">
                <strong>Uso:</strong> Diferenciar grupos independientes sin implicar orden ni
                jerarquía (máximo 5–6 tonos distinguibles). <em>Ej.: ventas por canal comercial.</em>
              </p>
              <div className="grid grid-cols-4 gap-3 rounded-lg bg-white p-4 text-center text-xs font-semibold">
                <div className="rounded p-3 text-white bg-blue-700">Retail</div>
                <div className="rounded p-3 text-white bg-amber-600">E-commerce</div>
                <div className="rounded p-3 text-white bg-teal-600">Mayorista</div>
                <div className="rounded p-3 text-white bg-slate-600">Alianzas</div>
              </div>
            </div>
          )}
          {appType === 'sequential' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-700">
                <strong>Uso:</strong> Representar una métrica numérica continua de menor a mayor
                mediante un gradiente de intensidad en un mismo matiz. <em>Ej.: facturación por sucursal.</em>
              </p>
              <div className="grid grid-cols-5 gap-2 rounded-lg bg-white p-4 text-center font-mono text-xs">
                <div className="rounded bg-blue-100 p-3 text-slate-800">$10 k</div>
                <div className="rounded bg-blue-200 p-3 text-slate-900">$25 k</div>
                <div className="rounded bg-blue-400 p-3 text-white font-bold">$50 k</div>
                <div className="rounded bg-blue-600 p-3 text-white font-bold">$80 k</div>
                <div className="rounded bg-blue-900 p-3 text-white font-bold">$120 k</div>
              </div>
            </div>
          )}
          {appType === 'diverging' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-700">
                <strong>Uso:</strong> Mostrar desviaciones respecto a un punto central (0 % o meta):
                pérdidas hacia un extremo y ganancias hacia el opuesto (naranja ↔ azul). <em>Ej.: margen vs. presupuesto.</em>
              </p>
              <div className="grid grid-cols-5 gap-2 rounded-lg bg-white p-4 text-center font-mono text-xs">
                <div className="rounded bg-amber-700 p-3 text-white font-bold">-18 %</div>
                <div className="rounded bg-amber-300 p-3 text-amber-950 font-semibold">-6 %</div>
                <div className="rounded bg-slate-200 p-3 text-slate-800 font-bold">0 % Meta</div>
                <div className="rounded bg-blue-300 p-3 text-blue-950 font-semibold">+8 %</div>
                <div className="rounded bg-blue-700 p-3 text-white font-bold">+22 %</div>
              </div>
            </div>
          )}
          {appType === 'emphasis' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-700">
                <strong>Uso:</strong> Mantener toda la serie en gris neutro y aplicar un único color
                focal sobre el dato o categoría que motiva la decisión. <em>Ej.: aislar la región con caída crítica.</em>
              </p>
              <div className="grid grid-cols-4 items-end gap-3 rounded-lg bg-white p-4 h-32 text-center text-xs">
                <div className="flex flex-col items-center justify-end h-full">
                  <div className="w-full h-3/4 rounded-t bg-slate-300" />
                  <span className="mt-1 text-slate-600">Norte</span>
                </div>
                <div className="flex flex-col items-center justify-end h-full">
                  <div className="w-full h-4/5 rounded-t bg-slate-300" />
                  <span className="mt-1 text-slate-600">Centro</span>
                </div>
                <div className="flex flex-col items-center justify-end h-full">
                  <div className="w-full h-2/3 rounded-t bg-slate-300" />
                  <span className="mt-1 text-slate-600">Cuyo</span>
                </div>
                <div className="flex flex-col items-center justify-end h-full">
                  <div className="w-full h-1/3 rounded-t bg-amber-600" />
                  <span className="mt-1 font-bold text-amber-800">Sur (Foco)</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Contrast, Common Errors & 6. Accessibility (Daltonism Simulator) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Controlled vs Saturated */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              4. Contraste y jerarquía: controlado vs. saturado
            </h3>
            <button
              type="button"
              onClick={() => setShowControlledDash((v) => !v)}
              className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {showControlledDash ? 'Ver saturado' : 'Ver controlado'}
            </button>
          </div>

          {showControlledDash ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
              <p className="text-xs font-bold text-slate-900">
                Paleta controlada: el ojo identifica en 1 segundo dónde actuar
              </p>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="rounded border border-slate-200 bg-white p-2.5">
                  <span className="text-slate-500">Norte</span>
                  <p className="font-mono font-bold text-slate-800">+12 %</p>
                </div>
                <div className="rounded border border-slate-200 bg-white p-2.5">
                  <span className="text-slate-500">Centro</span>
                  <p className="font-mono font-bold text-slate-800">+8 %</p>
                </div>
                <div className="rounded border border-amber-400 bg-amber-50 p-2.5">
                  <span className="font-bold text-amber-900">Sur (Alerta)</span>
                  <p className="font-mono font-bold text-amber-900">-35 %</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-rose-300 bg-slate-100 p-4 space-y-3">
              <p className="text-xs font-bold text-rose-900">
                Demasiados colores saturados: todo compite y nada destaca
              </p>
              <div className="grid grid-cols-3 gap-2 text-xs text-white font-bold">
                <div className="rounded bg-fuchsia-600 p-2.5">Norte +12 %</div>
                <div className="rounded bg-lime-600 p-2.5">Centro +8 %</div>
                <div className="rounded bg-cyan-500 p-2.5">Sur -35 %</div>
              </div>
            </div>
          )}

          <div className="space-y-2 text-xs text-slate-700 pt-1">
            <p className="font-bold text-rose-800 uppercase">5. Errores frecuentes a evitar (con ejemplos)</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-[11px]">
              <div className="rounded border border-rose-200 bg-rose-50/60 p-2.5">
                <p className="font-bold text-rose-900">Arcoíris innecesario</p>
                <p className="mt-0.5 text-slate-700">Ej: pintar 8 barras de ventas mensuales con 8 colores distintos cuando todas miden lo mismo.</p>
              </div>
              <div className="rounded border border-rose-200 bg-rose-50/60 p-2.5">
                <p className="font-bold text-rose-900">Bajo contraste</p>
                <p className="mt-0.5 text-slate-700">Ej: texto amarillo o gris claro sobre fondo blanco en etiquetas de porcentaje.</p>
              </div>
              <div className="rounded border border-rose-200 bg-rose-50/60 p-2.5">
                <p className="font-bold text-rose-900">Escala mal elegida</p>
                <p className="mt-0.5 text-slate-700">Ej: usar paleta categórica en un mapa de calor de ventas en vez de secuencial.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Accessibility & Daltonism Simulation */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              6. Accesibilidad y daltonismo
            </h3>
            <button
              type="button"
              onClick={() => setSimulateDaltonism((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${
                simulateDaltonism
                  ? 'border-amber-400 bg-amber-50 text-amber-900'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {simulateDaltonism ? 'Simulación activa' : 'Simular daltonismo rojo-verde'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
              <p className="font-bold text-slate-800">Solo Rojo / Verde sin etiquetas</p>
              <div className="flex gap-2">
                <div
                  className="h-10 flex-1 rounded flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: simulateDaltonism ? '#8C7A2B' : '#DC2626' }}
                >
                  ●
                </div>
                <div
                  className="h-10 flex-1 rounded flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: simulateDaltonism ? '#968432' : '#16A34A' }}
                >
                  ●
                </div>
              </div>
              <p className="text-[11px] text-slate-600">
                {simulateDaltonism
                  ? '¡Casi idénticos! Sin etiquetas ni iconos resulta imposible distinguir cuál está en riesgo.'
                  : 'Para ~8 % de los hombres, rojo y verde colapsan en un tono pardo similar.'}
              </p>
            </div>

            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5 space-y-2">
              <p className="font-bold text-blue-900">Azul / Naranja + Etiqueta explícita</p>
              <div className="flex gap-2">
                <div
                  className="h-10 flex-1 rounded flex items-center justify-center gap-1 text-white font-bold"
                  style={{ backgroundColor: simulateDaltonism ? '#A17B1B' : '#D97706' }}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>-12%</span>
                </div>
                <div
                  className="h-10 flex-1 rounded flex items-center justify-center gap-1 text-white font-bold"
                  style={{ backgroundColor: simulateDaltonism ? '#1D5CA8' : '#1D4ED8' }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>+18%</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-700">
                Paleta accesible + contraste suficiente + texto/icono redundante garantizan lectura
                universal.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* 7. External Tools for Contrast & Palettes */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div>
          <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
            7. Herramientas recomendadas de accesibilidad y paletas
          </p>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
            Validación de contraste WCAG y selección cromática profesional
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* WebAIM Contrast Checker */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="font-display text-base font-bold text-slate-900">
                  WebAIM Contrast Checker
                </h4>
                <p className="text-xs text-slate-500">
                  Verificador estándar de relación de contraste y conformidad WCAG AA / AAA
                </p>
              </div>
              <a
                href="https://webaim.org/resources/contrastchecker/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
              >
                <span>Abrir WebAIM Contrast Checker</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2">
                <p className="font-bold text-slate-900">Funcionalidad principal</p>
                <p className="leading-relaxed">
                  Calcula la relación de contraste entre un color de primer plano y otro de fondo. A
                  partir de ese cálculo, indica automáticamente si la combinación supera o no los
                  niveles de conformidad <strong>WCAG AA</strong> y <strong>AAA</strong> para:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  <li>Texto normal</li>
                  <li>Texto grande</li>
                  <li>
                    Elementos gráficos y componentes de la interfaz (como iconos o bordes de campos
                    de formulario)
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-1.5">
                <p className="font-bold text-slate-900">Características destacadas</p>
                <p className="leading-relaxed text-slate-600">
                  Permite introducir colores mediante valores hexadecimales o un selector visual,
                  ajustar la luminosidad para encontrar combinaciones que cumplan los requisitos de
                  accesibilidad y trabajar con transparencia (alpha) en el color de primer plano.
                  También incorpora un cuentagotas para capturar colores de la pantalla y ofrece un
                  modo de API que devuelve los resultados en formato JSON, además de un bookmarklet
                  para realizar comprobaciones rápidas desde cualquier página web.
                </p>
              </div>
            </div>
          </div>

          {/* Color Hunt Palette */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-4 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="font-display text-base font-bold text-slate-900">
                    Color Hunt · Paleta curada
                  </h4>
                  <p className="text-xs text-slate-500">
                    Escala armónica del azul profundo al magenta para series y énfasis
                  </p>
                </div>
                <a
                  href="https://colorhunt.co/palette/1d356d52366f86396ec23e73"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  <span>Ver paleta en Color Hunt</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="grid grid-cols-4 h-24">
                  {[
                    { hex: '#1D356D', role: 'Base / Serie A' },
                    { hex: '#52366F', role: 'Transición B' },
                    { hex: '#86396E', role: 'Transición C' },
                    { hex: '#C23E73', role: 'Foco / Alerta' },
                  ].map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="flex flex-col justify-end p-2 text-white"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      <span className="font-mono text-[11px] font-bold tracking-tight">
                        {swatch.hex}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-4 border-t border-slate-200 bg-white px-2 py-2 text-center text-[10px] font-medium text-slate-600">
                  <span>Base / Serie A</span>
                  <span>Transición B</span>
                  <span>Transición C</span>
                  <span>Foco / Énfasis</span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600">
                Esta paleta progresiva funciona en gráficos secuenciales o de comparación evitando el
                par clásico rojo/verde. Antes de llevarla a tu dashboard, valida el contraste de
                etiquetas y ejes en{' '}
                <a
                  href="https://webaim.org/resources/contrastchecker/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 underline hover:text-blue-900"
                >
                  WebAIM Contrast Checker
                </a>
                .
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-[11px] text-slate-600">
              <strong className="text-slate-900">Tip práctico:</strong> copia los códigos{' '}
              <span className="font-mono text-slate-800">#1D356D</span>,{' '}
              <span className="font-mono text-slate-800">#52366F</span>,{' '}
              <span className="font-mono text-slate-800">#86396E</span> y{' '}
              <span className="font-mono text-slate-800">#C23E73</span> en Looker Studio o Tableau y
              comprueba su legibilidad sobre fondo blanco.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
