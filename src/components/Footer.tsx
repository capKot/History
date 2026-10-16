import React from 'react';
import { BookOpen, Sparkles, Compass, Award } from 'lucide-react';

interface FooterProps {
  onNavClick: (tab: 'chronicles' | 'sandbox' | 'flashcards' | 'quiz') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  return (
    <footer className="bg-[#FFFDF7] border-t-4 border-black pt-10 pb-8 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b-2 border-black/15">
          {/* Brand & Attribution */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center font-bold text-base comic-font text-black">
                CV
              </div>
              <span className="text-2xl font-black comic-font uppercase text-slate-950">
                ChronoVortex
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
              An aesthetic, comic-book-style history and alternate-history study application designed by <strong>Yush</strong> for students and history buffs worldwide.
            </p>

            <div className="text-xs font-mono text-slate-500">
              Curated World History & Multiverse Divergence Archive
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider">
              Study Modules
            </h4>
            <ul className="space-y-1.5 text-xs font-semibold text-slate-600">
              <li>
                <button
                  onClick={() => onNavClick('chronicles')}
                  className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-500" />
                  <span>World History Chronicles</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('sandbox')}
                  className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                  <span>ChronoVortex Alternate Sandbox</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('flashcards')}
                  className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Spacetime Flashcards Deck</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('quiz')}
                  className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Award className="w-3.5 h-3.5 text-rose-500" />
                  <span>Chrono-Battle Assessment</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Canonical Eras */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider">
              Core Historical Epochs
            </h4>
            <div className="space-y-1 text-xs text-slate-600">
              <div><strong>Ancient History:</strong> c. 3300 BCE – 500 CE</div>
              <div><strong>Medieval Period:</strong> c. 500 – 1500 CE</div>
              <div><strong>Early Modern Period:</strong> c. 1500 – 1800 CE</div>
              <div><strong>Modern & Contemporary:</strong> c. 1800 – Present</div>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} ChronoVortex. Designed by Yush. All archival historical materials curated for educational study.
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span>COMIC CODE APPROVED</span>
            <span aria-hidden="true">·</span>
            <span>ISSUE #14</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
