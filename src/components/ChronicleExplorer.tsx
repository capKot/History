import React, { useState } from 'react';
import {
  Search,
  Volume2,
  VolumeX,
  Sparkles,
  ExternalLink,
  Calendar,
  Layers,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { HistoryEvent, HISTORY_EVENTS, ERAS } from '../data/historyData';
import { soundEngine, ComicNarrator } from '../utils/audio';

interface ChronicleExplorerProps {
  onSelectEvent: (event: HistoryEvent) => void;
  onExploreAlternate: (eventId: string, scenarioSpark: string) => void;
}

export const ChronicleExplorer: React.FC<ChronicleExplorerProps> = ({
  onSelectEvent,
  onExploreAlternate,
}) => {
  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'panels' | 'timeline'>('panels');
  const [currentlySpeakingId, setCurrentlySpeakingId] = useState<string | null>(null);

  const filteredEvents = HISTORY_EVENTS.filter((evt) => {
    const matchesEra = selectedEra === 'all' || evt.era === selectedEra;
    const matchesRegion = selectedRegion === 'all' || evt.region === selectedRegion;
    const matchesSearch =
      searchQuery.trim() === '' ||
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.deepAnalysis.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.keyFigures.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
      evt.year.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesEra && matchesRegion && matchesSearch;
  });

  const handleSpeak = (evt: HistoryEvent) => {
    if (currentlySpeakingId === evt.id) {
      ComicNarrator.stop();
      setCurrentlySpeakingId(null);
    } else {
      soundEngine.playFlip();
      setCurrentlySpeakingId(evt.id);
      const narration = `${evt.title}. Year: ${evt.year}. Era: ${evt.eraLabel}. ${evt.summary} Historical context: ${evt.deepAnalysis}`;
      ComicNarrator.speak(narration, () => {
        setCurrentlySpeakingId(null);
      });
    }
  };

  const handleAlternateClick = (evt: HistoryEvent) => {
    soundEngine.playVortex();
    onExploreAlternate(evt.id, evt.whatIfSpark);
  };

  return (
    <section id="chronicles" className="py-10 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header and Filter Controls */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="comic-caption-tape bg-amber-300 text-black text-xs mb-2">
              The Canonical Spacetime Record
            </div>
            <h2 className="text-3xl sm:text-5xl font-black comic-font uppercase text-slate-950 tracking-tight">
              World History Chronicles
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-xl">
              From the emergence of Sumerian cuneiform and Harappan urbanism to the Cold War and the Indian Constitution.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 p-1 bg-amber-100/70 border-2 border-black rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <button
              onClick={() => {
                soundEngine.playFlip();
                setViewMode('panels');
              }}
              className={`px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                viewMode === 'panels'
                  ? 'bg-black text-yellow-300'
                  : 'text-slate-800 hover:text-black'
              }`}
            >
              Comic Panels
            </button>
            <button
              onClick={() => {
                soundEngine.playFlip();
                setViewMode('timeline');
              }}
              className={`px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                viewMode === 'timeline'
                  ? 'bg-black text-yellow-300'
                  : 'text-slate-800 hover:text-black'
              }`}
            >
              Timeline Ribbon
            </button>
          </div>
        </div>

        {/* Filter Toolbar: Eras + Region + Search */}
        <div className="bg-[#FFFDF7] border-3 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
          {/* Era Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5" /> Eras:
            </span>
            {ERAS.map((era) => (
              <button
                key={era.id}
                onClick={() => {
                  soundEngine.playFlip();
                  setSelectedEra(era.id);
                }}
                className={`comic-button px-3 py-1 text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedEra === era.id
                    ? 'bg-amber-400 text-black border-2 border-black'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-300'
                }`}
              >
                {era.label}
              </button>
            ))}
          </div>

          {/* Secondary Controls: Region Filters & Search */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t-2 border-black/10">
            {/* Region select */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
              <select
                aria-label="Filter events by geographical region"
                value={selectedRegion}
                onChange={(e) => {
                  soundEngine.playFlip();
                  setSelectedRegion(e.target.value);
                }}
                className="w-full sm:w-auto bg-white border-2 border-black px-2.5 py-1 text-xs font-bold text-slate-900 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:outline-none"
              >
                <option value="all">All Regions</option>
                <option value="South Asia">South Asia / India</option>
                <option value="Europe">Europe & Mediterranean</option>
                <option value="Middle East">Middle East & Egypt</option>
                <option value="East Asia">East Asia / China</option>
                <option value="Americas / Global">Americas & Global</option>
              </select>

              <span className="text-xs font-bold text-slate-500 ml-2">
                Showing <strong className="text-black">{filteredEvents.length}</strong> canonical events
              </span>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search events, figures (e.g. Ashoka, Caesar)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs font-semibold bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredEvents.length === 0 && (
        <div className="comic-box p-8 text-center bg-white my-8">
          <div className="comic-font text-3xl uppercase text-red-600 mb-2">NO RECORDS FOUND IN VORTEX!</div>
          <p className="text-sm text-slate-600 mb-4">Try clearing your search query or picking a broader era filter.</p>
          <button
            onClick={() => {
              setSelectedEra('all');
              setSelectedRegion('all');
              setSearchQuery('');
            }}
            className="comic-button px-4 py-2 bg-amber-300 font-bold text-xs"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* VIEW 1: COMIC PANELS GRID VIEW */}
      {viewMode === 'panels' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((evt) => (
            <article
              key={evt.id}
              className="comic-box bg-white flex flex-col justify-between overflow-hidden group hover:-translate-y-1 transition-transform duration-200"
            >
              {/* Card Header & Era Banner */}
              <div className="p-4 border-b-2 border-black bg-amber-50/60 relative">
                {/* Comic sound effect sticker */}
                <span className="absolute -top-3 -right-2 bg-red-500 text-white font-black comic-font text-xs uppercase px-2 py-0.5 border-2 border-black rotate-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  {evt.comicSoundEffect}
                </span>

                <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-600 mb-1">
                  <span className="flex items-center gap-1 text-slate-900 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    {evt.year}
                  </span>
                  <span className="text-xs uppercase text-slate-500 tracking-wider">
                    {evt.region}
                  </span>
                </div>

                <h3 className="text-xl font-black comic-font uppercase text-slate-950 leading-tight">
                  {evt.title}
                </h3>

                <div className="text-[11px] font-extrabold uppercase text-amber-800 tracking-wide mt-1">
                  {evt.comicSubtitle}
                </div>
              </div>

              {/* Optional Illustrated Comic Panel if available */}
              {evt.image && (
                <div className="relative aspect-16/10 border-b-2 border-black overflow-hidden bg-black">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 comic-caption-tape bg-yellow-300 text-black text-[10px]">
                    ARCHIVAL RECORD
                  </div>
                </div>
              )}

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-normal">
                  {evt.summary}
                </p>

                {/* Key figures: clean unboxed metadata with separators (no pill envelopes) */}
                <div className="text-xs text-slate-600 pt-2 border-t border-slate-200">
                  <span className="font-bold text-slate-900">Key Figures: </span>
                  {evt.keyFigures.map((fig, idx) => (
                    <React.Fragment key={fig}>
                      <span>{fig}</span>
                      {idx < evt.keyFigures.length - 1 && (
                        <span className="mx-1 text-slate-400" aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* What-if preview banner */}
                <div className="bg-cyan-50 border border-cyan-400 p-2.5 text-xs text-cyan-950 font-medium">
                  <span className="font-extrabold text-cyan-800 uppercase block text-[10px] tracking-wider mb-0.5">
                    Multiverse Divergence Spark:
                  </span>
                  “{evt.whatIfSpark}”
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="p-3 bg-amber-50 border-t-2 border-black flex items-center justify-between gap-2">
                <button
                  onClick={() => handleSpeak(evt)}
                  className={`comic-button px-2.5 py-1 text-xs font-bold flex items-center gap-1 cursor-pointer ${
                    currentlySpeakingId === evt.id ? 'bg-red-400 text-white' : 'bg-white text-slate-900'
                  }`}
                  title="Listen to dramatic narration"
                >
                  {currentlySpeakingId === evt.id ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Stop Voice</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-amber-600" />
                      <span>Listen</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      soundEngine.playFlip();
                      onSelectEvent(evt);
                    }}
                    className="comic-button px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold cursor-pointer"
                  >
                    Deep Dive
                  </button>

                  <button
                    onClick={() => handleAlternateClick(evt)}
                    className="comic-button px-2.5 py-1 bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                    title="Simulate alternate reality"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Fracture</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* VIEW 2: TIMELINE RIBBON VIEW */}
      {viewMode === 'timeline' && (
        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-3 sm:before:left-5 before:top-2 before:bottom-2 before:w-1 before:bg-black">
          {filteredEvents.map((evt) => (
            <div key={evt.id} className="relative group">
              {/* Spacetime Node Pin */}
              <div className="absolute -left-6 sm:-left-10 top-3 w-6 h-6 rounded-none bg-amber-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center font-bold text-xs">
                ✦
              </div>

              {/* Timeline Card */}
              <div className="comic-box bg-white p-5 hover:-translate-y-0.5 transition-transform">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 mb-3 border-b-2 border-black/10">
                  <div className="flex items-center gap-3">
                    <span className="comic-caption-tape bg-red-500 text-white text-xs">
                      {evt.year}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black comic-font uppercase text-slate-950">
                      {evt.title}
                    </h3>
                  </div>

                  {/* Clean unboxed metadata with separators */}
                  <div className="text-xs font-semibold text-slate-500 flex items-center gap-2">
                    <span>{evt.eraLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{evt.region}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-800 leading-relaxed mb-3">
                  {evt.deepAnalysis}
                </p>

                {/* Consequences Checkmarks */}
                <div className="bg-amber-50/70 border border-black/20 p-3 mb-3">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-800 block mb-1.5">
                    Historical Consequences & Structural Impact:
                  </span>
                  <ul className="space-y-1">
                    {evt.consequences.map((c, i) => (
                      <li key={i} className="text-xs text-slate-700 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                  <div className="text-slate-600 font-medium">
                    <strong className="text-black">Primary Artifact:</strong> {evt.primaryArtifact}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleSpeak(evt)}
                      className="comic-button px-3 py-1 bg-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-amber-600" />
                      <span>{currentlySpeakingId === evt.id ? 'Stop Voice' : 'Narration'}</span>
                    </button>
                    <button
                      onClick={() => {
                        soundEngine.playFlip();
                        onSelectEvent(evt);
                      }}
                      className="comic-button px-3 py-1 bg-amber-300 hover:bg-amber-400 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Detailed Card</span>
                    </button>
                    <button
                      onClick={() => handleAlternateClick(evt)}
                      className="comic-button px-3 py-1 bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Test What-If</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
