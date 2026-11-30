import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, FileSpreadsheet, RotateCcw } from 'lucide-react';
import { LAB_DATASETS } from '../../data/curriculum';
import { LabDatasetId, UserMode } from '../../types/lab';

interface VisualizationLabSectionProps {
  mode: UserMode;
}

type ChartType = 'bar-horizontal' | 'bar-vertical' | 'line' | 'table';
type ColorMode = 'intentional' | 'rainbow';
type HighlightTarget = 'alert' | 'max' | 'none';

const RAINBOW = ['#EF4444', '#F59E0B', '#10B981', '#06B6D4', '#6366F1', '#EC4899', '#84CC16', '#F97316'];

export const VisualizationLabSection: React.FC<VisualizationLabSectionProps> = ({ mode }) => {
  const [datasetId, setDatasetId] = useState<LabDatasetId>('sales-channels');
  const dataset = useMemo(
    () => LAB_DATASETS.find((d) => d.id === datasetId) ?? LAB_DATASETS[0],
    [datasetId],
  );

  const [chartType, setChartType] = useState<ChartType>('bar-horizontal');
  const [colorMode, setColorMode] = useState<ColorMode>('intentional');
  const [highlightTarget, setHighlightTarget] = useState<HighlightTarget>('alert');
  const [zeroBaseline, setZeroBaseline] = useState<boolean>(true);
  const [comparePeriods, setComparePeriods] = useState<boolean>(false);
  const [showDirectLabels, setShowDirectLabels] = useState<boolean>(true);
  const [showGridNoise, setShowGridNoise] = useState<boolean>(false);
  const [showAnnotation, setShowAnnotation] = useState<boolean>(true);
  const [customTitle, setCustomTitle] = useState<string>(dataset.defaultTitleGood);
  const [annotationText, setAnnotationText] = useState<string>(dataset.defaultAnnotation);

  const handleSelectDataset = (id: LabDatasetId) => {
    const next = LAB_DATASETS.find((d) => d.id === id) ?? LAB_DATASETS[0];
    setDatasetId(id);
    setCustomTitle(next.defaultTitleGood);
    setAnnotationText(next.defaultAnnotation);
    if (id === 'ecommerce-conversion') {
      setChartType('line');
    } else {
      setChartType('bar-horizontal');
    }
  };

  const applyBestPractices = () => {
    setColorMode('intentional');
    setHighlightTarget('alert');
    setZeroBaseline(true);
    setShowDirectLabels(true);
    setShowGridNoise(false);
    setShowAnnotation(true);
    setCustomTitle(dataset.defaultTitleGood);
    setAnnotationText(dataset.defaultAnnotation);
  };

  const applyBadDefaults = () => {
    setChartType('bar-vertical');
    setColorMode('rainbow');
    setHighlightTarget('none');
    setZeroBaseline(false);
    setShowDirectLabels(false);
    setShowGridNoise(true);
    setShowAnnotation(false);
    setCustomTitle(dataset.defaultTitleBad);
  };

  const maxVal = useMemo(() => {
    const vals = dataset.points.flatMap((p) =>
      comparePeriods ? [p.currentValue, p.previousValue] : [p.currentValue],
    );
    return Math.max(...vals);
  }, [dataset, comparePeriods]);

  const minVal = useMemo(() => {
    const vals = dataset.points.flatMap((p) =>
      comparePeriods ? [p.currentValue, p.previousValue] : [p.currentValue],
    );
    return Math.min(...vals);
  }, [dataset, comparePeriods]);

  const baseline = zeroBaseline ? 0 : Math.max(0, Math.floor(minVal * 0.85));
  const scaleSpan = Math.max(1, maxVal * 1.15 - baseline);

  const maxCategory = useMemo(() => {
    return dataset.points.reduce((best, p) => (p.currentValue > best.currentValue ? p : best), dataset.points[0])
      .category;
  }, [dataset]);

  const diagnostics = useMemo(() => {
    const issues: string[] = [];
    const strengths: string[] = [];

    if (!zeroBaseline && (chartType === 'bar-horizontal' || chartType === 'bar-vertical')) {
      issues.push('Eje truncado en barras: exagera visualmente las diferencias entre categorías.');
    } else if (chartType === 'bar-horizontal' || chartType === 'bar-vertical') {
      strengths.push('Línea base en cero: las longitudes representan proporciones reales.');
    }

    if (colorMode === 'rainbow') {
      issues.push('Paleta multicolor: todos los elementos compiten por atención.');
    } else {
      strengths.push('Base gris + color focal: dirige la mirada hacia el hallazgo clave.');
    }

    if (showGridNoise) {
      issues.push('Grilla pesada y bordes activos: añaden ruido cognitivo innecesario.');
    } else {
      strengths.push('Lienzo limpio: alta relación señal-ruido.');
    }

    if (customTitle.trim() === dataset.defaultTitleBad.trim()) {
      issues.push('Título meramente descriptivo: aún no comunica la conclusión.');
    } else if (customTitle.trim().length > 12) {
      strengths.push('Título de acción: resume el insight directamente arriba del gráfico.');
    }

    return { issues, strengths };
  }, [zeroBaseline, chartType, colorMode, showGridNoise, customTitle, dataset]);

  return (
    <div className="space-y-6">
      {/* Header & Quick Preset Buttons */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
            03 · Laboratorio de visualización interactivo
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Experimenta cómo cada decisión de diseño cambia la lectura del negocio
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={applyBadDefaults}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Simular gráfico defectuoso
          </button>
          <button
            type="button"
            onClick={applyBestPractices}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Aplicar buenas prácticas
          </button>
        </div>
      </div>

      {/* Dataset Tabs */}
      <div className="flex flex-wrap gap-2">
        {LAB_DATASETS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => handleSelectDataset(d.id)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
              datasetId === d.id
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      {/* Main Split Workbench: 65% Chart Stage | 35% Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT STAGE: LARGE INTERACTIVE CHART */}
        <div className="space-y-4 lg:col-span-8">
          <div
            className={`rounded-xl p-6 transition-all ${
              showGridNoise
                ? 'border-2 border-slate-800 bg-slate-100'
                : 'border border-slate-200 bg-white'
            }`}
          >
            {/* Dynamic Title & Subtitle */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {customTitle || dataset.defaultTitleBad}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {dataset.subtitle}
                  {comparePeriods ? ' · Comparativa período actual vs. anterior' : ''}
                  {!zeroBaseline && chartType !== 'table' ? ' · Eje truncado' : ''}
                </p>
              </div>
              {comparePeriods && chartType !== 'table' && (
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-xs bg-blue-700" /> Actual
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-xs bg-slate-300" /> Anterior
                  </span>
                </div>
              )}
            </div>

            {/* Chart Renderer */}
            <div className="mt-6">
              {chartType === 'table' && (
                <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                  <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2 text-xs text-emerald-800">
                    <FileSpreadsheet className="h-4 w-4" />
                    <span className="font-semibold">
                      Estructura tabular origen (Google Sheets): {dataset.sheetsColumns.join(' | ')}
                    </span>
                  </div>
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                      <tr>
                        <th className="px-4 py-2.5">Segmento / Período</th>
                        <th className="px-4 py-2.5 text-right">Actual</th>
                        {comparePeriods && <th className="px-4 py-2.5 text-right">Anterior</th>}
                        <th className="px-4 py-2.5 text-right">Diferencia</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 tabular-nums">
                      {dataset.points.map((pt) => {
                        const diff = pt.currentValue - pt.previousValue;
                        const isFocused =
                          (highlightTarget === 'alert' && pt.isAlert) ||
                          (highlightTarget === 'max' && pt.category === maxCategory);
                        return (
                          <tr key={pt.category} className={isFocused ? 'bg-amber-50/70' : ''}>
                            <td className="px-4 py-2.5 font-medium text-slate-900">
                              {pt.category}
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900">
                              {pt.unit === '$' ? `$${pt.currentValue}` : `${pt.currentValue} %`}
                            </td>
                            {comparePeriods && (
                              <td className="px-4 py-2.5 text-right font-mono text-slate-600">
                                {pt.unit === '$' ? `$${pt.previousValue}` : `${pt.previousValue} %`}
                              </td>
                            )}
                            <td className="px-4 py-2.5 text-right font-mono text-slate-700">
                              {diff >= 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {chartType === 'bar-horizontal' && (
                <div className="space-y-3">
                  {dataset.points.map((pt, idx) => {
                    const isAlert = Boolean(pt.isAlert);
                    const isFocused =
                      (highlightTarget === 'alert' && isAlert) ||
                      (highlightTarget === 'max' && pt.category === maxCategory);
                    const widthPct = Math.max(
                      4,
                      ((pt.currentValue - baseline) / scaleSpan) * 100,
                    );
                    const prevWidthPct = Math.max(
                      4,
                      ((pt.previousValue - baseline) / scaleSpan) * 100,
                    );
                    const barColor =
                      colorMode === 'rainbow'
                        ? RAINBOW[idx % RAINBOW.length]
                        : isFocused
                          ? highlightTarget === 'alert'
                            ? '#D97706'
                            : '#1D4ED8'
                          : '#94A3B8';

                    return (
                      <div key={pt.category} className="grid grid-cols-12 items-center gap-3">
                        <span
                          className={`col-span-4 text-right text-xs sm:text-sm ${
                            isFocused ? 'font-bold text-slate-900' : 'text-slate-700'
                          }`}
                        >
                          {pt.category}
                        </span>
                        <div className="col-span-6 space-y-1">
                          <div
                            className={`h-7 rounded-sm ${
                              showGridNoise ? 'border border-slate-500 bg-slate-200' : 'bg-slate-100'
                            }`}
                          >
                            <div
                              className="h-full rounded-sm transition-all duration-300"
                              style={{ width: `${Math.min(100, widthPct)}%`, backgroundColor: barColor }}
                            />
                          </div>
                          {comparePeriods && (
                            <div className="h-2.5 rounded-sm bg-slate-100">
                              <div
                                className="h-full rounded-sm bg-slate-300 transition-all duration-300"
                                style={{ width: `${Math.min(100, prevWidthPct)}%` }}
                              />
                            </div>
                          )}
                        </div>
                        <span className="col-span-2 font-mono text-xs font-bold text-slate-900 tabular-nums">
                          {showDirectLabels
                            ? pt.unit === '$'
                              ? `$${pt.currentValue}`
                              : `${pt.currentValue} %`
                            : ''}
                        </span>
                      </div>
                    );
                  })}
                  <div className="grid grid-cols-12 pt-1 text-[11px] font-mono text-slate-500">
                    <div className="col-span-4" />
                    <div className="col-span-6 flex justify-between">
                      <span>Base: {dataset.unitLabel === '$' ? `$${baseline}` : `${baseline}%`}</span>
                      <span>
                        Máx: {dataset.unitLabel === '$' ? `$${Math.ceil(maxVal * 1.15)}` : `${(maxVal * 1.15).toFixed(1)}%`}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {chartType === 'bar-vertical' && (
                <svg viewBox="0 0 600 250" className="w-full overflow-visible">
                  {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                    const y = 195 - ratio * 155;
                    const val = baseline + ratio * scaleSpan;
                    if (!showGridNoise && ratio > 0 && ratio < 1) return null;
                    return (
                      <g key={ratio}>
                        <line
                          x1="54"
                          y1={y}
                          x2="580"
                          y2={y}
                          stroke={showGridNoise ? '#475569' : '#CBD5E1'}
                          strokeWidth={showGridNoise ? 1.2 : 1}
                        />
                        <text
                          x="46"
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-500 font-mono text-[11px]"
                        >
                          {dataset.unitLabel === '$' ? `$${Math.round(val)}` : `${val.toFixed(1)}%`}
                        </text>
                      </g>
                    );
                  })}

                  {dataset.points.map((pt, idx) => {
                    const step = 510 / dataset.points.length;
                    const x = 68 + idx * step;
                    const barW = Math.min(36, step * 0.45);
                    const h = Math.max(4, ((pt.currentValue - baseline) / scaleSpan) * 155);
                    const hPrev = Math.max(4, ((pt.previousValue - baseline) / scaleSpan) * 155);
                    const isFocused =
                      (highlightTarget === 'alert' && pt.isAlert) ||
                      (highlightTarget === 'max' && pt.category === maxCategory);
                    const fill =
                      colorMode === 'rainbow'
                        ? RAINBOW[idx % RAINBOW.length]
                        : isFocused
                          ? highlightTarget === 'alert'
                            ? '#D97706'
                            : '#1D4ED8'
                          : '#94A3B8';

                    return (
                      <g key={pt.category}>
                        {comparePeriods && (
                          <rect
                            x={x + barW + 3}
                            y={195 - hPrev}
                            width={barW * 0.75}
                            height={hPrev}
                            rx="2"
                            fill="#CBD5E1"
                          />
                        )}
                        <rect
                          x={x}
                          y={195 - h}
                          width={barW}
                          height={h}
                          rx={showGridNoise ? 0 : 3}
                          fill={fill}
                          stroke={showGridNoise ? '#0F172A' : 'none'}
                        />
                        {showDirectLabels && (
                          <text
                            x={x + barW / 2}
                            y={188 - h}
                            textAnchor="middle"
                            className="fill-slate-800 font-mono text-[11px] font-bold"
                          >
                            {pt.unit === '$' ? `$${pt.currentValue}` : `${pt.currentValue}%`}
                          </text>
                        )}
                        <text
                          x={x + barW / 2}
                          y="214"
                          textAnchor={showGridNoise ? 'end' : 'middle'}
                          transform={
                            showGridNoise ? `rotate(-25 ${x + barW / 2} 214)` : undefined
                          }
                          className="fill-slate-700 text-[10px] font-medium"
                        >
                          {pt.category.split('·')[0].trim()}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}

              {chartType === 'line' && (
                <svg viewBox="0 0 600 240" className="w-full overflow-visible">
                  {[0, 0.5, 1].map((ratio) => {
                    const y = 190 - ratio * 150;
                    const val = baseline + ratio * scaleSpan;
                    return (
                      <g key={ratio}>
                        <line
                          x1="54"
                          y1={y}
                          x2="575"
                          y2={y}
                          stroke={showGridNoise ? '#475569' : '#E2E8F0'}
                          strokeDasharray={ratio === 0 ? undefined : '3 3'}
                        />
                        <text
                          x="46"
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-500 font-mono text-[11px]"
                        >
                          {dataset.unitLabel === '$' ? `$${Math.round(val)}` : `${val.toFixed(1)}%`}
                        </text>
                      </g>
                    );
                  })}

                  {comparePeriods && (
                    <polyline
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="2.2"
                      strokeDasharray="5 4"
                      points={dataset.points
                        .map((pt, idx) => {
                          const x = 80 + idx * (470 / Math.max(1, dataset.points.length - 1));
                          const y = 190 - ((pt.previousValue - baseline) / scaleSpan) * 150;
                          return `${x},${y}`;
                        })
                        .join(' ')}
                    />
                  )}

                  <polyline
                    fill="none"
                    stroke={colorMode === 'rainbow' ? '#EC4899' : '#1D4ED8'}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={dataset.points
                      .map((pt, idx) => {
                        const x = 80 + idx * (470 / Math.max(1, dataset.points.length - 1));
                        const y = 190 - ((pt.currentValue - baseline) / scaleSpan) * 150;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />

                  {dataset.points.map((pt, idx) => {
                    const x = 80 + idx * (470 / Math.max(1, dataset.points.length - 1));
                    const y = 190 - ((pt.currentValue - baseline) / scaleSpan) * 150;
                    const isFocused =
                      (highlightTarget === 'alert' && pt.isAlert) ||
                      (highlightTarget === 'max' && pt.category === maxCategory);
                    const dotColor =
                      colorMode === 'rainbow'
                        ? RAINBOW[idx % RAINBOW.length]
                        : isFocused
                          ? '#D97706'
                          : '#1D4ED8';
                    return (
                      <g key={pt.category}>
                        <circle
                          cx={x}
                          cy={y}
                          r={isFocused ? 7 : 4.5}
                          fill={dotColor}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        {showDirectLabels && (
                          <text
                            x={x}
                            y={y - 12}
                            textAnchor="middle"
                            className={`font-mono text-[11px] font-bold ${
                              isFocused ? 'fill-amber-700' : 'fill-slate-700'
                            }`}
                          >
                            {pt.unit === '$' ? `$${pt.currentValue}` : `${pt.currentValue}%`}
                          </text>
                        )}
                        <text
                          x={x}
                          y="214"
                          textAnchor="middle"
                          className="fill-slate-600 text-[10px] font-medium"
                        >
                          {pt.category.split('·')[0].trim()}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>

            {/* Direct Annotation Callout */}
            {showAnnotation && annotationText.trim().length > 0 && (
              <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-950">
                <strong>Anotación en gráfico: </strong>
                {annotationText}
              </div>
            )}
          </div>

          {/* Live Pedagogical Feedback Strip */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
            <p className="text-xs font-bold text-slate-900 uppercase">
              Impacto de tus decisiones actuales en la interpretación
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {diagnostics.issues.map((iss, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50/70 px-3 py-2 text-xs text-rose-900"
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-700" />
                  <span>{iss}</span>
                </div>
              ))}
              {diagnostics.strengths.map((str, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 rounded-md border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                  <span>{str}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT INSPECTOR: LIVE CONTROLS */}
        <aside className="rounded-xl border border-slate-200 bg-white p-5 space-y-5 lg:col-span-4">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Controles de diseño visual
            </h3>
            <p className="text-xs text-slate-500">
              Modifica los parámetros y observa cómo cambia el gráfico al instante.
            </p>
          </div>

          {/* Chart Type */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase">
              Tipo de visualización
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'bar-horizontal', label: 'Barras horiz.' },
                { id: 'bar-vertical', label: 'Barras vert.' },
                { id: 'line', label: 'Líneas' },
                { id: 'table', label: 'Tabla Sheets' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setChartType(t.id as ChartType)}
                  className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                    chartType === t.id
                      ? 'border-blue-700 bg-blue-50 text-blue-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Color Palette */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase">
              Uso del color
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setColorMode('intentional')}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                  colorMode === 'intentional'
                    ? 'border-blue-700 bg-blue-50 text-blue-800'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                Gris + foco
              </button>
              <button
                type="button"
                onClick={() => setColorMode('rainbow')}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                  colorMode === 'rainbow'
                    ? 'border-rose-400 bg-rose-50 text-rose-800'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                Arcoíris
              </button>
            </div>
          </div>

          {/* Highlight Value */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase">
              Destacar valor relevante
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'alert', label: 'Anomalía' },
                { id: 'max', label: 'Máximo' },
                { id: 'none', label: 'Ninguno' },
              ].map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setHighlightTarget(h.id as HighlightTarget)}
                  className={`rounded-md border px-2 py-1.5 text-xs font-semibold transition ${
                    highlightTarget === h.id
                      ? 'border-amber-600 bg-amber-50 text-amber-900'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs">
            <label className="flex items-center justify-between gap-2">
              <span className="font-medium text-slate-800">Línea base en cero (0)</span>
              <input
                type="checkbox"
                checked={zeroBaseline}
                onChange={(e) => setZeroBaseline(e.target.checked)}
                className="h-4 w-4 accent-blue-700"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="font-medium text-slate-800">Comparar con período anterior</span>
              <input
                type="checkbox"
                checked={comparePeriods}
                onChange={(e) => setComparePeriods(e.target.checked)}
                className="h-4 w-4 accent-blue-700"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="font-medium text-slate-800">Mostrar etiquetas directas</span>
              <input
                type="checkbox"
                checked={showDirectLabels}
                onChange={(e) => setShowDirectLabels(e.target.checked)}
                className="h-4 w-4 accent-blue-700"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="font-medium text-slate-800">Agregar grilla pesada / bordes</span>
              <input
                type="checkbox"
                checked={showGridNoise}
                onChange={(e) => setShowGridNoise(e.target.checked)}
                className="h-4 w-4 accent-rose-600"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="font-medium text-slate-800">Mostrar anotación directa</span>
              <input
                type="checkbox"
                checked={showAnnotation}
                onChange={(e) => setShowAnnotation(e.target.checked)}
                className="h-4 w-4 accent-blue-700"
              />
            </label>
          </div>

          {/* Editable Title & Annotation */}
          <div className="space-y-3 border-t border-slate-100 pt-4">
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="lab-title-input"
                  className="text-xs font-bold text-slate-700 uppercase"
                >
                  Título del gráfico
                </label>
                <button
                  type="button"
                  onClick={() => setCustomTitle(dataset.defaultTitleBad)}
                  className="text-[11px] font-medium text-blue-700 hover:underline"
                >
                  Ver genérico
                </button>
              </div>
              <input
                id="lab-title-input"
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
              />
            </div>

            {showAnnotation && (
              <div>
                <label
                  htmlFor="lab-note-input"
                  className="block text-xs font-bold text-slate-700 uppercase"
                >
                  Texto de anotación
                </label>
                <input
                  id="lab-note-input"
                  type="text"
                  value={annotationText}
                  onChange={(e) => setAnnotationText(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
                />
              </div>
            )}
          </div>

          {mode === 'teacher' && (
            <div className="rounded-lg bg-blue-50/70 p-3 text-xs text-slate-800">
              <strong className="text-blue-950">Guía docente:</strong> Desactive &ldquo;Línea base
              en cero&rdquo; sobre Conversión Web o Rentabilidad y pida a los alumnos explicar por
              qué parece haber una diferencia mayor a la real.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
