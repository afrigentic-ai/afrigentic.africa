import React from 'react';
import Spinner from './Spinner';

interface LoadingFallbackProps {
  message?: string;
  className?: string;
  fullScreen?: boolean;
}

const LoadingFallback: React.FC<LoadingFallbackProps> = ({
  message = 'Loading…',
  className = '',
  fullScreen = true,
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-6 ${
        fullScreen ? 'fixed inset-0 bg-muted/95 backdrop-blur-sm z-50 h-screen' : ''
      } ${className}`}
    >
      <Spinner size="lg" color="brand-orange" className="mb-4" />
      <p className="text-muted-foreground font-mono text-xs tracking-[2px] uppercase">{message}</p>
    </div>
  );
};

export default LoadingFallback;
