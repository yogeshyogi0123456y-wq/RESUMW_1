import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { getSubmission, saveSubmission, isValidUrl, isSubmissionComplete, type FinalSubmission } from '../lib/submissionStore';
import { isChecklistComplete } from '../lib/testStore';
import {
    CheckCircle2,
    Link as LinkIcon,
    Github,
    Globe,
    ExternalLink,
    Copy,
    Award,
    ShieldCheck,
    FileCheck
} from 'lucide-react';

const Proof = () => {
    const [links, setLinks] = useState<FinalSubmission>(getSubmission());
    const [copySuccess, setCopySuccess] = useState(false);

    const isChecksPassed = isChecklistComplete();
    const isLinksValid = isSubmissionComplete();

    // Define 8 Steps for Overview
    const steps = [
        { label: 'Core Layout & Branding', status: 'Completed' },
        { label: 'JD Parsing & Logic', status: 'Completed' },
        { label: 'Interactive Results dashboard', status: 'Completed' },
        { label: 'History Persistence', status: 'Completed' },
        { label: 'Export & Share Tools', status: 'Completed' },
        { label: 'Hardened Data Model & Security', status: 'Completed' },
        { label: 'Final Test Checklist', status: isChecksPassed ? 'Completed' : 'Pending' },
        { label: 'Proof & Artifact Submission', status: isLinksValid ? 'Completed' : 'Pending' },
    ];

    const handleLinkChange = (key: keyof FinalSubmission, value: string) => {
        const newLinks = { ...links, [key]: value };
        setLinks(newLinks);
        saveSubmission(newLinks);
    };

    const copyFinalSubmission = () => {
        const text = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovableLink}
GitHub Repository: ${links.githubLink}
Live Deployment: ${links.deployedUrl}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
        navigator.clipboard.writeText(text);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
    };

    const isShipped = steps.every(s => s.status === 'Completed');

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Proof of Work</h1>
                    <p className="text-gray-500 font-medium italic">Documenting the build. Verifying the product.</p>
                </div>
                {isShipped && (
                    <div className="bg-indigo-600 text-white px-4 py-2 rounded-full font-black text-xs uppercase tracking-tighter flex items-center gap-2 shadow-lg shadow-indigo-200">
                        <Award size={14} /> Shipped Status: Active
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Step Overview */}
                <Card className="md:col-span-1 border-0 shadow-xl shadow-gray-100">
                    <CardHeader className="bg-gray-50/50 border-b border-gray-100">
                        <CardTitle className="text-sm font-black uppercase tracking-widest text-gray-400">Step Completion</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 space-y-3">
                        {steps.map((step, idx) => (
                            <div key={idx} className="flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${step.status === 'Completed' ? 'bg-indigo-500' : 'bg-gray-200'}`} />
                                    <span className={`text-xs font-bold ${step.status === 'Completed' ? 'text-gray-900' : 'text-gray-400'}`}>{step.label}</span>
                                </div>
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-black uppercase ${step.status === 'Completed' ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-300'
                                    }`}>
                                    {step.status}
                                </span>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Artifact Inputs */}
                <Card className="md:col-span-2 border-0 shadow-xl shadow-gray-100">
                    <CardHeader className="border-b border-gray-100">
                        <CardTitle className="flex items-center gap-2">
                            <FileCheck className="text-indigo-600" />
                            Project Artifacts
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest mb-2">
                                    <LinkIcon size={12} /> Lovable Project Link
                                </label>
                                <div className="relative group">
                                    <input
                                        type="url"
                                        value={links.lovableLink}
                                        onChange={(e) => handleLinkChange('lovableLink', e.target.value)}
                                        placeholder="https://lovable.dev/projects/..."
                                        className={`w-full p-4 pr-12 bg-gray-50 border-2 rounded-2xl outline-none transition-all font-medium ${links.lovableLink && !isValidUrl(links.lovableLink)
                                                ? 'border-red-200 focus:border-red-500'
                                                : 'border-transparent focus:border-indigo-600 group-hover:bg-white group-hover:border-gray-100'
                                            }`}
                                    />
                                    {isValidUrl(links.lovableLink) && (
                                        <ShieldCheck size={20} className="absolute right-4 top-4 text-green-500" />
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest mb-2">
                                    <Github size={12} /> GitHub Repository
                                </label>
                                <div className="relative group">
                                    <input
                                        type="url"
                                        value={links.githubLink}
                                        onChange={(e) => handleLinkChange('githubLink', e.target.value)}
                                        placeholder="https://github.com/user/repo"
                                        className={`w-full p-4 pr-12 bg-gray-50 border-2 rounded-2xl outline-none transition-all font-medium ${links.githubLink && !isValidUrl(links.githubLink)
                                                ? 'border-red-200 focus:border-red-500'
                                                : 'border-transparent focus:border-indigo-600 group-hover:bg-white group-hover:border-gray-100'
                                            }`}
                                    />
                                    {isValidUrl(links.githubLink) && (
                                        <ShieldCheck size={20} className="absolute right-4 top-4 text-green-500" />
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest mb-2">
                                    <Globe size={12} /> Live Deployment URL
                                </label>
                                <div className="relative group">
                                    <input
                                        type="url"
                                        value={links.deployedUrl}
                                        onChange={(e) => handleLinkChange('deployedUrl', e.target.value)}
                                        placeholder="https://your-app.vercel.app"
                                        className={`w-full p-4 pr-12 bg-gray-50 border-2 rounded-2xl outline-none transition-all font-medium ${links.deployedUrl && !isValidUrl(links.deployedUrl)
                                                ? 'border-red-200 focus:border-red-500'
                                                : 'border-transparent focus:border-indigo-600 group-hover:bg-white group-hover:border-gray-100'
                                            }`}
                                    />
                                    {isValidUrl(links.deployedUrl) && (
                                        <ShieldCheck size={20} className="absolute right-4 top-4 text-green-500" />
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                onClick={copyFinalSubmission}
                                disabled={!isLinksValid}
                                className={`w-full p-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl ${isLinksValid
                                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100 active:scale-[0.98]'
                                        : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                                    }`}
                            >
                                {copySuccess ? (
                                    <> <CheckCircle2 size={24} /> TEXT COPIED! </>
                                ) : (
                                    <> <Copy size={24} /> COPY FINAL SUBMISSION </>
                                )}
                            </button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {isShipped && (
                <div className="bg-gradient-to-br from-indigo-900 to-indigo-800 p-12 rounded-[32px] text-center space-y-8 shadow-2xl shadow-indigo-200 border-4 border-indigo-700/50">
                    <div className="flex justify-center">
                        <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center border border-white/20 animate-pulse">
                            <ShieldCheck size={56} className="text-green-400" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-4xl font-black text-white tracking-tight leading-tight uppercase">
                            Status: Shipped
                        </h2>
                        <div className="max-w-md mx-auto space-y-2 opacity-90">
                            <p className="text-indigo-100 text-xl font-medium italic">
                                "You built a real product. <br />
                                Not a tutorial. Not a clone. <br />
                                A structured tool that solves a real problem."
                            </p>
                            <p className="text-green-400 font-black text-2xl uppercase tracking-widest pt-4">
                                This is your proof of work.
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-center gap-6 pt-4">
                        {isLinksValid && (
                            <a
                                href={links.deployedUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 bg-white text-indigo-900 px-8 py-4 rounded-2xl font-black hover:bg-indigo-50 transition active:scale-95"
                            >
                                <ExternalLink size={18} /> OPEN DEPLOYMENT
                            </a>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Proof;
