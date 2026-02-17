import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Plus, Trash2, Github, Linkedin, User, Sparkles, ChevronDown, ChevronUp, ExternalLink, X, Loader2 } from 'lucide-react';

const TagInput: React.FC<{
    tags: string[];
    onAdd: (tag: string) => void;
    onRemove: (tag: string) => void;
    placeholder: string;
}> = ({ tags, onAdd, onRemove, placeholder }) => {
    const [input, setInput] = useState('');

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && input.trim()) {
            e.preventDefault();
            if (!tags.includes(input.trim())) {
                onAdd(input.trim());
            }
            setInput('');
        }
    };

    return (
        <div className="space-y-3">
            <input
                type="text"
                placeholder={placeholder}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-bold"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-black uppercase tracking-tight group hover:bg-indigo-600 hover:text-white transition-all cursor-default">
                        {tag}
                        <button onClick={() => onRemove(tag)} className="p-0.5 hover:bg-black/10 rounded-full transition-colors">
                            <X size={12} />
                        </button>
                    </span>
                ))}
            </div>
        </div>
    );
};

export const ResumeForm: React.FC = () => {
    const {
        resumeData,
        updatePersonalInfo,
        updateSummary,
        addEducation,
        updateEducation,
        removeEducation,
        addExperience,
        updateExperience,
        removeExperience,
        addProject,
        updateProject,
        removeProject,
        updateSkills,
        suggestSkills,
        updateLinks,
        loadSampleData
    } = useResume();

    const { personalInfo, summary, education, experience, projects, skills, links } = resumeData;
    const [suggesting, setSuggesting] = useState(false);
    const [expandedProject, setExpandedProject] = useState<string | null>(null);

    const handleSuggest = async () => {
        setSuggesting(true);
        await suggestSkills();
        setSuggesting(false);
    };

    const toggleProject = (id: string) => {
        setExpandedProject(prev => prev === id ? null : id);
    };

    const checkBullets = (text: string) => {
        if (!text.trim()) return null;
        const bullets = text.split('\n').filter(line => line.trim().length > 0);
        const actionVerbs = ['Built', 'Developed', 'Designed', 'Implemented', 'Led', 'Improved', 'Created', 'Optimized', 'Automated'];

        const issues = [];
        const needsVerb = bullets.some(b => !actionVerbs.some(v => b.trim().startsWith(v)));
        const needsMetrics = bullets.some(b => !/\d|%|X|k/i.test(b));

        if (needsVerb) issues.push("Start with a strong action verb.");
        if (needsMetrics) issues.push("Add measurable impact (numbers).");

        return issues;
    };

    return (
        <div className="space-y-12 pb-24">
            <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div>
                    <h2 className="text-lg font-black text-slate-900 uppercase italic">Form Sections</h2>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">AI Resume Builder v1.0</p>
                </div>
                <button
                    onClick={loadSampleData}
                    className="px-6 py-3 bg-indigo-50 text-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:bg-indigo-600 hover:text-white hover:scale-105 active:scale-95"
                >
                    Load Sample Data
                </button>
            </div>

            {/* Personal Info */}
            <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                    <User size={14} className="text-indigo-600" /> Personal Identity
                </h3>
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-900 uppercase">Full Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-bold"
                            value={personalInfo.name}
                            onChange={(e) => updatePersonalInfo({ ...personalInfo, name: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-900 uppercase">Email Address</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-bold"
                            value={personalInfo.email}
                            onChange={(e) => updatePersonalInfo({ ...personalInfo, email: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-900 uppercase">Phone Number</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-bold"
                            value={personalInfo.phone}
                            onChange={(e) => updatePersonalInfo({ ...personalInfo, phone: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-900 uppercase">Location</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-bold"
                            value={personalInfo.location}
                            onChange={(e) => updatePersonalInfo({ ...personalInfo, location: e.target.value })}
                        />
                    </div>
                </div>
            </section>

            {/* Summary */}
            <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Professional Summary</h3>
                <textarea
                    className="w-full h-32 px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-medium leading-relaxed resize-none"
                    placeholder="Briefly describe your career goals and key achievements..."
                    value={summary}
                    onChange={(e) => updateSummary(e.target.value)}
                />
            </section>

            {/* Experience */}
            <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-8">
                <div className="flex justify-between items-center">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Work Experience</h3>
                    <button onClick={addExperience} className="p-2 bg-indigo-600 text-white rounded-xl hover:scale-110 active:scale-95 transition-all shadow-lg shadow-indigo-100">
                        <Plus size={16} />
                    </button>
                </div>
                {experience.map((exp: any) => (
                    <div key={exp.id} className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 relative group animate-fade-in-up">
                        <button
                            onClick={() => removeExperience(exp.id)}
                            className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <input
                                placeholder="Company"
                                className="bg-white px-4 py-2 rounded-xl text-sm font-bold border-transparent focus:border-indigo-500 border-2 transition-all outline-none"
                                value={exp.company}
                                onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                            />
                            <input
                                placeholder="Position"
                                className="bg-white px-4 py-2 rounded-xl text-sm font-bold border-transparent focus:border-indigo-500 border-2 transition-all outline-none"
                                value={exp.position}
                                onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                            />
                            <input
                                placeholder="Date Range"
                                className="bg-white px-4 py-2 rounded-xl text-sm font-bold border-transparent focus:border-indigo-500 border-2 transition-all outline-none"
                                value={exp.date}
                                onChange={(e) => updateExperience(exp.id, { date: e.target.value })}
                            />
                        </div>
                        <textarea
                            placeholder="Description"
                            className="w-full h-24 bg-white px-4 py-3 rounded-xl text-sm font-medium border-transparent focus:border-indigo-500 border-2 transition-all outline-none resize-none"
                            value={exp.description}
                            onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                        />
                        {checkBullets(exp.description) && (
                            <div className="mt-2 flex flex-wrap gap-3">
                                {checkBullets(exp.description)?.map((issue, i) => (
                                    <span key={i} className="text-[10px] font-black uppercase text-indigo-400 flex items-center gap-1">
                                        <div className="w-1 h-1 rounded-full bg-indigo-400" /> {issue}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </section>

            {/* Education */}
            <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-8">
                <div className="flex justify-between items-center">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Education History</h3>
                    <button onClick={addEducation} className="p-2 bg-indigo-600 text-white rounded-xl hover:scale-110 active:scale-95 transition-all shadow-lg shadow-indigo-100">
                        <Plus size={16} />
                    </button>
                </div>
                {education.map((edu: any) => (
                    <div key={edu.id} className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 relative animate-fade-in-up">
                        <button
                            onClick={() => removeEducation(edu.id)}
                            className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                        <div className="grid grid-cols-3 gap-4">
                            <input
                                placeholder="School"
                                className="bg-white px-4 py-2 rounded-xl text-sm font-bold border-transparent focus:border-indigo-500 border-2 transition-all outline-none"
                                value={edu.school}
                                onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                            />
                            <input
                                placeholder="Degree"
                                className="bg-white px-4 py-2 rounded-xl text-sm font-bold border-transparent focus:border-indigo-500 border-2 transition-all outline-none"
                                value={edu.degree}
                                onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                            />
                            <input
                                placeholder="Date"
                                className="bg-white px-4 py-2 rounded-xl text-sm font-bold border-transparent focus:border-indigo-500 border-2 transition-all outline-none"
                                value={edu.date}
                                onChange={(e) => updateEducation(edu.id, { date: e.target.value })}
                            />
                        </div>
                    </div>
                ))}
            </section>

            {/* Projects */}
            <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-8">
                <div className="flex justify-between items-center">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Technical Projects</h3>
                    <button onClick={addProject} className="p-2 bg-indigo-600 text-white rounded-xl hover:scale-110 active:scale-95 transition-all shadow-lg shadow-indigo-100">
                        <Plus size={16} />
                    </button>
                </div>
                <div className="space-y-4">
                    {projects.map((proj: any) => (
                        <div key={proj.id} className="bg-slate-50/50 rounded-2xl border border-slate-100 overflow-hidden transition-all duration-300">
                            <div
                                onClick={() => toggleProject(proj.id)}
                                className="p-5 flex justify-between items-center cursor-pointer hover:bg-slate-100/50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <h4 className="text-sm font-black text-slate-900 uppercase italic">
                                        {proj.title || "New Project Entry"}
                                    </h4>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter bg-white px-2 py-0.5 rounded-full border border-slate-100">
                                        {proj.techStack?.length || 0} Tags
                                    </span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeProject(proj.id);
                                        }}
                                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                    {expandedProject === proj.id ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
                                </div>
                            </div>

                            {expandedProject === proj.id && (
                                <div className="p-6 pt-0 border-t border-slate-100 animate-fade-in space-y-6">
                                    <div className="grid grid-cols-1 gap-4 mt-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-900 uppercase">Project Title</label>
                                            <input
                                                placeholder="e.g. AI Content Platform"
                                                className="w-full bg-white px-4 py-2 rounded-xl text-sm font-bold border-transparent focus:border-indigo-500 border-2 transition-all outline-none"
                                                value={proj.title}
                                                onChange={(e) => updateProject(proj.id, { title: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <label className="text-[10px] font-black text-slate-900 uppercase">Description</label>
                                            <span className={`text-[10px] font-black ${proj.description.length > 180 ? 'text-red-500' : 'text-slate-400'}`}>
                                                {proj.description.length}/200
                                            </span>
                                        </div>
                                        <textarea
                                            placeholder="What did you build?"
                                            maxLength={200}
                                            className="w-full h-24 bg-white px-4 py-3 rounded-xl text-sm font-medium border-transparent focus:border-indigo-500 border-2 transition-all outline-none resize-none"
                                            value={proj.description}
                                            onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                                        />
                                        {checkBullets(proj.description) && (
                                            <div className="mt-2 flex flex-wrap gap-3">
                                                {checkBullets(proj.description)?.map((issue, i) => (
                                                    <span key={i} className="text-[10px] font-black uppercase text-indigo-400 flex items-center gap-1">
                                                        <div className="w-1 h-1 rounded-full bg-indigo-400" /> {issue}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-900 uppercase">Tech Stack</label>
                                        <TagInput
                                            placeholder="Press Enter to add tech"
                                            tags={proj.techStack || []}
                                            onAdd={(tag) => updateProject(proj.id, { techStack: [...(proj.techStack || []), tag] })}
                                            onRemove={(tag) => updateProject(proj.id, { techStack: proj.techStack.filter((t: string) => t !== tag) })}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-900 uppercase">Live URL</label>
                                            <div className="flex items-center gap-2 bg-white px-4 py-1.5 rounded-xl border-transparent focus-within:border-indigo-500 border-2 transition-all">
                                                <ExternalLink size={14} className="text-slate-400" />
                                                <input
                                                    placeholder="https://..."
                                                    className="w-full bg-transparent border-none outline-none text-sm font-medium"
                                                    value={proj.liveUrl || ''}
                                                    onChange={(e) => updateProject(proj.id, { liveUrl: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-900 uppercase">GitHub URL</label>
                                            <div className="flex items-center gap-2 bg-white px-4 py-1.5 rounded-xl border-transparent focus-within:border-indigo-500 border-2 transition-all">
                                                <Github size={14} className="text-slate-400" />
                                                <input
                                                    placeholder="github.com/..."
                                                    className="w-full bg-transparent border-none outline-none text-sm font-medium"
                                                    value={proj.githubUrl || ''}
                                                    onChange={(e) => updateProject(proj.id, { githubUrl: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Skills */}
            <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-8">
                <div className="flex justify-between items-center">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Skills & Expertise</h3>
                    <button
                        onClick={handleSuggest}
                        disabled={suggesting}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all hover:bg-indigo-600 hover:text-white disabled:opacity-50"
                    >
                        {suggesting ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                        {suggesting ? 'Analyzing...' : 'Suggest Skills'}
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] font-black text-slate-900 uppercase">Technical Skills ({skills.technical?.length || 0})</label>
                        </div>
                        <TagInput
                            placeholder="e.g. React, Node.js, TypeScript"
                            tags={skills.technical || []}
                            onAdd={(tag) => updateSkills('technical', [...(skills.technical || []), tag])}
                            onRemove={(tag) => updateSkills('technical', skills.technical.filter(t => t !== tag))}
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] font-black text-slate-900 uppercase">Soft Skills ({skills.soft?.length || 0})</label>
                        </div>
                        <TagInput
                            placeholder="e.g. Leadership, Communication"
                            tags={skills.soft || []}
                            onAdd={(tag) => updateSkills('soft', [...(skills.soft || []), tag])}
                            onRemove={(tag) => updateSkills('soft', skills.soft.filter(t => t !== tag))}
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] font-black text-slate-900 uppercase">Tools & Tech ({skills.tools?.length || 0})</label>
                        </div>
                        <TagInput
                            placeholder="e.g. Git, Docker, VS Code"
                            tags={skills.tools || []}
                            onAdd={(tag) => updateSkills('tools', [...(skills.tools || []), tag])}
                            onRemove={(tag) => updateSkills('tools', skills.tools.filter(t => t !== tag))}
                        />
                    </div>
                </div>
            </section>

            {/* Social Links */}
            <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Professional Links</h3>
                <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer group">
                        <Github size={20} className="text-slate-400 group-hover:text-black transition-colors" />
                        <input
                            placeholder="github.com/..."
                            className="bg-transparent border-none outline-none text-sm font-bold w-full"
                            value={links.github}
                            onChange={(e) => updateLinks({ github: e.target.value })}
                        />
                    </div>
                    <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer group">
                        <Linkedin size={20} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                        <input
                            placeholder="linkedin.com/in/..."
                            className="bg-transparent border-none outline-none text-sm font-bold w-full"
                            value={links.linkedin}
                            onChange={(e) => updateLinks({ linkedin: e.target.value })}
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};
