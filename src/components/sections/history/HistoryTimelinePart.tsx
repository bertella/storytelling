import React, { useState } from 'react';
import { CheckCircle2, Compass, Layers, Presentation, XCircle } from 'lucide-react';
import { UserMode } from '../../../types/lab';

interface HistoryTimelinePartProps {
  mode: UserMode;
  answers: Record<string, string>;
  onAnswer: (questionId: string, optionId: string) => void;
}

type MilestoneId =
  | 'early'
  | 'playfair'
  | 'nightingale'
  | 'minard'
  | 'bi-computing'
  | 'modern-dashboards';

const MILESTONES: { id: MilestoneId; year: string; short: string }[] = [
  { id: 'early', year: '1 · Antigüedad–S. XVII', short: 'Primeras representaciones' },
  { id: 'playfair', year: '2 · 1786', short: 'William Playfair' },
  { id: 'nightingale', year: '3 · 1858', short: 'Florence Nightingale' },
  { id: 'minard', year: '4 · 1869', short: 'Charles J. Minard ★' },
  { id: 'bi-computing', year: '5 · 1970–2000', short: 'Informática y BI' },
  { id: 'modern-dashboards', year: '6 · Actualidad', short: 'Dashboards modernos' },
];

const MINARD_VARIABLES = [
  {
    id: 'route',
    label: '1. Recorrido geográfico',
    detail: 'Ubica ríos, ciudades y trayectoria real desde el río Niemen hasta Moscú y el regreso.',
  },
  {
    id: 'width',
    label: '2. Grosor de la banda',
    detail: 'Codifica el tamaño del ejército (1 mm = 10.000 soldados): de 422.000 hombres al cruzar el Niemen a apenas 10.000 al volver.',
  },
  {
    id: 'direction',
    label: '3. Avance vs. Retirada',
    detail: 'La banda color arena/beige muestra el avance hacia Moscú; la banda negra inferior representa la retirada.',
  },
  {
    id: 'losses',
    label: '4. Pérdidas continuas',
    detail: 'El estrechamiento visual muestra en cada tramo las bajas acumuladas (por ejemplo, de 100.000 en Moscú a 28.000 en el cruce del Berezina).',
  },
  {
    id: 'temp',
    label: '5. Temperatura en la retirada',
    detail: 'La línea inferior alinea el regreso con grados bajo cero en escala Réaumur (hasta -30 °R), vinculando el frío extremo con las bajas.',
  },
];

const MINARD_QUIZ = [
  {
    id: 'min-1',
    question: '1. ¿Qué representa el grosor (ancho) de la banda en el mapa de Minard?',
    options: [
      { id: 'a', label: 'La velocidad a la que marchaban las tropas.' },
      { id: 'b', label: 'La cantidad de soldados sobrevivientes en cada tramo.' },
      { id: 'c', label: 'La altitud del terreno entre Polonia y Moscú.' },
    ],
    correctId: 'b',
    explanation:
      'Minard usó una escala proporcional donde cada milímetro de ancho equivale a 10.000 hombres, mostrando el colapso numérico de un vistazo.',
  },
  {
    id: 'min-2',
    question: '2. ¿Qué sucede con el tamaño del ejército entre el cruce del Niemen y el regreso final?',
    options: [
      { id: 'a', label: 'Se reduce drásticamente de 422.000 hombres al inicio a solo 10.000 al retornar.' },
      { id: 'b', label: 'Se duplica al llegar a Moscú gracias a refuerzos.' },
      { id: 'c', label: 'Permanece casi constante durante toda la campaña.' },
    ],
    correctId: 'a',
    explanation:
      'Al iniciar en 422.000, llegar a Moscú con 100.000 y regresar con apenas 10.000, el lector percibe la magnitud humana de la campaña sin leer una tabla extensa.',
  },
  {
    id: 'min-3',
    question: '3. ¿Qué información adicional aporta el gráfico de temperatura en la parte inferior?',
    options: [
      { id: 'a', label: 'Sirve únicamente para decorar el margen inferior de la lámina.' },
      { id: 'b', label: 'Conecta geográficamente el descenso extremo de temperatura durante la retirada con los puntos de mayores bajas.' },
      { id: 'c', label: 'Muestra la temperatura promedio en París durante 1869.' },
    ],
    correctId: 'b',
    explanation:
      'Las líneas verticales enlazan cada punto de la banda negra de retirada con la temperatura exacta registrada ese día, explicando una causa clave de las pérdidas.',
  },
  {
    id: 'min-4',
    question: '4. ¿Por qué este gráfico comunica mejor que una simple tabla numérica?',
    options: [
      { id: 'a', label: 'Porque integra múltiples variables (geografía, volumen, dirección, tiempo y temperatura) en una narrativa visual inmediata.' },
      { id: 'b', label: 'Porque oculta las cifras exactas para que nadie las cuestione.' },
      { id: 'c', label: 'Porque solo incluye una variable por lámina.' },
    ],
    correctId: 'a',
    explanation:
      'A diferencia de filas aisladas en una tabla, el gráfico permite ver simultáneamente causa, trayectoria y consecuencia humana.',
  },
];

