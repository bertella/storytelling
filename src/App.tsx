/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Header } from './components/layout/Header';
import { SubToolbar } from './components/layout/SubToolbar';
import { ChallengesQuizSection } from './components/sections/ChallengesQuizSection';
import { ChartSelectionSection } from './components/sections/ChartSelectionSection';
import { DashboardsModuleSection } from './components/sections/DashboardsModuleSection';
import { IntroAndHistorySection } from './components/sections/IntroAndHistorySection';
import { PrinciplesAndColorSection } from './components/sections/PrinciplesAndColorSection';
import { useLabState } from './hooks/useLabState';
import { LabSectionId } from './types/lab';

export default function App() {
  const {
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
  } = useLabState();

  const goToSection = (section: LabSectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header activeSection={state.activeSection} onSelectSection={goToSection} />

      <SubToolbar
        mode={state.mode}
        onChangeMode={setMode}
        onResetAll={resetAll}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          key={state.activeSection}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
        >
          {state.activeSection === 'intro-history' && (
            <IntroAndHistorySection
              mode={state.mode}
              historyAnswers={state.historyColorAnswers}
              onAnswerHistory={answerHistoryColor}
              onNextSection={() => goToSection('principles-color')}
            />
          )}

          {state.activeSection === 'principles-color' && (
            <PrinciplesAndColorSection
              mode={state.mode}
              principleAnswers={state.principleAnswers}
              onAnswerPrinciple={answerPrinciple}
              onNextSection={() => goToSection('chart-selection')}
            />
          )}

          {state.activeSection === 'chart-selection' && (
            <ChartSelectionSection
              mode={state.mode}
              mappingAnswers={state.mappingAnswers}
              onAnswerMapping={answerMappingQuestion}
              onNextSection={() => goToSection('dashboards')}
            />
          )}

          {state.activeSection === 'dashboards' && (
            <DashboardsModuleSection
              mode={state.mode}
              designAnswers={state.dashboardDesignAnswers}
              dashboardAnswers={state.dashboardAnswers}
              onAnswerDesign={answerDashboardDesign}
              onAnswerDashboard={answerDashboardQuestion}
              onNextSection={() => goToSection('challenges')}
            />
          )}

          {state.activeSection === 'challenges' && (
            <ChallengesQuizSection
              mode={state.mode}
              answers={state.quizAnswers}
              checked={state.quizChecked}
              onSelectAnswer={answerQuizQuestion}
              onCheckQuestion={checkQuizQuestion}
              onResetQuiz={resetQuiz}
              onBackToStart={() => goToSection('intro-history')}
            />
          )}
        </motion.div>
      </main>
    </div>
  );
}
