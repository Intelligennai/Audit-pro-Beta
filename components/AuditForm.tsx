import React, { useState, useEffect } from 'react';
import { AuditFormData, Language } from '../types';
import { ZapIcon, SparklesIcon } from './Icons';
import { translations } from '../translations';

interface AuditFormProps {
  onSubmit: (data: AuditFormData) => void;
  isLoading: boolean;
  language: Language;
}

const AuditForm: React.FC<AuditFormProps> = ({ onSubmit, isLoading, language }) => {
  const t = translations[language];
  
  const [formData, setFormData] = useState<AuditFormData>({
    companyName: '',
    websiteUrl: '',
    businessType: t.biz_ecommerce,
    focusArea: t.focus_general,
  });

  // Re-sync defaults when language changes if fields are default
  useEffect(() => {
     setFormData(prev => ({
         ...prev,
         businessType: t.biz_ecommerce,
         focusArea: t.focus_general
     }));
  }, [language, t]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAutoFill = () => {
    setFormData({
      companyName: '', // Leave empty to let AI infer name
      websiteUrl: 'techflow.example.com',
      businessType: t.biz_saas,
      focusArea: t.focus_cro,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Normalize URL: Add https:// if missing to ensure valid URL for links
    let finalUrl = formData.websiteUrl.trim();
    if (finalUrl && !/^https?:\/\//i.test(finalUrl)) {
      finalUrl = 'https://' + finalUrl;
    }

    onSubmit({
      ...formData,
      websiteUrl: finalUrl
    });
  };

  return (
    <div className="backdrop-blur-xl bg-white/80 dark:bg-slate-800/60 p-8 md:p-10 rounded-3xl shadow-2xl shadow-indigo-500/10 border border-white/50 dark:border-slate-700/50 max-w-2xl mx-auto transition-all duration-300 relative group">
      {/* Subtle glow effect on hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-teal-400 rounded-3xl opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200 blur pointer-events-none"></div>
      
      <div className="relative">
        <button
          type="button"
          onClick={handleAutoFill}
          disabled={isLoading}
          className="absolute top-0 right-0 text-xs font-medium text-indigo-600 dark:text-indigo-300 hover:text-indigo-800 dark:hover:text-indigo-100 flex items-center gap-1 transition-colors bg-indigo-50/80 dark:bg-indigo-900/40 px-3 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-700/50"
        >
          <SparklesIcon className="w-3 h-3" />
          {t.tryExample}
        </button>

        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-5 shadow-lg shadow-indigo-500/30 transform rotate-3">
            <ZapIcon className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight font-heading">{t.startNewAudit}</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">{t.enterDetails}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Website URL - Full Width */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-1">{t.websiteUrl}</label>
            <input
              type="text"
              name="websiteUrl"
              required
              className="w-full px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400"
              placeholder="example.com"
              value={formData.websiteUrl}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-1">{t.businessType}</label>
              <div className="relative">
                <select
                  name="businessType"
                  className="w-full px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all appearance-none"
                  value={formData.businessType}
                  onChange={handleChange}
                >
                  <option value={t.biz_ecommerce}>{t.biz_ecommerce}</option>
                  <option value={t.biz_saas}>{t.biz_saas}</option>
                  <option value={t.biz_b2b}>{t.biz_b2b}</option>
                  <option value={t.biz_b2c}>{t.biz_b2c}</option>
                  <option value={t.biz_local}>{t.biz_local}</option>
                  <option value={t.biz_nonprofit}>{t.biz_nonprofit}</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-1">{t.focusArea}</label>
              <div className="relative">
                <select
                  name="focusArea"
                  className="w-full px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all appearance-none"
                  value={formData.focusArea}
                  onChange={handleChange}
                >
                  <option value={t.focus_general}>{t.focus_general}</option>
                  <option value={t.focus_seo}>{t.focus_seo}</option>
                  <option value={t.focus_ux}>{t.focus_ux}</option>
                  <option value={t.focus_cro}>{t.focus_cro}</option>
                  <option value={t.focus_content}>{t.focus_content}</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading || !formData.websiteUrl}
              className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-lg transition-all transform flex items-center justify-center
                ${isLoading || !formData.websiteUrl
                  ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed shadow-none opacity-60' 
                  : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-indigo-500/30 hover:shadow-indigo-500/50 active:scale-[0.98]'}`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {t.analyzing}
                </>
              ) : (
                t.generateButton
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuditForm;