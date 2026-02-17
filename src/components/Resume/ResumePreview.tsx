import React from 'react';
import { useResume } from '../../context/ResumeContext';

export const ResumePreview: React.FC = () => {
    const { resumeData, template, themeColor } = useResume();
    const { personalInfo, summary, education, experience, projects, skills, links } = resumeData;

    // Layout configuration based on template
    const config = {
        classic: {
            container: "bg-white shadow-2xl w-full max-w-[820px] aspect-[1/1.414] mx-auto p-12 text-black font-serif overflow-y-auto custom-scrollbar border border-slate-100",
            header: "text-center border-b-2 pb-8 mb-8",
            name: "text-4xl font-bold uppercase tracking-widest mb-3",
            sectionTitle: "text-sm font-black uppercase tracking-[0.2em] border-b mb-4 pb-1",
            content: "space-y-8",
            subtask: "font-serif",
            accent: themeColor
        },
        modern: {
            container: "bg-white shadow-2xl w-full max-w-[820px] aspect-[1/1.414] mx-auto text-black font-sans overflow-y-auto custom-scrollbar border border-slate-100 flex",
            sidebar: "w-[280px] p-10 text-white flex flex-col gap-10",
            main: "flex-1 p-12 space-y-10",
            name: "text-4xl font-black uppercase tracking-tighter mb-2",
            sectionTitle: "text-xs font-black uppercase tracking-[0.3em] mb-4 pb-1 border-b-2",
            accent: themeColor
        },
        minimal: {
            container: "bg-white shadow-2xl w-full max-w-[820px] aspect-[1/1.414] mx-auto p-16 text-black font-mono overflow-y-auto custom-scrollbar border border-slate-100",
            header: "mb-12 border-b-2 pb-12",
            name: "text-3xl font-normal tracking-tight mb-4",
            sectionTitle: "text-[10px] font-black uppercase tracking-[0.4em] mb-6",
            content: "space-y-12",
            subtask: "font-mono",
            accent: themeColor
        }
    }[template];

    const isEmpty = !personalInfo.name && !summary && experience.length === 0 && projects.length === 0 && !education.length && Object.values(skills).flat().length === 0;

    if (isEmpty) {
        return (
            <div className="bg-white shadow-2xl w-full max-w-[800px] aspect-[1/1.414] mx-auto p-12 flex flex-col items-center justify-center opacity-20 border border-slate-100">
                <div className="w-24 h-32 border-4 border-dashed border-slate-300 rounded-lg mb-4" />
                <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Live Preview Container</p>
            </div>
        );
    }

    if (template === 'modern') {
        return (
            <div className={`${config.container} print-container`} style={{ borderColor: config.accent }}>
                <aside className={config.sidebar} style={{ backgroundColor: config.accent }}>
                    <div>
                        <h1 className={config.name}>{personalInfo.name || 'Your Name'}</h1>
                        <p className="text-xs opacity-80 uppercase tracking-widest">{personalInfo.location}</p>
                    </div>

                    <div className="space-y-6">
                        <section>
                            <h2 className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-3 border-b border-white/20 pb-1">Contact</h2>
                            <div className="space-y-2 text-xs font-medium">
                                <p>{personalInfo.email}</p>
                                <p>{personalInfo.phone}</p>
                                {links.linkedin && <p>LinkedIn: {links.linkedin}</p>}
                                {links.github && <p>GitHub: {links.github}</p>}
                            </div>
                        </section>

                        {Object.values(skills).flat().length > 0 && (
                            <section>
                                <h2 className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-3 border-b border-white/20 pb-1">Skills</h2>
                                <div className="space-y-4">
                                    {skills.technical?.length > 0 && (
                                        <div className="text-[10px]">
                                            <p className="font-bold opacity-60 mb-1 uppercase">Technical</p>
                                            <p className="leading-relaxed">{skills.technical.join(', ')}</p>
                                        </div>
                                    )}
                                    {skills.soft?.length > 0 && (
                                        <div className="text-[10px]">
                                            <p className="font-bold opacity-60 mb-1 uppercase">Soft</p>
                                            <p className="leading-relaxed">{skills.soft.join(', ')}</p>
                                        </div>
                                    )}
                                </div>
                            </section>
                        )}
                    </div>
                </aside>

                <main className={config.main}>
                    {summary && (
                        <section>
                            <h2 className={config.sectionTitle} style={{ color: config.accent, borderColor: config.accent + '20' }}>Summary</h2>
                            <p className="text-sm leading-relaxed text-slate-800">{summary}</p>
                        </section>
                    )}

                    {experience.length > 0 && (
                        <section>
                            <h2 className={config.sectionTitle} style={{ color: config.accent, borderColor: config.accent + '20' }}>Experience</h2>
                            <div className="space-y-6">
                                {experience.map((exp: any) => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-base text-slate-900">{exp.position}</h3>
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{exp.date}</span>
                                        </div>
                                        <div className="text-sm font-bold opacity-60 mb-2 uppercase tracking-wide" style={{ color: config.accent }}>{exp.company}</div>
                                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section>
                            <h2 className={config.sectionTitle} style={{ color: config.accent, borderColor: config.accent + '20' }}>Projects</h2>
                            <div className="space-y-6">
                                {projects.map((proj: any) => (
                                    <div key={proj.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-base text-slate-900">{proj.title}</h3>
                                            <span className="text-[10px] font-black opacity-60 italic" style={{ color: config.accent }}>{proj.techStack?.join(', ')}</span>
                                        </div>
                                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {education.length > 0 && (
                        <section>
                            <h2 className={config.sectionTitle} style={{ color: config.accent, borderColor: config.accent + '20' }}>Education</h2>
                            <div className="space-y-4">
                                {education.map((edu: any) => (
                                    <div key={edu.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-base text-slate-900">{edu.school}</h3>
                                            <span className="text-[10px] font-black text-slate-400">{edu.date}</span>
                                        </div>
                                        <p className="text-sm font-bold opacity-80 italic" style={{ color: config.accent }}>{edu.degree}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </main>
            </div>
        );
    }

    // Default for Classic & Minimal
    return (
        <div className={`${config.container} print-container`} style={{ borderTopColor: config.accent, borderTopWidth: template === 'classic' ? '4px' : '0' }}>
            {/* Header */}
            <div className={config.header} style={{ borderColor: config.accent + '40' }}>
                <div>
                    <h1 className={config.name} style={{ color: template === 'classic' ? config.accent : 'inherit' }}>
                        {personalInfo.name || 'Your Name'}
                    </h1>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 uppercase tracking-tight justify-center">
                        {personalInfo.email && <span>{personalInfo.email}</span>}
                        {personalInfo.phone && <span>{personalInfo.phone}</span>}
                        {personalInfo.location && <span>{personalInfo.location}</span>}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className={config.content}>
                {summary && (
                    <section>
                        <h2 className={config.sectionTitle} style={{ color: config.accent, borderColor: config.accent + '40' }}>Summary</h2>
                        <p className="text-sm leading-relaxed text-slate-800 italic text-center mx-auto max-w-[90%]">
                            {summary}
                        </p>
                    </section>
                )}

                {experience.length > 0 && (
                    <section>
                        <h2 className={config.sectionTitle} style={{ color: config.accent, borderColor: config.accent + '40' }}>Experience</h2>
                        <div className="space-y-6">
                            {experience.map((exp: any) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-base">{exp.position}</h3>
                                        <span className="text-xs font-bold text-slate-400 uppercase">{exp.date}</span>
                                    </div>
                                    <div className="text-sm font-bold opacity-60 mb-2 uppercase tracking-widest" style={{ color: config.accent }}>{exp.company}</div>
                                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {projects.length > 0 && (
                    <section>
                        <h2 className={config.sectionTitle} style={{ color: config.accent, borderColor: config.accent + '40' }}>Projects</h2>
                        <div className="space-y-6">
                            {projects.map((proj: any) => (
                                <div key={proj.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-base">{proj.title}</h3>
                                        <span className="text-xs font-black opacity-60 italic" style={{ color: config.accent }}>
                                            {proj.techStack?.join(', ')}
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                                        {proj.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {Object.values(skills).flat().length > 0 && (
                    <section>
                        <h2 className={config.sectionTitle} style={{ color: config.accent, borderColor: config.accent + '40' }}>Skills</h2>
                        <div className="grid grid-cols-1 gap-4">
                            {skills.technical?.length > 0 && (
                                <div className="text-sm">
                                    <span className="font-black uppercase text-[10px] opacity-60 tracking-wider" style={{ color: config.accent }}>Technical:</span> {skills.technical.join(', ')}
                                </div>
                            )}
                            {skills.soft?.length > 0 && (
                                <div className="text-sm">
                                    <span className="font-black uppercase text-[10px] opacity-60 tracking-wider" style={{ color: config.accent }}>Soft:</span> {skills.soft.join(', ')}
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {education.length > 0 && (
                    <section>
                        <h2 className={config.sectionTitle} style={{ color: config.accent, borderColor: config.accent + '40' }}>Education</h2>
                        <div className="space-y-4">
                            {education.map((edu: any) => (
                                <div key={edu.id} className="flex justify-between items-baseline">
                                    <div>
                                        <h3 className="font-bold text-sm">{edu.school}</h3>
                                        <div className="text-xs text-slate-600 italic opacity-80">{edu.degree}</div>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{edu.date}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};
