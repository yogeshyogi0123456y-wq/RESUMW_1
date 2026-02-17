
import React from 'react';
import { useResume } from '../context/ResumeContext';
import { ResumeForm } from '../components/Resume/ResumeForm';
import { ResumePreview } from '../components/Resume/ResumePreview';
import { TemplateSelector } from '../components/Resume/TemplateSelector';
import { Sparkles, Lightbulb } from 'lucide-react';

export const BuilderPage: React.FC = () => {
    const { atsScore, suggestions } = useResume();

    return (
        <div className="h-full flex overflow-hidden">
            {/* Left: Form View */}
            <div className="w-[55%] h-full overflow-y-auto p-12 custom-scrollbar border-r border-slate-100 bg-slate-50/30">
                <div className="max-w-2xl mx-auto">
                    <header className="mb-12 flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Build Your Identity.</h1>
                            <p className="text-slate-500 font-medium">Draft your professional story in real-time.</p>
                        </div>

                        {/* ATS Score Meter */}
                        <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-indigo-100/20 flex flex-col items-center min-w-[160px]">
                            <div className="relative w-20 h-20 mb-3 flex items-center justify-center">
                                <svg className="w-full h-full -rotate-90">
                                    <circle
                                        cx="40"
                                        cy="40"
                                        r="36"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        className="text-slate-100"
                                    />
                                    <circle
                                        cx="40"
                                        cy="40"
                                        r="36"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        strokeDasharray={226}
                                        strokeDashoffset={226 - (226 * atsScore) / 100}
                                        strokeLinecap="round"
                                        className="text-indigo-600 transition-all duration-1000 ease-out"
                                    />
                                </svg>
                                <span className="absolute text-xl font-black text-slate-900">{atsScore}</span>
                            </div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center leading-tight">
                                ATS Readiness<br />Score
                            </span>
                        </div>
                    </header>

                    {/* Top 3 Improvements Panel */}
                    <div className="mb-12 bg-indigo-50/50 rounded-[2rem] p-8 border border-indigo-100/50 animate-fade-in">
                        <h3 className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                            <Sparkles size={14} className="fill-indigo-600" /> Top 3 Improvements
                        </h3>
                        <div className="space-y-3">
                            {suggestions.length > 0 ? (
                                suggestions.map((suggestion, idx) => (
                                    <div key={idx} className="flex gap-3 items-start group">
                                        <div className="mt-1 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-sm border border-indigo-100 text-indigo-600 transition-transform group-hover:scale-110">
                                            <Lightbulb size={10} />
                                        </div>
                                        <p className="text-sm font-bold text-slate-700">{suggestion}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest">Score is already optimal!</p>
                            )}
                        </div>
                    </div>

                    <ResumeForm />
                </div>
            </div>

            {/* Right: Live Preview */}
            <div className="w-[45%] h-full bg-slate-100/50 overflow-y-auto p-12 custom-scrollbar">
                <div className="sticky top-0">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            Interactive Preview
                        </h3>
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-slate-200" />
                            <div className="w-3 h-3 rounded-full bg-slate-200" />
                            <div className="w-3 h-3 rounded-full bg-slate-200" />
                        </div>
                    </div>

                    <TemplateSelector />

                    <div className="scale-[0.85] origin-top transition-all hover:scale-[0.87] focus-within:scale-[0.87]">
                        <ResumePreview />
                    </div>
                </div>
            </div>
        </div>
    );
};
