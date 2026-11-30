import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  LayoutDashboard,
  Presentation,
  RefreshCw,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { UserMode } from '../../types/lab';

interface DashboardDesignAndPredictionSectionProps {
  mode: UserMode;
  answers: Record<string, string>;
  onAnswer: (questionId: string, optionId: string) => void;
  onNextSection: () => void;
  sectionPart?: 'all' | 'design' | 'prediction';
  hideNextButton?: boolean;
}

type DesignPrincipleTab = 'user' | 'hierarchy' | 'metrics' | 'consistency' | 'examples';
type StreamNowPreset = 'base' | 'high-precision' | 'high-recall';

const PIPELINE_STAGES = [
  {
    step: 1,
    title: 'Recolección de datos',
    desc: 'Juntar la información histórica que puede explicar lo que quieres predecir: compras, reclamos, uso del servicio. Sin datos no hay modelo.',
    example: 'Exportar historial de los últimos 12 meses de suscripciones, tickets y reproducciones.',
  },
  {
    step: 2,
    title: 'Limpieza y preparación',
    desc: 'Corregir errores, completar o descartar valores faltantes y unificar formatos. Un modelo entrenado con datos sucios aprende patrones falsos.',
    example: 'Homogeneizar fechas ISO, eliminar duplicados y unificar nombres de planes en Sheets/SQL.',
  },
  {
    step: 3,
    title: 'Selección de variables (features)',
    desc: 'Elegir los atributos que realmente ayudan a predecir y descartar las columnas que solo agregan ruido.',
    example: 'Incluir "cantidad de reclamos en los últimos 3 meses" o "días sin iniciar sesión".',
  },
  {
    step: 4,
    title: 'Entrenamiento',
    desc: 'El modelo estudia los casos históricos en los que ya sabes qué ocurrió para detectar patrones asociados al resultado.',
    example: 'Aprender qué combinaciones de caída de uso y reclamos precedieron cancelaciones.',
  },
  {
    step: 5,
    title: 'Evaluación',
    desc: 'Probar el modelo con datos que no vio durante el entrenamiento para validar si predice o solo memorizó, midiendo precisión y recall.',
    example: 'Evaluar sobre 100 clientes de prueba conocidos mediante matriz de confusión.',
  },
  {
    step: 6,
    title: 'Puesta en producción',
    desc: 'Usar el modelo con datos nuevos en la operación diaria y monitorearlo continuamente porque los hábitos de los clientes cambian.',
    example: 'Generar cada lunes la lista de clientes en riesgo para el equipo de retención.',
  },
];

const STREAMNOW_PRESETS: Record<
  StreamNowPreset,
  {
    label: string;
    tp: number; // Realmente se fue & modelo dijo "se va"
    fn: number; // Realmente se fue & modelo dijo "se queda"
    fp: number; // Realmente se quedó & modelo dijo "se va"
    tn: number; // Realmente se quedó & modelo dijo "se queda"
    note: string;
  }
> = {
  base: {
    label: 'Modelo StreamNow (caso base)',
    tp: 15,
    fn: 5,
    fp: 10,
    tn: 70,
    note: 'Equilibrio inicial del caso: detecta 15 de los 20 clientes que iban a cancelar (Recall 75 %).',
  },
  'high-precision': {
    label: 'Simular prioridad en Precisión',
    tp: 10,
    fn: 10,
    fp: 2,
    tn: 78,
    note: 'Acierta casi siempre cuando alerta, pero deja escapar a 10 clientes ($2.400 perdidos).',
  },
  'high-recall': {
    label: 'Simular prioridad en Recall',
    tp: 18,
    fn: 2,
    fp: 18,
    tn: 62,
    note: 'Atrapa a 18 de 20 bajas reduciendo la pérdida anual de suscripciones a solo $480.',
  },
};

