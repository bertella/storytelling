import {
  BeforeAfterCase,
  ClassTimeBlock,
  DashboardQuestion,
  DashboardRecord,
  FinalChallengeStep,
  LabDataset,
  PrincipleItem,
} from '../types/lab';

export const CLASS_TIME_BLOCKS: ClassTimeBlock[] = [
  {
    id: 'tb-1',
    label: '1. Inicio e Historia (Comparación + Playfair, Nightingale y Minard)',
    category: 'Demostración',
    sectionId: 'intro-history',
    suggestedMinutes: 20,
    teacherCue:
      'Abra comparando el gráfico malo vs. bueno y luego recorra la evolución histórica deteniéndose en las 6 variables de Minard (1869).',
  },
  {
    id: 'tb-2',
    label: '2. Principios, Teoría del Color y Laboratorio Unificado',
    category: 'Aprendizaje',
    sectionId: 'principles-color',
    suggestedMinutes: 25,
    teacherCue:
      'Recorra los pilares de Storytelling with Data, muestre accesibilidad/daltonismo y manipule en vivo eje Y, ruido y paletas en el laboratorio unificado.',
  },
  {
    id: 'tb-3',
    label: '3. Elección del gráfico (Mapeo analítico + Antes y después)',
    category: 'Aprendizaje',
    sectionId: 'chart-selection',
    suggestedMinutes: 20,
    teacherCue:
      'Muestre qué gráfico responde a cada objetivo (incluyendo Cascada y Treemap) y contraste los 6 casos reales de Antes y después.',
  },
  {
    id: 'tb-4',
    label: '4. Diseño de Dashboards orientados al negocio + Exploración en vivo',
    category: 'Práctica',
    sectionId: 'dashboards',
    suggestedMinutes: 25,
    teacherCue:
      'Explique usuario, jerarquía y métricas accionables (Sheets → Looker Studio/Tableau) y luego filtre el dashboard de Andes Commerce en vivo.',
  },
  {
    id: 'tb-5',
    label: '5. Del Dashboard a la Predicción (Pipeline + StreamNow)',
    category: 'Aprendizaje',
    sectionId: 'prediction',
    suggestedMinutes: 15,
    teacherCue:
      'Presente las 6 etapas iterativas del pipeline y resuelva el costo del error (Precisión vs. Recall) con la matriz de confusión de StreamNow.',
  },
  {
    id: 'tb-6',
    label: '6. Desafío final integrador (Auditoría visual + Caso comercial)',
    category: 'Práctica',
    sectionId: 'challenge',
    suggestedMinutes: 15,
    teacherCue:
      'Auditen primero el tablero mal diseñado y cierren eligiendo el gráfico en Tableau y redactando la decisión ejecutiva para Andes Commerce.',
  },
];

