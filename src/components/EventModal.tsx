import React, { useState } from 'react';
import { X, Volume2, VolumeX, Sparkles, CheckCircle2, Calendar, MapPin, Award } from 'lucide-react';
import { HistoryEvent } from '../data/historyData';
import { soundEngine, ComicNarrator } from '../utils/audio';

interface EventModalProps {
  event: HistoryEvent | null;
  onClose: () => void;
  onLaunchAlternate: (eventId: string, prompt: string) => void;
}

export const EventModal: React.FC<EventModalProps> = ({
  event,
  onClose,
  onLaunchAlternate,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  if (!event) return null;

  const handleSpeak = () => {
    if (isSpeaking) {
      ComicNarrator.stop();
      setIsSpeaking(false);
    } else {
      soundEngine.playFlip();
      setIsSpeaking(true);
      const text = `${event.title}. Year: ${event.year}. ${event.summary}. Deep analysis: ${event.deepAnalysis}. Curriculum notes: ${event.curriculumHighlight}`;
      ComicNarrator.speak(text, () => setIsSpeaking(false));
    }
  };

  const handleAlternate = () => {
    soundEngine.playVortex();
    onClose();
    onLaunchAlternate(event.id, event.whatIfSpark);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl comic-box-lg bg-white overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b-3 border-black bg-amber-100 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="comic-caption-tape bg-red-600 text-white text-xs">
                {event.year}
              </span>
              <span className="text-xs font-bold uppercase text-slate-700">
                {event.eraLabel} · {event.region}
              </span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-black comic-font uppercase text-slate-950 leading-tight">
              {event.title}
            </h3>
            <div className="text-xs font-black uppercase text-amber-800 tracking-wide mt-0.5">
              {event.comicSubtitle}
            </div>
          </div>

          <button
            onClick={() => {
              soundEngine.playFlip();
              if (isSpeaking) ComicNarrator.stop();
              onClose();
            }}
            className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors cursor-pointer shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Optional Illustration */}
          {event.image && (
            <div className="border-2 border-black overflow-hidden bg-black max-h-72">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* Core Summary */}
          <div className="comic-box bg-amber-50/70 p-4 border-2 border-black">
            <span className="font-extrabold text-xs uppercase tracking-wider text-amber-900 block mb-1">
              Archival Briefing:
            </span>
            <p className="text-sm sm:text-base text-slate-900 font-semibold leading-relaxed">
              {event.summary}
            </p>
          </div>

          {/* Deep Historical Analysis */}
          <div>
            <h4 className="text-lg font-black comic-font uppercase text-slate-950 mb-2">
              Deep Historical & Strategic Analysis
            </h4>
            <p className="text-sm text-slate-800 leading-relaxed font-normal">
              {event.deepAnalysis}
            </p>
          </div>

          {/* Key Figures & Primary Artifact Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 border-2 border-black p-3.5">
              <span className="text-xs font-black uppercase text-slate-900 block mb-1">
                Pivotal Historical Figures:
              </span>
              <p className="text-xs text-slate-700 font-semibold">
                {event.keyFigures.join(' · ')}
              </p>
            </div>

            <div className="bg-slate-50 border-2 border-black p-3.5">
              <span className="text-xs font-black uppercase text-slate-900 block mb-1">
                Primary Material Artifact:
              </span>
              <p className="text-xs text-slate-700 font-semibold">
                {event.primaryArtifact}
              </p>
            </div>
          </div>

          {/* Structural Consequences */}
          <div className="bg-white border-2 border-black p-4">
            <span className="text-xs font-black uppercase tracking-wider text-slate-900 block mb-2">
              Direct World Historical Consequences:
            </span>
            <ul className="space-y-1.5">
              {event.consequences.map((c, i) => (
                <li key={i} className="text-xs text-slate-800 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Curriculum Highlight */}
          <div className="bg-emerald-50 border border-emerald-400 p-3 text-xs text-emerald-950">
            <span className="font-extrabold uppercase text-emerald-800 block mb-0.5">
              Core Curriculum Anchor:
            </span>
            {event.curriculumHighlight}
          </div>

          {/* Alternate History Divergence Banner */}
          <div className="comic-box bg-cyan-100 p-4 border-2 border-black flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="comic-caption-tape bg-cyan-400 text-black text-[10px] mb-1">
                Alternate Reality Probe
              </span>
              <p className="text-xs sm:text-sm font-bold text-cyan-950">
                “{event.whatIfSpark}”
              </p>
            </div>

            <button
              onClick={handleAlternate}
              className="comic-button px-4 py-2 bg-black text-yellow-300 text-xs font-extrabold uppercase shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>Simulate Timeline</span>
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-amber-50 border-t-3 border-black flex items-center justify-between">
          <button
            onClick={handleSpeak}
            className={`comic-button px-4 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              isSpeaking ? 'bg-red-500 text-white' : 'bg-white text-slate-900'
            }`}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-4 h-4" />
                <span>Stop Narration</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-amber-600" />
                <span>Listen to Record</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              soundEngine.playFlip();
              if (isSpeaking) ComicNarrator.stop();
              onClose();
            }}
            className="comic-button px-5 py-2 bg-amber-400 hover:bg-amber-300 text-black text-xs font-black uppercase cursor-pointer"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
