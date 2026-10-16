import React from 'react';
import { Sparkles, BookOpen, Clock, Compass, Zap } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface HeroSectionProps {
  onExploreChronicles: () => void;
  onOpenSandbox: () => void;
  onOpenQuiz: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreChronicles,
  onOpenSandbox,
  onOpenQuiz,
}) => {
  return (
    <section className="relative overflow-hidden border-b-4 border-black bg-[#FAF6ED] pt-6 pb-10">
      {/* Halftone backdrop overlay */}
      <div className="absolute inset-0 halftone-dots pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Comic Issue Header Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-3 border-b-2 border-black/80 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800">
          <div className="flex items-center gap-2">
            <span className="comic-caption-tape bg-red-500 text-white border-2 border-black px-2 py-0.5 text-xs">
              Special Collector’s Edition
            </span>
            <span className="text-slate-600 font-mono">Vol. 1 · Issue #14 · Curated by Yush</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-slate-600">
            <span>PRICE: 25¢</span>
            <span aria-hidden="true">·</span>
            <span>APPROVED BY THE HISTORIAN CODE</span>
          </div>
        </div>

        {/* 2-Column Split: Comic Headline + Comic Art */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Headlines & Action Deck */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-300 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs font-black uppercase mb-4">
                <Zap className="w-3.5 h-3.5 text-black fill-current" />
                <span>The Interactive Spacetime Multiverse</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black comic-font text-slate-950 uppercase tracking-tight leading-[0.95] mb-4">
                History Rewritten! <br />
                <span className="text-red-600 drop-shadow-[2px_2px_0px_#000]">Ancient Worlds</span> Collide!
              </h1>

              <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed mb-6 max-w-2xl">
                Step into <strong className="font-bold text-black">ChronoVortex</strong>, the comic-book study chronicle designed for students and history buffs. Trace 5,000 years of real world history across four canonical eras—then fracture reality in the <strong className="text-cyan-700">Alternate History Sandbox</strong>: What if Alexander the Great never died in 323 BCE?
              </p>

              {/* Primary Call To Actions */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <button
                  onClick={() => {
                    soundEngine.playPow();
                    onExploreChronicles();
                  }}
                  className="comic-button px-5 py-3 bg-amber-400 hover:bg-amber-300 text-black font-extrabold uppercase text-sm sm:text-base flex items-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-5 h-5 text-black" />
                  <span>Explore Chronicles</span>
                </button>

                <button
                  onClick={() => {
                    soundEngine.playVortex();
                    onOpenSandbox();
                  }}
                  className="comic-button px-5 py-3 bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold uppercase text-sm sm:text-base flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-black" />
                  <span>Launch Alternate Sandbox</span>
                </button>

                <button
                  onClick={() => {
                    soundEngine.playFlip();
                    onOpenQuiz();
                  }}
                  className="comic-button px-4 py-3 bg-white hover:bg-slate-100 text-black font-extrabold uppercase text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-rose-500" />
                  <span>Chrono-Quiz</span>
                </button>
              </div>
            </div>

            {/* Quiet metadata strip without pills */}
            <div className="pt-4 border-t-2 border-black/15 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-slate-600">
              <span className="flex items-center gap-1.5 text-slate-900">
                <Clock className="w-4 h-4 text-amber-600" /> 3300 BCE – Present
              </span>
              <span aria-hidden="true">·</span>
              <span>4 World Eras</span>
              <span aria-hidden="true">·</span>
              <span>23 Master Events</span>
              <span aria-hidden="true">·</span>
              <span>Audio Narrations</span>
              <span aria-hidden="true">·</span>
              <span>Multiverse Causal Simulator</span>
            </div>
          </div>

          {/* Right Column: Hero Comic Panel Showcase */}
          <div className="lg:col-span-5 flex items-center">
            <div className="w-full comic-box-lg bg-black p-2 relative group overflow-hidden">
              {/* Corner badge */}
              <div className="absolute top-4 left-4 z-20 bg-yellow-300 border-2 border-black px-2.5 py-1 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Issue #14 Variant
              </div>

              <div className="relative aspect-video sm:aspect-4/3 w-full overflow-hidden border-2 border-black">
                <img
                  src="/src/assets/images/chronovortex_hero_comic_1792137372964.jpg"
                  alt="ChronoVortex comic cover showing Roman legionnaires and Mauryan charioteers entering a glowing spacetime vortex"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-3 left-3 right-3 text-white z-10">
                  <div className="comic-caption-tape bg-red-600 text-white text-xs mb-1">
                    Divergence Flashpoint
                  </div>
                  <p className="text-xs sm:text-sm font-bold leading-snug drop-shadow-md">
                    “The fabric of world history fractured when Alexander survived Babylon!”
                  </p>
                </div>
              </div>

              {/* Bottom Inked Caption Box */}
              <div className="bg-amber-100 border-2 border-black mt-2 p-2.5 text-xs text-slate-900 font-semibold flex items-center justify-between">
                <span>Core Curriculum & Alternate Causality</span>
                <span className="comic-font text-sm uppercase text-red-700">KAPOW!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
