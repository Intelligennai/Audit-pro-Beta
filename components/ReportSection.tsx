import React from 'react';
import { AuditSection, Language } from '../types';
import { 
  BarChartIcon, 
  GlobeIcon, 
  CheckCircleIcon, 
  RobotIcon, 
  MegaphoneIcon, 
  LayoutIcon, 
  ZapIcon,
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
  GoogleIcon,
  StarIcon,
  StoreIcon
} from './Icons';
import { translations } from '../translations';

interface ReportSectionProps {
  section: AuditSection;
  language: Language;
}

const ReportSection: React.FC<ReportSectionProps> = ({ section, language }) => {
  const t = translations[language];
  
  const getIcon = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('seo')) return <BarChartIcon className="w-5 h-5" />;
    if (lower.includes('digital') || lower.includes('marketing') || lower.includes('markedsføring')) return <GlobeIcon className="w-5 h-5" />;
    if (lower.includes('content') || lower.includes('indhold')) return <CheckCircleIcon className="w-5 h-5" />;
    if (lower.includes('ai') || lower.includes('automation')) return <RobotIcon className="w-5 h-5" />;
    if (lower.includes('annoncering') || lower.includes('ads')) return <MegaphoneIcon className="w-5 h-5" />;
    if (lower.includes('web') || lower.includes('hjemmeside') || lower.includes('ux')) return <LayoutIcon className="w-5 h-5" />;
    if (lower.includes('google my business') || lower.includes('gmb')) return <StoreIcon className="w-5 h-5" />;
    return <ZapIcon className="w-5 h-5" />;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-500 dark:text-emerald-400';
    if (score >= 60) return 'text-amber-500 dark:text-amber-400';
    return 'text-red-500 dark:text-red-400';
  };

  const getProgressBarColor = (score: number) => {
    if (score >= 80) return 'bg-gradient-to-r from-emerald-500 to-teal-400';
    if (score >= 60) return 'bg-gradient-to-r from-amber-500 to-orange-400';
    return 'bg-gradient-to-r from-red-500 to-pink-500';
  };

  return (
    <div className="relative group bg-white dark:bg-dashboard-card border border-slate-200 dark:border-slate-800/60 rounded-2xl p-6 h-full transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 overflow-hidden">
      
      {/* Gradient Border Effect on Hover */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-teal-400/0 group-hover:from-indigo-500/10 group-hover:via-purple-500/10 group-hover:to-teal-400/10 pointer-events-none transition-all duration-500"></div>

      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="text-indigo-500 dark:text-teal-400 p-2.5 bg-indigo-50 dark:bg-slate-800 rounded-xl shadow-inner">
            {getIcon(section.category)}
          </div>
          <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg font-heading">
            {section.category}
          </h3>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold ${getScoreColor(section.score)} font-mono`}>
            {section.score}<span className="text-sm text-slate-400 font-sans opacity-60">/100</span>
          </div>
        </div>
      </div>

      {/* Visual Progress Bar */}
      <div className="w-full bg-slate-100 dark:bg-slate-700/50 rounded-full h-2 mb-6 overflow-hidden relative z-10">
        <div 
          className={`h-full rounded-full transition-all duration-1000 ease-out shadow-sm ${getProgressBarColor(section.score)}`} 
          style={{ width: `${section.score}%` }}
        ></div>
      </div>

      <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-3 mb-6 flex-grow relative z-10">
        {section.findings.map((finding, idx) => (
          <div key={idx} className="flex items-start gap-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 flex-shrink-0"></span>
            <p>{finding}</p>
          </div>
        ))}
      </div>

      {/* Social & Reputation Stats */}
      {(section.socialStats || section.reputationStats) && (
        <div className="mt-4 space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 relative z-10">
          {section.socialStats && section.socialStats.length > 0 && (
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">{t.socialFollowers}</h4>
              <div className="space-y-2">
                {section.socialStats.map((stat, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      {stat.platform.toLowerCase().includes('facebook') && <FacebookIcon className="w-4 h-4 text-[#1877F2]" />}
                      {stat.platform.toLowerCase().includes('linkedin') && <LinkedinIcon className="w-4 h-4 text-[#0A66C2]" />}
                      {stat.platform.toLowerCase().includes('instagram') && <InstagramIcon className="w-4 h-4 text-[#E4405F]" />}
                      <span>{stat.platform}</span>
                    </div>
                    <span className="font-mono text-slate-900 dark:text-white font-medium bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded text-xs border border-slate-200 dark:border-slate-700">{stat.count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section.reputationStats && section.reputationStats.length > 0 && (
             <div>
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">{t.onlineReputation}</h4>
              <div className="space-y-2">
                {section.reputationStats.map((stat, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      {stat.platform.toLowerCase().includes('google') && <GoogleIcon className="w-4 h-4" />}
                      {stat.platform.toLowerCase().includes('trustpilot') && <StarIcon className="w-4 h-4 text-[#00b67a]" />}
                      <span>{stat.platform}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1">
                        {stat.score}/{stat.maxScore} 
                        <StarIcon className="w-3 h-3 text-amber-400" />
                      </span>
                      <span className="text-[10px] text-slate-400">{stat.reviewCount} {t.reviews}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recommendations */}
      {(!section.socialStats && !section.reputationStats && section.recommendations.length > 0) && (
         <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 relative z-10">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">{t.opportunities}</h4>
            <ul className="space-y-2">
                {section.recommendations.slice(0, 2).map((rec, i) => (
                    <li key={i} className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2">
                        <span className="text-teal-500 mt-0.5 text-[10px]">➜</span> {rec}
                    </li>
                ))}
            </ul>
         </div>
      )}
    </div>
  );
};

export default ReportSection;