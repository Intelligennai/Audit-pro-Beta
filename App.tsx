import React, { useState, useEffect } from 'react';
import AuditForm from './components/AuditForm';
import Report from './components/Report';
import { AuditFormData, AuditResult, Language } from './types';
import { generateAuditReport } from './services/geminiService';
import { BarChartIcon, SunIcon, MoonIcon, GlobeIcon } from './components/Icons';
import { translations } from './translations';

const App: React.FC = () => {
  const [result, setResult] = useState<AuditResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to Dark Mode
  const [language, setLanguage] = useState<Language>('en');

  const t = translations[language];

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleAuditSubmit = async (data: AuditFormData) => {
    setIsLoading(true);
    setError(null);
    try {
      const auditResult = await generateAuditReport(data, language);
      setResult(auditResult);
    } catch (err) {
      setError("Failed to generate audit report. Please ensure your API key is valid and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'da' : 'en');
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden font-sans">
      
      {/* Technical Background Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.15] dark:opacity-[0.1]"></div>

      {/* Ambient Background Effects (Dark Mode Only) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-20 dark:opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full mix-blend-screen filter blur-[100px] opacity-20 dark:opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-20 dark:opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={handleReset}>
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all transform group-hover:scale-105">
              <BarChartIcon className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 tracking-tight transition-colors font-heading">{t.appTitle}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-xs font-bold tracking-wide text-indigo-600 dark:text-indigo-400 hidden md:block bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-500/20">
              {t.modelName}
            </div>
            
            <div className="flex items-center bg-slate-100 dark:bg-slate-800/50 rounded-full p-1 border border-slate-200 dark:border-slate-700">
               <button 
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm dark:shadow-none hover:bg-gray-50 dark:hover:bg-slate-600"
                aria-label="Toggle Language"
              >
                <GlobeIcon className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
                {language.toUpperCase()}
              </button>
            </div>

            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-all"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 sm:px-6 py-12 md:py-20 relative z-10">
        
        {error && (
          <div className="max-w-2xl mx-auto mb-8 bg-red-50/90 dark:bg-red-900/20 backdrop-blur border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl flex items-center gap-3 shadow-sm animate-fade-in">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        {!result ? (
          <div className="animate-fade-in-up">
            <div className="text-center mb-16">
              <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 backdrop-blur-sm">
                <span className="text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">AI-Powered Business Intelligence</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 transition-colors tracking-tight leading-[1.1] font-heading">
                {t.heroTitle} <br className="hidden md:block" /> 
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-teal-400 animate-gradient-x pb-2">
                  {t.heroTitleAccent}
                </span>
              </h2>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
                {t.heroSubtitle}
              </p>
            </div>
            <AuditForm onSubmit={handleAuditSubmit} isLoading={isLoading} language={language} />
            
          </div>
        ) : (
          <Report result={result} onReset={handleReset} isDarkMode={isDarkMode} language={language} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900/80 backdrop-blur border-t border-slate-200 dark:border-slate-800 py-8 mt-auto transition-colors duration-300 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 dark:text-slate-500 text-sm transition-colors">
            &copy; {new Date().getFullYear()} {t.footerRights}
          </p>
        </div>
      </footer>
      
      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;