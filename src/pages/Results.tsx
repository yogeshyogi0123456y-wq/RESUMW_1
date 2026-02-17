import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { type AnalyzedData, getHistoryById, updateHistoryEntry } from '../lib/storage';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import ReadinessCircle from '../components/dashboard/ReadinessCircle';
import {
    ArrowLeft,
    Briefcase,
    Building2,
    Circle,
    Zap,
    Sparkles,
    ShieldCheck,
    Search,
    Download,
    ClipboardList
} from 'lucide-react';

const Results = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data] = useState(id ? getHistoryById(id) : null);
    const [skillConfidence, setSkillConfidence] = useState<Record<string, 'know' | 'practice'>>(data?.skillConfidenceMap || {});
    const [currentScore, setCurrentScore] = useState(data?.finalScore || 0);

    const toggleSkill = (skill: string) => {
        const nextStatus: 'know' | 'practice' = skillConfidence[skill] === 'know' ? 'practice' : 'know';
        const newMap: Record<string, 'know' | 'practice'> = { ...skillConfidence, [skill]: nextStatus };
        setSkillConfidence(newMap);

        if (data && id) {
            const knowCount = Object.values(newMap).filter(v => v === 'know').length;
            const practiceCount = Object.values(newMap).filter(v => v === 'practice').length;
            const calculatedScore = Math.min(100, Math.max(0, data.baseScore + (knowCount * 2) - (practiceCount * 2)));
            setCurrentScore(calculatedScore);
            updateHistoryEntry(id, {
                skillConfidenceMap: newMap,
                finalScore: calculatedScore,
                updatedAt: new Date().toISOString()
            } as Partial<AnalyzedData>);
        }
    };


    const downloadTxt = () => {
        if (!data) return;
        const content = `
PLACEMENT PREP REPORT: ${data.company} - ${data.role}
Readiness Score: ${currentScore}/100

7-DAY PLAN:
${data.plan7Days.map(d => `${d.day} (${d.focus}): ${d.tasks.join(', ')}`).join('\n')}

INTERVIEW ROADMAP:
${data.roundMapping.map(r => `${r.roundTitle}:\n- Focus: ${r.focusAreas.join(', ')}\n- Reason: ${r.whyItMatters}`).join('\n\n')}

TOP QUESTIONS:
${data.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}
    `.trim();

        const element = document.createElement("a");
        const file = new Blob([content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `Prep_Report_${data.company || 'Analysis'}.txt`;
        document.body.appendChild(element);
        element.click();
    };

    if (!data) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in-up">
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-300 mb-6">
                    <Search size={40} />
                </div>
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic">Analysis Not Found</h2>
                <button
                    onClick={() => navigate('/assessments')}
                    className="mt-6 px-8 py-3 bg-indigo-600 text-white font-black rounded-xl hover:bg-indigo-700 transition"
                >
                    RETURN TO ANALYZER
                </button>
            </div>
        );
    }

    const categoriesList = [
        { key: 'coreCS', label: 'Core CS' },
        { key: 'languages', label: 'Languages' },
        { key: 'web', label: 'Web Development' },
        { key: 'data', label: 'Data & Database' },
        { key: 'cloud', label: 'Cloud & DevOps' },
        { key: 'testing', label: 'Testing' },
        { key: 'other', label: 'General Skills' }
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-10 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition"
                    >
                        <ArrowLeft size={14} /> Back to History
                    </button>
                    <h1 className="text-5xl font-black text-slate-950 tracking-tighter uppercase italic leading-none">
                        Analysis <span className="premium-text-gradient">Report</span>
                    </h1>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={downloadTxt}
                        className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 hover:scale-105 transition active:scale-95"
                    >
                        <Download size={16} /> Export PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Profile Sidebar (4 Cols) */}
                <div className="lg:col-span-4 space-y-8">
                    <Card className="border-0 shadow-xl shadow-slate-200/40 bg-gradient-to-br from-white to-slate-50/50 overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-full h-1 premium-gradient" />
                        <CardContent className="p-10 flex flex-col items-center">
                            <div className="relative mb-10">
                                <div className="absolute inset-0 bg-indigo-500/10 blur-[40px] rounded-full animate-pulse" />
                                <ReadinessCircle score={currentScore} size={200} />
                            </div>

                            <div className="w-full space-y-6 pt-6 border-t border-slate-100">
                                <div className="text-center space-y-2">
                                    <div className="flex items-center justify-center gap-3 text-slate-950 font-black text-2xl uppercase tracking-tighter italic">
                                        <Building2 size={24} className="text-indigo-600" /> {data.company || 'Direct Client'}
                                    </div>
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100/50 text-indigo-700 rounded-full font-black text-[10px] uppercase tracking-widest border border-indigo-200">
                                        <Briefcase size={14} /> {data.role || 'SDE Candidate'}
                                    </div>
                                </div>
                                <div className="flex justify-between items-center px-4 py-3 bg-white rounded-[20px] border border-slate-100 shadow-sm">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Confidence</span>
                                    <span className="text-sm font-black text-green-600 uppercase">Stable</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-xl shadow-slate-200/20">
                        <CardHeader className="p-6 border-b border-slate-50">
                            <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Target Intel</CardTitle>
                        </CardHeader>
                        <CardContent className="p-8 space-y-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 group cursor-pointer">
                                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                        <ClipboardList size={18} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">JD Insight</p>
                                        <p className="text-xs font-bold text-slate-700 line-clamp-2">Hard technical requirements identified from source text.</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group cursor-pointer">
                                    <div className="w-10 h-10 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-violet-600 group-hover:text-white transition-colors">
                                        <Zap size={18} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Strategy</p>
                                        <p className="text-xs font-bold text-slate-700">7-Day intensive preparation roadmap generated.</p>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full py-3 bg-slate-50 text-[10px] font-black text-slate-500 rounded-xl uppercase tracking-widest hover:bg-slate-100 transition">
                                View Full Source JD
                            </button>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content (8 Cols) */}
                <div className="lg:col-span-8 space-y-10">
                    <Card className="border-0 shadow-xl shadow-slate-200/30 overflow-hidden">
                        <CardHeader className="p-8 bg-slate-50/50 border-b border-slate-100 flex flex-row items-center justify-between">
                            <CardTitle className="text-lg font-black uppercase tracking-tight italic flex items-center gap-2">
                                <Sparkles size={20} className="text-indigo-600" /> Skill Assessment
                            </CardTitle>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interactive Dashboard</span>
                        </CardHeader>
                        <CardContent className="p-8 space-y-10">
                            {categoriesList.map((cat: any) => {
                                const skills = (data.extractedSkills as any)[cat.key];
                                if (!skills || skills.length === 0) return null;

                                return (
                                    <div key={cat.key} className="space-y-4">
                                        <h4 className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] border-l-2 border-indigo-600 pl-4 mb-4">
                                            {cat.label}
                                        </h4>
                                        <div className="flex flex-wrap gap-3">
                                            {skills.map((skill: string) => {
                                                const isKnown = skillConfidence[skill] === 'know';
                                                return (
                                                    <button
                                                        key={skill}
                                                        onClick={() => toggleSkill(skill)}
                                                        className={`group flex items-center gap-2.5 px-4 py-2 border rounded-full text-sm font-black transition-all shadow-sm ${isKnown
                                                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-indigo-100 scale-[1.05]'
                                                            : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-400 hover:text-indigo-600'
                                                            }`}
                                                    >
                                                        {isKnown ? <ShieldCheck size={16} className="text-white" /> : <Circle size={14} className="text-slate-200 group-hover:text-indigo-400" />}
                                                        {skill}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Interview Roadmap */}
                        <Card className="border-0 shadow-xl shadow-slate-200/30">
                            <CardHeader className="p-8 pb-4">
                                <CardTitle className="text-[10px] font-black uppercase tracking-widest text-slate-400">Interview Roadmap</CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="space-y-8 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-indigo-600/10">
                                    {data.roundMapping.map((round: any, idx: number) => (
                                        <div key={idx} className="relative pl-12 group">
                                            <div className="absolute left-0 top-0 w-8 h-8 rounded-full premium-gradient text-white flex items-center justify-center font-black text-xs z-10 shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform">
                                                {idx + 1}
                                            </div>
                                            <div className="space-y-2">
                                                <h4 className="font-black text-slate-900 uppercase tracking-tight">{round.roundTitle}</h4>
                                                <div className="flex flex-wrap gap-2 text-[9px] font-black uppercase tracking-widest">
                                                    {round.focusAreas.map((f: string) => (
                                                        <span key={f} className="px-2 py-1 bg-white border border-slate-100 text-indigo-600 rounded-lg shadow-sm">{f}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Prep Checklist */}
                        <Card className="border-0 shadow-xl shadow-slate-200/30">
                            <CardHeader className="p-8 pb-4">
                                <CardTitle className="text-[10px] font-black uppercase tracking-widest text-slate-400">Action Items</CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 space-y-8">
                                {data.checklist.map((round: any, idx: number) => (
                                    <div key={idx} className="space-y-4">
                                        <h4 className="font-black text-slate-900 border-l-4 border-indigo-600 pl-3 uppercase tracking-tighter text-sm italic">{round.roundTitle}</h4>
                                        <div className="space-y-3">
                                            {round.items.map((item: string) => (
                                                <div key={item} className="flex items-center gap-3 text-xs font-bold text-slate-600 p-3 bg-slate-50 rounded-xl hover:bg-white border border-transparent hover:border-indigo-100 transition-all cursor-pointer">
                                                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                                                    {item}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>

                    {/* 7-Day Sprint Overlay */}
                    <Card className="border-0 shadow-xl shadow-slate-200/30 overflow-hidden">
                        <CardHeader className="p-8 bg-indigo-950 text-white flex flex-row items-center justify-between">
                            <CardTitle className="text-xl font-black uppercase italic tracking-tighter">7-Day Blitz <span className="text-indigo-400 underline decoration-indigo-600 underline-offset-8">Strategy</span></CardTitle>
                            <Zap size={24} className="text-yellow-400 animate-pulse fill-yellow-400" />
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="grid grid-cols-1 md:grid-cols-7 border-b border-slate-100">
                                {data.plan7Days.map((day: any, idx: number) => (
                                    <div key={idx} className="p-6 border-r border-slate-100 last:border-0 hover:bg-indigo-50/30 transition-colors cursor-pointer group">
                                        <p className="text-[10px] font-black text-indigo-600 uppercase mb-2">{day.day}</p>
                                        <p className="text-xs font-black text-slate-900 uppercase group-hover:text-indigo-700">{day.focus}</p>
                                        <div className="mt-4 space-y-1">
                                            {day.tasks.slice(0, 1).map((t: string) => (
                                                <div key={t} className="text-[8px] font-bold text-slate-400 uppercase truncate">Primary: {t}</div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-8 bg-slate-50 flex justify-between items-center px-10">
                                <p className="text-xs font-bold text-slate-500 italic">"Intensive focus on recursive patterns and state management strategies."</p>
                                <button className="text-[10px] font-black text-indigo-600 bg-white px-6 py-2 rounded-xl border border-indigo-100 uppercase tracking-[0.2em] shadow-sm hover:translate-y-[-2px] transition-transform active:scale-95">
                                    Full Schedule
                                </button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Action Next Box */}
                    <div className="premium-gradient rounded-[40px] p-12 text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[100px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 relative z-10">
                            <div className="space-y-6">
                                <h3 className="text-4xl font-black flex items-center gap-3 uppercase tracking-tighter italic">
                                    Mission <span className="text-indigo-300">Ready</span>
                                </h3>
                                <p className="text-indigo-100 max-w-md font-medium text-lg leading-relaxed">
                                    Ready to close the gap? Your next focus should be:
                                    <span className="font-black text-white block mt-4 text-2xl uppercase tracking-tighter">
                                        {Object.entries(skillConfidence)
                                            .filter(([_, v]) => v === 'practice')
                                            .slice(0, 3)
                                            .map(([k]) => k)
                                            .join(', ') || 'Optimal Profile Achieved.'}
                                    </span>
                                </p>
                            </div>
                            <button
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                className="bg-white text-indigo-900 px-12 py-5 rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-slate-50 transition-all shadow-2xl active:scale-95"
                            >
                                EXECUTE TRAINING
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-center py-20 opacity-30">
                <p className="text-[10px] font-black tracking-[0.5em] text-slate-400 uppercase">
                    System Timestamp: {new Date(data.updatedAt).toISOString()} • CID: {data.id.substring(0, 8)}
                </p>
            </div>
        </div>
    );
};

export default Results;
