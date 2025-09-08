
import React from 'react';
import PrevIcon from './icons/PrevIcon';
import NextIcon from './icons/NextIcon';
import PlayIcon from './icons/PlayIcon';
import PauseIcon from './icons/PauseIcon';
import SoundOnIcon from './icons/SoundOnIcon';
import SoundOffIcon from './icons/SoundOffIcon';
import FullscreenEnterIcon from './icons/FullscreenEnterIcon';
import FullscreenExitIcon from './icons/FullscreenExitIcon';

interface PresentationControlsProps {
  onPrev: () => void;
  onNext: () => void;
  onToggleAutoplay: () => void;
  isAutoplay: boolean;
  onToggleMute: () => void;
  isMuted: boolean;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
}

const ControlButton: React.FC<{ onClick: () => void; children: React.ReactNode; ariaLabel: string }> = ({ onClick, children, ariaLabel }) => (
  <button
    onClick={onClick}
    aria-label={ariaLabel}
    className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all duration-300 active:scale-90"
  >
    {children}
  </button>
);

const PresentationControls: React.FC<PresentationControlsProps> = ({
  onPrev,
  onNext,
  onToggleAutoplay,
  isAutoplay,
  onToggleMute,
  isMuted,
  onToggleFullscreen,
  isFullscreen,
}) => {
  return (
    <div className="flex items-center justify-center gap-2 md:gap-4 mt-4">
      <ControlButton onClick={onPrev} ariaLabel="Previous slide">
        <PrevIcon className="w-6 h-6" />
      </ControlButton>
      
      <ControlButton onClick={onToggleAutoplay} ariaLabel={isAutoplay ? "Pause autoplay" : "Start autoplay"}>
        {isAutoplay ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6" />}
      </ControlButton>

      <ControlButton onClick={onNext} ariaLabel="Next slide">
        <NextIcon className="w-6 h-6" />
      </ControlButton>
      
      <div className="w-px h-8 bg-white/20 mx-2 md:mx-4"></div>

      <ControlButton onClick={onToggleMute} ariaLabel={isMuted ? "Unmute audio" : "Mute audio"}>
        {isMuted ? <SoundOffIcon className="w-6 h-6" /> : <SoundOnIcon className="w-6 h-6" />}
      </ControlButton>

      <ControlButton onClick={onToggleFullscreen} ariaLabel={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
        {isFullscreen ? <FullscreenExitIcon className="w-6 h-6" /> : <FullscreenEnterIcon className="w-6 h-6" />}
      </ControlButton>
    </div>
  );
};

export default PresentationControls;