const DESIGN_CHECKS = [
  {
    id: 'dd-1',
    prompt:
      '1. Un gerente comercial abre su dashboard semanal para decidir dónde intervenir. ¿Qué métrica debe ocupar el lugar principal por ser accionable?',
    options: [
      { id: 'a', label: 'Número total de visitas históricas al sitio desde 2021.' },
      { id: 'b', label: 'Tasa de conversión y ventas por región frente a la meta del mes.' },
      { id: 'c', label: 'Cantidad de filas procesadas en la base de datos.' },
    ],
    correctId: 'b',
    explanation:
      'La tasa de conversión y las ventas por región frente a la meta son métricas accionables; las visitas totales aportan contexto pero no indican por sí solas qué corregir.',
  },
  {
    id: 'dd-2',
    prompt:
      '2. En el caso de StreamNow (baja de $240/año vs. descuento de retención de $30), ¿por qué conviene priorizar el Recall frente a la Precisión?',
    options: [
      { id: 'a', label: 'Porque un falso negativo (perder un cliente sin ofrecer retención) cuesta 8 veces más que un falso positivo.' },
      { id: 'b', label: 'Porque los falsos positivos no tienen ningún costo comercial.' },
      { id: 'c', label: 'Porque el Recall siempre ignora la matriz de confusión.' },
    ],
    correctId: 'a',
    explanation:
      'En retención, dejar ir a un cliente ($240 perdidos) es mucho más caro que dar un descuento innecesario ($30), por eso se prioriza detectar la mayor proporción posible de bajas reales.',
  },
  {
    id: 'dd-3',
    prompt:
      '3. Tras evaluar el modelo en la etapa 5, notas que su desempeño es bajo porque usó columnas ruidosas y datos sin unificar. ¿Qué indica el pipeline?',
    options: [
      { id: 'a', label: 'Es iterativo: vuelves a limpieza (etapa 2) o selección de variables (etapa 3) antes de pasar a producción.' },
      { id: 'b', label: 'Se pasa directo a producción aunque falle en evaluación.' },
      { id: 'c', label: 'Se eliminan todos los datos históricos y se adivina.' },
    ],
    correctId: 'a',
    explanation:
      'El pipeline predictivo es iterativo: la evaluación sirve justamente para detectar fallas y corregir limpieza o features antes de desplegar.',
  },
];

export const DashboardDesignAndPredictionSection: React.FC<
  DashboardDesignAndPredictionSectionProps
