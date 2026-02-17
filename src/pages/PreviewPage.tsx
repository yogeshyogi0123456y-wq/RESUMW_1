
import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { ResumePreview } from '../components/Resume/ResumePreview';
import { ATSScoreMeter } from '../components/Resume/ATSScoreMeter';
import { Copy, Printer, Check, TrendingUp } from 'lucide-react';

export const PreviewPage: React.FC = () => {
    const { resumeData } = useResume();
    const [copied, setCopied] = useState(false);
    const [showToast, setShowToast] = useState(false);

    const copyAsText = () => {
        const { personalInfo, summary, education, experience, projects, skills, links } = resumeData;

        let text = `${personalInfo.name.toUpperCase()}\n`;
        text += `${personalInfo.email} | ${personalInfo.phone} | ${personalInfo.location}\n`;
        if (links.linkedin || links.github) {
            text += `${links.linkedin ? `LinkedIn: ${links.linkedin} ` : ''}${links.github ? `GitHub: ${links.github}` : ''}\n`;
        }
        text += `\nSUMMARY\n${summary}\n`;

        if (experience.length > 0) {
            text += `\nEXPERIENCE\n`;
            experience.forEach(exp => {
                text += `${exp.position} at ${exp.company} (${exp.date})\n${exp.description}\n\n`;
            });
        }

        if (projects.length > 0) {
            text += `\nPROJECTS\n`;
            projects.forEach(proj => {
                text += `${proj.title} | ${proj.techStack?.join(', ')}\n${proj.description}\n`;
                if (proj.liveUrl) text += `Live: ${proj.liveUrl}\n`;
                if (proj.githubUrl) text += `GitHub: ${proj.githubUrl}\n`;
                text += `\n`;
            });
        }

        const allSkillsCount = Object.values(skills).flat().length;
        if (allSkillsCount > 0) {
            text += `\nSKILLS\n`;
            if (skills.technical?.length > 0) text += `Technical: ${skills.technical.join(', ')}\n`;
            if (skills.soft?.length > 0) text += `Soft: ${skills.soft.join(', ')}\n`;
            if (skills.tools?.length > 0) text += `Tools: ${skills.tools.join(', ')}\n`;
        }

        if (education.length > 0) {
            text += `\nEDUCATION\n`;
            education.forEach(edu => {
                text += `${edu.school} - ${edu.degree} (${edu.date})\n`;
            });
        }

        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        window.print();
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    return (
        <div className="h-full overflow-y-auto bg-slate-50 p-12 custom-scrollbar">
            {/* Toast Notification */}
            {showToast && (
                <div className="fixed top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-2xl animate-fade-in-up z-50 flex items-center gap-2 border border-slate-800">
                    <Check size={16} className="text-emerald-400" />
                    PDF export ready! Check your downloads.
                </div>
            )}

            <div className="max-w-6xl mx-auto">
                <header className="mb-12 flex justify-between items-end no-print">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Final Masterpiece.</h1>
                        <p className="text-slate-500 font-medium italic"> Clean. Minimal. Professional.</p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={copyAsText}
                            className={`px-8 py-3 rounded-xl font-bold text-sm tracking-tight transition-all flex items-center gap-2 ${copied ? 'bg-emerald-500 text-white shadow-emerald-100' : 'bg-slate-900 text-white shadow-black/10 hover:scale-105'
                                } shadow-xl`}
                        >
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                            {copied ? 'Copied!' : 'Copy as Text'}
                        </button>
                        <button
                            onClick={handleDownload}
                            className="px-8 py-3 bg-white text-black border border-slate-200 rounded-xl font-bold text-sm tracking-tight hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm"
                        >
                            <Printer size={16} /> Print / Save as PDF
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 items-start">
                    <div className="py-12 px-4 bg-white rounded-[3rem] shadow-2xl shadow-indigo-100/20 border border-slate-100 min-h-screen print:p-0 print:m-0 print:bg-white print:border-none print:shadow-none print:rounded-none">
                        <ResumePreview />
                    </div>

                    <aside className="space-y-8 no-print sticky top-8">
                        <ATSScoreMeter />

                        <div className="bg-indigo-600 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-200">
                            <div className="relative z-10">
                                <h3 className="text-lg font-black tracking-tight mb-2 italic">Pro Tip</h3>
                                <p className="text-white/80 text-xs leading-relaxed">
                                    Recruiters spend an average of 6 seconds on a resume. Use high-impact keywords to catch their eye.
                                </p>
                            </div>
                            <div className="absolute -right-4 -bottom-4 opacity-10">
                                <TrendingUp size={120} />
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};
