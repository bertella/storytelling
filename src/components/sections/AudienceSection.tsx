import React, { useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Eye,
  Globe2,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';

type AudienceProfileId = 'role' | 'age-vision' | 'culture' | 'technical';
type ComparisonState = 'incorrect' | 'correct';
type AdjustmentChoiceId = 'font-contrast' | 'aggregation' | 'vocabulary';

interface ProfileSpec {
  id: AudienceProfileId;
  shortLabel: string;
  title: string;
  subtitle: string;
  contextPair: string;
  incorrectHeadline: string;
  correctHeadline: string;
  incorrectNotes: { title: string; detail: string }[];
  correctNotes: { title: string; detail: string }[];
}

interface ChallengeScenario {
  id: string;
  label: string;
  assignedProfile: string;
  context: string;
  correctChoice: AdjustmentChoiceId;
  feedbackCorrect: string;
  feedbackIncorrect: Record<AdjustmentChoiceId, string>;
}

const AUDIENCE_PROFILES: ProfileSpec[] = [
  {
    id: 'role',
    shortLabel: 'Departamento / Rol',
    title: 'Perfil 1 · Departamento / Rol',
    subtitle: 'Alta Dirección vs. Analista Operativo',
    contextPair: 'Escenario: Dirección Comercial revisando el cierre mensual de ventas',
    incorrectHeadline: 'Tabla operativa sin jerarquía ni síntesis ejecutiva',
    correctHeadline: 'Resumen ejecutivo con cumplimiento de meta y desvío clave',
    incorrectNotes: [
      {
        title: 'Exceso de granularidad transaccional',
        detail:
          'Muestra códigos de sucursal, SKU y variaciones decimales que un analista operativo sí audita, pero que bloquean la lectura rápida de un director.',
      },
      {
        title: 'Sin respuesta a "¿cumplimos la meta?"',
        detail:
          'El total de ventas ($1.240.000) queda enterrado al final de la tabla sin compararlo frente al objetivo mensual ($1.150.000).',
      },
      {
        title: 'Ausencia de prioridad de acción',
        detail:
          'Todos los canales tienen el mismo peso visual; no se distingue que Mayorista (-9,1 %) requiere intervención.',
      },
    ],
    correctNotes: [
      {
        title: 'Agregación pensada para decidir',
        detail:
          'Condensa el resultado en 3 KPIs arriba: Ventas Noviembre ($1,24 M), Cumplimiento (+7,8 %) y Alerta en Mayorista (-9,1 %).',
      },
      {
        title: 'Comparación directa vs. objetivo',
        detail:
          'La barra horizontal enfrenta de inmediato lo vendido contra la línea de meta de cada canal.',
      },
      {
        title: 'Detalle operativo separado bajo demanda',
        detail:
          'El analista conserva su tabla por SKU en otra vista, sin recargar la portada ejecutiva.',
      },
    ],
  },
  {
    id: 'age-vision',
    shortLabel: 'Edad y Accesibilidad',
    title: 'Perfil 2 · Edad y Accesibilidad Visual',
    subtitle: 'Adultos mayores / baja familiaridad digital vs. nativos digitales',
    contextPair: 'Escenario: Gerente regional senior consultando ventas desde su laptop',
    incorrectHeadline: 'Tipografía diminuta, bajo contraste y siglas ambiguas',
    correctHeadline: 'Lectura amplia, alto contraste WCAG y etiquetas explícitas',
    incorrectNotes: [
      {
        title: 'Contraste insuficiente y fuente de 10 px',
        detail:
          'Gris claro (#94A3B8) sobre fondo pálido obliga a forzar la vista y oculta los valores mensuales.',
      },
      {
        title: 'Dependencia de siglas y tooltips ocultos',
        detail:
          'Etiquetas como "MoM", "Rev" o barras sin cifra exigen pasar el cursor, frustrando a usuarios menos habituados a interfaces densas.',
      },
      {
        title: 'Colores pastel indistinguibles',
        detail:
          'Diferenciar la venta real de la meta usando tonos casi idénticos dificulta la lectura ante presbicia o daltonismo.',
      },
    ],
    correctNotes: [
      {
        title: 'Tipografía generosa y contraste > 7:1',
        detail:
          'Textos en pizarra oscuro (#0F172A) sobre blanco puro con cifras grandes y legibles sin necesidad de zoom.',
      },
      {
        title: 'Cifras visibles directamente en el gráfico',
        detail:
          'Cada mes muestra su monto exacto sobre la barra y evita acrónimos en inglés.',
      },
      {
        title: 'Señalización redundante (icono + texto)',
        detail:
          'La brecha positiva o negativa se indica con flecha explícita y palabra completa ("Superó meta" / "Bajo meta").',
      },
    ],
  },
  {
    id: 'culture',
    shortLabel: 'Social y Cultural',
    title: 'Perfil 3 · Grupo Social y Contexto Cultural',
    subtitle: 'Convenciones de lectura, divisas, símbolos y alfabetización de datos',
    contextPair: 'Escenario: Encargados de sucursal en Latinoamérica revisando desempeño mensual',
    incorrectHeadline: 'Convenciones extranjeras, moneda ambigua y códigos opacos',
    correctHeadline: 'Formatos locales claros, moneda explícita y lectura cotidiana',
    incorrectNotes: [
      {
        title: 'Fechas y separadores que confunden',
        detail:
          'Escribir "11/05/2026" (MM/DD) o "$1,240.00" sin aclarar moneda genera dudas entre USD, ARS o MXN y confunde mes con día.',
      },
      {
        title: 'Supone alta alfabetización estadística',
        detail:
          'Hablar de "Idx 107.8" o "QoQ Δ" excluye a perfiles comerciales con formación práctica pero no técnica.',
      },
      {
        title: 'Símbolos sin contexto cultural',
        detail:
          'Colorear valores solo con rojo/verde sin leyenda verbal puede interpretarse de forma distinta según hábito sectorial o país.',
      },
    ],
    correctNotes: [
      {
        title: 'Formato regional unívoco',
        detail:
          'Usa "Noviembre 2026" y "USD 1.240.000" explícito, eliminando cualquier ambigüedad en reuniones multi-país.',
      },
      {
        title: 'Traducción a resultados comprensibles',
        detail:
          'Reemplaza índices abstractos por frases directas: "Vendimos USD 90.000 por encima de la meta".',
      },
      {
        title: 'Etiquetas descriptivas y neutrales',
        detail:
          'Cada indicador aclara qué mide ("Objetivo mensual", "Venta lograda") con lectura izquierda-derecha consistente.',
      },
    ],
  },
  {
    id: 'technical',
    shortLabel: 'Técnica vs. No Técnica',
    title: 'Perfil 4 · Áreas Técnicas vs. No Técnicas',
    subtitle: 'Finanzas / Ciencia de Datos / IT vs. Ventas / RRHH',
    contextPair: 'Escenario: Equipo comercial y de RRHH evaluando metas y bonos de noviembre',
    incorrectHeadline: 'Jerga estadística de Finanzas/IT aplicada a un equipo de Ventas',
    correctHeadline: 'Mismo dato traducido al lenguaje comercial y de incentivos',
    incorrectNotes: [
      {
        title: 'Métricas estadísticas sin valor operativo',
        detail:
          'Mostrar "p-value = 0,03", "σ = $142k" o "Z-score Mayorista: -1,92" paraliza a un gerente de ventas que solo necesita saber quién está lejos de su cuota.',
      },
      {
        title: 'Gráficos pensados para modelado, no gestión',
        detail:
          'Un gráfico de dispersión residual exige entrenamiento técnico para ser interpretado en una reunión semanal de 15 minutos.',
      },
      {
        title: 'Desconexión con la acción del área',
        detail:
          'No responde qué impacto tiene el cierre de noviembre en el pago de comisiones ni en qué canal enfocar visitas.',
      },
    ],
    correctNotes: [
      {
        title: 'Vocabulario propio de Ventas y RRHH',
        detail:
          'Habla de "Cumplimiento de cuota", "Diferencia vs. objetivo" y "Equipos en zona de bono".',
      },
      {
        title: 'Visualización directa por canal',
        detail:
          'Barras simples de % de meta alcanzada muestran al instante que Retail (111 %) y E-commerce (108 %) cumplen y Mayorista (90,9 %) necesita apoyo.',
      },
      {
        title: 'Conclusión orientada a la gestión humana',
        detail:
          'Sugiere acción inmediata sin perder rigor numérico: los datos de base siguen siendo exactamente los mismos.',
      },
    ],
  },
];

const CHALLENGE_SCENARIOS: ChallengeScenario[] = [
  {
    id: 'ch-age',
    label: 'Caso 1 · Accesibilidad visual',
    assignedProfile: 'Susana (61 años), Gerenta de Sucursales, lee el reporte desde su tablet',
    context:
      'El reporte actual usa texto de 10 px en gris pálido, barras sin etiquetas numéricas y siglas en inglés ("MoM %", "Rev"). Susana tarda minutos en encontrar cuánto vendió noviembre.',
    correctChoice: 'font-contrast',
    feedbackCorrect:
      '¡Ajuste exacto! Al aumentar la tipografía, elevar el contraste por encima de 7:1 y colocar cifras directas en español, Susana lee el cierre mensual en segundos sin forzar la vista.',
    feedbackIncorrect: {
      'font-contrast': '',
      aggregation:
        'El volumen de datos ya es resumido (solo noviembre y 3 canales); el bloqueo real de Susana es visual: letras diminutas y bajo contraste.',
      vocabulary:
        'Traducir algunas siglas ayuda, pero si la tipografía sigue siendo diminuta y gris pálido sobre fondo claro, seguirá siendo ilegible para una usuaria senior.',
    },
  },
  {
    id: 'ch-role',
    label: 'Caso 2 · Rol ejecutivo',
    assignedProfile: 'Director General con 3 minutos antes del Comité Comercial',
    context:
      'El tablero muestra una sábana de 8 filas con código de depósito, ticket promedio, SKU líder y márgenes sin un KPI global ni comparación contra la meta de $1.150.000.',
    correctChoice: 'aggregation',
    feedbackCorrect:
      '¡Exacto! El Director no necesita auditar registros transaccionales en la portada: sintetizar en KPIs globales y barras de cumplimiento por canal destraba la decisión inmediata.',
    feedbackIncorrect: {
      'font-contrast':
        'Aunque el texto sea grande y oscuro, una tabla operativa de 8 columnas obliga al Director a sumar mentalmente para saber si se cumplió el objetivo.',
      aggregation: '',
      vocabulary:
        'El vocabulario comercial ya es comprensible; el problema es el exceso de detalle operativo sin jerarquía ejecutiva.',
    },
  },
  {
    id: 'ch-tech',
    label: 'Caso 3 · Área no técnica',
    assignedProfile: 'Coordinadores de Ventas y RRHH definiendo bonos de noviembre',
    context:
      'El equipo técnico publicó indicadores como "Δ vs. μ = +0,62 σ", "p < 0,05" y "USD/M-1 ratio 1.078" usando el mismo dataset mensual de $1.240.000.',
    correctChoice: 'vocabulary',
    feedbackCorrect:
      '¡Correcto! Reemplazar notación estadística por lenguaje de negocio ("+7,8 % sobre meta", "Mayorista a 9,1 % del objetivo") permite al equipo comercial actuar sin traductores.',
    feedbackIncorrect: {
      'font-contrast':
        'Agrandar "Δ vs. μ = +0,62 σ" no lo vuelve comprensible para un coordinador de RRHH o Ventas.',
      aggregation:
        'Los datos ya están agregados a nivel mensual; la barrera está en la jerga estadística y las convenciones poco familiares.',
      vocabulary: '',
    },
  },
];

const ADJUSTMENT_OPTIONS: { id: AdjustmentChoiceId; label: string; desc: string }[] = [
  {
    id: 'font-contrast',
    label: 'Tamaño de fuente y contraste',
    desc: 'Aumentar escala tipográfica, elevar contraste WCAG y mostrar etiquetas numéricas directas.',
  },
  {
    id: 'aggregation',
    label: 'Nivel de agregación de datos',
    desc: 'Pasar de registros operativos densos a KPIs resumidos y comparación directa contra la meta.',
  },
  {
    id: 'vocabulary',
    label: 'Adaptación de vocabulario y convenciones',
    desc: 'Reemplazar jerga estadística/técnica o formatos ambiguos por lenguaje claro de negocio.',
  },
];

const CHECKLIST_QUESTIONS = [
  {
    num: '01',
    question: '¿Quién leerá este dashboard y qué decisión concreta debe tomar hoy?',
    clue: 'Define el nivel de agregación: síntesis ejecutiva para dirección o detalle granular para operación.',
  },
  {
    num: '02',
    question: '¿Qué edad, entorno de lectura y necesidades visuales tiene mi audiencia?',
    clue: 'Garantiza tipografía legible, contraste mínimo WCAG AA (4,5:1) y señalización que no dependa solo del color.',
  },
  {
    num: '03',
    question: '¿Las divisas, fechas, símbolos y métricas coinciden con su contexto cultural?',
    clue: 'Explicita moneda (USD/ARS), meses claros en español y evita siglas que excluyan a perfiles no expertos.',
  },
  {
    num: '04',
    question: '¿El lenguaje refleja el vocabulario del área usuaria o impone jerga técnica?',
    clue: 'Traduce ratios estadísticos o métricas de IT a objetivos comerciales, margen o impacto en equipo.',
  },
];

const MONTHLY_SALES = [
  { month: 'Jul', salesK: 980, goalK: 1000 },
  { month: 'Ago', salesK: 1040, goalK: 1050 },
  { month: 'Sep', salesK: 1110, goalK: 1080 },
  { month: 'Oct', salesK: 1135, goalK: 1120 },
  { month: 'Nov', salesK: 1240, goalK: 1150 },
];

const CHANNEL_BREAKDOWN = [
  { channel: 'Retail Propio', salesK: 690, goalK: 620, pct: 111.3, ok: true },
  { channel: 'E-commerce', salesK: 200, goalK: 185, pct: 108.1, ok: true },
  { channel: 'Mayorista B2B', salesK: 350, goalK: 385, pct: 90.9, ok: false },
];

export const AudienceSection: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<AudienceProfileId>('role');
  const [viewState, setViewState] = useState<ComparisonState>('incorrect');

  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [selectedAdjustment, setSelectedAdjustment] = useState<AdjustmentChoiceId | null>(null);

  const profile = AUDIENCE_PROFILES.find((p) => p.id === selectedProfile) ?? AUDIENCE_PROFILES[0];
  const activeScenario = CHALLENGE_SCENARIOS[scenarioIdx];
  const isChallengeSolved = selectedAdjustment === activeScenario.correctChoice;

  const getProfileIcon = (id: AudienceProfileId) => {
    switch (id) {
      case 'role':
        return <Briefcase className="h-4 w-4" />;
      case 'age-vision':
        return <Eye className="h-4 w-4" />;
      case 'culture':
        return <Globe2 className="h-4 w-4" />;
      case 'technical':
        return <Terminal className="h-4 w-4" />;
    }
  };

  const renderMockDashboard = (prof: AudienceProfileId, state: ComparisonState) => {
    if (prof === 'role') {
      if (state === 'incorrect') {
        return (
          <div className="rounded-lg border border-slate-300 bg-white p-4 space-y-3 text-[11px]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="font-mono font-bold text-slate-700">
                DUMP_VENTAS_NOV_RAW_V3 (Sin resumen ejecutivo)
              </span>
              <span className="font-mono text-slate-400">6 columnas · 8 filas</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left font-mono text-[10px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                    <th className="p-1.5">COD_SUC</th>
                    <th className="p-1.5">CANAL</th>
                    <th className="p-1.5">SKU_TOP</th>
                    <th className="p-1.5 text-right">TICKET</th>
                    <th className="p-1.5 text-right">VENTA_NETA</th>
                    <th className="p-1.5 text-right">VAR_DEC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600 tabular-nums">
                  <tr>
                    <td className="p-1.5">SUC-01</td>
                    <td className="p-1.5">Retail</td>
                    <td className="p-1.5">ART-409</td>
                    <td className="p-1.5 text-right">$118,40</td>
                    <td className="p-1.5 text-right">$284.120</td>
                    <td className="p-1.5 text-right">+0,121</td>
                  </tr>
                  <tr>
                    <td className="p-1.5">SUC-02</td>
                    <td className="p-1.5">Retail</td>
                    <td className="p-1.5">ART-112</td>
                    <td className="p-1.5 text-right">$114,90</td>
                    <td className="p-1.5 text-right">$405.880</td>
                    <td className="p-1.5 text-right">+0,104</td>
                  </tr>
                  <tr>
                    <td className="p-1.5">WEB-01</td>
                    <td className="p-1.5">E-com</td>
                    <td className="p-1.5">ART-883</td>
                    <td className="p-1.5 text-right">$96,20</td>
                    <td className="p-1.5 text-right">$200.000</td>
                    <td className="p-1.5 text-right">+0,081</td>
                  </tr>
                  <tr>
                    <td className="p-1.5">B2B-04</td>
                    <td className="p-1.5">Mayorista</td>
                    <td className="p-1.5">PAL-09</td>
                    <td className="p-1.5 text-right">$1.420,00</td>
                    <td className="p-1.5 text-right">$350.000</td>
                    <td className="p-1.5 text-right">-0,091</td>
                  </tr>
                  <tr className="bg-slate-50 font-semibold text-slate-700">
                    <td className="p-1.5" colSpan={4}>
                      TOTAL_ACUM_NOV
                    </td>
                    <td className="p-1.5 text-right">$1.240.000</td>
                    <td className="p-1.5 text-right">n/d</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[10px] text-slate-500">
              Problema: un Director Comercial no ve la meta ($1.150.000) ni dónde intervenir en 5 segundos.
            </p>
          </div>
        );
      }

      return (
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <div>
              <p className="text-xs font-bold text-slate-900">
                Cierre Comercial · Noviembre 2026 (Vista Dirección)
              </p>
              <p className="text-[11px] text-slate-500">
                Meta global superada en +7,8 %, con foco de atención en Mayorista B2B
              </p>
            </div>
            <span className="font-mono text-[11px] font-semibold text-emerald-700">
              ▲ Meta alcanzada
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-md border border-slate-200 bg-slate-50 p-2.5">
              <p className="text-[10px] font-medium text-slate-500">Ventas Noviembre</p>
              <p className="mt-0.5 font-mono text-base font-bold text-slate-900 tabular-nums">
                $1,24 M
              </p>
              <p className="font-mono text-[10px] text-slate-600 tabular-nums">Meta: $1,15 M</p>
            </div>
            <div className="rounded-md border border-emerald-200 bg-emerald-50/50 p-2.5">
              <p className="text-[10px] font-medium text-emerald-800">Cumplimiento</p>
              <p className="mt-0.5 font-mono text-base font-bold text-emerald-800 tabular-nums">
                107,8 %
              </p>
              <p className="font-mono text-[10px] text-emerald-700 tabular-nums">+$90 k sobre meta</p>
            </div>
            <div className="rounded-md border border-amber-200 bg-amber-50/60 p-2.5">
              <p className="text-[10px] font-medium text-amber-900">Alerta de canal</p>
              <p className="mt-0.5 font-mono text-base font-bold text-amber-900 tabular-nums">
                -9,1 %
              </p>
              <p className="text-[10px] font-semibold text-amber-800">Mayorista B2B</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-slate-700">
              Cumplimiento por canal frente a su meta (100 %)
            </p>
            {CHANNEL_BREAKDOWN.map((c) => (
              <div key={c.channel} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className={c.ok ? 'font-medium text-slate-700' : 'font-bold text-amber-900'}>
                    {c.channel}
                  </span>
                  <span className="font-mono tabular-nums text-slate-700">
                    ${c.salesK}k / ${c.goalK}k ({c.pct.toFixed(1)} %)
                  </span>
                </div>
                <div className="h-2 w-full rounded-xs bg-slate-100">
                  <div
                    className={`h-2 rounded-xs ${c.ok ? 'bg-blue-700' : 'bg-amber-600'}`}
                    style={{ width: `${Math.min(100, Math.round((c.pct / 120) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (prof === 'age-vision') {
      if (state === 'incorrect') {
        return (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>REV_PERF · JUL-NOV</span>
              <span>MoM% / TGT</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded bg-white p-2 border border-slate-100">
                <p className="text-[9px] text-slate-400">ACT_NOV</p>
                <p className="font-mono text-xs text-slate-400 tabular-nums">1240k</p>
              </div>
              <div className="rounded bg-white p-2 border border-slate-100">
                <p className="text-[9px] text-slate-400">TGT</p>
                <p className="font-mono text-xs text-slate-400 tabular-nums">1150k</p>
              </div>
              <div className="rounded bg-white p-2 border border-slate-100">
                <p className="text-[9px] text-slate-400">DIFF</p>
                <p className="font-mono text-xs text-emerald-300 tabular-nums">+7.8%</p>
              </div>
            </div>
            <div className="rounded bg-white p-3 border border-slate-100">
              <p className="text-[9px] text-slate-400 mb-2">TREND_SL (hover to view values)</p>
              <div className="flex items-end gap-2 h-24">
                {MONTHLY_SALES.map((m) => (
                  <div key={m.month} className="flex-1 flex flex-col items-center justify-end h-full">
                    <div
                      className="w-full rounded-t bg-sky-200"
                      style={{ height: `${Math.round((m.salesK / 1300) * 100)}%` }}
                    />
                    <span className="mt-1 text-[9px] text-slate-300">{m.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="rounded-lg border border-slate-300 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2.5">
            <h4 className="font-display text-base font-bold text-slate-950">
              Ventas mensuales · Julio a Noviembre
            </h4>
            <span className="text-xs font-bold text-emerald-800">
              ✓ Noviembre superó el objetivo
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-300 bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-700">Venta de Noviembre</p>
              <p className="mt-0.5 font-mono text-2xl font-extrabold text-slate-950 tabular-nums">
                $1.240.000
              </p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3">
              <p className="text-xs font-semibold text-emerald-950">Resultado vs. Meta ($1.150.000)</p>
              <p className="mt-0.5 font-mono text-2xl font-extrabold text-emerald-900 tabular-nums">
                ▲ +$90.000 (+7,8 %)
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-900">
              Cifra exacta por mes (miles de pesos):
            </p>
            <div className="grid grid-cols-5 gap-2 items-end h-32 pt-4">
              {MONTHLY_SALES.map((m) => {
                const isNov = m.month === 'Nov';
                return (
                  <div key={m.month} className="flex flex-col items-center justify-end h-full">
                    <span
                      className={`mb-1 font-mono text-[11px] font-bold tabular-nums ${
                        isNov ? 'text-blue-900' : 'text-slate-800'
                      }`}
                    >
                      ${m.salesK}k
                    </span>
                    <div
                      className={`w-full rounded-t ${isNov ? 'bg-blue-800' : 'bg-slate-600'}`}
                      style={{ height: `${Math.round((m.salesK / 1350) * 100)}%` }}
                    />
                    <span className="mt-1 text-xs font-bold text-slate-900">{m.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (prof === 'culture') {
      if (state === 'incorrect') {
        return (
          <div className="rounded-lg border border-slate-300 bg-white p-4 space-y-3 text-xs">
            <div className="flex justify-between border-b border-slate-200 pb-2 text-[11px] text-slate-600">
              <span className="font-mono font-bold">Q4 Monthly Sales · As of 11/30/26</span>
              <span className="font-mono">Currency: $</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded border border-slate-200 p-2.5">
                <p className="text-[10px] text-slate-500">MTD Sales</p>
                <p className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                  $1,240.00K
                </p>
              </div>
              <div className="rounded border border-slate-200 p-2.5">
                <p className="text-[10px] text-slate-500">Idx vs Plan</p>
                <p className="font-mono text-sm font-bold text-emerald-700 tabular-nums">107.8</p>
              </div>
              <div className="rounded border border-slate-200 p-2.5">
                <p className="text-[10px] text-slate-500">B2B QoQ Δ</p>
                <p className="font-mono text-sm font-bold text-rose-700 tabular-nums">-9.1%</p>
              </div>
            </div>
            <p className="rounded bg-slate-50 p-2.5 text-[11px] text-slate-600">
              ¿El corte es 11 de marzo o 30 de noviembre? ¿$1,240.00K son dólares o moneda local?
              ¿Qué significa Idx 107.8 para un encargado de tienda?
            </p>
          </div>
        );
      }

      return (
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3.5 text-xs">
          <div className="flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-2">
            <span className="font-bold text-slate-900">
              Reporte de Ventas · Noviembre 2026 (Corte: 30 de noviembre)
            </span>
            <span className="font-mono text-[11px] font-semibold text-slate-600">
              Valores en USD
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] text-slate-600">Venta lograda en el mes</p>
              <p className="mt-0.5 font-mono text-base font-bold text-slate-900 tabular-nums">
                USD 1.240.000
              </p>
            </div>
            <div className="rounded-md border border-emerald-200 bg-emerald-50/50 p-3">
              <p className="text-[11px] text-emerald-900">Diferencia frente al objetivo</p>
              <p className="mt-0.5 font-mono text-base font-bold text-emerald-800 tabular-nums">
                +USD 90.000
              </p>
              <p className="text-[10px] text-emerald-800">Meta mensual superada (+7,8 %)</p>
            </div>
            <div className="rounded-md border border-amber-200 bg-amber-50/50 p-3">
              <p className="text-[11px] text-amber-900">Canal por debajo de meta</p>
              <p className="mt-0.5 font-bold text-amber-900">Mayorista B2B</p>
              <p className="text-[10px] text-amber-800">Faltaron USD 35.000 (-9,1 %)</p>
            </div>
          </div>

          <p className="text-[11px] text-slate-600">
            Convenciones unívocas: fechas escritas con el mes en palabras, moneda explícita y
            explicación cotidiana del desempeño.
          </p>
        </div>
      );
    }

    // technical vs non-technical
    if (state === 'incorrect') {
      return (
        <div className="rounded-lg border border-slate-300 bg-white p-4 space-y-3 text-xs">
          <div className="flex justify-between border-b border-slate-200 pb-2 font-mono text-[11px] text-slate-700">
            <span>MODELO DE VENTAS · VALIDACIÓN ESTADÍSTICA</span>
            <span>R² = 0,84 · p &lt; 0,05</span>
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono">
            <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
              <p className="text-[10px] text-slate-500">μ ± σ mensual</p>
              <p className="text-xs font-bold text-slate-900 tabular-nums">$1.101k ± 98k</p>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
              <p className="text-[10px] text-slate-500">Residuo Nov</p>
              <p className="text-xs font-bold text-blue-800 tabular-nums">+1,42 σ</p>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
              <p className="text-[10px] text-slate-500">Z-score B2B</p>
              <p className="text-xs font-bold text-rose-700 tabular-nums">-1,92</p>
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            Para Ventas o RRHH, leer &quot;Residuo +1,42 σ&quot; o &quot;Z-score -1,92&quot; no
            aclara si el equipo cobró su bono ni qué canal necesita apoyo.
          </p>
        </div>
      );
    }

    return (
      <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3.5 text-xs">
        <div className="flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">
            Cumplimiento de Metas e Incentivos · Equipo Comercial y RRHH
          </span>
          <span className="font-mono text-[11px] font-semibold text-emerald-700">
            2 de 3 canales en zona de bono
          </span>
        </div>

        <div className="space-y-2">
          {CHANNEL_BREAKDOWN.map((c) => (
            <div
              key={c.channel}
              className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50/70 px-3 py-2"
            >
              <div>
                <p className="font-bold text-slate-900">{c.channel}</p>
                <p className="text-[11px] text-slate-600">
                  Vendido: ${c.salesK}k · Meta: ${c.goalK}k
                </p>
              </div>
              <div className="text-right">
                <p
                  className={`font-mono text-xs font-bold tabular-nums ${
                    c.ok ? 'text-emerald-700' : 'text-amber-800'
                  }`}
                >
                  {c.pct.toFixed(1)} % de la cuota
                </p>
                <p className="text-[10px] text-slate-600">
                  {c.ok ? 'Activa bono del equipo' : 'Requiere plan de acompañamiento'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderChallengePreview = () => {
    if (activeScenario.id === 'ch-age') {
      if (!isChallengeSolved) {
        return (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>REV_NOV_26</span>
              <span>MoM vs TGT</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded bg-white p-2 border border-slate-100">
                <p className="text-[9px] text-slate-400">NOV_ACT</p>
                <p className="font-mono text-[11px] text-slate-400 tabular-nums">$1.240k</p>
              </div>
              <div className="rounded bg-white p-2 border border-slate-100">
                <p className="text-[9px] text-slate-400">TGT</p>
                <p className="font-mono text-[11px] text-slate-400 tabular-nums">$1.150k</p>
              </div>
              <div className="rounded bg-white p-2 border border-slate-100">
                <p className="text-[9px] text-slate-400">VAR</p>
                <p className="font-mono text-[11px] text-emerald-300 tabular-nums">+7,8%</p>
              </div>
            </div>
            <p className="text-[10px] text-slate-400">
              Vista actual: texto muy pequeño y contraste insuficiente para Susana (61 años).
            </p>
          </div>
        );
      }
      return (
        <div className="rounded-lg border border-emerald-300 bg-white p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-sm font-bold text-slate-950">Cierre de Noviembre 2026</span>
            <span className="text-xs font-bold text-emerald-800">✓ Vista adaptada</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md border border-slate-300 bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-700">Venta del mes</p>
              <p className="font-mono text-xl font-extrabold text-slate-950 tabular-nums">
                $1.240.000
              </p>
            </div>
            <div className="rounded-md border border-emerald-300 bg-emerald-50 p-3">
              <p className="text-xs font-semibold text-emerald-950">Superó la meta</p>
              <p className="font-mono text-xl font-extrabold text-emerald-900 tabular-nums">
                ▲ +7,8 %
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (activeScenario.id === 'ch-role') {
      if (!isChallengeSolved) {
        return (
          <div className="rounded-lg border border-slate-300 bg-white p-3.5 space-y-2 font-mono text-[10px] text-slate-600">
            <p className="font-bold text-slate-700">TABLA_DETALLE_SUCURSALES (Sin KPIs)</p>
            <div className="grid grid-cols-4 border-b border-slate-200 pb-1 text-slate-500">
              <span>DEP</span>
              <span>SKU</span>
              <span className="text-right">UNI</span>
              <span className="text-right">VENTA</span>
            </div>
            <div className="grid grid-cols-4 tabular-nums">
              <span>SUC-01</span>
              <span>ART-409</span>
              <span className="text-right">2.399</span>
              <span className="text-right">$284.120</span>
            </div>
            <div className="grid grid-cols-4 tabular-nums">
              <span>SUC-02</span>
              <span>ART-112</span>
              <span className="text-right">3.532</span>
              <span className="text-right">$405.880</span>
            </div>
            <div className="grid grid-cols-4 tabular-nums">
              <span>B2B-04</span>
              <span>PAL-09</span>
              <span className="text-right">246</span>
              <span className="text-right">$350.000</span>
            </div>
          </div>
        );
      }
      return (
        <div className="rounded-lg border border-emerald-300 bg-white p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-slate-900">Síntesis para Dirección</span>
            <span className="text-xs font-bold text-emerald-800">✓ Agregación ejecutiva</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
              <p className="text-[10px] text-slate-500">Total Nov</p>
              <p className="font-mono font-bold text-slate-900 tabular-nums">$1,24 M</p>
            </div>
            <div className="rounded border border-emerald-200 bg-emerald-50/50 p-2.5">
              <p className="text-[10px] text-emerald-800">vs. Meta</p>
              <p className="font-mono font-bold text-emerald-800 tabular-nums">+7,8 %</p>
            </div>
            <div className="rounded border border-amber-200 bg-amber-50/60 p-2.5">
              <p className="text-[10px] text-amber-900">Foco B2B</p>
              <p className="font-mono font-bold text-amber-900 tabular-nums">-9,1 %</p>
            </div>
          </div>
        </div>
      );
    }

    // ch-tech
    if (!isChallengeSolved) {
      return (
        <div className="rounded-lg border border-slate-300 bg-white p-4 space-y-2.5 font-mono text-[11px]">
          <p className="font-bold text-slate-700">DESVÍOS_ESTADÍSTICOS_NOV</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
              <p className="text-[10px] text-slate-500">Δ vs. μ</p>
              <p className="font-bold text-slate-900 tabular-nums">+0,62 σ (p &lt; 0,05)</p>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
              <p className="text-[10px] text-slate-500">Z-score B2B</p>
              <p className="font-bold text-rose-700 tabular-nums">-1,92</p>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="rounded-lg border border-emerald-300 bg-white p-4 space-y-2.5 text-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">Estado de cuotas · Ventas y RRHH</span>
          <span className="font-bold text-emerald-800">✓ Lenguaje de negocio</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded border border-emerald-200 bg-emerald-50/60 p-2.5">
            <p className="text-[11px] text-emerald-900">Equipo Retail y Web</p>
            <p className="font-mono font-bold text-emerald-900 tabular-nums">
              Meta superada (+7,8 %)
            </p>
          </div>
          <div className="rounded border border-amber-200 bg-amber-50/60 p-2.5">
            <p className="text-[11px] text-amber-900">Equipo Mayorista B2B</p>
            <p className="font-mono font-bold text-amber-900 tabular-nums">
              A 9,1 % de la cuota
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* 1. Brief Introduction */}
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
          Principios y Color · Audiencia
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          No existe un dashboard universal: adapta los datos a quien los lee
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Diseñar un reporte sin considerar el rol, la edad visual, las convenciones culturales o el
          perfil técnico de quien decide genera fricción, lecturas erróneas y abandono de la
          herramienta. A continuación analizamos <strong>un mismo reporte de ventas mensuales</strong>{' '}
          ($1.240.000 vendidos en noviembre frente a una meta de $1.150.000) adaptado a cuatro
          audiencias reales.
        </p>
      </div>

      {/* 2. Audience Profile Selector (4 Tabs) */}
      <section className="space-y-5">
        <div
          role="tablist"
          aria-label="Perfiles de audiencia"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {AUDIENCE_PROFILES.map((item) => {
            const isSelected = item.id === selectedProfile;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedProfile(item.id);
                  setViewState('incorrect');
                }}
                className={`flex flex-col items-start rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className={isSelected ? 'text-blue-700' : 'text-slate-500'}>
                    {getProfileIcon(item.id)}
                  </span>
                  <span>{item.shortLabel}</span>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-slate-600">{item.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* 3. Visual Comparator ("Lo Incorrecto" vs. "Lo Correcto") */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-medium text-slate-500">{profile.contextPair}</p>
              <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                {profile.title}
              </h3>
            </div>

            {/* Switch Lo Incorrecto vs Lo Correcto */}
            <div
              role="group"
              aria-label="Comparar versión incorrecta y correcta"
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                aria-pressed={viewState === 'incorrect'}
                onClick={() => setViewState('incorrect')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition ${
                  viewState === 'incorrect'
                    ? 'bg-white text-rose-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <XCircle className="h-3.5 w-3.5" />
                <span>Lo Incorrecto</span>
              </button>
              <button
                type="button"
                aria-pressed={viewState === 'correct'}
                onClick={() => setViewState('correct')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition ${
                  viewState === 'correct'
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Lo Correcto</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Simplified Mini-Dashboard Mockup */}
            <div className="space-y-2.5 lg:col-span-7">
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`font-semibold ${
                    viewState === 'incorrect' ? 'text-rose-800' : 'text-emerald-800'
                  }`}
                >
                  {viewState === 'incorrect'
                    ? `✕ ${profile.incorrectHeadline}`
                    : `✓ ${profile.correctHeadline}`}
                </span>
              </div>

              <div
                className={`rounded-xl border p-3 sm:p-4 transition-colors ${
                  viewState === 'incorrect'
                    ? 'border-rose-200 bg-rose-50/40'
                    : 'border-emerald-200 bg-emerald-50/40'
                }`}
              >
                {renderMockDashboard(profile.id, viewState)}
              </div>
            </div>

            {/* 3 Annotations */}
            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold text-slate-500 uppercase">
                {viewState === 'incorrect'
                  ? '3 fallas críticas en esta versión'
                  : '3 aciertos de adaptación'}
              </p>

              {(viewState === 'incorrect' ? profile.incorrectNotes : profile.correctNotes).map(
                (note, idx) => (
                  <div
                    key={note.title}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs font-bold ${
                          viewState === 'incorrect' ? 'text-rose-700' : 'text-emerald-700'
                        }`}
                      >
                        0{idx + 1}.
                      </span>
                      <h4 className="text-xs font-bold text-slate-900">{note.title}</h4>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">{note.detail}</p>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Practical Challenge Mode */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
              Modo Desafío · Diagnóstico práctico
            </p>
            <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
              Ajusta el reporte mal diseñado al perfil asignado
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CHALLENGE_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScenarioIdx(idx);
                  setSelectedAdjustment(null);
                }}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
                  scenarioIdx === idx
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Assigned Profile + Live Updating Mini-Dashboard */}
          <div className="space-y-3 lg:col-span-6">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1">
              <p className="text-[11px] font-bold text-slate-900">
                Perfil asignado: {activeScenario.assignedProfile}
              </p>
              <p className="text-xs leading-relaxed text-slate-600">{activeScenario.context}</p>
            </div>

            <div
              className={`rounded-xl border p-3.5 transition-colors ${
                isChallengeSolved
                  ? 'border-emerald-300 bg-emerald-50/40'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              {renderChallengePreview()}
            </div>
          </div>

          {/* Adjustment Options + Immediate Feedback */}
          <div className="space-y-3 lg:col-span-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-900">
                ¿Qué ajuste prioritario aplicarías para resolver este caso?
              </p>
              {selectedAdjustment && (
                <button
                  type="button"
                  onClick={() => setSelectedAdjustment(null)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reiniciar</span>
                </button>
              )}
            </div>

            <div className="space-y-2">
              {ADJUSTMENT_OPTIONS.map((opt) => {
                const isPicked = selectedAdjustment === opt.id;
                const isRight = opt.id === activeScenario.correctChoice;
                let borderCls = 'border-slate-200 bg-white hover:bg-slate-50';
                if (isPicked) {
                  borderCls = isRight
                    ? 'border-emerald-600 bg-emerald-50/60'
                    : 'border-rose-500 bg-rose-50/60';
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedAdjustment(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left transition ${borderCls}`}
                  >
                    <p className="text-xs font-bold text-slate-900">{opt.label}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">{opt.desc}</p>
                  </button>
                );
              })}
            </div>

            {selectedAdjustment && (
              <div
                className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-xs ${
                  isChallengeSolved
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-rose-200 bg-rose-50 text-rose-950'
                }`}
              >
                {isChallengeSolved ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                )}
                <p className="leading-relaxed">
                  {isChallengeSolved
                    ? activeScenario.feedbackCorrect
                    : activeScenario.feedbackIncorrect[selectedAdjustment]}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Final 4-Question Checklist */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div>
          <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
            Checklist previo al diseño
          </p>
          <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
            4 preguntas clave antes de construir cualquier dashboard
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CHECKLIST_QUESTIONS.map((item) => (
            <div
              key={item.num}
              className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs font-bold text-blue-700">{item.num}.</span>
                <h4 className="text-xs font-bold text-slate-900">{item.question}</h4>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 pl-6">{item.clue}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