export const HistoryTimelinePart: React.FC<HistoryTimelinePartProps> = ({
  mode,
  answers,
  onAnswer,
}) => {
  const [activeMilestone, setActiveMilestone] = useState<MilestoneId>('minard');
  const [activeEarlyExample, setActiveEarlyExample] = useState<'nippur' | 'oresme' | 'snow'>('nippur');
  const [activeMinardVar, setActiveMinardVar] = useState<string>('width');
  const [modernCompareMode, setModernCompareMode] = useState<'static' | 'traditional' | 'modern'>(
    'modern',
  );

  const selectedMinardVar =
    MINARD_VARIABLES.find((v) => v.id === activeMinardVar) ?? MINARD_VARIABLES[0];

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
          Parte 1 · Historia de la visualización de datos
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
          De los primeros gráficos a los dashboards inteligentes
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          Los dashboards modernos no nacieron con la informática: heredan siglos de ingenio para
          convertir datos complejos en comprensión visual inmediata.
        </p>
      </div>

      {/* Interactive Horizontal Timeline */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {MILESTONES.map((m) => {
          const isActive = activeMilestone === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveMilestone(m.id)}
              className={`rounded-xl border p-3 text-left transition ${
                isActive
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span
                className={`font-mono text-[11px] font-bold ${
                  isActive ? 'text-blue-100' : 'text-blue-700'
                }`}
              >
                {m.year}
              </span>
              <p className="mt-1 text-xs font-bold leading-snug">{m.short}</p>
            </button>
          );
        })}
      </div>

      {/* Milestone 1: Early representations */}
      {activeMilestone === 'early' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-7">
              <span className="font-mono text-xs font-bold text-blue-700 uppercase">
                Antes de la informática · Mapas y diagramas tempranos
              </span>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Primeras representaciones visuales
              </h3>
              <p className="text-sm leading-relaxed text-slate-700">
                Mucho antes de existir las computadoras, navegantes, astrónomos y administradores ya
                recurrían a mapas geográficos, planos catastrales y diagramas geométricos para
                orientar rutas, asignar tributos y detectar patrones espaciales sin depender
                únicamente de listas escritas.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 lg:col-span-5 flex items-center">
              <p>
                <strong className="text-slate-900">Clave histórica:</strong> El ser humano siempre
                necesitó externalizar datos espaciales y cuantitativos sobre un soporte visual para
                detectar relaciones que en un listado lineal pasarían inadvertidas.
              </p>
            </div>
          </div>

          {/* 3 Authentic Historical Examples Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                id: 'nippur' as const,
                title: '1. Mapas catastrales y de riego',
                subtitle: 'Mesopotamia · Tablilla de Nippur (c. 1500 a.C.)',
                desc: 'Delimitaban parcelas, canales de riego, muros y zonas urbanas junto al río Éufrates para organizar tierras y cobro de tributos.',
                src: '/assets/history/nippur-map.jpg',
                alt: 'Mapa antiguo en tablilla cuneiforme de Nippur mostrando el río Éufrates, canales y parcelas',
                credit: 'Tablilla cuneiforme de Nippur (Colección Hilprecht / Wikimedia Commons, Dominio público).',
              },
              {
                id: 'oresme' as const,
                title: '2. Nicole Oresme (siglo XIV)',
                subtitle: 'Tractatus de latitudinibus formarum (ed. 1486)',
                desc: 'Dibujó barras verticales de altura proporcional para representar cómo cambia una intensidad o velocidad a lo largo del tiempo.',
                src: '/assets/history/oresme-1486.jpg',
                alt: 'Diagramas de Nicole Oresme en la edición de 1486 mostrando barras de altura proporcional',
                credit: 'Nicole Oresme, edición impresa de 1486 (Wikimedia Commons, Dominio público).',
              },
              {
                id: 'snow' as const,
                title: '3. John Snow (Londres, 1854)',
                subtitle: 'Mapa del brote de cólera en Soho',
                desc: 'Marcó cada caso de cólera como barras sobre el plano urbano de calles y descubrió la concentración alrededor de la bomba de Broad Street.',
                src: '/assets/history/john-snow-1854.jpg',
                alt: 'Mapa original de John Snow (1854) marcando casos de cólera en Broad Street, Londres',
                credit: 'John Snow (1854), On the Mode of Communication of Cholera (Wikimedia Commons, Dominio público).',
              },
            ].map((ex) => {
              const selected = activeEarlyExample === ex.id;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setActiveEarlyExample(ex.id)}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                    selected
                      ? 'border-blue-700 bg-blue-50/40 ring-1 ring-blue-700'
                      : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-1.5">
                      <img
                        src={ex.src}
                        alt={ex.alt}
                        className="h-44 w-full rounded object-contain bg-white"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold text-blue-700 uppercase">
                        {ex.subtitle}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-slate-900">{ex.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{ex.desc}</p>
                    </div>
                  </div>
                  <span className="mt-2.5 text-[11px] font-semibold text-blue-700">
                    {selected ? '● Ampliada abajo' : 'Clic para ampliar lámina →'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Focused Large Preview of Selected Example */}
          {(() => {
            const focused =
              activeEarlyExample === 'nippur'
                ? {
                    title: 'Mapa catastral y de canales de Nippur (Mesopotamia, c. 1500 a.C.)',
                    src: '/assets/history/nippur-map.jpg',
                    alt: 'Mapa antiguo de Nippur con canales de riego y parcelas',
                    detail:
                      'El plano grabado en arcilla ubica el río Éufrates (izquierda), canales internos de riego (celeste), murallas (rojo) y áreas cultivadas o parques (amarillo), base temprana de la cartografía catastral y fiscal.',
                    credit: 'Wikimedia Commons · Dominio público (anotaciones arqueológicas modernas sobre la tablilla original).',
                  }
                : activeEarlyExample === 'oresme'
                  ? {
                      title: 'Diagramas geométricos de Nicole Oresme (siglo XIV · ed. impresa 1486)',
                      src: '/assets/history/oresme-1486.jpg',
                      alt: 'Diagramas de Nicole Oresme mostrando barras proporcionales',
                      detail:
                        'Al pie de la columna derecha se aprecian barras verticales ordenadas de mayor a menor y curvas segmentadas: el antecedente medieval directo de los ejes de coordenadas y gráficos de barras.',
                      credit: 'Wikimedia Commons · Dominio público (Tractatus de latitudinibus formarum, 1486).',
                    }
                  : {
                      title: 'Mapa epidemiológico de John Snow (Broad Street, Londres, 1854)',
                      src: '/assets/history/john-snow-1854.jpg',
                      alt: 'Mapa de John Snow del brote de cólera en Broad Street 1854',
                      detail:
                        'Cada trazo negro apilado junto a una vivienda indica un fallecimiento por cólera. Al proyectar los datos sobre el mapa urbano, Snow probó visualmente el foco en la bomba de agua de Broad Street.',
                      credit: 'Wikimedia Commons · Dominio público (John Snow, 1854).',
                    };

            return (
              <div className="grid grid-cols-1 gap-5 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:grid-cols-12 items-center">
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-2 lg:col-span-7">
                  <img
                    src={focused.src}
                    alt={focused.alt}
                    className="max-h-96 w-full rounded object-contain bg-white"
                  />
                </div>
                <div className="space-y-2.5 lg:col-span-5">
                  <span className="font-mono text-[11px] font-bold text-blue-700 uppercase">
                    Lámina ampliada
                  </span>
                  <h4 className="font-display text-lg font-bold text-slate-900">{focused.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-700">{focused.detail}</p>
                  <p className="text-[11px] text-slate-500">{focused.credit}</p>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Milestone 2: William Playfair (1786) */}
      {activeMilestone === 'playfair' && (
        <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <span className="font-mono text-xs font-bold text-blue-700 uppercase">
              1786 · The Commercial and Political Atlas
            </span>
            <h3 className="font-display text-xl font-bold text-slate-900">
              William Playfair: el nacimiento de los gráficos estadísticos modernos
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              El ingeniero y economista escocés William Playfair popularizó los gráficos de{' '}
              <strong>líneas temporales, áreas y barras</strong> para mostrar comercio exterior y
              finanzas nacionales. En lugar de obligar a los lectores a recorrer columnas de
              cifras, permitió ver de inmediato si la balanza comercial era favorable o desfavorable.
            </p>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 space-y-1.5">
              <p className="font-bold text-slate-900">Aportes clave al Business Analytics:</p>
              <p>• Primeros gráficos de líneas y áreas sombreadas para series económicas (1786).</p>
              <p>• Introducción del gráfico de barras para comparar categorías cuando faltaban series temporales.</p>
              <p>• Sombreó el área entre importaciones y exportaciones para comunicar superávit vs. déficit.</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5 text-xs text-slate-700 space-y-1.5">
              <p className="font-bold text-blue-950">Ejemplos (histórico → negocio actual):</p>
              <p>• <strong>Balanza comercial (1786):</strong> el área sombreada muestra en segundos cuándo las importaciones superan a las exportaciones.</p>
              <p>• <strong>Comercio de Escocia (1786):</strong> comparó 17 países con barras horizontales en un solo año sin serie temporal.</p>
              <p>• <strong>Aplicación hoy:</strong> comparar <em>Ingresos vs. Costos</em> en Google Sheets o Tableau sombreando meses con margen negativo.</p>
            </div>
          </div>
          <div className="space-y-2 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
              <img
                src="/assets/history/playfair-1786.png"
                alt="Gráfico original de William Playfair (1786): Exportaciones e importaciones de Inglaterra con Dinamarca y Noruega de 1700 a 1780"
                className="w-full rounded-lg object-contain bg-white"
              />
            </div>
            <p className="text-xs text-slate-500">
              Lámina original verificable: William Playfair (1786),{' '}
              <em>Exports and Imports to and from Denmark &amp; Norway from 1700 to 1780</em> (Dominio
              público, Wikimedia Commons).
            </p>
          </div>
        </div>
      )}

      {/* Milestone 3: Florence Nightingale (1858) */}
      {activeMilestone === 'nightingale' && (
        <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <span className="font-mono text-xs font-bold text-blue-700 uppercase">
              1858 · Guerra de Crimea
            </span>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Florence Nightingale y el diagrama de área polar (Coxcomb)
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              Enfermera, estadística y reformadora social, Florence Nightingale publicó en 1858 este
              diagrama para demostrar ante las autoridades británicas qué problema causaba realmente
              la mortalidad en los hospitales de campaña durante la Guerra de Crimea.
            </p>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 space-y-1.5">
              <p className="font-bold text-slate-900">Qué comunicaba el gráfico:</p>
              <p>
                • <strong className="text-blue-800">Cuñas azules:</strong> muertes por enfermedades
                infecciosas prevenibles o mitigables (la inmensa mayoría).
              </p>
              <p>
                • <strong className="text-rose-800">Cuñas rojas:</strong> muertes por heridas en
                combate.
              </p>
              <p>
                • <strong>Impacto:</strong> la comparación entre el primer año (derecha) y el segundo
                tras las mejoras higiénicas (izquierda) impulsó reformas sanitarias decisivas.
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5 text-xs text-slate-700 space-y-1.5">
              <p className="font-bold text-blue-950">Ejemplos de uso e interpretación:</p>
              <p>• <strong>Antes vs. después sanitario:</strong> el diagrama izquierdo prueba que las medidas de higiene redujeron drásticamente las muertes evitables.</p>
              <p>• <strong>Ejemplo empresarial equivalente:</strong> clasificar caídas de servicio o tickets críticos por mes según <em>falla prevenible</em> vs. <em>causa externa</em> para justificar inversión operativa.</p>
            </div>
          </div>
          <div className="space-y-2 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
              <img
                src="/assets/history/nightingale-1858.jpg"
                alt="Diagrama original de área polar de Florence Nightingale (1858) sobre causas de mortalidad en la Guerra de Crimea"
                className="w-full rounded-lg object-contain bg-white"
              />
            </div>
            <p className="text-xs text-slate-500">
              Lámina original verificable: Florence Nightingale (1858),{' '}
              <em>Diagram of the causes of mortality in the army in the East</em> (Dominio público,
              Wikimedia Commons).
            </p>
          </div>
        </div>
      )}

      {/* Milestone 4: Charles Joseph Minard (1869) — CENTRAL FOCUS */}
      {activeMilestone === 'minard' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-amber-800 uppercase">
                  Hito central · 20 de noviembre de 1869
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  Charles Joseph Minard: la campaña de Napoleón en Rusia (1812–1813)
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-500">
                6 variables integradas en una sola lámina
              </span>
            </div>

            {/* Authentic High-Res Original Map */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
              <img
                src="/assets/history/minard-1869.png"
                alt="Carte Figurative de Charles Joseph Minard (1869) mostrando las pérdidas del ejército francés en la campaña de Rusia 1812-1813"
                className="w-full rounded-lg bg-white object-contain"
              />
            </div>
            <p className="text-xs text-slate-500">
              Documento histórico original: Charles Joseph Minard (1869),{' '}
              <em>
                Carte Figurative des pertes successives en hommes de l&apos;Armée Française dans la
                campagne de Russie 1812–1813
              </em>{' '}
              (Dominio público, Wikimedia Commons).
            </p>

            {/* Interactive Multivariable Anatomy */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase">
                <Layers className="h-4 w-4 text-blue-700" />
                <span>Cómo Minard combinó múltiples variables en una sola representación</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {MINARD_VARIABLES.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveMinardVar(v.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      activeMinardVar === v.id
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              <div className="rounded-lg border border-blue-200 bg-white p-4 text-sm text-slate-800">
                <strong className="text-blue-900">{selectedMinardVar.label}: </strong>
                {selectedMinardVar.detail}
              </div>

              <blockquote className="rounded-lg border border-amber-300 bg-amber-50/70 px-4 py-3 text-sm font-semibold text-amber-950">
                &ldquo;Minard no estaba simplemente dibujando un recorrido. Estaba contando una
                historia utilizando datos.&rdquo;
              </blockquote>

              <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2">
                <p className="text-xs font-bold text-slate-900 uppercase">
                  Ejemplos modernos inspirados en la lógica de Minard
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs text-slate-700">
                  <div className="rounded-md bg-slate-50 p-3">
                    <p className="font-bold text-blue-900">Embudo comercial B2B</p>
                    <p className="mt-1">El grosor muestra volumen de leads que avanzan y dónde se pierden oportunidades.</p>
                  </div>
                  <div className="rounded-md bg-slate-50 p-3">
                    <p className="font-bold text-blue-900">Flujo logístico</p>
                    <p className="mt-1">Combina ruta entre depósitos, toneladas transportadas y demoras climáticas por tramo.</p>
                  </div>
                  <div className="rounded-md bg-slate-50 p-3">
                    <p className="font-bold text-blue-900">Retención de usuarios</p>
                    <p className="mt-1">Diagramas Sankey que siguen de 100.000 visitas iniciales a solo 3.200 compras finales.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Activity: Descifrando el gráfico de Minard */}
            <div className="space-y-4 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-blue-700" />
                <h4 className="font-display text-lg font-bold text-slate-900">
                  Actividad interactiva: Descifrando el gráfico de Minard
                </h4>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {MINARD_QUIZ.map((q) => {
                  const saved = answers[q.id];
                  const isOk = saved === q.correctId;
                  return (
                    <div
                      key={q.id}
                      className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-2.5"
                    >
                      <p className="text-sm font-bold text-slate-900">{q.question}</p>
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
                              <span className="font-mono font-bold text-slate-500 uppercase">
                                {opt.id})
                              </span>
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
            </div>
          </div>
        </div>
      )}

      {/* Milestone 5: Computing & Business Intelligence */}
      {activeMilestone === 'bi-computing' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <span className="font-mono text-xs font-bold text-blue-700 uppercase">
              Décadas de 1970 a 2000 · Revolución digital
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
              La llegada de la informática y el Business Intelligence
            </h3>
            <p className="mt-2 max-w-3xl text-sm text-slate-700">
              Cuando las empresas comenzaron a registrar millones de operaciones diarias, dibujar
              gráficos a mano dejó de ser viable. La informática automatizó el flujo desde el dato
              crudo hasta el panel ejecutivo:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                title: '1. Hojas de cálculo',
                desc: 'Democratizaron tablas y gráficos rápidos para presupuestos y análisis financiero.',
                example: 'Ej: Excel y Google Sheets con tablas dinámicas de ventas y flujo de caja.',
              },
              {
                title: '2. Bases de datos',
                desc: 'Permitieron almacenar millones de transacciones organizadas con integridad.',
                example: 'Ej: SQL y BigQuery consolidando facturas, stock y clientes diarios.',
              },
              {
                title: '3. Sistemas BI',
                desc: 'Centralizaron indicadores de múltiples áreas bajo definiciones únicas.',
                example: 'Ej: definir un único cálculo oficial de Margen Bruto y CAC.',
              },
              {
                title: '4. Dashboards',
                desc: 'Reunieron KPIs críticos en una sola pantalla de monitoreo ejecutivo.',
                example: 'Ej: panel semanal de dirección con ventas, meta y quiebres de stock.',
              },
              {
                title: '5. Interactividad',
                desc: 'El usuario pasó de lector pasivo a explorador mediante filtros y desgloses.',
                example: 'Ej: clic en región Sur en Tableau para aislar tiendas con caída.',
              },
            ].map((step) => (
              <div key={step.title} className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
                <div>
                  <p className="text-xs font-bold text-blue-800">{step.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{step.desc}</p>
                </div>
                <p className="rounded bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-600 border border-slate-200">
                  {step.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Milestone 6: Modern Dashboards */}
      {activeMilestone === 'modern-dashboards' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-xs font-bold text-blue-700 uppercase">
                Actualidad · Plataformas como Tableau y Looker Studio
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                De la lámina estática al dashboard interactivo en tiempo real
              </h3>
            </div>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
              {[
                { id: 'static', label: 'Gráfico histórico estático' },
                { id: 'traditional', label: 'Reporte tradicional' },
                { id: 'modern', label: 'Dashboard interactivo' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModernCompareMode(m.id as 'static' | 'traditional' | 'modern')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    modernCompareMode === m.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            {modernCompareMode === 'static' && (
              <div className="space-y-2">
                <p className="text-sm font-bold text-slate-900">
                  Gráfico histórico estático (papel o imagen fija)
                </p>
                <p className="text-xs text-slate-700">
                  Brillante para una pregunta cerrada (como el mapa de Minard), pero imposible de
                  filtrar por región, actualizar automáticamente o desglosar por canal sin volver a
                  dibujarlo.
                </p>
              </div>
            )}
            {modernCompareMode === 'traditional' && (
              <div className="space-y-2">
                <p className="text-sm font-bold text-slate-900">
                  Reporte empresarial tradicional (PDF mensual / planilla enviada por correo)
                </p>
                <p className="text-xs text-slate-700">
                  Nace desactualizado al momento de enviarse, obliga a generar decenas de versiones
                  por gerente y dificulta cruzar preguntas nuevas en vivo.
                </p>
              </div>
            )}
            {modernCompareMode === 'modern' && (
              <div className="space-y-2">
                <p className="text-sm font-bold text-blue-900">
                  Dashboard interactivo moderno (ej. Tableau conectado a fuentes limpias)
                </p>
                <p className="text-xs text-slate-700">
                  Conecta datos actualizados, permite filtrar por período, región y segmento al
                  instante, y conserva los mismos principios de narrativa visual que inauguraron
                  Playfair, Nightingale y Minard.
                </p>
              </div>
            )}
          </div>

          <blockquote className="rounded-lg border border-blue-200 bg-blue-50/60 px-4 py-3 text-sm font-semibold text-slate-900">
            &ldquo;La tecnología cambió, pero el objetivo sigue siendo el mismo: transformar datos en
            información que permita comprender mejor la realidad y tomar decisiones.&rdquo;
          </blockquote>
        </div>
      )}

      {mode === 'teacher' && (
        <div className="flex items-start gap-2.5 rounded-lg bg-blue-50/70 p-4 text-xs text-slate-800">
          <Presentation className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" />
          <div>
            <strong className="text-blue-950 uppercase">Guía docente (Historia): </strong>
            Dedique la mayor parte de este bloque al mapa original de Minard (1869) y pida a los
            alumnos responder &ldquo;Descifrando el gráfico de Minard&rdquo; observando directamente
            las cifras impresas sobre las bandas beige y negra.
          </div>
        </div>
      )}
    </div>
  );
};
