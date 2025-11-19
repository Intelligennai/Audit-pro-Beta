import React, { useState } from 'react';
import { AuditResult, Language } from '../types';
import { generateSalesSummary } from '../services/geminiService';
import { BriefcaseIcon } from './Icons';
import { translations } from '../translations';

interface SalesSummaryProps {
  auditResult: AuditResult;
  callNotes: string;
  language: Language;
}

const SalesSummary: React.FC<SalesSummaryProps> = ({ auditResult, callNotes, language }) => {
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const t = translations[language];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateSalesSummary({ auditResult, callNotes, language });
      setSummary(result);
    } catch (err) {
      setSummary(t.failedToGenerateStrategy);
    } finally {
      setLoading(false);
    }
  };

  // Simple function to render bold markdown (**text**)
  const renderContent = (text: string) => {
    if (!text) return null;
    
    // Split by double asterisks
    const parts = text.split(/(\*\*.*?\*\*)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        // Remove asterisks and wrap in strong tag
        return <strong key={index} className="font-bold text-indigo-700 dark:text-indigo-300 block mt-4 mb-1 text-base">{part.slice(2, -2)}</strong>;
      }
      // Handle simple bullet points (optional refinement)
      if (part.trim().startsWith('-')) {
         return <span key={index} className="block pl-4 mb-1">• {part.trim().substring(1)}</span>
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="bg-white dark:bg-dashboard-card rounded-xl border border-slate-200 dark:border-slate-800 mt-8 p-6 transition-colors duration-300 animate-fade-in-up no-print" style={{ animationDelay: '800ms' }}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
            <div className="p-2.5 bg-teal-100 dark:bg-teal-900/30 rounded-xl">
               <BriefcaseIcon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight font-heading">{t.salesStrategyTitle}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.salesStrategySubtitle}</p>
            </div>
        </div>
        
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-bold transition-all disabled:opacity-50 shadow-lg shadow-indigo-500/20 flex items-center gap-2 active:scale-95"
        >
          {loading && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
          {loading ? t.generatingStrategy : t.analyzeStrategy}
        </button>
      </div>

      {summary && (
        <div className="animate-fade-in">
          <div className="bg-slate-50/50 dark:bg-slate-900/30 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
             <div className="font-sans text-sm md:text-base text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                {renderContent(summary)}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesSummary;