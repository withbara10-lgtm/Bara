import React, { useState, useEffect } from 'react';
import { READING_QUOTES, ReadingQuote } from '../data/quotesData';
import { 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  BookOpen, 
  Bookmark, 
  RefreshCw,
  Feather,
  Heart
} from 'lucide-react';

export const QuoteHero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [likedQuotes, setLikedQuotes] = useState<Record<string, number>>({});

  const currentQuote: ReadingQuote = READING_QUOTES[currentIndex];

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % READING_QUOTES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % READING_QUOTES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + READING_QUOTES.length) % READING_QUOTES.length);
  };

  const handleLike = (id: string) => {
    setLikedQuotes((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <div className="relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 bg-gradient-to-r my-4 border border-amber-900/30">
      {/* Background Gradient & Animated Glow */}
      <div className={`absolute inset-0 bg-gradient-to-r ${currentQuote.bgGradient} transition-colors duration-1000 opacity-95`} />
      
      {/* Subtle Book Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative z-10 px-6 sm:px-10 py-8 sm:py-12 text-white">
        {/* Header Tag */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-black px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>오늘의 독서 명언 • {currentQuote.tag}</span>
            </span>

            <span className="text-[11px] text-amber-100/70 hidden sm:inline-block">
              ({currentIndex + 1} / {READING_QUOTES.length})
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className={`p-2 rounded-full border backdrop-blur-md transition-all text-xs font-semibold flex items-center gap-1 px-3 ${
                isAutoPlay
                  ? 'bg-amber-400/20 border-amber-300/40 text-amber-200'
                  : 'bg-white/10 border-white/20 text-white'
              }`}
              title="자동 재생 토글"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAutoPlay ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{isAutoPlay ? '자동 순환' : '일시정지'}</span>
            </button>

            <button
              onClick={handlePrev}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-white"
              title="이전 명언"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={handleNext}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-white"
              title="다음 명언"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quote Content Card */}
        <div className="max-w-4xl mx-auto my-4 sm:my-6 space-y-4 text-center sm:text-left transition-all duration-500">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <Quote className="w-10 h-10 text-amber-300/60 shrink-0 transform -scale-x-100" />
            
            <div className="space-y-3">
              <p className="text-xl sm:text-2xl md:text-3xl font-serif font-extrabold leading-snug tracking-tight text-amber-50 drop-shadow-sm">
                "{currentQuote.quote}"
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm text-amber-200/90 font-medium pt-1">
                <span className="font-bold text-white flex items-center gap-1">
                  <Feather className="w-3.5 h-3.5 text-amber-400" />
                  {currentQuote.author}
                </span>
                <span>•</span>
                <span className="italic bg-white/10 px-2.5 py-0.5 rounded-md border border-white/10">
                  『{currentQuote.book}』
                </span>

                <button
                  onClick={() => handleLike(currentQuote.id)}
                  className="ml-auto flex items-center gap-1 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-300/40 text-rose-200 px-3 py-1 rounded-full text-xs transition-colors"
                >
                  <Heart className="w-3.5 h-3.5 fill-rose-300 text-rose-300" />
                  <span>마음 울림 ({likedQuotes[currentQuote.id] || 0})</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dots Navigation Indicator */}
        <div className="flex justify-center items-center space-x-2 pt-4">
          {READING_QUOTES.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-8 bg-amber-400 shadow-sm'
                  : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              title={`${idx + 1}번째 명언 보기`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
