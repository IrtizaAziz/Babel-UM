import React, { useState } from 'react';
import { Department } from '../types';

interface HeroSectionProps {
  onSearch: (query: string, isSemantic: boolean) => void;
  onFilter: (filter: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onSearch, onFilter }) => {
  const [inputValue, setInputValue] = useState('');
  const [isSemantic, setIsSemantic] = useState(false);

  const handleSearchClick = () => {
    onSearch(inputValue, isSemantic);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch(inputValue, isSemantic);
    }
  };

  return (
    <section className="flex flex-col items-center justify-center py-14 lg:py-24 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-lg border border-[#e9ebf2] dark:border-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img 
          alt="Tower of Babel Artistic Background" 
          className="w-full h-full object-cover opacity-60 blur-sm scale-110" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc9DgWtj46Y9Mjq8XGQ7KL_RupDdIXHDLRRl00_xOJiOeprz3iEtPd5xuDgFdTyHNKSozeiHDIZxRdgDrouuXCMsUqX7Iv_ldeXpC8ta2aGzkdzv2tUIzHsSFcmCc_AKJUgQ4tNSytME9lo2uj-FGj9xLrKbAvBt1oB9tF5JlLJkAD33Wz45sGGpmA11UNUAb2U220gwwWKYQCfk0Ovr9IO2uFNM8URDfisNbaTsJ7dTmzJHMXh0BOFA7moEzwqfZTp4EHX3OfTEA" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-light via-surface-light/80 to-transparent dark:from-surface-dark dark:via-surface-dark/80"></div>
      </div>
      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center text-center gap-8">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl md:text-6xl font-black text-text-main dark:text-white tracking-tight drop-shadow-sm">
            Explore the University's <br />
            <span className="text-primary dark:text-accent bg-clip-text">Knowledge Base</span>
          </h1>
          <p className="text-text-sub dark:text-gray-300 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Welcome back, IrtizaAziz. Access thousands of research papers and projects.
          </p>
        </div>
        
        <div className="w-full max-w-2xl flex flex-col gap-4">
          <div className="w-full relative group shadow-xl rounded-xl">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-text-sub group-focus-within:text-primary transition-colors">
                {isSemantic ? 'auto_awesome' : 'search'}
              </span>
            </div>
            <input 
              className="block w-full h-16 pl-14 pr-40 rounded-xl border-none ring-1 ring-gray-200 dark:ring-gray-700 bg-white dark:bg-background-dark text-text-main dark:text-white placeholder-text-sub focus:ring-2 focus:ring-primary focus:outline-none transition-all text-lg shadow-sm" 
              placeholder={isSemantic ? "Describe what you're looking for..." : "Search by keyword, author, or subject..."}
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <div className="absolute inset-y-2 right-2 flex items-center gap-2">
              <button 
                onClick={handleSearchClick}
                className={`h-full px-6 rounded-lg text-base font-bold transition-all shadow-md flex items-center gap-2 ${
                  isSemantic 
                  ? 'bg-gradient-to-r from-primary to-accent text-white hover:brightness-110' 
                  : 'bg-primary hover:bg-primary-hover text-white'
                }`}
              >
                {isSemantic && <span className="material-symbols-outlined text-[20px]">bolt</span>}
                {isSemantic ? 'AI Search' : 'Search'}
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={() => setIsSemantic(!isSemantic)}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-bold transition-all ${
                isSemantic 
                ? 'bg-primary/10 border-primary/30 text-primary dark:text-accent' 
                : 'bg-white/50 dark:bg-black/20 border-gray-200 dark:border-gray-700 text-text-sub'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {isSemantic ? 'toggle_on' : 'toggle_off'}
              </span>
              <span>Conceptual Search (Vector-like)</span>
              <span className="material-symbols-outlined text-[14px] text-accent">auto_awesome</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-2 relative z-20">
          <span className="text-sm font-semibold text-text-sub/80 self-center mr-2 bg-surface-light/80 dark:bg-surface-dark/80 px-2 py-1 rounded backdrop-blur-sm">Quick Filters:</span>
          {Object.values(Department).slice(0, 5).map(dept => (
             <button 
                key={dept}
                onClick={() => onFilter(dept)}
                className="px-4 py-2 rounded-full bg-white/90 dark:bg-surface-dark/90 border border-gray-200 dark:border-gray-700 text-sm font-semibold text-text-main hover:border-primary hover:text-primary dark:hover:text-accent transition-all shadow-sm hover:shadow-md backdrop-blur-sm"
             >
                {dept}
             </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;