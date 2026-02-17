
import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { AlertCircle, TrendingUp, CheckCircle2 } from 'lucide-react';

export const ATSScoreMeter: React.FC = () => {
    const { atsScore, suggestions } = useResume();

    const getScoreInfo = (score: number) => {
        if (score <= 40) return { color: '#ef4444', label: 'Needs Work', bg: 'bg-red-50', text: 'text-red-600' };
        if (score <= 70) return { color: '#f59e0b', label: 'Getting There', bg: 'bg-amber-50', text: 'text-amber-600' };
        return { color: '#10b981', label: 'Strong Resume', bg: 'bg-emerald-50', text: 'text-emerald-600' };
    };

    const info = getScoreInfo(atsScore);
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (atsScore / 100) * circumference;

    return (
        <div className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-sm space-y-8">
            <div className="flex items-center gap-6">
                <div className="relative w-24 h-24 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90">
                        <circle
                            cx="48"
                            cy="48"
                            r={radius}
                            fill="transparent"
                            stroke="#f1f5f9"
                            strokeWidth="8"
                        />
                        <circle
                            cx="48"
                            cy="48"
                            r={radius}
                            fill="transparent"
                            stroke={info.color}
                            strokeWidth="8"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-out"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-black text-slate-900">{atsScore}</span>
                        <span className="text-[8px] font-black uppercase text-slate-400">Score</span>
                    </div>
                </div>

                <div className="flex-1">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${info.bg} ${info.text} mb-2`}>
                        {atsScore > 70 ? <CheckCircle2 size={12} /> : atsScore > 40 ? <TrendingUp size={12} /> : <AlertCircle size={12} />}
                        <span className="text-[10px] font-black uppercase tracking-wider">{info.label}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">ATS Snapshot</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">Your resume is {atsScore}% optimized for corporate matching systems.</p>
                </div>
            </div>

            {suggestions.length > 0 && (
                <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Improvement Suggestions</h4>
                    <div className="grid gap-2">
                        {suggestions.map((s, i) => (
                            <div key={i} className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 group hover:border-indigo-200 transition-colors">
                                <div className="w-5 h-5 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-indigo-50 group-hover:border-indigo-100">
                                    <span className="text-[10px] font-black text-slate-400 group-hover:text-indigo-500">{i + 1}</span>
                                </div>
                                <p className="text-[11px] font-medium text-slate-600 leading-normal">{s}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
