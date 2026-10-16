import React, { useState } from 'react';
import {
  RotateCcw,
  CheckCircle2,
  XCircle,
  Award,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Compass,
  Layers,
  BookOpen,
  Volume2
} from 'lucide-react';
import { HISTORY_EVENTS, QUIZ_QUESTIONS, HistoryEvent, QuizQuestion } from '../data/historyData';
import { soundEngine, ComicNarrator } from '../utils/audio';

interface StudyDeckProps {
  mode: 'flashcards' | 'quiz';
  onSwitchMode: (mode: 'flashcards' | 'quiz') => void;
}

export const StudyDeck: React.FC<StudyDeckProps> = ({
  mode,
  onSwitchMode,
}) => {
  // Flashcards State
  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set());

  // Quiz State
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const filteredCards = HISTORY_EVENTS.filter(
    (e) => selectedEra === 'all' || e.era === selectedEra
  );

  const currentCard: HistoryEvent | undefined = filteredCards[currentCardIndex] || filteredCards[0];
  const currentQuestion: QuizQuestion = QUIZ_QUESTIONS[currentQuizIndex];

  // Flashcards navigation
  const handleFlipCard = () => {
    soundEngine.playFlip();
    setIsFlipped(!isFlipped);
  };

  const handleNextCard = () => {
    soundEngine.playFlip();
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrevCard = () => {
    soundEngine.playFlip();
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleToggleMastered = (id: string) => {
    soundEngine.playPow();
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleShuffle = () => {
    soundEngine.playFlip();
    setIsFlipped(false);
    setCurrentCardIndex(Math.floor(Math.random() * filteredCards.length));
  };

  // Quiz navigation
  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    soundEngine.playFlip();
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);

    if (selectedOption === currentQuestion.correctIndex) {
      soundEngine.playVictory();
      setScore((s) => s + 1);
    } else {
      soundEngine.playPow();
    }
  };

  const handleNextQuestion = () => {
    soundEngine.playFlip();
    if (currentQuizIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuizIndex((i) => i + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    soundEngine.playVortex();
    setCurrentQuizIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <section className="py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Mode Selector Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b-3 border-black">
        <div>
          <div className="comic-caption-tape bg-amber-300 text-black text-xs mb-1">
            Training & Mastery Deck
          </div>
          <h2 className="text-3xl sm:text-5xl font-black comic-font uppercase text-slate-950">
            {mode === 'flashcards' ? 'Spacetime Flashcards' : 'Chrono-Battle Quiz'}
          </h2>
        </div>

        {/* Segmented Mode Button Control */}
        <div className="flex items-center gap-1 p-1 bg-amber-100 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <button
            onClick={() => {
              soundEngine.playFlip();
              onSwitchMode('flashcards');
            }}
            className={`px-4 py-1.5 text-xs font-bold uppercase transition-colors cursor-pointer ${
              mode === 'flashcards' ? 'bg-black text-yellow-300' : 'text-slate-800 hover:text-black'
            }`}
          >
            Flashcards Deck
          </button>
          <button
            onClick={() => {
              soundEngine.playFlip();
              onSwitchMode('quiz');
            }}
            className={`px-4 py-1.5 text-xs font-bold uppercase transition-colors cursor-pointer ${
              mode === 'quiz' ? 'bg-black text-yellow-300' : 'text-slate-800 hover:text-black'
            }`}
          >
            Chrono-Quiz
          </button>
        </div>
      </div>

      {/* MODE 1: FLASHCARDS */}
      {mode === 'flashcards' && (
        <div className="space-y-6">
          {/* Era Filter Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1 shrink-0">
              <Layers className="w-3.5 h-3.5" /> Filter Era:
            </span>
            {[
              { id: 'all', label: 'All 23 Events' },
              { id: 'ancient', label: 'Ancient (3300 BCE – 500 CE)' },
              { id: 'medieval', label: 'Medieval (500 – 1500 CE)' },
              { id: 'early-modern', label: 'Early Modern (1500 – 1800)' },
              { id: 'modern', label: 'Modern (1800 – Present)' }
            ].map((era) => (
              <button
                key={era.id}
                onClick={() => {
                  soundEngine.playFlip();
                  setSelectedEra(era.id);
                  setCurrentCardIndex(0);
                  setIsFlipped(false);
                }}
                className={`comic-button px-3 py-1 text-xs font-bold whitespace-nowrap cursor-pointer ${
                  selectedEra === era.id
                    ? 'bg-amber-400 text-black border-2 border-black'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {era.label}
              </button>
            ))}
          </div>

          {/* Flashcard Component */}
          {currentCard && (
            <div className="max-w-2xl mx-auto">
              <div
                onClick={handleFlipCard}
                className="comic-box-lg bg-white p-6 sm:p-8 min-h-[380px] flex flex-col justify-between cursor-pointer relative group transition-transform duration-200 hover:scale-[1.01]"
              >
                {/* Top Corner Details */}
                <div className="flex items-center justify-between border-b-2 border-black pb-3">
                  <div className="flex items-center gap-2">
                    <span className="comic-caption-tape bg-red-600 text-white text-xs">
                      {currentCard.year}
                    </span>
                    <span className="text-xs font-bold text-slate-600 uppercase">
                      {currentCard.eraLabel} · {currentCard.region}
                    </span>
                  </div>

                  <span className="text-xs font-mono font-bold text-slate-400">
                    Card {currentCardIndex + 1} / {filteredCards.length}
                  </span>
                </div>

                {/* Card Face: Front or Back */}
                {!isFlipped ? (
                  /* FRONT OF CARD */
                  <div className="py-8 text-center space-y-4">
                    <div className="text-xs font-black uppercase text-amber-600 tracking-wider">
                      {currentCard.comicSubtitle}
                    </div>
                    <h3 className="text-2xl sm:text-4xl font-black comic-font uppercase text-slate-950 leading-tight">
                      {currentCard.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 font-medium max-w-lg mx-auto">
                      {currentCard.summary}
                    </p>
                    <div className="pt-4">
                      <span className="comic-caption-tape bg-yellow-200 text-black text-xs">
                        Click card to flip for historical analysis & takeaways ➔
                      </span>
                    </div>
                  </div>
                ) : (
                  /* BACK OF CARD */
                  <div className="py-4 space-y-4">
                    <div className="bg-amber-50 border-2 border-black p-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
                      <span className="font-black text-black uppercase block mb-1">Deep Historical Analysis:</span>
                      {currentCard.deepAnalysis}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="bg-white border-2 border-black p-2.5">
                        <span className="font-extrabold text-black uppercase block mb-1">Key Figures:</span>
                        <p className="text-slate-700">{currentCard.keyFigures.join(' · ')}</p>
                      </div>

                      <div className="bg-white border-2 border-black p-2.5">
                        <span className="font-extrabold text-black uppercase block mb-1">Primary Artifact:</span>
                        <p className="text-slate-700">{currentCard.primaryArtifact}</p>
                      </div>
                    </div>

                    <div className="bg-cyan-50 border border-cyan-400 p-2.5 text-xs text-cyan-950 font-medium">
                      <span className="font-black text-cyan-800 uppercase block mb-0.5">Curriculum Takeaway:</span>
                      {currentCard.curriculumHighlight}
                    </div>
                  </div>
                )}

                {/* Bottom Actions */}
                <div className="flex items-center justify-between pt-3 border-t-2 border-black text-xs font-bold">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleMastered(currentCard.id);
                    }}
                    className={`comic-button px-3 py-1 flex items-center gap-1.5 cursor-pointer ${
                      masteredIds.has(currentCard.id)
                        ? 'bg-emerald-400 text-black'
                        : 'bg-white text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{masteredIds.has(currentCard.id) ? 'Mastered!' : 'Mark Mastered'}</span>
                  </button>

                  <span className="text-slate-500 font-mono">
                    Mastered: {masteredIds.size} / {filteredCards.length}
                  </span>
                </div>
              </div>

              {/* Navigation Bar */}
              <div className="flex items-center justify-between gap-4 mt-4">
                <button
                  onClick={handlePrevCard}
                  className="comic-button px-4 py-2 bg-white text-slate-900 font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleShuffle}
                    className="comic-button px-3 py-2 bg-amber-300 text-black font-bold text-xs flex items-center gap-1 cursor-pointer"
                    title="Random card"
                  >
                    <Shuffle className="w-4 h-4" />
                    <span className="hidden sm:inline">Shuffle</span>
                  </button>

                  <button
                    onClick={handleFlipCard}
                    className="comic-button px-4 py-2 bg-yellow-300 text-black font-extrabold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Flip Card</span>
                  </button>
                </div>

                <button
                  onClick={handleNextCard}
                  className="comic-button px-4 py-2 bg-amber-400 text-black font-extrabold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: CHRONO-BATTLE QUIZ */}
      {mode === 'quiz' && (
        <div className="max-w-2xl mx-auto">
          {!quizFinished ? (
            <div className="comic-box-lg bg-white p-6 sm:p-8">
              {/* Question Header & Progress Bar */}
              <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
                <span className="comic-caption-tape bg-red-600 text-white text-xs">
                  Question {currentQuizIndex + 1} of {QUIZ_QUESTIONS.length}
                </span>

                <span className="text-xs font-mono font-bold text-slate-600">
                  Current Score: {score}
                </span>
              </div>

              {/* Progress track */}
              <div className="w-full h-2.5 bg-slate-200 border border-black mb-6">
                <div
                  className="h-full bg-amber-400 border-r border-black transition-all duration-300"
                  style={{
                    width: `${((currentQuizIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`
                  }}
                />
              </div>

              {/* Question Text */}
              <h3 className="text-xl sm:text-2xl font-black comic-font uppercase text-slate-950 mb-6 leading-snug">
                {currentQuestion.question}
              </h3>

              {/* Multiple Choice Options */}
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, idx) => {
                  let optionStyle = 'bg-white hover:bg-amber-50 border-2 border-black text-slate-900';

                  if (isSubmitted) {
                    if (idx === currentQuestion.correctIndex) {
                      optionStyle = 'bg-emerald-300 border-3 border-black text-black font-extrabold';
                    } else if (idx === selectedOption) {
                      optionStyle = 'bg-rose-300 border-3 border-black text-black';
                    } else {
                      optionStyle = 'bg-slate-100 border-2 border-slate-300 text-slate-400';
                    }
                  } else if (idx === selectedOption) {
                    optionStyle = 'bg-amber-300 border-3 border-black text-black font-extrabold';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isSubmitted}
                      className={`w-full p-3.5 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${optionStyle}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="w-6 h-6 border-2 border-black bg-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="flex-1 leading-snug">{option}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation upon submit */}
              {isSubmitted && (
                <div
                  className={`p-4 border-2 border-black mb-6 text-xs sm:text-sm ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'bg-emerald-50 text-emerald-950'
                      : 'bg-rose-50 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-2 font-black comic-font text-base uppercase mb-1">
                    {selectedOption === currentQuestion.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span>KAPOW! CORRECT ANSWER!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-rose-600" />
                        <span>TIMELINE ERROR!</span>
                      </>
                    )}
                  </div>
                  <p className="leading-relaxed font-medium">{currentQuestion.explanation}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end pt-4 border-t-2 border-black">
                {!isSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="comic-button px-6 py-2.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-black text-xs font-black uppercase tracking-wider cursor-pointer"
                  >
                    Lock In Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="comic-button px-6 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {currentQuizIndex + 1 < QUIZ_QUESTIONS.length ? 'Next Battle Question' : 'View Final Score'}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* QUIZ FINISHED REPORT CARD */
            <div className="comic-box-lg bg-white p-8 text-center space-y-6">
              <div className="inline-block p-4 bg-amber-300 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <Award className="w-12 h-12 text-black mx-auto" />
              </div>

              <div>
                <span className="comic-caption-tape bg-red-600 text-white text-xs mb-2">
                  Official Battle Report
                </span>
                <h3 className="text-3xl sm:text-5xl font-black comic-font uppercase text-slate-950">
                  {score >= 8
                    ? 'MASTER OF THE TIMESTREAM!'
                    : score >= 5
                    ? 'HONORABLE TIME AGENT!'
                    : 'CADET HISTORIAN!'}
                </h3>
                <p className="text-base text-slate-700 font-medium mt-1">
                  You scored <strong className="font-bold text-black">{score}</strong> out of{' '}
                  <strong className="font-bold text-black">{QUIZ_QUESTIONS.length}</strong>!
                </p>
              </div>

              {/* Stamp rating */}
              <div className="inline-block border-4 border-dashed border-red-600 p-3 rotate-[-2deg] font-black comic-font text-2xl text-red-600 uppercase">
                {score >= 8 ? 'CERTIFIED HISTORIAN GRADE A+' : 'READY FOR RE-TRAINING'}
              </div>

              <div className="pt-4 flex justify-center gap-4">
                <button
                  onClick={handleRestartQuiz}
                  className="comic-button px-6 py-3 bg-amber-400 hover:bg-amber-300 text-black text-xs font-black uppercase flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Battle Quiz</span>
                </button>

                <button
                  onClick={() => onSwitchMode('flashcards')}
                  className="comic-button px-6 py-3 bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-black uppercase flex items-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Review Flashcards</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
