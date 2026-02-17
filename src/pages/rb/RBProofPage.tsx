
import React, { useState, useEffect } from 'react';
import { TopBar } from '../../components/TopBar';
import { ContextHeader } from '../../components/ContextHeader';
import { CheckCircle2, Circle, Link as LinkIcon, Github, Globe, Copy, Check, ShieldCheck } from 'lucide-react';
import { STEPS, getStepData, getSubmissionData, saveSubmissionData } from '../../lib/rbStore';
import { isChecklistComplete } from '../../lib/testStore';

export const RBProofPage: React.FC = () => {
    const [submission, setSubmission] = useState({ lovable: '', github: '', deploy: '' });
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const data = getSubmissionData();
        setSubmission({
            lovable: data.lovable || '',
            github: data.github || '',
            deploy: data.deploy || '',
        });
    }, []);

    const isValidUrl = (url: string) => {
        try {
            new URL(url);
            return url.startsWith('http');
        } catch {
            return false;
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const newSubmission = { ...submission, [name]: value };
        setSubmission(newSubmission);
        saveSubmissionData(newSubmission);
    };

    const handleCopySubmission = () => {
        const text = `
------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${submission.lovable}
GitHub Repository: ${submission.github}
Live Deployment: ${submission.deploy}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------
        `.trim();

        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const stepStatus = STEPS.map(s => ({
        ...s,
        completed: getStepData(s.id)?.completed ?? false
    }));

    const allStepsDone = stepStatus.every(s => s.completed);
    const checklistDone = isChecklistComplete();
    const linksValid = isValidUrl(submission.lovable) && isValidUrl(submission.github) && isValidUrl(submission.deploy);
    const isShipped = allStepsDone && checklistDone && linksValid;

    return (
        <div className="proof-page-wrapper bg-[var(--color-background)] min-h-screen pb-24">
            <TopBar
                projectName="AI Resume Builder"
                currentStep={8}
                totalSteps={8}
                status={isShipped ? 'Shipped' : 'In Progress'}
            />

            <div className="container mx-auto max-w-5xl px-6 py-12">
                <ContextHeader
                    title="Final Submission — Proof of Work"
                    subtitle="Verify your progress and submit your final project artifacts."
                />

                {isShipped && (
                    <div className="mt-8 mb-12 p-8 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] flex items-center justify-center animate-fade-in-up">
                        <div className="text-center">
                            <h2 className="text-2xl font-black text-emerald-900 tracking-tight italic mb-1">Project 3 Shipped Successfully.</h2>
                            <p className="text-emerald-700 font-medium text-sm">Your artifacts are ready for final submission.</p>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
                    {/* Step Status Column */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Build Track Progress</h3>
                            <div className="space-y-6">
                                {stepStatus.map((step) => (
                                    <div key={step.id} className="flex items-center gap-4">
                                        {step.completed ? (
                                            <CheckCircle2 size={18} className="text-emerald-500" />
                                        ) : (
                                            <Circle size={18} className="text-slate-300" />
                                        )}
                                        <span className={`text-sm font-bold ${step.completed ? 'text-slate-900' : 'text-slate-400'}`}>
                                            {step.id}: {step.title}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Validation Shield</h3>
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-2xl ${checklistDone ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-slate-900 uppercase">10-Point Checklist</p>
                                    <p className={`text-[10px] font-bold ${checklistDone ? 'text-emerald-500' : 'text-amber-500'}`}>
                                        {checklistDone ? 'PASSED — ALL TESTS' : 'REQUIRES VERIFICATION'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Links and Submission Column */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm space-y-10">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight italic mb-3">Project Artifacts</h3>
                                <p className="text-sm text-slate-500 font-medium">Provide validated links to your project to finalize your shipping status.</p>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                                        <LinkIcon size={12} /> Lovable Project Link
                                    </label>
                                    <input
                                        type="text"
                                        name="lovable"
                                        placeholder="https://lovable.dev/projects/..."
                                        className={`w-full px-6 py-4 bg-slate-50 border ${submission.lovable && !isValidUrl(submission.lovable) ? 'border-red-200 ring-2 ring-red-50' : 'border-slate-200'} rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none transition-all font-medium text-sm`}
                                        value={submission.lovable}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                                        <Github size={12} /> GitHub Repository Link
                                    </label>
                                    <input
                                        type="text"
                                        name="github"
                                        placeholder="https://github.com/yourusername/project"
                                        className={`w-full px-6 py-4 bg-slate-50 border ${submission.github && !isValidUrl(submission.github) ? 'border-red-200 ring-2 ring-red-50' : 'border-slate-200'} rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none transition-all font-medium text-sm`}
                                        value={submission.github}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                                        <Globe size={12} /> Live Deployment Link
                                    </label>
                                    <input
                                        type="text"
                                        name="deploy"
                                        placeholder="https://your-project.vercel.app"
                                        className={`w-full px-6 py-4 bg-slate-50 border ${submission.deploy && !isValidUrl(submission.deploy) ? 'border-red-200 ring-2 ring-red-50' : 'border-slate-200'} rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none transition-all font-medium text-sm`}
                                        value={submission.deploy}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>

                            <div className="pt-8 border-t border-slate-100">
                                <button
                                    onClick={handleCopySubmission}
                                    disabled={!isShipped}
                                    className={`w-full py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${isShipped
                                        ? 'bg-slate-900 text-white shadow-2xl shadow-black/10 hover:scale-[1.02] active:scale-[0.98]'
                                        : 'bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200'
                                        }`}
                                >
                                    {copied ? <Check size={18} /> : <Copy size={18} />}
                                    {copied ? 'Copied to Clipboard' : 'Copy Final Submission'}
                                </button>
                                {!isShipped && (
                                    <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-3xl">
                                        <p className="text-[10px] font-black text-slate-400 uppercase text-center tracking-[0.1em]">Shipping Requirements</p>
                                        <div className="mt-4 flex flex-wrap justify-center gap-6">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${allStepsDone ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                                                <span className="text-[10px] font-bold text-slate-500 tracking-tight italic">8 Build Steps</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${checklistDone ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                                                <span className="text-[10px] font-bold text-slate-500 tracking-tight italic">10-Point Checklist</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${linksValid ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                                                <span className="text-[10px] font-bold text-slate-500 tracking-tight italic">3 Artifact Links</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
