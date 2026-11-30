export type UserMode = 'student' | 'teacher';

export type LabSectionId =
  | 'intro-history'
  | 'principles-color'
  | 'chart-selection'
  | 'dashboards'
  | 'prediction'
  | 'challenge';

export interface ClassTimeBlock {
  id: string;
  label: string;
  category: 'Aprendizaje' | 'Demostración' | 'Práctica';
  sectionId: LabSectionId;
  suggestedMinutes: number;
  teacherCue: string;
}

export interface PrincipleItem {
  id: string;
  order: number;
  title: string;
  briefExplanation: string;
  businessExample: {
    domain: string;
    context: string;
    toolTip: string;
  };
  visualKind:
    | 'context-audience'
    | 'main-message'
    | 'declutter-noise'
    | 'intentional-color'
    | 'visual-hierarchy'
    | 'direct-attention'
    | 'choose-chart'
    | 'titles-annotations';
  practice: {
    prompt: string;
    options: { id: string; label: string }[];
    correctId: string;
    feedbackCorrect: string;
    feedbackIncorrect: string;
  };
  teacherNote: string;
}

export type LabDatasetId = 'sales-channels' | 'ecommerce-conversion' | 'marketing-campaigns';

export interface LabDataPoint {
  category: string;
  currentValue: number;
  previousValue: number;
  unit: string;
  isAlert?: boolean;
  note?: string;
}

export interface LabDataset {
  id: LabDatasetId;
  title: string;
  subtitle: string;
  unitLabel: string;
  metricName: string;
  defaultTitleBad: string;
  defaultTitleGood: string;
  defaultAnnotation: string;
  sheetsColumns: string[];
  points: LabDataPoint[];
}

export interface BeforeAfterCase {
  id: string;
  domain:
    | 'Ventas mensuales'
    | 'Evolución de clientes'
    | 'Rendimiento comercial'
    | 'Campañas de marketing'
    | 'Rentabilidad'
    | 'Satisfacción de clientes';
  title: string;
  badSummary: string;
  goodSummary: string;
  changesMade: string[];
  insightUnlocked: string;
  toolBridge: string;
}

export interface DashboardRecord {
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  region: 'Norte' | 'Centro' | 'Sur' | 'Cuyo';
  channel: 'Tienda Física' | 'E-commerce' | 'Mayorista';
  revenueK: number;
  netMarginPct: number;
  conversionPct: number;
  csat: number;
  discountPct: number;
}

export interface DashboardQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
  correctId: string;
  explanation: string;
}

export interface FinalChallengeStep {
  id: string;
  stepNumber: number;
  title: string;
  prompt: string;
  options: { id: string; label: string }[];
  correctId: string;
  feedbackCorrect: string;
  feedbackIncorrect: string;
}

export interface LabState {
  mode: UserMode;
  activeSection: LabSectionId;
  principleAnswers: Record<string, string>;
  historyColorAnswers: Record<string, string>;
  mappingAnswers: Record<string, string>;
  dashboardDesignAnswers: Record<string, string>;
  dashboardAnswers: Record<string, string>;
  challengeAnswers: Record<string, string>;
  challengeConclusionDraft: string;
  challengeDecisionDraft: string;
  customTimeBlocks: Record<string, number>;
}
