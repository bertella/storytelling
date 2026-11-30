import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Columns2,
  Eye,
  Presentation,
  SlidersHorizontal,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { UserMode } from '../../../types/lab';

type PaletteKind = 'categorical' | 'sequential' | 'diverging' | 'monochrome';
type EmphasisColor = 'none' | 'cobalt' | 'amber' | 'emerald';
type ContrastMode = 'high' | 'low';

interface RegionDatum {
  id: string;
  region: string;
  salesK: number;
  variancePct: number;
}

const REGION_SALES: RegionDatum[] = [
  { id: 'norte', region: 'Norte', salesK: 142, variancePct: 18 },
  { id: 'centro', region: 'Centro', salesK: 128, variancePct: 11 },
  { id: 'litoral', region: 'Litoral', salesK: 104, variancePct: 4 },
  { id: 'cuyo', region: 'Cuyo', salesK: 86, variancePct: -2 },
  { id: 'patagonia', region: 'Patagonia', salesK: 72, variancePct: -9 },
  { id: 'sur', region: 'Sur', salesK: 54, variancePct: -24 },
];

const PALETTE_INFO: Record<
  PaletteKind,
  {
    label: string;
    whenToUse: string;
    hierarchyEffect: string;
  }
> = {
  categorical: {
    label: 'Paleta categórica',
    whenToUse:
      'Útil para distinguir regiones o líneas de negocio independientes sin implicar orden numérico.',
    hierarchyEffect:
      'Cada barra reclama atención similar. Sin un foco adicional, el lector tarda más en detectar dónde está el problema.',
  },
  sequential: {
    label: 'Paleta secuencial',
    whenToUse:
      'Ideal para ordenar magnitudes continuas de menor a mayor volumen de ventas ($54 k → $142 k).',
    hierarchyEffect:
      'La intensidad del azul dirige la vista naturalmente hacia las regiones líderes (Norte y Centro) y atenúa las menores.',
  },
  diverging: {
    label: 'Paleta divergente',
    whenToUse:
      'Óptima cuando existe un punto neutro (0 % meta) y necesitas separar desempeño positivo de alertas negativas.',
    hierarchyEffect:
      'Polariza al instante la lectura entre cumplimiento (azul) y desvío crítico (ámbar/naranja en Sur y Patagonia).',
  },
  monochrome: {
    label: 'Paleta monocromática',
    whenToUse:
      'Recomendada cuando el color no debe codificar una variable extra y la comparación recae en el largo de la barra.',
    hierarchyEffect:
      'Reduce al mínimo la carga cognitiva; si agregas un color de énfasis, ese único punto captura el 100 % de la atención.',
  },
};

function resolveBarColor(
  datum: RegionDatum,
  idx: number,
  palette: PaletteKind,
  emphasis: EmphasisColor,
  focusRegionId: string,
  contrast: ContrastMode,
): string {
  const isLow = contrast === 'low';

  if (emphasis !== 'none') {
    if (datum.id === focusRegionId) {
      if (emphasis === 'cobalt') return isLow ? '#93C5FD' : '#1D4ED8';
      if (emphasis === 'amber') return isLow ? '#FCD34D' : '#D97706';
      return isLow ? '#6EE7B7' : '#059669';
    }
    return isLow ? '#E2E8F0' : '#CBD5E1';
  }

  if (palette === 'categorical') {
    const highColors = ['#1D4ED8', '#D97706', '#0D9488', '#6366F1', '#475569', '#0284C7'];
    const lowColors = ['#BFDBFE', '#FDE68A', '#99F6E4', '#C7D2FE', '#CBD5E1', '#BAE6FD'];
    return isLow ? lowColors[idx] : highColors[idx];
  }

  if (palette === 'sequential') {
    const highSeq = ['#1E3A8A', '#1D4ED8', '#2563EB', '#60A5FA', '#93C5FD', '#BFDBFE'];
    const lowSeq = ['#93C5FD', '#BFDBFE', '#DBEAFE', '#E0F2FE', '#EFF6FF', '#F1F5F9'];
    return isLow ? lowSeq[idx] : highSeq[idx];
  }

  if (palette === 'diverging') {
    if (datum.variancePct >= 15) return isLow ? '#93C5FD' : '#1D4ED8';
    if (datum.variancePct >= 4) return isLow ? '#BFDBFE' : '#3B82F6';
    if (datum.variancePct >= -3) return isLow ? '#E2E8F0' : '#94A3B8';
    if (datum.variancePct >= -12) return isLow ? '#FDE68A' : '#F59E0B';
    return isLow ? '#FCD34D' : '#B45309';
  }

  // monochrome
  return isLow ? '#E2E8F0' : '#64748B';
}

