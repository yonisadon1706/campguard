
import React from 'react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightIcon?: string;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, onBack, rightIcon = 'more_vert' }) => {
  return (
    <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-border-dark px-4 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {onBack ? (
          <button onClick={onBack} className="p-2 hover:bg-primary/10 rounded-full text-primary transition-colors">
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        ) : (
          <button className="p-2 bg-primary/10 rounded-lg text-primary">
            <span className="material-symbols-outlined fill-icon">notifications</span>
          </button>
        )}
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight">{title}</h1>
          {subtitle && <span className="text-xs text-primary/70 font-medium">{subtitle}</span>}
        </div>
      </div>
      
      {!onBack && (
        <div className="flex items-center">
          <div className="size-10 rounded-full border-2 border-primary overflow-hidden p-0.5">
            <img src="https://picsum.photos/seed/army/100/100" alt="Profile" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>
      )}
      
      {onBack && (
        <button className="p-2 hover:bg-primary/10 rounded-full text-primary transition-colors">
          <span className="material-symbols-outlined">{rightIcon}</span>
        </button>
      )}
    </header>
  );
};

export default Header;
