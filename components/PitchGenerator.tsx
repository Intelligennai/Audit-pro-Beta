import React, { useState } from 'react';
import { AuditResult, Language } from '../types';
import { generateSalesPitch } from '../services/geminiService';
import { SparklesIcon } from './Icons';
import { translations } from '../translations';

interface PitchGeneratorProps {
  auditResult: AuditResult;
  language: Language;
}

const PitchGenerator: React.FC<PitchGeneratorProps> = ({ auditResult, language }) => {
  const [pitch, setPitch] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [tone, setTone] = useState<'Persuasive' | 'Professional' | 'Urgent' | 'Friendly'>('Persuasive');
  const [copied, setCopied] = useState(false);
  const t = translations[language];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateSalesPitch({ auditResult, tone, language });
      setPitch(result);
    } catch (err) {
      setPitch(t.failedToGenerate);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(pitch);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getToneLabel = (toneKey: string) => {
      if (toneKey === 'Persuasive') return t.tonePersuasive;
      if (toneKey === 'Professional') return t.toneProfessional;
      if (toneKey === 'Friendly') return t.toneFriendly;
      if (toneKey === 'Urgent') return t.toneUrgent;
      return toneKey;
  };

  // Simple function to render bold markdown (**text**)
  const renderPitchContent = (text: string) => {
    if (!text) return null;
    
    // Split by double asterisks
    const parts = text.split(/(\*\*.*?\*\*)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        // Remove asterisks and wrap in strong tag
        return <strong key={index} className="font-bold text-indigo-600 dark:text-indigo-400">{part.slice(2, -2)}</strong>;
      }
      // Handle newlines for basic formatting
      return part;
    });
  };

  return (
    <div className="bg-white dark:bg-dashboard-card rounded-xl border border-slate-200 dark:border-slate-800 mt-8 p-6 transition-colors duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
            <SparklesIcon className="w-5 h-5 text-dashboard-pitch" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading">{t.autoPitchGenerator}</h3>
        </div>
        
        <div className="flex items-center gap-3">
            <div className="flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            {(['Persuasive', 'Professional', 'Friendly', 'Urgent'] as const).map((tKey) => (
                <button
                key={tKey}
                onClick={() => setTone(tKey)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                    tone === tKey 
                    ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
                >
                {getToneLabel(tKey)}
                </button>
            ))}
            </div>
            
            <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-4 py-2 bg-dashboard-pitch text-slate-900 rounded-lg text-sm font-bold hover:bg-yellow-300 transition-colors disabled:opacity-50 shadow-lg shadow-yellow-500/20 flex items-center gap-2"
            >
              {loading && <div className="w-3 h-3 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>}
              {loading ? t.generating : t.generatePitches}
            </button>
        </div>
      </div>

      {pitch && (
        <div className="animate-fade-in">
          <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-6 border border-slate-200 dark:border-slate-800 font-mono text-sm text-slate-800 dark:text-slate-300 whitespace-pre-wrap leading-relaxed shadow-inner">
            {renderPitchContent(pitch)}
          </div>
          <div className="mt-3 flex justify-end">
             <button
                onClick={handleCopy}
                className={`text-xs font-medium transition-colors ${
                  copied ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400 hover:text-dashboard-accent'
                }`}
             >
                {copied ? t.copied : t.copyToClipboard}
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PitchGenerator;