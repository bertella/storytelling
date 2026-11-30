import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  Gift,
  Mail,
  RotateCcw,
  User,
  X,
  XCircle,
} from 'lucide-react';
import { UserMode } from '../../types/lab';

const PDF_DOWNLOAD_URL = '/assets/aistudio/STORYTELLING_WITH_DATA-ESPA_OL_ada9ca6b.pdf';
const PDF_DOWNLOAD_FILENAME = 'Storytelling-with-Data-Espanol.pdf';
const PDF_ARCHIVE_NAME = 'STORYTELLING_WITH_DATA-ESPA_OL_ada9ca6b.pdf';
const APPS_SCRIPT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyvbXhw3azac4ywZIUSA4Pz0QW7xGCjkxgzX7aVyhg4iNfLqcK4P9YSuB3h2fXWQok/exec';
const LEAD_STORAGE_KEY = 'data_storytelling_lab_pdf_lead_v1';

interface QuizOption {
  id: string;
  label: string;
}

interface QuizQuestion {
  id: string;
  number: number;
  multiple?: boolean;
  prompt: string;
  options: QuizOption[];
  correctIds: string[];
  explanation: string;
}

interface ChallengesQuizSectionProps {
  mode: UserMode;
  answers: Record<string, string[]>;
  checked: Record<string, boolean>;
  onSelectAnswer: (questionId: string, selectedIds: string[], autoCheck: boolean) => void;
  onCheckQuestion: (questionId: string) => void;
  onResetQuiz: () => void;
  onBackToStart: () => void;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    prompt:
      '¿Cuál es la principal razón por la que la visualización de datos es crítica para la toma de decisiones en Business Analytics?',
    options: [
      { id: 'A', label: 'Permite detectar patrones y anomalías rápidamente' },
      { id: 'B', label: 'Hace que los datos sean más coloridos y atractivos' },
      { id: 'C', label: 'Reduce la cantidad de datos necesarios para el análisis' },
      { id: 'D', label: 'Automatiza la toma de decisiones sin intervención humana' },
    ],
    correctIds: ['A'],
    explanation:
      'La visualización efectiva permite a los usuarios identificar patrones, tendencias y anomalías en los datos de forma rápida y clara, facilitando decisiones informadas. No se trata solo de estética ni de reducir datos, sino de mejorar la comprensión y el análisis, como señala Few (2009).',
  },
  {
    id: 'q2',
    number: 2,
    prompt: '¿Qué tipo de gráfico es más adecuado para comparar proporciones entre categorías?',
    options: [
      { id: 'A', label: 'Gráfico de torta o donut' },
      { id: 'B', label: 'Gráfico de líneas' },
      { id: 'C', label: 'Gráfico de dispersión' },
    ],
    correctIds: ['A'],
    explanation:
      'Los gráficos de torta o donut permiten comparar proporciones relativas a un total, siendo útiles cuando se analizan participaciones porcentuales. Facilitan observar rápidamente qué categoría tiene mayor o menor peso. Aunque deben usarse con moderación, su función principal es mostrar partes de un conjunto. No son adecuados para series temporales ni relaciones entre variables. Su fortaleza aparece cuando se busca una visión de distribución simple y directa.',
  },
  {
    id: 'q3',
    number: 3,
    multiple: true,
    prompt:
      'Para sintetizar una tabla de ventas muy densa y facilitar su análisis, ¿cuáles de las siguientes técnicas son apropiadas?',
    options: [
      { id: 'A', label: 'Agregaciones para resumir datos por categorías relevantes' },
      { id: 'B', label: 'Pivot para reorganizar filas y columnas y facilitar comparaciones' },
      { id: 'C', label: 'Top-n para enfocarse en los productos con mayores ventas' },
      { id: 'D', label: 'Eliminar todas las filas con valores nulos sin análisis previo' },
      { id: 'E', label: 'Crear métricas clave que resuman el desempeño general' },
    ],
    correctIds: ['A', 'B', 'C', 'E'],
    explanation:
      'Las técnicas de agregación, pivot, top-n y creación de métricas clave son métodos efectivos para sintetizar tablas densas y facilitar la interpretación. Eliminar filas sin análisis puede perder información valiosa y no es una técnica de síntesis recomendada.',
  },
  {
    id: 'q4',
    number: 4,
    prompt:
      'En un escenario donde se desea mostrar la evolución mensual de las ventas totales de una empresa para detectar tendencias, ¿qué tipo de gráfico es el más adecuado?',
    options: [
      { id: 'A', label: 'Gráfico de líneas' },
      { id: 'B', label: 'Gráfico de barras apiladas' },
      { id: 'C', label: 'Gráfico de dispersión' },
      { id: 'D', label: 'Gráfico de pastel' },
    ],
    correctIds: ['A'],
    explanation:
      'El gráfico de líneas es ideal para mostrar tendencias a lo largo del tiempo, como la evolución mensual de ventas, ya que permite visualizar cambios y patrones fácilmente. Otros gráficos como barras apiladas o pastel no son tan efectivos para mostrar tendencias temporales.',
  },
  {
    id: 'q5',
    number: 5,
    prompt: '¿Cuál es un principio clave del diseño de dashboards orientados al negocio?',
    options: [
      { id: 'A', label: 'Incluir la mayor cantidad posible de gráficos' },
      { id: 'B', label: 'Priorizar claridad y alineación con decisiones específicas' },
      { id: 'C', label: 'Usar colores llamativos para captar atención' },
    ],
    correctIds: ['B'],
    explanation:
      'Un dashboard debe diseñarse para responder preguntas de negocio concretas. Esto implica seleccionar métricas relevantes, ordenar la información por importancia y evitar ruido visual. La claridad es esencial para que los usuarios obtengan insights rápidamente. El exceso de gráficos o colores puede dificultar la lectura. Un buen dashboard guía a la acción, facilitando decisiones operativas o estratégicas. Su diseño debe ser intencional y funcional.',
  },
  {
    id: 'q6',
    number: 6,
    prompt: '¿Qué papel cumple la selección de métricas en el diseño de un dashboard?',
    options: [
      { id: 'A', label: 'Tiene un impacto menor en la utilidad del tablero' },
      { id: 'B', label: 'Determina qué preguntas pueden responderse y cuáles no' },
      { id: 'C', label: 'Solo influye en la estética del dashboard' },
    ],
    correctIds: ['B'],
    explanation:
      'La elección de métricas define el alcance del análisis, ya que determina qué información se presenta y qué decisiones puede soportar el dashboard. Métricas irrelevantes generan confusión y dificultan la interpretación. Por el contrario, métricas bien seleccionadas alinean el tablero con objetivos estratégicos. La pertinencia es clave para evitar sobrecargas de información. También influye en la claridad del mensaje analítico y en la utilidad del dashboard para los usuarios finales.',
  },
  {
    id: 'q7',
    number: 7,
    prompt: '¿Cuál es el primer paso en un pipeline predictivo típico?',
    options: [
      { id: 'A', label: 'Entrenamiento del modelo' },
      { id: 'B', label: 'Recolección y preparación inicial de datos' },
      { id: 'C', label: 'Implementación en producción' },
    ],
    correctIds: ['B'],
    explanation:
      'El pipeline predictivo comienza con la recolección y preparación de datos, ya que estos determinan la calidad del modelo. Esta etapa incluye limpieza, integración y transformación. Sin datos consistentes, el modelo generará resultados poco confiables. Es una fase crítica que requiere entendimiento profundo del contexto del negocio. Además, influye en la selección de variables y algoritmos. Un buen inicio asegura bases sólidas para el análisis predictivo posterior.',
  },
  {
    id: 'q8',
    number: 8,
    prompt: '¿Cuál es el propósito del entrenamiento de un modelo predictivo?',
    options: [
      { id: 'A', label: 'Ajustar parámetros del modelo utilizando datos históricos' },
      { id: 'B', label: 'Validar el rendimiento del modelo en producción' },
      { id: 'C', label: 'Crear visualizaciones para comunicar resultados' },
    ],
    correctIds: ['A'],
    explanation:
      'El entrenamiento busca ajustar los parámetros del modelo utilizando datos históricos etiquetados o disponibles. Esto permite que el modelo aprenda patrones y relaciones entre variables. Es como mostrarle muchos ejemplos ya resueltos para que encuentre patrones; recién en la etapa siguiente, la evaluación, se lo prueba con datos que no vio. Es un paso fundamental para obtener predicciones confiables. Sin un entrenamiento adecuado, el modelo puede sobreajustarse o subajustarse. Su calidad impacta directamente en decisiones basadas en IA o analítica avanzada.',
  },
  {
    id: 'q9',
    number: 9,
    prompt: '¿Por qué es importante validar un modelo predictivo antes de usarlo en el negocio?',
    options: [
      { id: 'A', label: 'Para asegurar que el modelo solo funcione en los datos de entrenamiento' },
      { id: 'B', label: 'Para verificar su capacidad de generalizar a nuevos datos' },
      { id: 'C', label: 'Para hacer más atractivo el diseño del dashboard' },
    ],
    correctIds: ['B'],
    explanation:
      'La validación permite evaluar si el modelo mantiene buen desempeño cuando se enfrenta a datos que no ha visto antes. Esto asegura su capacidad de generalización, crucial para aplicaciones reales. Evita problemas como el sobreajuste, donde el modelo se ajusta demasiado a los datos históricos. Validar también ayuda a seleccionar el mejor algoritmo. Sin esta etapa, el modelo podría fallar en situaciones reales. Es un paso esencial para la confiabilidad del análisis predictivo.',
  },
  {
    id: 'q10',
    number: 10,
    prompt: '¿Qué tipo de gráfico es más adecuado para analizar la relación entre dos variables numéricas?',
    options: [
      { id: 'A', label: 'Gráfico de dispersión' },
      { id: 'B', label: 'Gráfico de barras' },
      { id: 'C', label: 'Gráfico de áreas' },
    ],
    correctIds: ['A'],
    explanation:
      'El gráfico de dispersión muestra puntos que representan pares de valores y permite identificar relaciones entre dos variables numéricas. Se utiliza para analizar correlaciones, tendencias y agrupamientos. Es particularmente útil en análisis exploratorio y predictivo. Las barras o áreas no permiten este nivel de detalle. Además, ayuda a detectar outliers que pueden influir en modelos predictivos. Es una herramienta clave en el análisis estadístico aplicado a negocios.',
  },
];

