
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Rocket, Sparkles, Target, Zap, ChevronRight } from 'lucide-react';

const LandingPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-white text-indigo-950 font-sans overflow-hidden selection:bg-indigo-100 selection:text-indigo-900">
            {/* Nav */}
            <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-indigo-50/50 px-12 h-24 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 premium-gradient rounded-xl shadow-lg shadow-indigo-100 flex items-center justify-center transition-transform hover:scale-110">
                        <Rocket size={20} className="text-white" />
                    </div>
                    <span className="font-black text-2xl tracking-tighter italic">AI Resume Builder</span>
                </div>
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-6">
                        <NavLink to="/" className="text-sm font-black uppercase tracking-widest hover:text-indigo-600 transition-colors">Platform</NavLink>
                        <NavLink to="/" className="text-sm font-black uppercase tracking-widest hover:text-indigo-600 transition-colors">Showcase</NavLink>
                        <NavLink to="/" className="text-sm font-black uppercase tracking-widest hover:text-indigo-600 transition-colors">Pricing</NavLink>
                    </div>
                    <NavLink
                        to="/builder"
                        className="px-8 py-3.5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-100/50 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                    >
                        Start Building <Zap size={14} className="fill-white" />
                    </NavLink>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative pt-48 pb-24 px-12 max-w-[1440px] mx-auto min-h-screen flex flex-col items-center text-center">
                {/* Background Blobs */}
                <div className="absolute top-0 -left-48 w-96 h-96 bg-indigo-50 rounded-full blur-[120px] opacity-60" />
                <div className="absolute bottom-48 -right-48 w-96 h-96 bg-violet-50 rounded-full blur-[120px] opacity-60" />

                <div className="relative animate-fade-in-up">
                    <div className="inline-flex items-center gap-2 px-6 py-2 bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100/50 mb-8">
                        <Sparkles size={14} className="fill-indigo-600" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">The ATS Slayer v4.0 is live</span>
                    </div>

                    <h1 className="text-[7.5rem] leading-[0.9] font-black tracking-[-0.04em] mb-8 bg-clip-text text-transparent bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 italic">
                        Build a Resume<br />
                        <span className="premium-text-gradient">That Gets Read.</span>
                    </h1>

                    <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
                        Engineered for modern high-growth roles. Optimized for neural ATS scanners.
                        Designed for <span className="text-indigo-950 font-bold">100% human readability.</span>
                    </p>

                    <div className="flex flex-col items-center gap-6">
                        <NavLink
                            to="/builder"
                            className="px-12 py-6 bg-indigo-600 text-white rounded-[2rem] font-black text-lg uppercase tracking-[0.2em] shadow-2xl shadow-indigo-100 hover:scale-[1.05] active:scale-[0.95] transition-all flex items-center gap-3"
                        >
                            Start Building Now <ChevronRight size={20} />
                        </NavLink>

                        <div className="flex items-center gap-8 pt-6 grayscale opacity-40">
                            <span className="font-black italic text-xl">Google</span>
                            <span className="font-black italic text-xl">Meta</span>
                            <span className="font-black italic text-xl">Stripe</span>
                            <span className="font-black italic text-xl">OpenAI</span>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-3 gap-8 mt-48 w-full max-w-6xl relative z-10">
                    <div className="p-10 bg-white rounded-[3rem] border border-indigo-50 shadow-xl shadow-indigo-100/20 group hover:-translate-y-4 transition-all duration-500">
                        <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
                            <Zap size={24} />
                        </div>
                        <h3 className="text-xl font-black text-indigo-950 mb-4 tracking-tight uppercase italic">Neural Optimization</h3>
                        <p className="text-slate-500 font-medium leading-relaxed">
                            Every phrasing is tuned to trigger positive relevance score in modern LLM-based screening tools.
                        </p>
                    </div>
                    <div className="p-10 bg-white rounded-[3rem] border border-indigo-50 shadow-xl shadow-indigo-100/20 group hover:-translate-y-4 transition-all duration-500">
                        <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
                            <Target size={24} />
                        </div>
                        <h3 className="text-xl font-black text-indigo-950 mb-4 tracking-tight uppercase italic">Targeted Templates</h3>
                        <p className="text-slate-500 font-medium leading-relaxed">
                            Minimal, data-driven layouts designed for impact, eliminating visual noise and focusing on results.
                        </p>
                    </div>
                    <div className="p-10 bg-white rounded-[3rem] border border-indigo-50 shadow-xl shadow-indigo-100/20 group hover:-translate-y-4 transition-all duration-500">
                        <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
                            <Rocket size={24} />
                        </div>
                        <h3 className="text-xl font-black text-indigo-950 mb-4 tracking-tight uppercase italic">Speed to Ship</h3>
                        <p className="text-slate-500 font-medium leading-relaxed">
                            Go from raw experience to a final, polished masterpiece in under 12 minutes with AI assistance.
                        </p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="py-24 border-t border-indigo-50 px-12 flex flex-col items-center bg-white relative z-20">
                <div className="flex items-center gap-3 mb-8 opacity-40">
                    <Rocket size={20} />
                    <span className="font-black text-xl italic">AI Resume Builder v4.0</span>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300">© 2026 KodNest Premium Tier. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
