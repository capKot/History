import React, { useState } from 'react';
import {
  Sparkles,
  GitBranch,
  Volume2,
  VolumeX,
  Sliders,
  Send,
  Loader2,
  RefreshCw,
  Zap,
  Globe2,
  ArrowRight
} from 'lucide-react';
import { AlternateBranch, ALTERNATE_BRANCHES } from '../data/historyData';
import { simulateDivergence } from '../services/divergenceEngine';
import { soundEngine, ComicNarrator } from '../utils/audio';

interface AlternateSandboxProps {
  initialBranchId?: string;
}

export const AlternateSandbox: React.FC<AlternateSandboxProps> = ({
  initialBranchId,
}) => {
  const [selectedBranch, setSelectedBranch] = useState<AlternateBranch>(() => {
    if (initialBranchId) {
      const match = ALTERNATE_BRANCHES.find((b) => b.id === initialBranchId);
      if (match) return match;
    }
    return ALTERNATE_BRANCHES[0]; // Default to Alexander the Great 323 BCE
  });

  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [customYear, setCustomYear] = useState<string>('323 BCE');
  const [customEra, setCustomEra] = useState<'ancient' | 'medieval' | 'early-modern' | 'modern'>('ancient');
  const [techAcc, setTechAcc] = useState<number>(4);
  const [geoStab, setGeoStab] = useState<number>(4);
  const [cultFusion, setCultFusion] = useState<number>(5);

  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const handleSelectBranch = (branch: AlternateBranch) => {
    soundEngine.playFlip();
    setSelectedBranch(branch);
    if (isSpeaking) {
      ComicNarrator.stop();
      setIsSpeaking(false);
    }
  };

  const handleNarration = () => {
    if (isSpeaking) {
      ComicNarrator.stop();
      setIsSpeaking(false);
    } else {
      soundEngine.playFlip();
      setIsSpeaking(true);
      const text = `${selectedBranch.title}. Tagline: ${selectedBranch.tagline}. Premise: ${selectedBranch.premise}. Panel one: ${selectedBranch.panels[0]?.caption} Panel two: ${selectedBranch.panels[1]?.caption} Panel three: ${selectedBranch.panels[2]?.caption} Altered 2026 present: ${selectedBranch.panels[3]?.caption}`;
      ComicNarrator.speak(text, () => {
        setIsSpeaking(false);
      });
    }
  };

  const handleSimulateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;

    soundEngine.playVortex();
    setIsSimulating(true);

    try {
      const result = await simulateDivergence({
        scenarioPrompt: customPrompt.trim(),
        divergenceEra: customEra,
        targetYear: customYear.trim() || 'Crucial Threshold',
        techAcceleration: techAcc,
        geopoliticalStability: geoStab,
        culturalFusion: cultFusion,
      });

      setSelectedBranch(result);
    } catch (err) {
      console.error('Simulation error:', err);
    } finally {
      setIsSimulating(false);
    }
  };

  const loadPromptPreset = (prompt: string, year: string, era: 'ancient' | 'medieval' | 'early-modern' | 'modern') => {
    soundEngine.playFlip();
    setCustomPrompt(prompt);
    setCustomYear(year);
    setCustomEra(era);
  };

  return (
    <section id="sandbox" className="py-10 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Sandbox Header */}
      <div className="mb-8 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-300 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs font-black uppercase mb-3">
          <GitBranch className="w-3.5 h-3.5" />
          <span>The Multiverse Nexus</span>
        </div>
        <h2 className="text-4xl sm:text-6xl font-black comic-font uppercase text-slate-950 tracking-tight leading-none mb-3">
          The ChronoVortex Sandbox
        </h2>
        <p className="text-sm sm:text-base text-slate-700 font-medium">
          What if the turning points of human history swung the other way? Explore branch timelines, examine 4-panel comic consequences, or simulate your own historical fracture.
        </p>
      </div>

      {/* Featured Branch Selector Buttons */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-500 fill-current" />
            Featured Divergence Timelines:
          </span>
          <span className="text-xs text-slate-500 hidden sm:inline">Select a canonical hinge point</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ALTERNATE_BRANCHES.map((branch) => {
            const isCurrent = selectedBranch.id === branch.id;
            return (
              <button
                key={branch.id}
                onClick={() => handleSelectBranch(branch)}
                className={`comic-box p-3 text-left transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-amber-300 border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] scale-[1.02]'
                    : 'bg-white hover:bg-amber-50 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                  <span className="bg-black text-yellow-300 px-1.5 py-0.5 text-[10px] font-mono">
                    {branch.divergenceYear}
                  </span>
                  {isCurrent && <span className="text-black font-extrabold text-[11px]">ACTIVE TIMELINE</span>}
                </div>
                <h4 className="text-sm font-black comic-font uppercase leading-snug text-slate-950 line-clamp-2">
                  {branch.title}
                </h4>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN ACTIVE BRANCH COMIC STRIP SHOWCASE */}
      <div className="comic-box-lg bg-white p-5 sm:p-7 mb-12">
        {/* Branch Banner Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-6 border-b-3 border-black">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="comic-caption-tape bg-red-600 text-white text-xs">
                Fracture Year: {selectedBranch.divergenceYear}
              </span>
              <span className="text-xs font-mono font-bold text-slate-500">
                TIMELINE ID #{selectedBranch.id.slice(0, 8)}
              </span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-black comic-font uppercase text-slate-950 leading-tight">
              {selectedBranch.title}
            </h3>
            <p className="text-xs sm:text-sm font-extrabold uppercase text-amber-700 tracking-wide mt-0.5">
              {selectedBranch.tagline}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleNarration}
              className={`comic-button px-4 py-2 text-xs font-extrabold uppercase flex items-center gap-2 cursor-pointer ${
                isSpeaking ? 'bg-red-500 text-white' : 'bg-amber-400 text-black'
              }`}
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>Stop Comic Voice</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>Listen to Story</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Premise & Hero Artwork Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8">
          <div className="lg:col-span-7 space-y-4">
            <div className="comic-box bg-amber-50 p-4 border-2 border-black">
              <span className="text-xs font-black uppercase text-amber-900 block mb-1">
                The Historical Question:
              </span>
              <blockquote className="text-base sm:text-lg font-bold text-slate-900 italic">
                “{selectedBranch.scenarioQuestion}”
              </blockquote>
            </div>

            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
              {selectedBranch.premise}
            </p>

            <div className="bg-slate-100 border-2 border-black p-3 text-xs text-slate-700">
              <span className="font-extrabold text-black uppercase block mb-1">Historian’s Plausibility Notes:</span>
              {selectedBranch.historianNotes}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="comic-box bg-black p-2 relative group overflow-hidden">
              <div className="relative aspect-4/3 overflow-hidden border border-black">
                <img
                  src={selectedBranch.heroImage || '/src/assets/images/alexander_alternate_comic_1792137394572.jpg'}
                  alt={selectedBranch.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 right-2 bg-yellow-300 text-black px-2 py-0.5 text-[11px] font-black border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase">
                  Divergence Node
                </div>
              </div>
              <div className="bg-yellow-200 border border-black mt-2 p-2 text-center text-xs font-bold text-black uppercase">
                {selectedBranch.scenarioQuestion}
              </div>
            </div>
          </div>
        </div>

        {/* 4-PANEL GRAPHIC NOVEL SEQUENCE */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl sm:text-2xl font-black comic-font uppercase text-slate-950 flex items-center gap-2">
              <span className="w-3 h-3 bg-red-600 inline-block border border-black" />
              Four-Panel Divergence Chronicle
            </h4>
            <span className="text-xs font-bold text-slate-500 uppercase">Sequence 1–4</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {selectedBranch.panels.map((p) => (
              <div
                key={p.panelNumber}
                className="comic-box bg-[#FFFDF7] p-4 flex flex-col justify-between relative group hover:-translate-y-1 transition-transform"
              >
                {/* Panel Number Badge */}
                <div className="flex items-center justify-between mb-2">
                  <span className="comic-caption-tape bg-yellow-300 text-black text-[11px]">
                    PANEL {p.panelNumber}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">#0{p.panelNumber}</span>
                </div>

                <h5 className="text-base font-black comic-font uppercase text-slate-950 mb-2 leading-snug">
                  {p.title}
                </h5>

                {/* Narrative Caption Box (Classic comic yellow box) */}
                <div className="bg-amber-100/80 border-2 border-black p-2.5 text-xs text-slate-900 leading-relaxed mb-3">
                  {p.caption}
                </div>

                {/* Speech Bubble (if dialogue present) */}
                {p.dialogue && (
                  <div className="relative bg-white border-2 border-black p-2.5 mb-3 text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <span className="font-extrabold text-red-700 block text-[10px] uppercase">
                      {p.dialogue.speaker}:
                    </span>
                    <p className="font-semibold text-slate-900 italic">
                      {p.dialogue.text}
                    </p>
                  </div>
                )}

                {/* Impact Metric Bar */}
                <div className="pt-2 border-t border-slate-200">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 mb-1">
                    <span>{p.impactMetric.label}</span>
                    <span className="font-mono text-black">{p.impactMetric.value}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 border border-black overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 border-r border-black transition-all duration-700"
                      style={{ width: `${p.impactMetric.value}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MULTIVERSE REALITY MATRIX: CANONICAL VS DIVERGENT */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl sm:text-2xl font-black comic-font uppercase text-slate-950 flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-cyan-600" />
              Multiverse Reality Matrix: Canonical vs Divergent
            </h4>
            <span className="text-xs font-bold text-slate-500 uppercase">Domain Breakdown</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedBranch.butterflyEffects.map((effect) => (
              <div key={effect.domain} className="comic-box bg-white p-4">
                <div className="flex items-center justify-between border-b-2 border-black pb-1.5 mb-3">
                  <span className="text-sm font-black comic-font uppercase text-slate-950 tracking-wide">
                    {effect.domain}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">CAUSAL PIVOT</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="bg-red-50/70 border border-red-300 p-2">
                    <span className="text-[10px] font-extrabold uppercase text-red-700 block mb-0.5">
                      Canonical Earth Reality:
                    </span>
                    <p className="text-slate-800 font-medium">{effect.canonicalReality}</p>
                  </div>

                  <div className="bg-cyan-50 border border-cyan-400 p-2">
                    <span className="text-[10px] font-extrabold uppercase text-cyan-800 block mb-0.5">
                      Vortex Divergent Reality:
                    </span>
                    <p className="text-slate-900 font-bold">{effect.divergentReality}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spacetime Verdict Analysis */}
        <div className="bg-amber-200/60 border-2 border-black p-4 text-xs sm:text-sm text-slate-900">
          <span className="font-black comic-font text-base uppercase text-black block mb-1">
            Historical Synthesis Verdict:
          </span>
          <p className="leading-relaxed font-medium">{selectedBranch.verdictAnalysis}</p>
        </div>
      </div>

      {/* CUSTOM WHAT-IF SPACETIME LAB */}
      <div className="comic-box-lg bg-[#FAF6ED] p-6 border-4 border-black relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 halftone-dots pointer-events-none" />

        <div className="flex items-center gap-2 mb-2">
          <span className="comic-caption-tape bg-cyan-400 text-black text-xs">
            Student & Historian Lab
          </span>
          <span className="text-xs font-bold text-slate-600 font-mono">FRACTURE SIMULATOR</span>
        </div>

        <h3 className="text-2xl sm:text-4xl font-black comic-font uppercase text-slate-950 leading-tight mb-2">
          Design Your Own Spacetime Divergence
        </h3>
        <p className="text-sm text-slate-700 max-w-2xl mb-6">
          Hypothesize any turning point in world history. Configure the parameters below and trigger our timeline divergence generator to create a custom 4-panel comic study branch!
        </p>

        {/* Quick presets for students */}
        <div className="mb-6">
          <span className="text-xs font-bold uppercase text-slate-500 block mb-2">
            Suggested Historical Divergence Spark Questions:
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              {
                label: 'What if the Library of Alexandria never burned?',
                prompt: 'What if the Great Library of Alexandria had never burned, preserving ancient engineering and trigonometry treatises?',
                year: '48 BCE',
                era: 'ancient' as const
              },
              {
                label: 'What if the 1857 Indian Rebellion succeeded?',
                prompt: 'What if the 1857 Indian Rebellion expelled the British East India Company and established a sovereign federal confederation under Bahadur Shah II?',
                year: '1857 CE',
                era: 'modern' as const
              },
              {
                label: 'What if Emperor Ashoka conquered Southeast Asia?',
                prompt: 'What if Emperor Ashoka continued aggressive military expansion eastward into Burma and Yunnan instead of adopting Buddhist pacifism?',
                year: '261 BCE',
                era: 'ancient' as const
              },
              {
                label: 'What if the Song Dynasty initiated the Industrial Revolution?',
                prompt: 'What if the Song Dynasty in 11th century China successfully mechanized iron production with coal steam engines 700 years early?',
                year: '1080 CE',
                era: 'medieval' as const
              }
            ].map((preset) => (
              <button
                key={preset.label}
                onClick={() => loadPromptPreset(preset.prompt, preset.year, preset.era)}
                className="comic-button px-2.5 py-1 text-xs bg-white text-slate-800 hover:bg-amber-100 flex items-center gap-1 cursor-pointer"
              >
                <span>{preset.label}</span>
                <ArrowRight className="w-3 h-3 text-amber-600" />
              </button>
            ))}
          </div>
        </div>

        {/* Simulation Form */}
        <form onSubmit={handleSimulateCustom} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8">
              <label htmlFor="divergence-prompt" className="block text-xs font-black uppercase tracking-wider text-slate-900 mb-1.5">
                Historical Divergence Question:
              </label>
              <textarea
                id="divergence-prompt"
                rows={3}
                placeholder="e.g. What if Alexander the Great had marched west toward Rome instead of east to India?"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                className="w-full p-3 bg-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-cyan-400"
                required
              />
            </div>

            <div className="md:col-span-4 space-y-3">
              <div>
                <label htmlFor="target-year" className="block text-xs font-black uppercase tracking-wider text-slate-900 mb-1">
                  Divergence Year / Date:
                </label>
                <input
                  id="target-year"
                  type="text"
                  placeholder="e.g. 323 BCE or 1453 CE"
                  value={customYear}
                  onChange={(e) => setCustomYear(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs font-bold focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="historical-era" className="block text-xs font-black uppercase tracking-wider text-slate-900 mb-1">
                  Historical Era:
                </label>
                <select
                  id="historical-era"
                  value={customEra}
                  onChange={(e) => setCustomEra(e.target.value as 'ancient' | 'medieval' | 'early-modern' | 'modern')}
                  className="w-full px-3 py-1.5 bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs font-bold focus:outline-none cursor-pointer"
                >
                  <option value="ancient">Ancient History (3300 BCE – 500 CE)</option>
                  <option value="medieval">Medieval Period (500 – 1500 CE)</option>
                  <option value="early-modern">Early Modern Period (1500 – 1800 CE)</option>
                  <option value="modern">Modern & Contemporary (1800 – Present)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Dials / Parameters */}
          <div className="bg-white border-2 border-black p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 mb-3">
              <Sliders className="w-4 h-4 text-cyan-600" />
              <span className="text-xs font-black uppercase text-slate-900">
                Spacetime Parameter Dials:
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Tech Acceleration */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                  <span>Tech Acceleration:</span>
                  <span className="font-mono text-cyan-700">{techAcc}x Speed</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={techAcc}
                  onChange={(e) => setTechAcc(Number(e.target.value))}
                  className="w-full accent-cyan-600 cursor-pointer"
                />
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  1 = Medieval Stagnation · 5 = Hyper-Industrial Leap
                </span>
              </div>

              {/* Geopolitical Stability */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                  <span>Geopolitical Stability:</span>
                  <span className="font-mono text-amber-700">Tier {geoStab}/5</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={geoStab}
                  onChange={(e) => setGeoStab(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  1 = Fractured Warlords · 5 = Continental Super-Empire
                </span>
              </div>

              {/* Cultural Fusion */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                  <span>Cultural Fusion Index:</span>
                  <span className="font-mono text-emerald-700">Level {cultFusion}/5</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={cultFusion}
                  onChange={(e) => setCultFusion(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  1 = Strict Isolationism · 5 = Global Syncretism
                </span>
              </div>
            </div>
          </div>

          {/* Submit Simulation Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSimulating || !customPrompt.trim()}
              className="comic-button px-6 py-3 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 text-black text-sm font-extrabold uppercase tracking-wide flex items-center gap-2 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              {isSimulating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Calculating Spacetime Cascade...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Fracture Spacetime & Simulate Timeline</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
