
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SLIDES } from './constants';
import { SlideContent } from './types';
import PresentationControls from './components/PresentationControls';
import ProgressBar from './components/ProgressBar';
import YouTubeIcon from './components/icons/YouTubeIcon';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const autoplayIntervalRef = useRef<number | null>(null);
  const presentationRef = useRef<HTMLDivElement>(null);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const toggleAutoplay = () => {
    setIsAutoplay((prev) => !prev);
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      if (audioRef.current) {
        audioRef.current.muted = !prev;
        if (prev) { // if it was muted, play now
            audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        }
      }
      return !prev;
    });
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      presentationRef.current?.requestFullscreen().catch((err) => {
        alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (isAutoplay) {
      autoplayIntervalRef.current = window.setInterval(() => {
        handleNext();
      }, 7000); // 7 seconds per slide
    } else {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current);
      }
    }
    return () => {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current);
      }
    };
  }, [isAutoplay, handleNext]);
  
  const activeSlide: SlideContent = SLIDES[currentSlide];

  return (
    <main 
      ref={presentationRef} 
      className="w-screen h-screen bg-slate-900 flex flex-col items-center justify-center overflow-hidden font-sans relative select-none"
    >
      <div className="absolute inset-0 w-full h-full bg-black">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className="absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out"
            style={{
              opacity: index === currentSlide ? 1 : 0,
              zIndex: index === currentSlide ? 10 : 0,
              backgroundImage: `url(${slide.imageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
             <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center text-white text-center w-full max-w-4xl px-4 md:px-8 transition-all duration-700 ease-in-out">
          {SLIDES.map((slide, index) => (
              <div 
                  key={slide.id} 
                  className={`transition-all duration-700 ease-in-out w-full ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 absolute'}`}
                  style={{
                      pointerEvents: index === currentSlide ? 'auto' : 'none'
                  }}
              >
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-4" style={{textShadow: '0px 4px 15px rgba(0,0,0,0.5)'}}>{slide.title}</h1>
                  <p className="text-lg md:text-xl lg:text-2xl font-light max-w-2xl mx-auto" style={{textShadow: '0px 2px 10px rgba(0,0,0,0.7)'}}>{slide.text}</p>
                  {slide.youtubeId && (
                    <a
                      href={`https://www.youtube.com/watch?v=${slide.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white font-semibold transition-all duration-300 active:scale-95"
                    >
                      <YouTubeIcon className="w-6 h-6" />
                      Смотреть видео
                    </a>
                  )}
              </div>
          ))}
      </div>


      <div className="absolute bottom-0 left-0 right-0 z-30 p-4 md:p-8 flex flex-col">
        <ProgressBar current={currentSlide} total={SLIDES.length} />
        <PresentationControls
          onPrev={handlePrev}
          onNext={handleNext}
          onToggleAutoplay={toggleAutoplay}
          isAutoplay={isAutoplay}
          onToggleMute={toggleMute}
          isMuted={isMuted}
          onToggleFullscreen={toggleFullscreen}
          isFullscreen={isFullscreen}
        />
      </div>
      
      <audio ref={audioRef} loop muted>
        <source src="https://www.chosic.com/wp-content/uploads/2021/02/cinematic-ambient-background-music.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </main>
  );
};

export default App;