export const STORYTELLING_PRINCIPLES: PrincipleItem[] = [
  {
    id: 'p-1',
    order: 1,
    title: 'Comprender el contexto y la audiencia',
    briefExplanation:
      'Antes de graficar, distingue el análisis exploratorio (buscar patrones propios) de la comunicación explicativa (mostrar evidencia a quien decide). Define exactamente quién leerá el reporte y qué acción debe tomar.',
    businessExample: {
      domain: 'Dirección Comercial',
      context:
        'No envíes 18 pestañas de cálculo a un Director Comercial con 5 minutos disponibles; condensa únicamente la evidencia que responde si debe ajustar descuentos.',
      toolTip: 'Google Sheets para explorar tablas dinámicas; Tableau para publicar la vista explicativa.',
    },
    visualKind: 'context-audience',
    practice: {
      prompt:
        'Tienes 6 minutos ante la Gerencia de Producto para decidir si rediseñas el checkout móvil. ¿Qué entregas?',
      options: [
        { id: 'a', label: 'El archivo exploratorio completo con 14 gráficos de prueba.' },
        { id: 'b', label: 'Un único gráfico explicativo centrado en la caída del paso de envío y su impacto.' },
        { id: 'c', label: 'La tabla cruda exportada de la base transaccional sin filtrar.' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Correcto. En instancias directivas pasamos de lo exploratorio a lo explicativo, priorizando claridad para decidir.',
      feedbackIncorrect:
        'Mostrar todo el proceso exploratorio o tablas crudas satura la reunión y oculta la decisión necesaria.',
    },
    teacherNote:
      'Recalque que evitar audiencias vagas ("stakeholders") cambia por completo el nivel de detalle del gráfico.',
  },
  {
    id: 'p-2',
    order: 2,
    title: 'Identificar el mensaje principal',
    briefExplanation:
      'Todo gráfico efectivo responde a una idea central formulable en una sola oración completa: qué ocurre en los datos, por qué importa para el negocio y qué acción sugiere.',
    businessExample: {
      domain: 'Conversión Digital',
      context:
        'En lugar de presentar "Métricas web Q3", el mensaje principal es: "Mostrar el costo de envío recién al final provoca 42 % de abandono móvil".',
      toolTip: 'Usa una celda superior de síntesis en Google Sheets antes de llevar la serie a Tableau.',
    },
    visualKind: 'main-message',
    practice: {
      prompt: '¿Cuál de estas frases expresa un mensaje principal accionable?',
      options: [
        { id: 'a', label: '"Resultados de ventas y margen por región durante el año."' },
        { id: 'b', label: '"El canal Mayorista Sur perdió 15 pp de margen por descuentos del 26 %; proponemos fijar tope al 12 %."' },
        { id: 'c', label: '"Dashboard_Comercial_Final_v4"' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Exacto. Incluye hallazgo cuantificado, causa observada y propuesta concreta en una oración.',
      feedbackIncorrect:
        'Los títulos descriptivos obligan al lector a adivinar la conclusión; formula siempre la idea clave completa.',
    },
    teacherNote:
      'Pida al grupo transformar un título genérico de sus reportes laborales en una oración con sujeto, hallazgo y acción.',
  },
  {
    id: 'p-3',
    order: 3,
    title: 'Eliminar el ruido visual',
    briefExplanation:
      'Cada borde grueso, línea de grilla oscura, fondo sombreado o leyenda distante exige esfuerzo cognitivo sin aportar información. Limpiar lo superfluo eleva de inmediato la comprensión.',
    businessExample: {
      domain: 'Soporte y Operación',
      context:
        'Al retirar bordes negros, decimales innecesarios y líneas de división en un reporte de reclamos, la suba de tickets desde julio salta a la vista sin esfuerzo.',
      toolTip: 'En Tableau, desactiva líneas de cuadrícula por defecto y usa etiquetas directas sobre barras o líneas.',
    },
    visualKind: 'declutter-noise',
    practice: {
      prompt: '¿Qué elemento conviene eliminar primero en un gráfico de barras saturado?',
      options: [
        { id: 'a', label: 'Las etiquetas numéricas claras sobre las barras clave.' },
        { id: 'b', label: 'Los bordes de caja gruesos, las líneas de grilla densas y los decimales redundantes.' },
        { id: 'c', label: 'El título con la conclusión del gráfico.' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Correcto. Suprimir tinta que no codifica datos (ruido estructural) permite que las magnitudes respiren.',
      feedbackIncorrect:
        'Las etiquetas limpias y el título aportan contexto; el ruido proviene de bordes, grillas pesadas y adornos.',
    },
    teacherNote:
      'Mencione los principios de proximidad y cierre visual: el cerebro agrupa sin necesidad de encerrar cada número en un recuadro.',
  },
  {
    id: 'p-4',
    order: 4,
    title: 'Utilizar correctamente los colores',
    briefExplanation:
      'El color es una señal estratégica, no decoración. Mantén el contexto en tonos grises neutros y reserva un único color focal (como azul cobalto o ámbar) para resaltar lo que requiere atención, evitando pares rojo-verde por accesibilidad.',
    businessExample: {
      domain: 'Marketing',
      context:
        'Un gráfico de 6 campañas con 6 colores brillantes dispersa la mirada. Pasar 5 a gris y dejar solo 1 en ámbar señala al instante la campaña con CAC crítico.',
      toolTip: 'Evita las paletas automáticas multicolores en Tableau cuando todas las barras pertenecen a una misma métrica.',
    },
    visualKind: 'intentional-color',
    practice: {
      prompt: 'En una comparación de 8 regiones comerciales, quieres destacar solo la región con caída crítica. ¿Qué paleta aplicas?',
      options: [
        { id: 'a', label: '8 colores distintos para diferenciar cada región.' },
        { id: 'b', label: '7 regiones en gris neutro y únicamente la región crítica en ámbar/naranja.' },
        { id: 'c', label: 'Degradado arcoíris de verde a rojo brillante en todas las barras.' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Muy bien. El contraste entre gris neutro y un color focal reduce el tiempo de búsqueda visual a milisegundos.',
      feedbackIncorrect:
        'Asignar un color distinto a cada categoría impide jerarquizar qué merece acción inmediata.',
    },
    teacherNote:
      'Recuerde que ~8 % de los hombres presenta daltonismo rojo-verde; azul y naranja/ámbar ofrecen alto contraste accesible.',
  },
  {
    id: 'p-5',
    order: 5,
    title: 'Crear jerarquía visual',
    briefExplanation:
      'Los lectores recorren una pantalla en patrón Z (arriba-izquierda hacia abajo-derecha). Ordena las categorías por magnitud lógica, alinea textos a la izquierda y diferencia tamaño tipográfico entre KPI principal, contexto y detalle.',
    businessExample: {
      domain: 'Ventas Regionales',
      context:
        'Ordenar las sucursales alfabéticamente dificulta comparar desempeño; ordenarlas de mayor a menor venta permite identificar líderes y rezagados en un segundo.',
      toolTip: 'Ordena tus tablas resumen en Google Sheets de forma descendente antes de graficar, salvo series temporales.',
    },
    visualKind: 'visual-hierarchy',
    practice: {
      prompt: '¿Cómo conviene ordenar las barras en un ranking de 7 categorías de producto sin orden temporal?',
      options: [
        { id: 'a', label: 'Alfabéticamente (A → Z) para ubicar nombres.' },
        { id: 'b', label: 'De mayor a menor valor (o viceversa según el foco del mensaje).' },
        { id: 'c', label: 'En el orden aleatorio en que venían del ERP.' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Correcto. Ordenar por magnitud establece jerarquía visual inmediata sin obligar a comparar barras distantes.',
      feedbackIncorrect:
        'El orden alfabético sirve para buscar un registro en una guía, pero debilita la comparación de desempeño.',
    },
    teacherNote:
      'Muestre la diferencia visual entre barras desordenadas y ordenadas descendentes en el gráfico adjunto.',
  },
  {
    id: 'p-6',
    order: 6,
    title: 'Dirigir la atención hacia los datos relevantes',
    briefExplanation:
      'Atributos preattentivos como color, tamaño, grosor de línea y posición espacial guían la mirada antes de que la persona lea una sola palabra.',
    businessExample: {
      domain: 'Rentabilidad',
      context:
        'En una serie de 12 meses con múltiples líneas de producto, engrosar y colorear solo la línea que cayó bajo el objetivo dirige la conversación hacia la solución.',
      toolTip: 'Combina un parámetro o campo calculado "Es_Foco" en Tableau para resaltar dinámicamente un segmento.',
    },
    visualKind: 'direct-attention',
    practice: {
      prompt: '¿Qué atributo preattentivo dirige la mirada con mayor precisión en un gráfico de líneas múltiples?',
      options: [
        { id: 'a', label: 'Poner todas las líneas con el mismo grosor y cambiar solo los marcadores de forma.' },
        { id: 'b', label: 'Dejar las series de referencia finas en gris claro y destacar la serie clave con mayor grosor y color intenso.' },
        { id: 'c', label: 'Agregar un cuadro de texto parpadeante debajo del gráfico.' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Exacto. Combinar intensidad de color y grosor de trazo crea un foco inequívoco sobre la historia principal.',
      feedbackIncorrect:
        'Cambios sutiles de forma requieren escaneo secuencial; grosor y color focal actúan de inmediato.',
    },
    teacherNote:
      'Explique que si resaltas más de 10–15 % de los elementos, el efecto preattentivo desaparece.',
  },
  {
    id: 'p-7',
    order: 7,
    title: 'Elegir la visualización adecuada',
    briefExplanation:
      'Cada pregunta analítica pide un gráfico preciso: líneas para tiempo continuo, barras horizontales para categorías con nombres largos, dispersión para relación entre métricas, cascada para rentabilidad. Evita tortas con muchas porciones, 3D y ejes truncados en barras.',
    businessExample: {
      domain: 'Satisfacción CSAT',
      context:
        'Un gráfico circular con 6 motivos de reclamo hace indistinguibles el 24 % y el 21 %; en barras horizontales la brecha queda expuesta sobre una base común.',
      toolTip: 'En Tableau, fuerza el eje de barras a comenzar en cero; para nombres largos gira a barras horizontales.',
    },
    visualKind: 'choose-chart',
    practice: {
      prompt: 'Necesitas comparar la participación de 6 motivos de reclamo con porcentajes muy cercanos (24 %, 21 %, 19 %, 15 %, 12 %, 9 %). ¿Qué eliges?',
      options: [
        { id: 'a', label: 'Gráfico circular (torta) con leyenda lateral.' },
        { id: 'b', label: 'Gráfico de barras horizontales ordenadas de mayor a menor con etiquetas directas.' },
        { id: 'c', label: 'Gráfico de barras 3D en perspectiva.' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Correcto. Las longitudes alineadas sobre una línea base común se comparan con mucha mayor exactitud que los ángulos.',
      feedbackIncorrect:
        'Los gráficos de torta con varias categorías cercanas y los efectos 3D distorsionan la percepción de magnitud.',
    },
    teacherNote:
      'Recuerde la regla del cero obligatorio en barras porque la longitud codifica proporcionalmente el valor.',
  },
  {
    id: 'p-8',
    order: 8,
    title: 'Incorporar títulos y anotaciones que comuniquen conclusiones',
    briefExplanation:
      'No dejes que el lector adivine qué pasó en agosto: utiliza el título principal para enunciar la conclusión y coloca anotaciones directas junto al punto de quiebre explicando el evento de negocio.',
    businessExample: {
      domain: 'Ventas Mensuales',
      context:
        'Una línea que cae en julio gana sentido inmediato cuando una anotación breve indica: "Inicio de quiebre de stock en operador Sur".',
      toolTip: 'En Tableau, haz clic derecho sobre el punto clave → Anotar → Marcar para fijar contexto junto al dato.',
    },
    visualKind: 'titles-annotations',
    practice: {
      prompt: '¿Qué aporta una anotación directa colocada junto a un pico o caída en una serie temporal?',
      options: [
        { id: 'a', label: 'Reemplaza la necesidad de tener datos limpios en Google Sheets.' },
        { id: 'b', label: 'Conecta el cambio numérico con el evento operativo que lo explica sin obligar a buscar en notas al pie.' },
        { id: 'c', label: 'Sirve únicamente para decorar espacios en blanco.' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Exacto. Unir contexto de negocio directamente sobre el punto de inflexión convierte datos en relato comprensible.',
      feedbackIncorrect:
        'La anotación no es decorativa: integra el "por qué" operativo en el lugar exacto donde el ojo detecta la anomalía.',
    },
    teacherNote:
      'Destaque la sinergia entre título conclusivo arriba + subtítulo técnico (unidad/período) + anotación puntual.',
  },
];

export const LAB_DATASETS: LabDataset[] = [
  {
    id: 'sales-channels',
    title: 'Rentabilidad por Canal y Región',
    subtitle: 'Margen neto (%) Q3 vs. Q2 · Retail omnicanal',
    unitLabel: '%',
    metricName: 'Margen neto (%)',
    defaultTitleBad: 'Gráfico de Margen Neto Q3',
    defaultTitleGood: 'Mayorista Sur explica la caída de rentabilidad con apenas 6,4 % de margen neto',
    defaultAnnotation: 'Descuento promedio del 26,5 % en Q3 erosionó el margen',
    sheetsColumns: ['region_canal', 'margen_q2_pct', 'margen_q3_pct', 'descuento_pct'],
    points: [
      { category: 'Norte · Tienda Física', currentValue: 24.2, previousValue: 23.8, unit: '%' },
      { category: 'Centro · Tienda Física', currentValue: 23.5, previousValue: 23.9, unit: '%' },
      { category: 'Sur · Tienda Física', currentValue: 22.0, previousValue: 22.4, unit: '%' },
      { category: 'Norte · E-commerce', currentValue: 21.8, previousValue: 20.5, unit: '%' },
      { category: 'Cuyo · E-commerce', currentValue: 21.0, previousValue: 19.8, unit: '%' },
      { category: 'Centro · E-commerce', currentValue: 20.1, previousValue: 19.6, unit: '%' },
      { category: 'Cuyo · Mayorista', currentValue: 18.4, previousValue: 19.0, unit: '%' },
      {
        category: 'Sur · Mayorista',
        currentValue: 6.4,
        previousValue: 18.9,
        unit: '%',
        isAlert: true,
        note: 'Desvío crítico',
      },
    ],
  },
  {
    id: 'ecommerce-conversion',
    title: 'Conversión Web Mensual',
    subtitle: 'Tasa de conversión (%) · Últimos 6 meses',
    unitLabel: '%',
    metricName: 'Conversión (%)',
    defaultTitleBad: 'Tasa de conversión Ene–Jun',
    defaultTitleGood: 'El nuevo checkout elevó la conversión de 2,1 % a 3,4 % desde abril',
    defaultAnnotation: 'Lanzamiento de checkout en 2 pasos (Abril)',
    sheetsColumns: ['mes', 'conversion_actual_pct', 'conversion_anio_previo_pct'],
    points: [
      { category: 'Ene', currentValue: 2.1, previousValue: 1.9, unit: '%' },
      { category: 'Feb', currentValue: 2.2, previousValue: 2.0, unit: '%' },
      { category: 'Mar', currentValue: 2.1, previousValue: 2.0, unit: '%' },
      {
        category: 'Abr',
        currentValue: 2.9,
        previousValue: 2.1,
        unit: '%',
        isAlert: true,
        note: 'Rediseño checkout',
      },
      { category: 'May', currentValue: 3.2, previousValue: 2.1, unit: '%' },
      { category: 'Jun', currentValue: 3.4, previousValue: 2.2, unit: '%' },
    ],
  },
  {
    id: 'marketing-campaigns',
    title: 'Costo de Adquisición por Campaña (CAC)',
    subtitle: 'Costo por cliente nuevo (USD) · Q3 vs. Q2',
    unitLabel: '$',
    metricName: 'CAC (USD)',
    defaultTitleBad: 'Inversión y CAC por canal digital',
    defaultTitleGood: 'Display Programático duplica el CAC objetivo ($78 vs. $38 meta)',
    defaultAnnotation: 'Supera en +105 % el umbral rentable',
    sheetsColumns: ['campania', 'cac_q3_usd', 'cac_q2_usd'],
    points: [
      { category: 'Email Automatizado', currentValue: 14, previousValue: 15, unit: '$' },
      { category: 'Google Search Brand', currentValue: 22, previousValue: 21, unit: '$' },
      { category: 'Referidos B2B', currentValue: 29, previousValue: 31, unit: '$' },
      { category: 'Meta Retargeting', currentValue: 36, previousValue: 34, unit: '$' },
      { category: 'Google Search Genérico', currentValue: 44, previousValue: 41, unit: '$' },
      {
        category: 'Display Programático',
        currentValue: 78,
        previousValue: 49,
        unit: '$',
        isAlert: true,
        note: 'Exceso de CAC',
      },
    ],
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'ba-sales',
    domain: 'Ventas mensuales',
    title: 'Ventas mensuales con objetivo comprometido',
    badSummary:
      'Barras con 12 colores distintos, eje Y comprimido, grilla oscura y sin referencia del objetivo ni explicación del quiebre de agosto.',
    goodSummary:
      'Línea continua en azul cobalto con banda de referencia del objetivo mensual, escala limpia desde cero y anotación directa del quiebre de stock.',
    changesMade: [
      'Se reemplazaron 12 barras multicolores por una línea continua limpia para reflejar continuidad temporal.',
      'Se incorporó una línea discontinua de meta mensual ($280 k) y etiquetas solo en puntos clave.',
      'Se agregó título conclusivo y anotación directa sobre la caída de agosto–septiembre.',
    ],
    insightUnlocked:
      'El quiebre de ingresos no es estacional: comenzó exactamente en agosto (-19 % bajo meta) tras el atraso de reposición del proveedor principal.',
    toolBridge:
      'En Google Sheets asegúrate de tener fechas reales en una columna única; en Tableau añade la Línea de Referencia de Meta.',
  },
  {
    id: 'ba-customers',
    domain: 'Evolución de clientes',
    title: 'Altas vs. bajas de clientes (Retención neta)',
    badSummary:
      'Gráfico de eje Y doble con escalas incompatibles (Altas a la izquierda hasta 1.200 y Churn a la derecha hasta 20 %), generando cruces engañosos.',
    goodSummary:
      'Dos gráficos alineados verticalmente compartiendo el eje temporal o curva única de crecimiento neto con foco ámbar en el pico de bajas.',
    changesMade: [
      'Se eliminó el eje Y secundario que hacía parecer que las bajas superaban a las altas por escala artificial.',
      'Se mostró directamente el saldo neto mensual de clientes junto a la tasa de cancelación.',
      'Se resaltó Q3 en ámbar para vincular la suba de churn con el cambio de tarifa.',
    ],
    insightUnlocked:
      'Aunque ingresaron 940 clientes en Q3, la tasa de cancelación subió de 3,2 % a 7,8 % dejando el crecimiento neto prácticamente estancado.',
    toolBridge:
      'En Tableau evita sincronizar ejes con métricas de distinta unidad; usa paneles apilados compartiendo el eje X.',
  },
  {
    id: 'ba-commercial',
    domain: 'Rendimiento comercial',
    title: 'Desempeño por equipo regional de ventas',
    badSummary:
      'Gráfico circular (torta) con 7 sectores de colores similares y leyenda externa que obliga a buscar cada nombre manualmente.',
    goodSummary:
      'Barras horizontales ordenadas de mayor a menor cumplimiento, etiquetas directas junto al extremo y destaque focal en los equipos bajo cuota.',
    changesMade: [
      'Se sustituyó la torta de 7 porciones por barras horizontales ordenadas sobre línea base cero.',
      'Se integraron los nombres completos a la izquierda evitando saltos a una leyenda externa.',
      'Se marcó la cuota del 100 % y se destacó en ámbar a los dos equipos por debajo de meta.',
    ],
    insightUnlocked:
      'Norte (118 %) y Centro (109 %) sostienen el trimestre, mientras que Sur Mayorista (68 %) y Litoral (79 %) explican todo el desvío de cuota.',
    toolBridge:
      'Ordena por cumplimiento descendente en Google Sheets o con clic derecho → Ordenar en Tableau.',
  },
  {
    id: 'ba-marketing',
    domain: 'Campañas de marketing',
    title: 'Eficiencia de campañas: Inversión vs. CAC',
    badSummary:
      'Tabla densa de 6 columnas × 6 campañas con bordes negros gruesos y sin relación visual entre monto invertido y costo por cliente.',
    goodSummary:
      'Gráfico de dispersión (Inversión mensual vs. CAC) con línea umbral de CAC máximo rentable ($40) y foco en el cuadrante ineficiente.',
    changesMade: [
      'Se transformó la tabla plana en un gráfico de dispersión para revelar correlación entre inversión y CAC.',
      'Se trazó el umbral máximo de CAC rentable ($40) y se etiquetó directamente cada campaña.',
      'Se destacó en ámbar "Display Programático" por alta inversión y CAC fuera de rango.',
    ],
    insightUnlocked:
      'Display Programático consume el segundo mayor presupuesto ($42 k) pero adquiere clientes a $78, casi el doble del límite rentable.',
    toolBridge:
      'En Tableau coloca Inversión en Columnas, CAC en Filas y Campaña en Etiqueta/Detalle.',
  },
  {
    id: 'ba-profitability',
    domain: 'Rentabilidad',
    title: 'Del ingreso bruto al margen neto (Cascada)',
    badSummary:
      'Barras verticales agrupadas que ponen al mismo nivel Ingresos ($500 k) y deducciones sin mostrar cómo se va erosionando el margen.',
    goodSummary:
      'Gráfico de cascada (Waterfall) que parte de $500 k y descuenta costo directo, logística, comisiones y descuentos hasta llegar a $72 k netos.',
    changesMade: [
      'Se reemplazaron barras independientes por una secuencia de cascada con inicio y cierre en base cero.',
      'Se codificó en gris el costo esperado y en ámbar el exceso de descuentos comerciales.',
      'Se anotó el porcentaje final de margen neto (14,4 %) directamente sobre la barra de cierre.',
    ],
    insightUnlocked:
      'Los descuentos extraordinarios (-$68 k, 13,6 % de la venta bruta) pesan más en la caída de rentabilidad que el costo logístico.',
    toolBridge:
      'Calcula signos negativos y acumulados en Google Sheets o usa barras de Gantt con total móvil en Tableau.',
  },
  {
    id: 'ba-satisfaction',
    domain: 'Satisfacción de clientes',
    title: 'Principales motivos de reclamo postventa',
    badSummary:
      'Gráfico de anillo (donut) con 6 motivos parecidos (26 %, 22 %, 18 %...) y etiquetas superpuestas fuera del círculo.',
    goodSummary:
      'Barras horizontales ordenadas en gris neutro con foco ámbar en los 2 motivos logísticos que concentran el 48 % de los casos.',
    changesMade: [
      'Se eliminó el gráfico de anillo que dificultaba distinguir 26 % de 22 % y 18 %.',
      'Se agruparon visualmente los dos factores logísticos mediante color focal compartido.',
      'Se redactó el título comunicando que casi la mitad de los reclamos proviene de entregas y stock.',
    ],
    insightUnlocked:
      'Resolver "Demora de entrega" (26 %) y "Quiebre de stock" (22 %) ataca prácticamente la mitad de la insatisfacción total.',
    toolBridge:
      'Estandariza categorías de reclamo en Google Sheets antes de agrupar en Tableau para evitar duplicados.',
  },
];

export const DASHBOARD_RECORDS: DashboardRecord[] = [
  { quarter: 'Q1', region: 'Norte', channel: 'Tienda Física', revenueK: 410, netMarginPct: 24.1, conversionPct: 3.1, csat: 4.5, discountPct: 6.0 },
  { quarter: 'Q1', region: 'Centro', channel: 'E-commerce', revenueK: 460, netMarginPct: 20.8, conversionPct: 2.3, csat: 4.3, discountPct: 9.5 },
  { quarter: 'Q1', region: 'Sur', channel: 'Mayorista', revenueK: 615, netMarginPct: 19.2, conversionPct: 2.1, csat: 4.2, discountPct: 11.0 },
  { quarter: 'Q1', region: 'Cuyo', channel: 'E-commerce', revenueK: 195, netMarginPct: 20.5, conversionPct: 2.2, csat: 4.3, discountPct: 9.0 },

  { quarter: 'Q2', region: 'Norte', channel: 'Tienda Física', revenueK: 420, netMarginPct: 24.2, conversionPct: 3.2, csat: 4.5, discountPct: 6.5 },
  { quarter: 'Q2', region: 'Centro', channel: 'E-commerce', revenueK: 495, netMarginPct: 20.4, conversionPct: 2.8, csat: 4.3, discountPct: 10.5 },
  { quarter: 'Q2', region: 'Sur', channel: 'Mayorista', revenueK: 640, netMarginPct: 18.9, conversionPct: 2.2, csat: 4.1, discountPct: 12.0 },
  { quarter: 'Q2', region: 'Cuyo', channel: 'E-commerce', revenueK: 215, netMarginPct: 20.6, conversionPct: 2.7, csat: 4.4, discountPct: 10.0 },

  { quarter: 'Q3', region: 'Norte', channel: 'Tienda Física', revenueK: 438, netMarginPct: 24.4, conversionPct: 3.3, csat: 4.6, discountPct: 6.2 },
  { quarter: 'Q3', region: 'Centro', channel: 'E-commerce', revenueK: 540, netMarginPct: 20.9, conversionPct: 3.2, csat: 4.3, discountPct: 11.2 },
  { quarter: 'Q3', region: 'Sur', channel: 'Mayorista', revenueK: 412, netMarginPct: 6.4, conversionPct: 1.7, csat: 2.9, discountPct: 26.5 },
  { quarter: 'Q3', region: 'Cuyo', channel: 'E-commerce', revenueK: 239, netMarginPct: 21.1, conversionPct: 3.1, csat: 4.4, discountPct: 10.2 },

  { quarter: 'Q4', region: 'Norte', channel: 'Tienda Física', revenueK: 465, netMarginPct: 24.6, conversionPct: 3.4, csat: 4.6, discountPct: 6.0 },
  { quarter: 'Q4', region: 'Centro', channel: 'E-commerce', revenueK: 590, netMarginPct: 21.4, conversionPct: 3.4, csat: 4.4, discountPct: 10.8 },
  { quarter: 'Q4', region: 'Sur', channel: 'Mayorista', revenueK: 390, netMarginPct: 7.1, conversionPct: 1.6, csat: 2.8, discountPct: 25.8 },
  { quarter: 'Q4', region: 'Cuyo', channel: 'E-commerce', revenueK: 262, netMarginPct: 21.5, conversionPct: 3.3, csat: 4.5, discountPct: 9.8 },
];

export const DASHBOARD_QUESTIONS: DashboardQuestion[] = [
  {
    id: 'dq-1',
    prompt:
      '1. Filtra por "Todos" los trimestres y observa la evolución de la región Sur (Canal Mayorista) entre Q2 y Q4. ¿Qué tendencia domina?',
    options: [
      { id: 'a', label: 'Creció en ventas gracias a los descuentos del 26 %.' },
      { id: 'b', label: 'Cayó en ingresos ($640 k → $390 k), desplomó su margen neto a ~6–7 % y deterioró su CSAT a 2,8.' },
      { id: 'c', label: 'Mantuvo estabilidad en margen y satisfacción respecto al resto del país.' },
    ],
    correctId: 'b',
    explanation:
      'Al aislar Sur o Mayorista en el dashboard, la línea temporal expone que el descuento agresivo no sostuvo el volumen y destruyó rentabilidad y experiencia.',
  },
  {
    id: 'dq-2',
    prompt:
      '2. Cambia los filtros a Canal "E-commerce". ¿Cómo evolucionaron los ingresos y la conversión digital entre Q1 y Q4?',
    options: [
      { id: 'a', label: 'Crecieron sostenidamente trimestre a trimestre manteniendo margen superior al 20 %.' },
      { id: 'b', label: 'Cayeron en Q3 por culpa del desempeño de Mayorista.' },
      { id: 'c', label: 'Tuvieron el peor CSAT de toda la compañía.' },
    ],
    correctId: 'a',
    explanation:
      'Tanto Centro como Cuyo en E-commerce muestran expansión continua de ingresos, conversión (de ~2,2 % a ~3,3 %) y margen sano (>20 %).',
  },
  {
    id: 'dq-3',
    prompt:
      '3. ¿Por qué el diseño de este dashboard ubica las tarjetas KPI arriba a la izquierda y las barras regionales ordenadas por valor?',
    options: [
      { id: 'a', label: 'Por estética simétrica sin impacto en la lectura.' },
      { id: 'b', label: 'Porque respeta la lectura en Z: primero el pulso global (KPIs), luego la tendencia y finalmente la comparación ordenada por región.' },
      { id: 'c', label: 'Porque Tableau prohíbe poner gráficos de líneas debajo de barras.' },
    ],
    correctId: 'b',
    explanation:
      'La jerarquía visual sigue el flujo de pensamiento ejecutivo: de lo general (KPIs) a lo temporal y al desglose regional accionable.',
  },
];

export const FINAL_CHALLENGE_DATA = [
  { segment: 'Norte · Retail Propio', revQ2: 420, revQ3: 452, discountPct: 6.4, marginPct: 24.3, csat: 4.5 },
  { segment: 'Centro · E-commerce', revQ2: 495, revQ3: 558, discountPct: 10.8, marginPct: 21.2, csat: 4.4 },
  { segment: 'Cuyo · E-commerce', revQ2: 215, revQ3: 244, discountPct: 9.8, marginPct: 21.4, csat: 4.4 },
  { segment: 'Sur · Distribuidores B2B', revQ2: 640, revQ3: 412, discountPct: 26.5, marginPct: 6.4, csat: 2.9 },
  { segment: 'Centro · Retail Propio', revQ2: 580, revQ3: 585, discountPct: 7.0, marginPct: 23.6, csat: 4.3 },
];

export const FINAL_CHALLENGE_STEPS: FinalChallengeStep[] = [
  {
    id: 'fc-1',
    stepNumber: 1,
    title: 'Identificar el hallazgo más importante',
    prompt:
      'La dirección está confundida porque las ventas digitales crecieron, pero el beneficio total cayó. Al analizar los datos de la tabla superior, ¿cuál es el hallazgo central?',
    options: [
      { id: 'a', label: 'Todos los canales bajaron su margen de forma pareja por inflación de costos.' },
      { id: 'b', label: 'El canal Sur · Distribuidores B2B perdió $228 k (-35,6 %) en ventas y cayó al 6,4 % de margen pese a otorgar descuentos del 26,5 %.' },
      { id: 'c', label: 'E-commerce tiene margen demasiado bajo y frena la rentabilidad.' },
    ],
    correctId: 'b',
    feedbackCorrect:
      'Hallazgo certero. Aislaste la anomalía exacta: mientras Retail y E-commerce crecen con márgenes >21 %, Sur B2B concentra la caída de ingresos, rentabilidad y CSAT.',
    feedbackIncorrect:
      'Observa las cifras de Sur · Distribuidores B2B frente a los demás segmentos: es el único con descuento récord (26,5 %) y margen desplomado (6,4 %).',
  },
  {
    id: 'fc-2',
    stepNumber: 2,
    title: 'Seleccionar el gráfico adecuado',
    prompt:
      'Debes presentar este hallazgo en Tableau ante el Comité Comercial en 5 minutos. ¿Qué visualización demuestra con mayor claridad la relación entre descuento excesivo y caída de margen sin distorsionar?',
    options: [
      { id: 'a', label: 'Gráfico circular (torta) con el porcentaje de ventas de los 5 segmentos.' },
      { id: 'b', label: 'Gráfico de dispersión (Descuento % vs. Margen %) con los 4 segmentos sanos en gris y Sur · B2B destacado en ámbar con anotación.' },
      { id: 'c', label: 'Tabla de barras 3D con eje Y comenzando en 20 %.' },
    ],
    correctId: 'b',
    feedbackCorrect:
      'Excelente selección. La dispersión prueba al instante la relación inversa entre descuento y margen, mientras el color focal dirige la atención al segmento crítico.',
    feedbackIncorrect:
      'Una torta no permite comparar márgenes ni relacionar dos variables cuantitativas, y truncar el eje en 20 % ocultaría precisamente el margen del 6,4 %.',
  },
  {
    id: 'fc-3',
    stepNumber: 3,
    title: 'Proponer una decisión empresarial',
    prompt:
      'Con la evidencia visual sobre la mesa, ¿qué decisión comercial propones aprobar en el comité?',
    options: [
      { id: 'a', label: 'Recortar la inversión en E-commerce Centro y Cuyo para ahorrar presupuesto.' },
      { id: 'b', label: 'Fijar un tope temporal de descuento del 12 % en Sur B2B, auditar sus demoras logísticas (CSAT 2,9) y sostener el impulso en E-commerce.' },
      { id: 'c', label: 'Aumentar aún más los descuentos en Sur al 35 % para recuperar volumen.' },
    ],
    correctId: 'b',
    feedbackCorrect:
      'Decisión sólida y basada en datos: corrige el problema raíz en Sur (política de descuentos y nivel de servicio) sin dañar los canales rentables en expansión.',
    feedbackIncorrect:
      'Frenar canales con >21 % de margen o profundizar descuentos que ya destruyen rentabilidad agravaría la pérdida neta.',
  },
];
