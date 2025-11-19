import React, { useState } from 'react';
import { AuditResult, Language } from '../types';
import ScoreDonutChart from './ScoreDonutChart';
import ReportSection from './ReportSection';
import PitchGenerator from './PitchGenerator';
import SalesSummary from './SalesSummary';
import { PenIcon, TrashIcon, PrinterIcon } from './Icons';
import { translations } from '../translations';

interface ReportProps {
  result: AuditResult;
  onReset: () => void;
  isDarkMode: boolean;
  language: Language;
}

const Report: React.FC<ReportProps> = ({ result, onReset, isDarkMode, language }) => {
  const [notes, setNotes] = useState('');
  const t = translations[language];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4 no-print">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-1 font-heading">{t.auditReport}</h2>
          <div className="flex items-center gap-2">
            <span className="text-emerald-500 font-medium">{result.companyName}</span>
            <span className="text-slate-400">•</span>
            <a href={result.websiteUrl} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
              {result.websiteUrl}
            </a>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800/50"
          >
            <PrinterIcon className="w-4 h-4" />
            <span className="hidden sm:inline">{t.printReport}</span>
          </button>
          <button 
            onClick={onReset}
            className="text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white transition-colors px-4 py-1.5 rounded-lg shadow-sm"
          >
            {t.newAudit}
          </button>
        </div>
      </div>

      {/* Top Grid: Executive Summary & Overall Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Executive Summary Card */}
        <div className="lg:col-span-2 bg-white dark:bg-dashboard-card rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm animate-fade-in-up h-full flex flex-col" style={{ animationDelay: '100ms' }}>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 font-heading">{t.executiveSummary}</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base flex-grow">
            {result.executiveSummary}
          </p>
        </div>

        {/* Overall Potential Card */}
        <div className="bg-white dark:bg-dashboard-card rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-between relative overflow-hidden animate-fade-in-up h-full" style={{ animationDelay: '200ms' }}>
           <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
           <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-2 font-heading">
             <span className="text-emerald-500">$</span> {t.overallPotential}
           </h3>
           <div className="flex-grow flex items-center justify-center w-full py-2">
              <ScoreDonutChart score={result.overallScore} isDarkMode={isDarkMode} />
           </div>
           <p className="text-center text-xs text-slate-500 dark:text-slate-400 px-4">
             {t.calculatedBasedOn} {result.sections.length} {t.pillars}.
           </p>
        </div>
      </div>

      {/* Detailed Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {result.sections.map((section, index) => (
          <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${300 + (index * 100)}ms` }}>
            <ReportSection section={section} language={language} />
          </div>
        ))}
      </div>

      {/* Bottom Grid: Pitch Generator & Call Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <PitchGenerator auditResult={result} language={language} />
          </div>
          
          {/* Call Notes Section */}
          <div className="bg-white dark:bg-dashboard-card rounded-xl border border-slate-200 dark:border-slate-800 mt-8 p-6 flex flex-col h-full animate-fade-in-up no-print" style={{ animationDelay: '700ms' }}>
             <div className="flex items-center gap-2 mb-4">
                <PenIcon className="w-5 h-5 text-dashboard-accent" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading">{t.callNotes}</h3>
             </div>
             <div className="flex-grow relative">
                <textarea 
                    className="w-full h-48 lg:h-full bg-slate-50 dark:bg-dashboard-bg border border-slate-200 dark:border-slate-700 rounded-lg p-4 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-dashboard-accent resize-none placeholder-slate-400"
                    placeholder={t.addNotesPlaceholder}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />
                {notes && (
                    <button 
                        onClick={() => setNotes('')}
                        className="absolute bottom-4 right-4 p-1.5 text-slate-400 hover:text-red-400 transition-colors"
                        title={t.clearNotes}
                    >
                        <TrashIcon className="w-4 h-4" />
                    </button>
                )}
             </div>
          </div>
      </div>

      {/* Sales Strategy Section (Full Width at Bottom) */}
      <div className="w-full">
        <SalesSummary auditResult={result} callNotes={notes} language={language} />
      </div>
    </div>
  );
};

export default Report;