interface ColorLabPartProps {
  mode: UserMode;
}

export const ColorLabPart: React.FC<ColorLabPartProps> = ({ mode }) => {
  const [palette, setPalette] = useState<PaletteKind>('diverging');
  const [emphasis, setEmphasis] = useState<EmphasisColor>('none');
  const [focusRegionId, setFocusRegionId] = useState<string>('sur');
  const [contrast, setContrast] = useState<ContrastMode>('high');
  const [compareSnapshot, setCompareSnapshot] = useState<{
    palette: PaletteKind;
    emphasis: EmphasisColor;
    focusRegionId: string;
    contrast: ContrastMode;
  } | null>({
    palette: 'categorical',
    emphasis: 'none',
    focusRegionId: 'sur',
    contrast: 'high',
  });

  const info = PALETTE_INFO[palette];
  const maxSales = 160;

  const renderChartCard = (
    title: string,
    cfg: {
      palette: PaletteKind;
      emphasis: EmphasisColor;
      focusRegionId: string;
      contrast: ContrastMode;
    },
  ) => {
    const isLow = cfg.contrast === 'low';
    return (
      <div
        className={`rounded-xl border p-5 transition ${
          isLow
            ? 'border-slate-200 bg-slate-100 text-slate-400'
            : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase text-blue-700">{title}</p>
            <h4 className={`text-sm font-bold ${isLow ? 'text-slate-400' : 'text-slate-900'}`}>
              Ventas Q3 por región ($ miles) y desvío vs. meta (%)
            </h4>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            {PALETTE_INFO[cfg.palette].label}
            {cfg.emphasis !== 'none' ? ` · Foco: ${cfg.focusRegionId.toUpperCase()}` : ''}
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {REGION_SALES.map((d, idx) => {
            const barColor = resolveBarColor(
              d,
              idx,
              cfg.palette,
              cfg.emphasis,
              cfg.focusRegionId,
              cfg.contrast,
            );
            const widthPct = Math.round((d.salesK / maxSales) * 100);
            const isHighlighted = cfg.emphasis !== 'none' && d.id === cfg.focusRegionId;

            return (
              <div key={d.id} className="grid grid-cols-12 items-center gap-2 text-xs">
                <span
                  className={`col-span-3 text-right ${
                    isLow
                      ? 'text-slate-400'
                      : isHighlighted
                        ? 'font-bold text-slate-900'
                        : 'font-medium text-slate-700'
                  }`}
                >
                  {d.region}
                </span>
                <div className="col-span-6 h-5 rounded-xs bg-slate-100/80">
                  <div
                    className="h-full rounded-xs transition-all duration-200"
                    style={{ width: `${widthPct}%`, backgroundColor: barColor }}
                  />
                </div>
                <div className="col-span-3 flex items-center gap-2 font-mono tabular-nums">
                  <span className={isLow ? 'text-slate-400' : 'font-bold text-slate-900'}>
                    ${d.salesK}k
                  </span>
                  <span
                    className={`text-[11px] ${
                      isLow
                        ? 'text-slate-300'
                        : d.variancePct >= 0
                          ? 'text-blue-700 font-semibold'
                          : 'text-amber-700 font-semibold'
                    }`}
                  >
                    {d.variancePct > 0 ? `+${d.variancePct}%` : `${d.variancePct}%`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {isLow && (
          <p className="mt-3 rounded-md bg-white/80 p-2 text-[11px] text-slate-600">
            Bajo contraste activo: los números no cambiaron, pero la falta de contraste entre barras,
            texto y fondo vuelve fatigosa la lectura ejecutiva.
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
          Parte 3 · Laboratorio interactivo del color
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
          Observa cómo cambia la historia sin modificar un solo número
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          Experimenta con el mismo dataset de ventas regionales cambiando tipo de paleta, color de
          énfasis y contraste. Compara configuraciones lado a lado para comprobar qué captura la
          atención primero.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase">
          <SlidersHorizontal className="h-4 w-4 text-blue-700" />
          <span>Controles del laboratorio cromático</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Palette Type */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-700">1. Tipo de paleta</p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'categorical', label: 'Categórica' },
                  { id: 'sequential', label: 'Secuencial' },
                  { id: 'diverging', label: 'Divergente' },
                  { id: 'monochrome', label: 'Monocromática' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPalette(p.id)}
                  className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                    palette === p.id
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Emphasis Color */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-700">2. Color de énfasis</p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'none', label: 'Sin énfasis' },
                  { id: 'amber', label: 'Ámbar alerta' },
                  { id: 'cobalt', label: 'Azul foco' },
                  { id: 'emerald', label: 'Esmeralda' },
                ] as const
              ).map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEmphasis(e.id)}
                  className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                    emphasis === e.id
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {e.label}
                </button>
              ))}
            </div>
          </div>

          {/* Focus Region */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-700">3. Dato destacado</p>
            <div className="grid grid-cols-1 gap-1.5">
              <select
                aria-label="Región destacada"
                disabled={emphasis === 'none'}
                value={focusRegionId}
                onChange={(e) => setFocusRegionId(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 disabled:bg-slate-100 disabled:text-slate-400"
              >
                <option value="sur">Sur ($54k · -24%)</option>
                <option value="norte">Norte ($142k · +18%)</option>
                <option value="patagonia">Patagonia ($72k · -9%)</option>
              </select>
              <span className="text-[11px] text-slate-500">
                {emphasis === 'none'
                  ? 'Elige un color de énfasis para aislar una región.'
                  : 'Las demás regiones pasan a gris de contexto.'}
              </span>
            </div>
          </div>

          {/* Contrast & Snapshot */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-700">4. Contraste y comparación</p>
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => setContrast((c) => (c === 'high' ? 'low' : 'high'))}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                  contrast === 'low'
                    ? 'border-rose-400 bg-rose-50 text-rose-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {contrast === 'high' ? 'Probar bajo contraste' : 'Restaurar alto contraste'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setCompareSnapshot(
                    compareSnapshot
                      ? null
                      : { palette, emphasis, focusRegionId, contrast },
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-blue-200 bg-blue-50/70 px-2.5 py-1.5 text-xs font-semibold text-blue-900 hover:bg-blue-100"
              >
                <Columns2 className="h-3.5 w-3.5" />
                {compareSnapshot ? 'Ocultar comparación' : 'Fijar para comparar'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Stage */}
      <div className={`grid grid-cols-1 gap-5 ${compareSnapshot ? 'lg:grid-cols-2' : ''}`}>
        {renderChartCard('Configuración activa (en vivo)', {
          palette,
          emphasis,
          focusRegionId,
          contrast,
        })}

        {compareSnapshot && (
          <div className="space-y-2">
            {renderChartCard('Referencia de comparación', compareSnapshot)}
            <button
              type="button"
              onClick={() =>
                setCompareSnapshot({ palette, emphasis, focusRegionId, contrast })
              }
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              Actualizar referencia con la configuración actual →
            </button>
          </div>
        )}
      </div>

      {/* Dynamic Pedagogical Feedback */}
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-blue-200 bg-blue-50/50 p-5 md:grid-cols-2">
        <div>
          <p className="font-mono text-[11px] font-bold text-blue-800 uppercase">
            Cuándo usar {info.label}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-800">{info.whenToUse}</p>
        </div>
        <div className="border-t border-blue-200/70 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
          <p className="font-mono text-[11px] font-bold text-slate-800 uppercase">
            Efecto en la jerarquía visual
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-800">
            {emphasis !== 'none'
              ? `Al activar énfasis sobre ${focusRegionId.toUpperCase()}, neutralizas el resto en gris: el ojo ejecutivo ubica la prioridad en menos de un segundo sin cambiar las cifras.`
              : info.hierarchyEffect}
          </p>
        </div>
      </div>

      {mode === 'teacher' && (
        <div className="flex items-start gap-2.5 rounded-lg bg-blue-50/70 p-4 text-xs text-slate-800">
          <Presentation className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" />
          <div>
            <strong className="text-blue-950 uppercase">Guía docente (Laboratorio): </strong>
            Pida al curso comparar &ldquo;Categórica&rdquo; a la derecha contra
            &ldquo;Monocromática + Énfasis Ámbar en Sur&rdquo; a la izquierda y preguntar qué gráfico
            responde más rápido dónde intervenir.
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   PARTE 4: DESAFÍO FINAL — CONVERTITE EN DISEÑADOR DE INFORMACIÓN
============================================================================ */

interface FlawItem {
  id: string;
  label: string;
  isRealFlaw: boolean;
  reason: string;
}

const DASHBOARD_FLAWS: FlawItem[] = [
  {
    id: 'rainbow',
    label: 'Mala selección de colores: cada barra usa un tono neón distinto sin significado analítico.',
    isRealFlaw: true,
    reason: 'Los colores saturados compiten entre sí e impiden distinguir qué región requiere acción.',
  },
  {
    id: 'hierarchy',
    label: 'Ausencia de jerarquía visual: todos los KPIs y barras tienen el mismo peso y tamaño.',
    isRealFlaw: true,
    reason: 'Un tablero ejecutivo debe ordenar las métricas de mayor a menor prioridad de decisión.',
  },
  {
    id: 'overload',
    label: 'Sobrecarga y ruido visual: grillas negras densas, bordes gruesos y exceso de tarjetas irrelevantes.',
    isRealFlaw: true,
    reason: 'Agregar decoración y métricas de relleno eleva la carga cognitiva sin aportar contexto.',
  },
  {
    id: 'axis-a11y',
    label: 'Distorsión de escala e inaccesibilidad: eje cortado en 40 y semáforo rojo/verde sin etiquetas.',
    isRealFlaw: true,
    reason: 'Cortar el eje exagera visualmente diferencias moderadas y el rojo/verde sin texto falla para daltonismo.',
  },
  {
    id: 'vague-title',
    label: 'Título técnico sin mensaje de negocio ("DATA_DASH_Q3_FINAL").',
    isRealFlaw: true,
    reason: 'El título debe enunciar el hallazgo principal, no el nombre del archivo.',
  },
  {
    id: 'clean-font',
    label: 'Incluye etiquetas numéricas simples y orden descendente claro.',
    isRealFlaw: false,
    reason: 'Justamente el tablero defectuoso carece de orden descendente y claridad en sus etiquetas.',
  },
];

interface RedesignProposal {
  id: 'a' | 'b' | 'c';
  title: string;
  subtitle: string;
  isCorrect: boolean;
  feedback: string;
}

const REDESIGN_PROPOSALS: RedesignProposal[] = [
  {
    id: 'a',
    title: 'Propuesta A · Estética llamativa multicolor',
    subtitle: 'Mantiene colores neón distintos por región, eje desde $40k y tarjetas con degradados.',
    isCorrect: false,
    feedback:
      'Aunque parece "moderna", repite los errores de raíz: conserva la sobrecarga cromática, distorsiona proporciones al no iniciar en cero y carece de un foco claro de decisión.',
  },
  {
    id: 'b',
    title: 'Propuesta B · Jerarquía ejecutiva y paleta accesible',
    subtitle:
      'Título accionable, eje desde $0k, contexto en gris neutro, foco ámbar accesible en Sur (-24 %) y azul en líderes con etiquetas explícitas.',
    isCorrect: true,
    feedback:
      '¡Excelente criterio! Aplica Storytelling with Data y teoría del color: elimina ruido, ordena de mayor a menor desde cero, respeta accesibilidad (azul/ámbar + valores e íconos) y responde en segundos qué hacer.',
  },
  {
    id: 'c',
    title: 'Propuesta C · Monocromo de bajo contraste sin énfasis',
    subtitle: 'Usa gris muy claro sobre fondo claro, sin título descriptivo ni destaque del desvío.',
    isCorrect: false,
    feedback:
      'Quitar colores sin construir jerarquía ni contraste suficiente empeora la legibilidad: el directivo sigue sin saber dónde está el problema crítico.',
  },
];

interface DesignChallengePartProps {
  mode: UserMode;
  answers: Record<string, string>;
  onAnswer: (questionId: string, optionId: string) => void;
}

export const DesignChallengePart: React.FC<DesignChallengePartProps> = ({
  mode,
  answers,
  onAnswer,
}) => {
  const [selectedFlaws, setSelectedFlaws] = useState<string[]>(() => {
    const saved = answers['challenge-flaws'];
    return saved ? saved.split(',').filter(Boolean) : [];
  });
  const [flawsChecked, setFlawsChecked] = useState<boolean>(Boolean(answers['challenge-flaws']));
  const selectedProposal = answers['challenge-redesign'] as 'a' | 'b' | 'c' | undefined;

  const toggleFlaw = (id: string) => {
    setFlawsChecked(false);
    setSelectedFlaws((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const verifyFlaws = () => {
    setFlawsChecked(true);
    onAnswer('challenge-flaws', selectedFlaws.join(','));
  };

  const realFlawIds = DASHBOARD_FLAWS.filter((f) => f.isRealFlaw).map((f) => f.id);
  const caughtCount = selectedFlaws.filter((id) => realFlawIds.includes(id)).length;
  const pickedFalse = selectedFlaws.includes('clean-font');
  const allFlawsFound = caughtCount === realFlawIds.length && !pickedFalse;

  const chosenProposalObj = REDESIGN_PROPOSALS.find((p) => p.id === selectedProposal);

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs font-semibold text-amber-800 uppercase">
          06 · Parte A · Auditoría visual y diseño de información
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
          Convertite en diseñador de información
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          Audita este dashboard empresarial defectuoso, identifica sus errores de visualización y
          color, y elige la propuesta de rediseño que mejor comunica para la toma de decisiones.
        </p>
      </div>

      {/* Deliberately Bad Dashboard */}
      <section className="rounded-xl border-2 border-slate-800 bg-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-700 pb-2">
          <span className="font-mono text-sm font-extrabold text-slate-900">
            DATA_DASH_Q3_FINAL_v4
          </span>
          <div className="flex gap-2 text-xs font-bold">
            <span className="rounded bg-red-600 px-2 py-0.5 text-white">●</span>
            <span className="rounded bg-green-600 px-2 py-0.5 text-white">●</span>
            <span className="rounded bg-purple-600 px-2 py-0.5 text-white">●</span>
          </div>
        </div>

        {/* Cluttered KPIs */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 text-xs font-bold text-white">
          <div className="border-2 border-black bg-fuchsia-600 p-2">Ventas: $586.142,88</div>
          <div className="border-2 border-black bg-lime-600 p-2">Visitas: 94.201</div>
          <div className="border-2 border-black bg-cyan-600 p-2">Clicks: 18.412</div>
          <div className="border-2 border-black bg-orange-500 p-2">Meta Sur: -24,0%</div>
          <div className="border-2 border-black bg-violet-700 p-2">PDFs: 412</div>
        </div>

        {/* Noisy chart with truncated axis & rainbow bars */}
        <div className="border-2 border-slate-700 bg-white p-4">
          <p className="text-xs font-bold text-slate-700">Gráfico 1 · Ventas ($k) — Eje inicia en $40k</p>
          <svg viewBox="0 0 480 120" className="mt-2 h-32 w-full">
            {[20, 45, 70, 95].map((y) => (
              <line key={y} x1="35" y1={y} x2="465" y2={y} stroke="#1E293B" strokeWidth="1" />
            ))}
            {[
              { name: 'Cuyo', val: 86, color: '#EC4899' },
              { name: 'Sur', val: 54, color: '#84CC16' },
              { name: 'Norte', val: 142, color: '#06B6D4' },
              { name: 'Patag.', val: 72, color: '#A855F7' },
              { name: 'Centro', val: 128, color: '#EAB308' },
              { name: 'Litoral', val: 104, color: '#EF4444' },
            ].map((b, idx) => {
              // Truncated at 40k!
              const h = Math.max(8, ((b.val - 40) / 110) * 80);
              return (
                <g key={b.name}>
                  <rect
                    x={50 + idx * 70}
                    y={98 - h}
                    width="36"
                    height={h}
                    fill={b.color}
                    stroke="#0F172A"
                    strokeWidth="1.5"
                  />
                  <text x={68 + idx * 70} y="113" textAnchor="middle" className="text-[10px] font-bold">
                    {b.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </section>

      {/* Step 1: Identify Flaws */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <span className="font-mono text-xs font-bold text-blue-700 uppercase">
            Paso 1 · Diagnóstico del tablero
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
            Marca todos los problemas de diseño, color y jerarquía presentes arriba
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {DASHBOARD_FLAWS.map((flaw) => {
            const checked = selectedFlaws.includes(flaw.id);
            let cls = checked
              ? 'border-blue-600 bg-blue-50/70'
              : 'border-slate-200 bg-white hover:bg-slate-50';

            if (flawsChecked) {
              if (checked && flaw.isRealFlaw) cls = 'border-emerald-500 bg-emerald-50';
              else if (checked && !flaw.isRealFlaw) cls = 'border-rose-400 bg-rose-50';
              else if (!checked && flaw.isRealFlaw) cls = 'border-amber-400 bg-amber-50/60';
            }

            return (
              <button
                key={flaw.id}
                type="button"
                onClick={() => toggleFlaw(flaw.id)}
                className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-left text-xs transition ${cls}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  readOnly
                  className="mt-0.5 h-4 w-4 accent-blue-700"
                />
                <div className="space-y-1">
                  <span className="font-semibold text-slate-900">{flaw.label}</span>
                  {flawsChecked && <p className="text-[11px] text-slate-600">{flaw.reason}</p>}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={verifyFlaws}
            className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            Verificar diagnóstico ({selectedFlaws.length} seleccionados)
          </button>

          {flawsChecked && (
            <span
              className={`text-xs font-semibold ${
                allFlawsFound ? 'text-emerald-700' : 'text-amber-800'
              }`}
            >
              {allFlawsFound
                ? '¡Diagnóstico completo! Identificaste los 5 errores críticos.'
                : `Detectaste ${caughtCount} de ${realFlawIds.length} errores reales${pickedFalse ? ' (y marcaste 1 afirmación falsa)' : ''}.`}
            </span>
          )}
        </div>
      </section>

      {/* Step 2: Choose the Best Redesign */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div>
          <span className="font-mono text-xs font-bold text-blue-700 uppercase">
            Paso 2 · Rediseño profesional
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
            ¿Cuál de estas tres propuestas transforma el caos anterior en un dashboard accionable?
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {REDESIGN_PROPOSALS.map((prop) => {
            const isSelected = selectedProposal === prop.id;
            let borderCls = 'border-slate-200 hover:border-blue-400';
            if (selectedProposal) {
              if (isSelected && prop.isCorrect) borderCls = 'border-emerald-600 ring-2 ring-emerald-200';
              else if (isSelected && !prop.isCorrect) borderCls = 'border-rose-500 ring-2 ring-rose-200';
              else if (prop.isCorrect) borderCls = 'border-emerald-300';
            } else if (mode === 'teacher' && prop.isCorrect) {
              borderCls = 'border-blue-400 bg-blue-50/30';
            }

            return (
              <button
                key={prop.id}
                type="button"
                onClick={() => onAnswer('challenge-redesign', prop.id)}
                className={`flex flex-col justify-between rounded-xl border bg-white p-4 text-left transition ${borderCls}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900">{prop.title}</span>
                    {isSelected &&
                      (prop.isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      ))}
                  </div>

                  {/* Mini Visual Preview */}
                  {prop.id === 'a' && (
                    <div className="rounded-lg border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 p-3 space-y-2">
                      <p className="text-[11px] font-bold text-slate-800">DASHBOARD VENTAS Q3</p>
                      <div className="flex items-end gap-1.5 h-16">
                        <div className="flex-1 h-12 bg-fuchsia-500 rounded-t" />
                        <div className="flex-1 h-10 bg-cyan-500 rounded-t" />
                        <div className="flex-1 h-14 bg-lime-500 rounded-t" />
                        <div className="flex-1 h-5 bg-orange-500 rounded-t" />
                      </div>
                      <p className="text-[10px] text-slate-500">Eje inicia en $40k · 4 tonos neón</p>
                    </div>
                  )}

                  {prop.id === 'b' && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2">
                      <p className="text-[11px] font-bold text-slate-900">
                        Sur cae -24 % vs. meta y concentra la urgencia comercial
                      </p>
                      <div className="space-y-1">
                        {[
                          { r: 'Norte', w: '92%', c: 'bg-blue-700', v: '+18%' },
                          { r: 'Centro', w: '82%', c: 'bg-slate-400', v: '+11%' },
                          { r: 'Sur', w: '36%', c: 'bg-amber-600', v: '-24%' },
                        ].map((row) => (
                          <div key={row.r} className="flex items-center gap-1.5 text-[10px]">
                            <span className="w-10 text-right font-semibold text-slate-700">
                              {row.r}
                            </span>
                            <div className="flex-1 h-2.5 bg-slate-200 rounded-xs">
                              <div className={`h-full rounded-xs ${row.c}`} style={{ width: row.w }} />
                            </div>
                            <span className="w-8 font-mono font-bold text-slate-800">{row.v}</span>
                          </div>
                        ))}
                      </div>
                      <p className="text-[10px] text-blue-800 flex items-center gap-1">
                        <Eye className="h-3 w-3" /> Eje desde $0 · Accesible con etiquetas
                      </p>
                    </div>
                  )}

                  {prop.id === 'c' && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2">
                      <p className="text-[11px] font-medium text-slate-400">Reporte regiones</p>
                      <div className="space-y-1.5">
                        <div className="h-2.5 w-11/12 bg-slate-200 rounded-xs" />
                        <div className="h-2.5 w-3/4 bg-slate-200 rounded-xs" />
                        <div className="h-2.5 w-1/3 bg-slate-200 rounded-xs" />
                      </div>
                      <p className="text-[10px] text-slate-400">
                        Bajo contraste · Sin etiquetas ni foco
                      </p>
                    </div>
                  )}

                  <p className="text-xs leading-relaxed text-slate-600">{prop.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {chosenProposalObj && (
          <div
            className={`flex items-start gap-2.5 rounded-lg border p-4 text-xs ${
              chosenProposalObj.isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-rose-200 bg-rose-50 text-rose-950'
            }`}
          >
            {chosenProposalObj.isCorrect ? (
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
            )}
            <span>
              <strong>{chosenProposalObj.title}: </strong>
              {chosenProposalObj.feedback}
            </span>
          </div>
        )}

        {mode === 'teacher' && (
          <div className="flex items-start gap-2.5 rounded-lg bg-blue-50/70 p-4 text-xs text-slate-800">
            <Presentation className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" />
            <div>
              <strong className="text-blue-950 uppercase">Guía docente (Desafío): </strong>
              Destaque que Propuesta B no es &ldquo;más linda&rdquo; por capricho: empieza en cero,
              usa gris para contexto, reserva el color para el mensaje y funciona incluso para
              personas con daltonismo.
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
