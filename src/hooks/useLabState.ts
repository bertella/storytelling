import { useCallback, useEffect, useState } from 'react';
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
  quizAnswers: {},
  quizChecked: {},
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
    case 'challenges':
      return 'challenges';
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

  const answerQuizQuestion = useCallback(
    (questionId: string, selectedIds: string[], autoCheck: boolean) => {
      setState((prev) => ({
        ...prev,
        quizAnswers: { ...prev.quizAnswers, [questionId]: selectedIds },
        quizChecked: autoCheck ? { ...prev.quizChecked, [questionId]: true } : prev.quizChecked,
      }));
    },
    [],
  );

  const checkQuizQuestion = useCallback((questionId: string) => {
    setState((prev) => ({
      ...prev,
      quizChecked: { ...prev.quizChecked, [questionId]: true },
    }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState((prev) => ({
      ...prev,
      quizAnswers: {},
      quizChecked: {},
    }));
  }, []);

  const resetAll = useCallback(() => {
    setState(INITIAL_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
    state,
    setMode,
    setActiveSection,
    answerPrinciple,
    answerHistoryColor,
    answerMappingQuestion,
    answerDashboardDesign,
    answerDashboardQuestion,
    answerQuizQuestion,
    checkQuizQuestion,
    resetQuiz,
    resetAll,
  };
}
