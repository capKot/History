import React from 'react';
import { Volume2, VolumeX, Sparkles, BookOpen, Compass, Award } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface NavbarProps {
  activeTab: 'chronicles' | 'sandbox' | 'flashcards' | 'quiz';
  setActiveTab: (tab: 'chronicles' | 'sandbox' | 'flashcards' | 'quiz') => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  soundEnabled,
  setSoundEnabled,
}) => {
  const toggleSound = () => {
    const next = !soundEnabled;
    soundEngine.setSoundEnabled(next);
    setSoundEnabled(next);
    if (next) soundEngine.playFlip();
  };

  const handleNavClick = (tab: 'chronicles' | 'sandbox' | 'flashcards' | 'quiz') => {
    soundEngine.playFlip();
    setActiveTab(tab);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF7] border-b-[3px] border-black shadow-[0_4px_0_0_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 py-3">
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleNavClick('chronicles')}
            className="text-left group flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-9 h-9 bg-amber-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center font-bold text-lg comic-font text-black group-hover:-translate-y-0.5 transition-transform">
              CV
            </div>
            <span className="text-2xl font-black tracking-tight comic-font uppercase text-slate-950 whitespace-nowrap">
              ChronoVortex
            </span>
          </button>
        </div>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-700">
          <button
            onClick={() => handleNavClick('chronicles')}
            className={`flex items-center gap-2 whitespace-nowrap shrink-0 hover:text-black hover:underline underline-offset-4 decoration-2 cursor-pointer transition-colors ${
              activeTab === 'chronicles' ? 'text-black font-extrabold underline decoration-amber-500' : ''
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-500" />
            <span>World Chronicles</span>
          </button>

          <button
            onClick={() => handleNavClick('sandbox')}
            className={`flex items-center gap-2 whitespace-nowrap shrink-0 hover:text-black hover:underline underline-offset-4 decoration-2 cursor-pointer transition-colors ${
              activeTab === 'sandbox' ? 'text-black font-extrabold underline decoration-amber-500' : ''
            }`}
          >
            <Sparkles className="w-4 h-4 text-cyan-600" />
            <span>Vortex Sandbox</span>
          </button>

          <button
            onClick={() => handleNavClick('flashcards')}
            className={`flex items-center gap-2 whitespace-nowrap shrink-0 hover:text-black hover:underline underline-offset-4 decoration-2 cursor-pointer transition-colors ${
              activeTab === 'flashcards' ? 'text-black font-extrabold underline decoration-amber-500' : ''
            }`}
          >
            <Compass className="w-4 h-4 text-emerald-600" />
            <span>Study Flashcards</span>
          </button>

          <button
            onClick={() => handleNavClick('quiz')}
            className={`flex items-center gap-2 whitespace-nowrap shrink-0 hover:text-black hover:underline underline-offset-4 decoration-2 cursor-pointer transition-colors ${
              activeTab === 'quiz' ? 'text-black font-extrabold underline decoration-amber-500' : ''
            }`}
          >
            <Award className="w-4 h-4 text-rose-500" />
            <span>Chrono-Quiz</span>
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="comic-button px-3 py-1.5 bg-amber-300 text-slate-900 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4" />
                <span className="hidden sm:inline">SFX Active</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span className="hidden sm:inline">SFX Muted</span>
              </>
            )}
          </button>

          <button
            onClick={() => handleNavClick('sandbox')}
            className="comic-button px-3.5 py-1.5 bg-cyan-400 text-black text-xs font-extrabold uppercase tracking-wide whitespace-nowrap shrink-0 cursor-pointer hover:bg-cyan-300"
          >
            Enter Vortex
          </button>
        </div>
      </div>

      {/* Mobile nav sub-bar */}
      <div className="flex md:hidden border-t-2 border-black bg-amber-50 divide-x-2 divide-black text-xs font-bold">
        <button
          onClick={() => handleNavClick('chronicles')}
          className={`flex-1 py-2 text-center ${activeTab === 'chronicles' ? 'bg-amber-300' : ''}`}
        >
          Chronicles
        </button>
        <button
          onClick={() => handleNavClick('sandbox')}
          className={`flex-1 py-2 text-center ${activeTab === 'sandbox' ? 'bg-cyan-200' : ''}`}
        >
          Vortex
        </button>
        <button
          onClick={() => handleNavClick('flashcards')}
          className={`flex-1 py-2 text-center ${activeTab === 'flashcards' ? 'bg-emerald-200' : ''}`}
        >
          Cards
        </button>
        <button
          onClick={() => handleNavClick('quiz')}
          className={`flex-1 py-2 text-center ${activeTab === 'quiz' ? 'bg-rose-200' : ''}`}
        >
          Quiz
        </button>
      </div>
    </header>
  );
};
