/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Header } from './components/layout/Header';
import { ScheduleDrawer } from './components/layout/ScheduleDrawer';
import { SubToolbar } from './components/layout/SubToolbar';
import { ChartSelectionSection } from './components/sections/ChartSelectionSection';
import { DashboardDesignAndPredictionSection } from './components/sections/DashboardDesignAndPredictionSection';
import { DashboardsModuleSection } from './components/sections/DashboardsModuleSection';
import { IntroAndHistorySection } from './components/sections/IntroAndHistorySection';
import { PrinciplesAndColorSection } from './components/sections/PrinciplesAndColorSection';
import { UnifiedChallengeSection } from './components/sections/UnifiedChallengeSection';
import { useLabState } from './hooks/useLabState';
import { LabSectionId } from './types/lab';

export default function App() {
  const {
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
  } = useLabState();

  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  const goToSection = (section: LabSectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        activeSection={state.activeSection}
        onSelectSection={goToSection}
        totalClassMinutes={totalClassMinutes}
        onOpenSchedule={() => setIsScheduleOpen(true)}
      />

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
              onNextSection={() => goToSection('prediction')}
            />
          )}

          {state.activeSection === 'prediction' && (
            <DashboardDesignAndPredictionSection
              mode={state.mode}
              answers={state.dashboardDesignAnswers}
              onAnswer={answerDashboardDesign}
              onNextSection={() => goToSection('challenge')}
              sectionPart="prediction"
            />
          )}

          {state.activeSection === 'challenge' && (
            <UnifiedChallengeSection
              mode={state.mode}
              auditAnswers={state.historyColorAnswers}
              onAnswerAudit={answerHistoryColor}
              challengeAnswers={state.challengeAnswers}
              conclusionDraft={state.challengeConclusionDraft}
              decisionDraft={state.challengeDecisionDraft}
              onAnswerStep={answerChallengeStep}
              onUpdateDrafts={updateChallengeDrafts}
            />
          )}
        </motion.div>
      </main>

      <ScheduleDrawer
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        mode={state.mode}
        blocks={effectiveTimeBlocks}
        totalMinutes={totalClassMinutes}
        onUpdateMinutes={updateTimeBlockMinutes}
        onResetDefaults={resetTimeBlocks}
        onNavigateSection={goToSection}
      />
    </div>
  );
}
