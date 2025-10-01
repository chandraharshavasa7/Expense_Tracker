import React from 'react';

interface ProgressBarProps {
  value: number;
  variant?: 'expense' | 'income';
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, variant = 'expense' }) => {
  const progress = Math.min(100, Math.max(0, value));
  
  let colorClass = 'bg-green-500';

  if (variant === 'expense') {
    if (progress > 90) {
      colorClass = 'bg-red-500';
    } else if (progress > 70) {
      colorClass = 'bg-yellow-500';
    }
  } else {
    colorClass = 'bg-teal-500';
  }


  return (
    <div className="w-full bg-gray-700 rounded-full h-4">
      <div
        className={`h-4 rounded-full transition-all duration-500 ease-out ${colorClass}`}
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;