> = ({
  mode,
  answers,
  onAnswer,
  onNextSection,
  sectionPart = 'all',
  hideNextButton = false,
}) => {
  const [designTab, setDesignTab] = useState<DesignPrincipleTab>('user');
  const [userPersona, setUserPersona] = useState<'manager' | 'analyst'>('manager');
  const [showBadDash, setShowBadDash] = useState<boolean>(false);
  const [pipelineStep, setPipelineStep] = useState<number>(1);
  const [streamPreset, setStreamPreset] = useState<StreamNowPreset>('base');

  const activeStage = PIPELINE_STAGES[pipelineStep - 1] ?? PIPELINE_STAGES[0];
  const sn = STREAMNOW_PRESETS[streamPreset];
  const precision = Math.round((sn.tp / (sn.tp + sn.fp)) * 100);
  const recall = Math.round((sn.tp / (sn.tp + sn.fn)) * 100);
  const fnCost = sn.fn * 240;
  const fpCost = sn.fp * 30;
  const totalErrorCost = fnCost + fpCost;

  return (
    <div className="space-y-10">
      {/* 1. Introduction */}
      {sectionPart !== 'prediction' ? (
        <div className="space-y-4">
          <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
            04 · Principios de diseño de dashboards orientados al negocio
          </p>
          <h1 className="max-w-4xl font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            ¿Alguna vez has abierto un dashboard y te has sentido abrumado sin saber por dónde empezar?
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
            En el mundo del Business Analytics, un dashboard bien diseñado es clave para que los
            tomadores de decisiones puedan interpretar datos rápidamente y actuar con confianza. En
            esta unidad descubrirás los principios esenciales para crear paneles orientados al negocio
            que prioricen lo importante para impulsar acciones concretas.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
            05 · Del dashboard a la predicción
          </p>
          <h1 className="max-w-4xl font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Pasar de describir lo que ya pasó a anticipar qué va a pasar en el negocio
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
            Hasta acá trabajaste con análisis descriptivo. El análisis predictivo utiliza esos
            mismos datos históricos en un pipeline de 6 etapas para estimar bajas de clientes,
            demanda futura y evaluar el costo financiero de cada error.
          </p>
        </div>
      )}

      {/* 2. Parte 1: Principios clave de diseño de dashboards */}
      {sectionPart !== 'prediction' && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
            Parte 1 · Teoría: Principios clave de diseño de dashboards orientados al negocio
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
            Comunicar información relevante de manera clara y accionable
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Diseñar un dashboard efectivo implica más que solo mostrar datos: se trata de organizar
            la lectura para facilitar decisiones concretas.
          </p>
        </div>

        {/* 5 Principle Selector Tabs */}
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
          {[
            { id: 'user', label: '1. Enfoque en usuario' },
            { id: 'hierarchy', label: '2. Jerarquía y simplicidad' },
            { id: 'metrics', label: '3. Priorizar métricas' },
            { id: 'consistency', label: '4. Consistencia visual' },
            { id: 'examples', label: '5. Buen vs. Mal panel' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDesignTab(tab.id as DesignPrincipleTab)}
              className={`rounded-lg border px-3 py-2.5 text-left text-xs font-bold transition ${
                designTab === tab.id
                  ? 'border-blue-700 bg-blue-50 text-blue-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Enfoque en el usuario */}
        {designTab === 'user' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <h3 className="text-base font-bold text-slate-900">
                Conocer al usuario final y diseñar de forma intuitiva
              </h3>
              <p className="text-sm text-slate-600">
                El mismo negocio requiere vistas distintas según quién decide y cuánta familiaridad
                tiene con el dato. Un panel intuitivo se entiende sin explicaciones extensas.
              </p>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setUserPersona('manager')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    userPersona === 'manager' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Gerente de Ventas
                </button>
                <button
                  type="button"
                  onClick={() => setUserPersona('analyst')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    userPersona === 'analyst' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Analista Comercial
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-7">
              {userPersona === 'manager' ? (
                <div className="space-y-3">
                  <p className="font-mono text-xs font-bold text-blue-800 uppercase">
                    Vista Gerencia · Respuesta en 5 segundos
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-md border border-slate-200 bg-white p-3">
                      <p className="text-[11px] text-slate-500">Cumplimiento</p>
                      <p className="font-mono text-lg font-bold text-slate-900">94 %</p>
                    </div>
                    <div className="rounded-md border border-amber-300 bg-amber-50 p-3">
                      <p className="text-[11px] text-amber-800">Región en riesgo</p>
                      <p className="font-mono text-lg font-bold text-amber-900">Sur (-18%)</p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-white p-3">
                      <p className="text-[11px] text-slate-500">Margen neto</p>
                      <p className="font-mono text-lg font-bold text-slate-900">17,9 %</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    Prioriza alertas regionales para ajustar estrategia comercial sin perderse en
                    registros unitarios.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="font-mono text-xs font-bold text-slate-700 uppercase">
                    Vista Analista · Exploración por SKU y canal
                  </p>
                  <div className="overflow-hidden rounded-md border border-slate-200 bg-white text-xs">
                    <div className="grid grid-cols-4 bg-slate-100 px-3 py-1.5 font-semibold text-slate-600">
                      <span>Región</span>
                      <span>Canal</span>
                      <span className="text-right">Desc. %</span>
                      <span className="text-right">Margen</span>
                    </div>
                    <div className="grid grid-cols-4 border-t border-slate-100 px-3 py-1.5 font-mono">
                      <span>Sur</span>
                      <span>Mayorista</span>
                      <span className="text-right text-amber-700 font-bold">26,5%</span>
                      <span className="text-right text-rose-700 font-bold">6,4%</span>
                    </div>
                    <div className="grid grid-cols-4 border-t border-slate-100 px-3 py-1.5 font-mono">
                      <span>Norte</span>
                      <span>Retail</span>
                      <span className="text-right">6,5%</span>
                      <span className="text-right">24,2%</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    Permite diagnosticar granularidad y verificar el origen exacto del desvío.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Jerarquía visual y simplicidad */}
        {designTab === 'hierarchy' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 text-sm text-slate-700 lg:col-span-5">
              <h3 className="text-base font-bold text-slate-900">
                Jerarquía visual y simplicidad (&ldquo;menos es más&rdquo;)
              </h3>
              <p>• <strong>Jerarquía visual:</strong> organiza los elementos de arriba hacia abajo para guiar la atención hacia las métricas más importantes.</p>
              <p>• <strong>Simplicidad:</strong> evita la sobrecarga de información; menos es más.</p>
              <p>• <strong>Uso de colores y tamaños:</strong> destaca lo relevante sin saturar.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-7 space-y-2">
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded bg-blue-700 p-2.5 text-white text-xs font-bold">
                  1° KPI Principal (Grande)
                </div>
                <div className="rounded bg-white border border-slate-200 p-2.5 text-slate-700 text-xs font-semibold">
                  2° KPI Secundario
                </div>
                <div className="rounded bg-white border border-slate-200 p-2.5 text-slate-700 text-xs font-semibold">
                  3° KPI Contexto
                </div>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <div className="col-span-7 rounded bg-white border border-slate-200 p-4 text-xs font-medium text-slate-700">
                  Bloque central · Tendencia temporal (Líneas)
                </div>
                <div className="col-span-5 rounded bg-white border border-slate-200 p-4 text-xs font-medium text-slate-700">
                  Comparación regional ordenada
                </div>
              </div>
              <div className="rounded bg-white border border-slate-200 p-2.5 text-xs text-slate-500">
                Nivel inferior · Detalle tabular limpio (solo si hace falta investigar)
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Priorización de métricas */}
        {designTab === 'metrics' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 space-y-2">
              <p className="font-mono text-xs font-bold text-blue-800 uppercase">
                Métricas accionables (Protagonistas)
              </p>
              <p className="text-sm font-bold text-slate-900">
                Impulsan una decisión comercial u operativa inmediata
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li>• <strong>Tasa de conversión (%):</strong> si cae en móvil, rediseñas el checkout.</li>
                <li>• <strong>Ventas por región vs. meta:</strong> si Sur cae, ajustas política comercial.</li>
                <li>• <strong>Margen neto por canal:</strong> permite detectar descuentos destructivos.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
              <p className="font-mono text-xs font-bold text-slate-600 uppercase">
                Métricas de contexto (Acompañamiento)
              </p>
              <p className="text-sm font-bold text-slate-900">
                Ayudan a interpretar escala pero no dictan acción por sí solas
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li>• <strong>Número total de visitas al sitio:</strong> da volumen, pero sin conversión no mide negocio.</li>
                <li>• <strong>Cantidad de sucursales activas:</strong> enmarca la comparación territorial.</li>
                <li>• <strong>Total de SKUs en catálogo:</strong> referencia estructural del portafolio.</li>
              </ul>
            </div>
          </div>
        )}

        {/* Tab 4: Consistencia visual */}
        {designTab === 'consistency' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 space-y-2">
              <p className="text-xs font-bold text-rose-700 uppercase">Sin consistencia (Confuso)</p>
              <div className="space-y-2 rounded-md border border-slate-200 bg-white p-3 text-xs">
                <p className="font-mono text-purple-700">Gráfico 1: Norte en Azul · Sur en Verde</p>
                <p className="font-serif italic text-rose-700">Gráfico 2: Norte en Rojo · Sur en Azul</p>
                <p className="text-[11px] text-slate-500">
                  Cambiar colores de la misma categoría entre paneles obliga a reaprender la leyenda en cada gráfico.
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2">
              <p className="text-xs font-bold text-emerald-700 uppercase">Con consistencia visual</p>
              <div className="space-y-2 rounded-md border border-slate-200 bg-white p-3 text-xs">
                <p className="font-semibold text-slate-900">Misma tipografía, escalas y código cromático</p>
                <p className="text-slate-700">
                  Si el color ámbar significa &ldquo;alerta bajo meta&rdquo; arriba, significa exactamente lo mismo en todo el dashboard.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Buen vs Mal Dashboard */}
        {designTab === 'examples' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-900">
                Compara un panel sobrecargado frente a un dashboard ejecutivo claro
              </p>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
                <button
                  type="button"
                  onClick={() => setShowBadDash(false)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    !showBadDash ? 'bg-emerald-700 text-white' : 'text-slate-600'
                  }`}
                >
                  Buen dashboard
                </button>
                <button
                  type="button"
                  onClick={() => setShowBadDash(true)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    showBadDash ? 'bg-rose-700 text-white' : 'text-slate-600'
                  }`}
                >
                  Mal dashboard
                </button>
              </div>
            </div>

            {showBadDash ? (
              <div className="rounded-xl border-2 border-rose-300 bg-slate-100 p-4 space-y-3">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <div className="rounded bg-red-600 p-2 text-white text-xs font-bold">Visitas: 94.210</div>
                  <div className="rounded bg-green-600 p-2 text-white text-xs font-bold">Clicks: 12.804</div>
                  <div className="rounded bg-purple-600 p-2 text-white text-xs font-bold">Likes: 3.120</div>
                  <div className="rounded bg-yellow-400 p-2 text-slate-900 text-xs font-bold">PDFs: 410</div>
                </div>
                <p className="text-xs text-rose-900">
                  <strong>Por qué falla:</strong> Exceso de gráficos sin jerarquía, colores
                  estridentes sin significado y métricas irrelevantes mezcladas sin filtros claros.
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-900">Filtro intuitivo: Región [Todas ▾] · Período [Q3 ▾]</span>
                  <span className="font-mono text-emerald-700 font-semibold">3 KPIs clave + 2 visuales limpios</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <p className="text-[11px] text-slate-500">Ingresos Q3</p>
                    <p className="font-mono text-base font-bold text-slate-900">$1.629 k</p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <p className="text-[11px] text-slate-500">Conversión</p>
                    <p className="font-mono text-base font-bold text-slate-900">2,84 %</p>
                  </div>
                  <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
                    <p className="text-[11px] text-amber-800">Foco Margen Sur</p>
                    <p className="font-mono text-base font-bold text-amber-900">6,4 %</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Herramientas: Excel/Sheets Pivot Tables -> Looker Studio / Tableau */}
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-2">
          <div className="flex items-start gap-3">
            <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div className="text-xs text-slate-700">
              <p className="font-bold text-slate-900 uppercase">
                Herramientas · La importancia de Excel y Google Sheets
              </p>
              <p className="mt-1 leading-relaxed">
                Para preparar datos para visualización, es fundamental saber sintetizarlos. El uso
                de <strong>tablas dinámicas (pivot tables)</strong> y funciones básicas en Excel o
                Google Sheets permite resumir grandes volúmenes de datos en métricas clave, listas
                para ser visualizadas en dashboards.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-slate-200 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
            <LayoutDashboard className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
            <div className="text-xs text-slate-700">
              <p className="font-bold text-slate-900 uppercase">
                Looker Studio y Tableau (Integración y actualización)
              </p>
              <p className="mt-1 leading-relaxed">
                Herramientas como <strong>Looker Studio</strong> o <strong>Tableau</strong> facilitan
                la integración y actualización automática de datos, mientras Excel y Sheets preparan
                y sintetizan la información para que el panel refleje datos precisos y relevantes.
              </p>
            </div>
          </div>
        </div>

        {/* Contexto empresarial */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 text-xs leading-relaxed text-slate-800 space-y-1.5">
          <p className="font-bold text-blue-950 uppercase">
            Contexto empresarial: puente entre datos complejos y acción efectiva
          </p>
          <p>
            En el entorno actual, la rapidez y claridad en la interpretación marcan la diferencia
            entre decisiones acertadas y oportunidades perdidas. Por ejemplo, un{' '}
            <strong>gerente de ventas</strong> necesita ver rápidamente cuáles regiones están bajo
            rendimiento para ajustar estrategias, sin perderse en detalles irrelevantes.
          </p>
        </div>
      </section>
      )}

      {/* 3. Parte 2: Del dashboard a la predicción (Pipeline de 6 etapas) */}
      {sectionPart !== 'design' && (
      <>
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
              Parte 2 · Del dashboard a la predicción
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
              De describir el pasado a anticipar el futuro: el pipeline predictivo en 6 etapas
            </h2>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <RefreshCw className="h-3.5 w-3.5 text-blue-700" />
            <span>Proceso iterativo</span>
          </div>
        </div>

        {/* Descriptive vs Predictive Bridge */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-mono text-[11px] font-bold text-slate-500 uppercase">
              Análisis descriptivo (Dashboard)
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              Mira lo que ya pasó: ventas del último trimestre o regiones bajo meta.
            </p>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-4">
            <p className="font-mono text-[11px] font-bold text-blue-800 uppercase">
              Análisis predictivo (Modelo)
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              Usa datos históricos para estimar qué va a pasar: qué cliente probablemente cancele o cuánto venderás el próximo mes.
            </p>
          </div>
        </div>

        {/* Interactive 6-Stage Pipeline */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {PIPELINE_STAGES.map((st) => {
            const active = pipelineStep === st.step;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => setPipelineStep(st.step)}
                className={`rounded-lg border p-3 text-left transition ${
                  active
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`font-mono text-[11px] font-bold ${
                    active ? 'text-blue-100' : 'text-blue-700'
                  }`}
                >
                  Etapa {st.step}
                </span>
                <p className="mt-1 text-xs font-bold leading-snug">{st.title}</p>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Detail + Iterative Loop */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              {activeStage.step}. {activeStage.title}
            </h3>
            {activeStage.step === 5 && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
                <RefreshCw className="h-3.5 w-3.5" />
                Si falla aquí, se vuelve a Limpieza (2) o Variables (3)
              </span>
            )}
          </div>
          <p className="text-sm text-slate-700">{activeStage.desc}</p>
          {activeStage.step === 1 && (
            <p className="text-xs font-semibold text-blue-800">
              Siempre es la primera etapa: sin datos históricos consistentes, no hay modelo posible.
            </p>
          )}
          <p className="rounded-md border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-700">
            <strong className="text-slate-900">Ejemplo práctico: </strong>
            {activeStage.example}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs font-medium text-amber-950">
          <RefreshCw className="h-4 w-4 shrink-0 text-amber-700" />
          <span>
            <strong>El pipeline es iterativo:</strong> si en la etapa de evaluación (5) el modelo no
            funciona, se vuelve a la limpieza (2) o a la selección de variables (3).
          </span>
        </div>
      </section>

      {/* 4. Ejemplo resuelto interactivo: StreamNow */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
              Ejemplo resuelto interactivo · Retención de clientes
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
              ¿Quién se va a dar de baja en StreamNow? (Matriz de confusión sobre 100 clientes)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              De 100 clientes históricos conocidos: <strong>20 se fueron</strong> y{' '}
              <strong>80 se quedaron</strong>. Explora cómo cambian Precisión, Recall y el costo
              financiero del error.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(STREAMNOW_PRESETS) as StreamNowPreset[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setStreamPreset(key)}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                  streamPreset === key
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {STREAMNOW_PRESETS[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 2x2 Confusion Matrix */}
          <div className="overflow-x-auto lg:col-span-7">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr>
                  <th className="p-2 text-left text-slate-500">Realidad \ Predicción</th>
                  <th className="border border-slate-200 bg-slate-50 p-3 text-center font-bold text-slate-900">
                    El modelo dijo &ldquo;se va&rdquo;
                  </th>
                  <th className="border border-slate-200 bg-slate-50 p-3 text-center font-bold text-slate-900">
                    El modelo dijo &ldquo;se queda&rdquo;
                  </th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                <tr>
                  <th className="border border-slate-200 bg-slate-50 p-3 text-left font-bold text-slate-900">
                    Realmente se fue (20)
                  </th>
                  <td className="border border-emerald-300 bg-emerald-50 p-4 text-center">
                    <span className="font-mono text-2xl font-extrabold text-emerald-800">
                      {sn.tp}
                    </span>
                    <p className="mt-1 font-semibold text-emerald-900">✓ Acierto (Verdadero +)</p>
                  </td>
                  <td className="border border-rose-300 bg-rose-50 p-4 text-center">
                    <span className="font-mono text-2xl font-extrabold text-rose-800">
                      {sn.fn}
                    </span>
                    <p className="mt-1 font-semibold text-rose-900">✕ Falso negativo</p>
                    <p className="font-mono text-[11px] text-rose-700">-${fnCost} USD perdidos</p>
                  </td>
                </tr>
                <tr>
                  <th className="border border-slate-200 bg-slate-50 p-3 text-left font-bold text-slate-900">
                    Realmente se quedó (80)
                  </th>
                  <td className="border border-amber-300 bg-amber-50 p-4 text-center">
                    <span className="font-mono text-2xl font-extrabold text-amber-800">
                      {sn.fp}
                    </span>
                    <p className="mt-1 font-semibold text-amber-900">✕ Falso positivo</p>
                    <p className="font-mono text-[11px] text-amber-800">-${fpCost} USD en descuentos</p>
                  </td>
                  <td className="border border-emerald-200 bg-emerald-50/50 p-4 text-center">
                    <span className="font-mono text-2xl font-extrabold text-emerald-800">
                      {sn.tn}
                    </span>
                    <p className="mt-1 font-semibold text-emerald-900">✓ Acierto (Verdadero -)</p>
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3 text-xs text-slate-600">{sn.note}</p>
          </div>

          {/* Metrics & Financial Impact Panel */}
          <div className="space-y-3 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-[11px] font-bold text-slate-500 uppercase">Precisión</p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                  {precision} %
                </p>
                <p className="mt-1 text-[11px] text-slate-600">
                  De los que marcó &ldquo;se va&rdquo; ({sn.tp + sn.fp}), se fueron {sn.tp}:{' '}
                  <strong>{sn.tp}/{sn.tp + sn.fp} = {precision} %</strong>.
                </p>
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3.5">
                <p className="text-[11px] font-bold text-blue-800 uppercase">
                  Recall (Sensibilidad)
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-blue-900 tabular-nums">
                  {recall} %
                </p>
                <p className="mt-1 text-[11px] text-slate-700">
                  De los 20 que realmente se fueron, detectó {sn.tp}:{' '}
                  <strong>{sn.tp}/20 = {recall} %</strong>.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2 text-xs">
              <p className="font-bold text-slate-900 uppercase">¿Qué error cuesta más?</p>
              <div className="flex justify-between">
                <span className="text-rose-800">Falso negativo ($20 × 12 m = $240 c/u):</span>
                <strong className="font-mono text-rose-800 tabular-nums">${fnCost}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-800">Falso positivo (descuento = $30 c/u):</span>
                <strong className="font-mono text-amber-800 tabular-nums">${fpCost}</strong>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2 font-bold text-slate-900">
                <span>Costo total de errores en este escenario:</span>
                <span className="font-mono tabular-nums">${totalErrorCost} USD</span>
              </div>
            </div>

            <div className="rounded-lg bg-blue-50/70 p-3 text-xs text-slate-800 space-y-1.5">
              <p>
                <strong className="text-blue-950">Conclusión de negocio: </strong>
                En retención, el falso negativo cuesta mucho más que el falso positivo. Por eso
                StreamNow prioriza el <strong>Recall</strong>: prefiere regalar algunos descuentos
                de más antes que dejar ir clientes sin intentar retenerlos.
              </p>
              <p className="text-[11px] font-semibold text-blue-900">
                Nota de cursada: En la Pre-entrega 4 vas a aplicar este mismo razonamiento para otra
                empresa, eligiendo la métrica según el costo de cada tipo de error.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quick Practice Checks */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-blue-700" />
          <h2 className="font-display text-lg font-bold text-slate-900">
            Comprueba lo aprendido
          </h2>
        </div>

        <div className="space-y-4">
          {DESIGN_CHECKS.filter((q) =>
            sectionPart === 'prediction' ? q.id === 'dd-2' || q.id === 'dd-3' : true,
          ).map((q) => {
            const saved = answers[q.id];
            const isOk = saved === q.correctId;
            return (
              <div key={q.id} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
                <p className="text-sm font-bold text-slate-900">{q.prompt}</p>
                <div className="space-y-1.5">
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
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {mode === 'teacher' && (
          <div className="flex items-start gap-2.5 rounded-lg bg-blue-50/70 p-4 text-xs text-slate-800">
            <Presentation className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" />
            <div>
              <strong className="text-blue-950 uppercase">Guía docente: </strong>
              En el caso StreamNow, alterne entre &ldquo;Simular prioridad en Precisión&rdquo; y
              &ldquo;Simular prioridad en Recall&rdquo; para mostrar en vivo cómo baja el costo total
              de errores cuando atrapamos más bajas reales.
            </div>
          </div>
        )}
      </section>
      </>
      )}

      {sectionPart === 'design' && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-700" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Comprueba lo aprendido en diseño de dashboards
            </h2>
          </div>
          {DESIGN_CHECKS.filter((q) => q.id === 'dd-1').map((q) => {
            const saved = answers[q.id];
            const isOk = saved === q.correctId;
            return (
              <div key={q.id} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
                <p className="text-sm font-bold text-slate-900">{q.prompt}</p>
                <div className="space-y-1.5">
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
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {!hideNextButton && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <span>
              {sectionPart === 'prediction'
                ? 'Ir al Desafío final integrador'
                : 'Aplicar criterios en el Dashboard empresarial'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
