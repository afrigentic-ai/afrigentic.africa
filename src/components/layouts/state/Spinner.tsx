import React from 'react';
import { LoaderCircle } from 'lucide-react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', color = 'brand-orange', className = '' }) => {
  const sizeMap = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <LoaderCircle
        className={`animate-spin text-primary-strong ${sizeMap[size]}`}
        role="status"
        aria-label={`loading ${color}`}
      />
    </div>
  );
};

export default Spinner;
