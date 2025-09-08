
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const progressPercentage = ((current + 1) / total) * 100;

  return (
    <div className="w-full max-w-sm mx-auto bg-white/20 rounded-full h-1.5 backdrop-blur-sm">
      <div
        className="bg-white h-1.5 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${progressPercentage}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
