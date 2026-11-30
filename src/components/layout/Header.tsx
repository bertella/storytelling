import React from 'react';
import { BarChart3, Clock } from 'lucide-react';
import { LabSectionId } from '../../types/lab';

interface HeaderProps {
  activeSection: LabSectionId;
  onSelectSection: (section: LabSectionId) => void;
  totalClassMinutes: number;
  onOpenSchedule: () => void;
}

const NAV_ITEMS: { id: LabSectionId; label: string }[] = [
  { id: 'intro-history', label: '1. Inicio e Historia' },
  { id: 'principles-color', label: '2. Principios y Color' },
  { id: 'chart-selection', label: '3. Elección del gráfico' },
  { id: 'dashboards', label: '4. Dashboards' },
  { id: 'prediction', label: '5. Predicción' },
  { id: 'challenge', label: '6. Desafío final' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onSelectSection,
  totalClassMinutes,
  onOpenSchedule,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
            <BarChart3 className="h-4 w-4" />
          </div>
          <span className="font-display text-sm font-extrabold tracking-tight text-slate-900 whitespace-nowrap sm:text-base">
            DATA STORYTELLING LAB
          </span>
        </div>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Secciones principales" className="hidden items-center gap-0.5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`rounded-md px-2 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <button
          type="button"
          onClick={onOpenSchedule}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition hover:bg-blue-800 sm:text-sm"
        >
          <Clock className="h-4 w-4" />
          <span>Clase · {totalClassMinutes} min</span>
        </button>
      </div>

      {/* Tablet / Laptop horizontal section strip */}
      <div className="flex overflow-x-auto border-t border-slate-100 px-4 py-2 xl:hidden">
        <div className="flex gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