function isQuestionCorrect(q: QuizQuestion, selected: string[] = []): boolean {
  if (selected.length !== q.correctIds.length) return false;
  const sortedSel = [...selected].sort();
  const sortedCor = [...q.correctIds].sort();
  return sortedSel.every((v, idx) => v === sortedCor[idx]);
}

export const ChallengesQuizSection: React.FC<ChallengesQuizSectionProps> = ({
  mode,
  answers,
  checked,
  onSelectAnswer,
  onCheckQuestion,
  onResetQuiz,
  onBackToStart,
}) => {
  const [instructorPreview, setInstructorPreview] = useState<boolean>(mode === 'teacher');
  const showSolutions = mode === 'teacher' || instructorPreview;

  const answeredCount = QUIZ_QUESTIONS.filter((q) => checked[q.id]).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => checked[q.id] && isQuestionCorrect(q, answers[q.id]),
  ).length;
  const allCorrect = correctCount === QUIZ_QUESTIONS.length;

  const [isRewardModalOpen, setIsRewardModalOpen] = useState<boolean>(false);
  const [leadName, setLeadName] = useState<string>(() => {
    try {
      const raw = window.localStorage.getItem(LEAD_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { name?: string };
        return typeof parsed.name === 'string' ? parsed.name : '';
      }
    } catch {
      // Ignore storage errors
    }
    return '';
  });
  const [leadEmail, setLeadEmail] = useState<string>(() => {
    try {
      const raw = window.localStorage.getItem(LEAD_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { email?: string };
        return typeof parsed.email === 'string' ? parsed.email : '';
      }
    } catch {
      // Ignore storage errors
    }
    return '';
  });
  const [leadSubmitted, setLeadSubmitted] = useState<boolean>(() => {
    try {
      const raw = window.localStorage.getItem(LEAD_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { name?: string; email?: string };
        return Boolean(parsed.name && parsed.email);
      }
    } catch {
      // Ignore storage errors
    }
    return false;
  });
  const [formError, setFormError] = useState<string | null>(null);

  const prevCorrectCountRef = useRef<number>(correctCount);

  useEffect(() => {
    if (prevCorrectCountRef.current < QUIZ_QUESTIONS.length && allCorrect) {
      setIsRewardModalOpen(true);
    }
    prevCorrectCountRef.current = correctCount;
  }, [allCorrect, correctCount]);

  useEffect(() => {
    if (!isRewardModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsRewardModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRewardModalOpen]);

  const logPdfDownloadToSheets = (nombre: string, email: string) => {
    const cleanName = nombre.trim() || 'Anónimo';
    const cleanEmail = email.trim();
    try {
      void fetch(APPS_SCRIPT_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          nombre: cleanName,
          email: cleanEmail,
          NOMBRE: cleanName,
          EMAIL: cleanEmail,
          archivo: PDF_ARCHIVE_NAME,
        }),
      }).catch(() => {
        // Ignorar errores de red para no afectar la descarga del PDF
      });
    } catch {
      // Ignorar errores sincrónicos para no bloquear la descarga del PDF
    }
  };

  const triggerPdfDownload = () => {
    const link = document.createElement('a');
    link.href = PDF_DOWNLOAD_URL;
    link.download = PDF_DOWNLOAD_FILENAME;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleLeadSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = leadName.trim();
    const trimmedEmail = leadEmail.trim();

    if (trimmedName.length < 2) {
      setFormError('Por favor ingresa tu nombre completo (mínimo 2 caracteres).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    setFormError(null);
    setLeadName(trimmedName);
    setLeadEmail(trimmedEmail);
    setLeadSubmitted(true);

    try {
      window.localStorage.setItem(
        LEAD_STORAGE_KEY,
        JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          unlockedAt: new Date().toISOString(),
        }),
      );
    } catch {
      // Ignore storage errors
    }

    logPdfDownloadToSheets(trimmedName, trimmedEmail);
    triggerPdfDownload();
  };

  const handleToggleOption = (q: QuizQuestion, optionId: string) => {
    const current = answers[q.id] ?? [];
    if (q.multiple) {
      const next = current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : [...current, optionId];
      onSelectAnswer(q.id, next, false);
    } else {
      onSelectAnswer(q.id, [optionId], true);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
              Desafíos · Evaluación práctica · 10 preguntas
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Quiz: Fundamentos de Visualización y Análisis Predictivo - Parte I
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              Evaluación práctica para seleccionar y justificar el gráfico adecuado en escenarios
              empresariales, reforzando la importancia de la visualización, introduciendo conceptos
              de workbook y cálculos en Tableau, y síntesis de tablas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={showSolutions}
              onClick={() => setInstructorPreview((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition ${
                showSolutions
                  ? 'border-blue-700 bg-blue-50 text-blue-800'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Vista de Instructor</span>
            </button>

            <button
              type="button"
              onClick={onResetQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap transition hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reiniciar quiz</span>
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs leading-relaxed text-slate-700">
          <p>
            Este quiz práctico evalúa tu capacidad para seleccionar y justificar el gráfico más
            adecuado en contextos reales de análisis de datos empresariales. Lee cada pregunta con
            atención y elige la(s) opción(es) que mejor respondan según los conceptos aprendidos
            sobre visualización, uso de gráficos y síntesis de datos en tablas.
          </p>
          <p className="text-slate-600">
            Recuerda que la visualización efectiva facilita la comprensión y la toma de decisiones y
            las herramientas de data visualization son clave para presentar datos claros y
            accionables. ¡Mucho éxito!
          </p>
        </div>

        {/* Clean Progress Summary */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-xs">
          <div className="flex flex-wrap items-center gap-4 text-slate-600">
            <span>
              Total: <strong className="font-mono text-slate-900 tabular-nums">10 preguntas</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Respondidas:{' '}
              <strong className="font-mono text-slate-900 tabular-nums">
                {answeredCount} / 10
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Correctas:{' '}
              <strong className="font-mono text-emerald-700 tabular-nums">
                {correctCount} / 10
              </strong>
            </span>
          </div>

          <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-blue-700 transition-all duration-200"
              style={{ width: `${(answeredCount / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        {allCorrect && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3">
            <div className="flex items-center gap-2.5 text-xs text-emerald-900">
              <Gift className="h-4 w-4 shrink-0 text-emerald-700" />
              <span>
                <strong>¡10 de 10 correctas!</strong> Desbloqueaste el libro{' '}
                <em>Storytelling with Data</em> en español (PDF).
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsRewardModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Descargar PDF</span>
            </button>
          </div>
        )}
      </section>

      {/* Questions List */}
      <div className="space-y-5">
        {QUIZ_QUESTIONS.map((q) => {
          const selected = answers[q.id] ?? [];
          const isEvaluated = Boolean(checked[q.id]);
          const isCorrect = isEvaluated && isQuestionCorrect(q, selected);

          return (
            <article
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-bold text-blue-700 uppercase">
                    Pregunta {q.number}
                  </span>
                  {q.multiple && (
                    <>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-600 uppercase">
                        Selección múltiple
                      </span>
                    </>
                  )}
                </div>

                {isEvaluated && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Respuesta correcta</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        <span>Revisa tu selección</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <h2 className="font-display text-base font-bold text-slate-900">{q.prompt}</h2>

              <div className="space-y-2">
                {q.options.map((opt) => {
                  const isSelected = selected.includes(opt.id);
                  const isOptionRight = q.correctIds.includes(opt.id);

                  let rowClass =
                    'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50';

                  if (showSolutions) {
                    if (isOptionRight) {
                      rowClass = 'border-emerald-600 bg-emerald-50/70 text-emerald-950';
                    } else if (isSelected && !isOptionRight) {
                      rowClass = 'border-rose-500 bg-rose-50/70 text-rose-950';
                    }
                  } else if (isEvaluated) {
                    if (isSelected && isOptionRight) {
                      rowClass = 'border-emerald-600 bg-emerald-50/70 text-emerald-950';
                    } else if (isSelected && !isOptionRight) {
                      rowClass = 'border-rose-500 bg-rose-50/70 text-rose-950';
                    } else if (!isCorrect && isOptionRight) {
                      rowClass = 'border-emerald-300 bg-emerald-50/30 text-slate-900';
                    }
                  } else if (isSelected) {
                    rowClass = 'border-blue-700 bg-blue-50/70 text-slate-900';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleToggleOption(q, opt.id)}
                      className={`flex w-full items-start justify-between gap-3 rounded-lg border p-3.5 text-left text-xs sm:text-sm transition ${rowClass}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 font-mono text-xs font-bold text-slate-600">
                          {opt.id}.
                        </span>
                        <span className="leading-snug font-medium">{opt.label}</span>
                      </div>

                      {q.multiple && (
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                            isSelected
                              ? 'border-blue-700 bg-blue-700 text-white'
                              : 'border-slate-300 bg-white text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {q.multiple && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-slate-600">
                    Selecciona todas las opciones que correspondan y luego comprueba tu respuesta.
                  </p>
                  <button
                    type="button"
                    disabled={selected.length === 0}
                    onClick={() => onCheckQuestion(q.id)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    Comprobar selección
                  </button>
                </div>
              )}

              {(isEvaluated || showSolutions) && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1">
                  <p className="font-mono text-[11px] font-bold text-blue-800 uppercase">
                    Explicación
                  </p>
                  <p className="text-xs leading-relaxed text-slate-700">{q.explanation}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <p className="text-xs text-slate-600">
          Resultado acumulado:{' '}
          <strong className="font-mono text-slate-900 tabular-nums">
            {correctCount} de 10 correctas
          </strong>
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {allCorrect && (
            <button
              type="button"
              onClick={() => setIsRewardModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              <Gift className="h-4 w-4" />
              <span>Abrir regalo: PDF Storytelling with Data</span>
            </button>
          )}

          <button
            type="button"
            onClick={onBackToStart}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <span>Volver al Inicio e Historia</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Surprise Reward Modal on 10/10 Correct */}
      {isRewardModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-reward-modal-title"
          onClick={() => setIsRewardModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="border-b border-slate-200 bg-slate-900 px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                    <Gift className="h-3.5 w-3.5" />
                    <span>Sorpresa por puntaje perfecto · 10/10</span>
                  </p>
                  <h2
                    id="pdf-reward-modal-title"
                    className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                  >
                    ¡Felicitaciones! Desbloqueaste un libro de regalo
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setIsRewardModalOpen(false)}
                  aria-label="Cerrar ventana"
                  className="rounded-lg p-1.5 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">
                    Storytelling with Data (Edición en Español · PDF)
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Completaste todas las preguntas del cuestionario de manera correcta. Deja tu
                    nombre y correo electrónico para descargar el material de referencia completo.
                  </p>
                </div>
              </div>

              {!leadSubmitted ? (
                <form onSubmit={handleLeadSubmit} noValidate className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="reward-lead-name"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Nombre y apellido
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input
                        id="reward-lead-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={leadName}
                        onChange={(e) => {
                          setLeadName(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="Ej. María González"
                        className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="reward-lead-email"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Correo electrónico
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input
                        id="reward-lead-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={leadEmail}
                        onChange={(e) => {
                          setLeadEmail(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="tu.nombre@empresa.com"
                        className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setIsRewardModalOpen(false)}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Ahora no
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800"
                    >
                      <Download className="h-4 w-4" />
                      <span>Desbloquear y descargar PDF</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                      <span>¡Descarga habilitada para {leadName}!</span>
                    </div>
                    <p className="text-xs leading-relaxed text-emerald-800">
                      Tu archivo ya está disponible. Si la descarga automática no comenzó, usa el
                      botón de abajo para abrir o guardar el PDF.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setLeadSubmitted(false)}
                      className="text-xs font-medium text-slate-500 underline underline-offset-2 hover:text-slate-800"
                    >
                      Cambiar nombre o email
                    </button>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setIsRewardModalOpen(false)}
                        className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        Cerrar
                      </button>
                      <a
                        href={PDF_DOWNLOAD_URL}
                        download={PDF_DOWNLOAD_FILENAME}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => logPdfDownloadToSheets(leadName, leadEmail)}
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
                      >
                        <Download className="h-4 w-4" />
                        <span>Descargar Storytelling With Data (PDF)</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
