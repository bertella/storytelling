import { useCallback, useEffect, useMemo, useState } from 'react';
import { CLASS_TIME_BLOCKS } from '../data/curriculum';
import { LabSectionId, LabState, UserMode } from '../types/lab';

const STORAGE_KEY = 'data_storytelling_lab_v1';

const INITIAL_STATE: LabState = {
  mode: 'student',
  activeSection: 'intro-history',
  principleAnswers: {},
  historyColorAnswers: {},
  mappingAnswers: {},
  dashboardDesignAnswers: {},
  dashboardAnswers: {},
  challengeAnswers: {},
  challengeConclusionDraft: '',
  challengeDecisionDraft: '',
  customTimeBlocks: {},
};

function normalizeSectionId(raw?: string): LabSectionId {
  switch (raw) {
    case 'intro':
    case 'history-color':
    case 'intro-history':
      return 'intro-history';
    case 'principles':
    case 'lab':
    case 'principles-color':
      return 'principles-color';
    case 'chart-mapping':
    case 'before-after':
    case 'chart-selection':
      return 'chart-selection';
    case 'dashboard-design':
    case 'dashboard':
    case 'dashboards':
      return 'dashboards';
    case 'prediction':
      return 'prediction';
    case 'challenge':
      return 'challenge';
    default:
      return 'intro-history';
  }
}

function loadState(): LabState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<LabState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      activeSection: normalizeSectionId(parsed.activeSection),
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function useLabState() {
  const [state, setState] = useState<LabState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setMode = useCallback((mode: UserMode) => {
    setState((prev) => ({ ...prev, mode }));
  }, []);

  const setActiveSection = useCallback((activeSection: LabSectionId) => {
    setState((prev) => ({ ...prev, activeSection }));
  }, []);

  const answerPrinciple = useCallback((principleId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      principleAnswers: { ...prev.principleAnswers, [principleId]: optionId },
    }));
  }, []);

  const answerHistoryColor = useCallback((questionId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      historyColorAnswers: { ...prev.historyColorAnswers, [questionId]: optionId },
    }));
  }, []);

  const answerMappingQuestion = useCallback((questionId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      mappingAnswers: { ...prev.mappingAnswers, [questionId]: optionId },
    }));
  }, []);

  const answerDashboardDesign = useCallback((questionId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      dashboardDesignAnswers: { ...prev.dashboardDesignAnswers, [questionId]: optionId },
    }));
  }, []);

  const answerDashboardQuestion = useCallback((questionId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      dashboardAnswers: { ...prev.dashboardAnswers, [questionId]: optionId },
    }));
  }, []);

  const answerChallengeStep = useCallback((stepId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      challengeAnswers: { ...prev.challengeAnswers, [stepId]: optionId },
    }));
  }, []);

  const updateChallengeDrafts = useCallback(
    (patch: Partial<Pick<LabState, 'challengeConclusionDraft' | 'challengeDecisionDraft'>>) => {
      setState((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const updateTimeBlockMinutes = useCallback((blockId: string, minutes: number) => {
    const clamped = Math.max(5, Math.min(60, Math.round(minutes)));
    setState((prev) => ({
      ...prev,
      customTimeBlocks: { ...prev.customTimeBlocks, [blockId]: clamped },
    }));
  }, []);

  const resetTimeBlocks = useCallback(() => {
    setState((prev) => ({ ...prev, customTimeBlocks: {} }));
  }, []);

  const resetAll = useCallback(() => {
    setState(INITIAL_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const effectiveTimeBlocks = useMemo(
    () =>
      CLASS_TIME_BLOCKS.map((b) => ({
        ...b,
        minutes: state.customTimeBlocks[b.id] ?? b.suggestedMinutes,
      })),
    [state.customTimeBlocks],
  );

  const totalClassMinutes = useMemo(
    () => effectiveTimeBlocks.reduce((sum, b) => sum + b.minutes, 0),
    [effectiveTimeBlocks],
  );

  return {
    state,
    effectiveTimeBlocks,
    totalClassMinutes,
    setMode,
    setActiveSection,
    answerPrinciple,
    answerHistoryColor,
    answerMappingQuestion,
    answerDashboardDesign,
    answerDashboardQuestion,
    answerChallengeStep,
    updateChallengeDrafts,
    updateTimeBlockMinutes,
    resetTimeBlocks,
    resetAll,
  };
}
