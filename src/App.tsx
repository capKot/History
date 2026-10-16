/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ChronicleExplorer } from './components/ChronicleExplorer';
import { AlternateSandbox } from './components/AlternateSandbox';
import { StudyDeck } from './components/StudyDeck';
import { EventModal } from './components/EventModal';
import { Footer } from './components/Footer';
import { HistoryEvent, ALTERNATE_BRANCHES } from './data/historyData';
import { soundEngine } from './utils/audio';

export default function App() {
  const [activeTab, setActiveTab] = useState<'chronicles' | 'sandbox' | 'flashcards' | 'quiz'>('chronicles');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [selectedEventForModal, setSelectedEventForModal] = useState<HistoryEvent | null>(null);
  const [sandboxBranchId, setSandboxBranchId] = useState<string>(ALTERNATE_BRANCHES[0].id);

  const handleExploreChronicles = () => {
    setActiveTab('chronicles');
    const el = document.getElementById('chronicles');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenSandbox = (branchId?: string) => {
    if (branchId) {
      setSandboxBranchId(branchId);
    }
    setActiveTab('sandbox');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuiz = () => {
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreAlternateFromEvent = (eventId: string, scenarioSpark: string) => {
    // Check if an existing branch matches this anchor event
    const matched = ALTERNATE_BRANCHES.find(b => b.anchorEventId === eventId);
    if (matched) {
      setSandboxBranchId(matched.id);
    } else {
      setSandboxBranchId(ALTERNATE_BRANCHES[0].id);
    }
    setActiveTab('sandbox');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6ED] text-slate-900 selection:bg-amber-300 selection:text-black">
      {/* Top Bar Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />

      <main className="flex-1">
        {/* Hero Section shown on primary views */}
        <HeroSection
          onExploreChronicles={handleExploreChronicles}
          onOpenSandbox={() => handleOpenSandbox(ALTERNATE_BRANCHES[0].id)}
          onOpenQuiz={handleOpenQuiz}
        />

        {/* Tab-driven View Deck */}
        {activeTab === 'chronicles' && (
          <ChronicleExplorer
            onSelectEvent={(evt) => setSelectedEventForModal(evt)}
            onExploreAlternate={handleExploreAlternateFromEvent}
          />
        )}

        {activeTab === 'sandbox' && (
          <AlternateSandbox
            initialBranchId={sandboxBranchId}
          />
        )}

        {activeTab === 'flashcards' && (
          <StudyDeck
            mode="flashcards"
            onSwitchMode={(m) => setActiveTab(m)}
          />
        )}

        {activeTab === 'quiz' && (
          <StudyDeck
            mode="quiz"
            onSwitchMode={(m) => setActiveTab(m)}
          />
        )}
      </main>

      {/* Full Dossier Modal */}
      <EventModal
        event={selectedEventForModal}
        onClose={() => setSelectedEventForModal(null)}
        onLaunchAlternate={(eventId, spark) => handleExploreAlternateFromEvent(eventId, spark)}
      />

      {/* Footer */}
      <Footer onNavClick={(tab) => setActiveTab(tab)} />
    </div>
  );
}
