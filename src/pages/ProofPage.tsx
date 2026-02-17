
import React from 'react';
import { ShieldCheck, Database, Layout } from 'lucide-react';

export const ProofPage: React.FC = () => {
    return (
        <div className="h-full bg-white flex items-center justify-center p-12">
            <div className="max-w-2xl w-full text-center space-y-12">
                <div className="inline-flex p-6 bg-indigo-50 text-indigo-600 rounded-[2.5rem] shadow-inner">
                    <ShieldCheck size={48} />
                </div>

                <div className="space-y-4">
                    <h1 className="text-5xl font-black text-slate-900 tracking-tight italic">
                        Proof of Work <span className="text-indigo-600">Verified.</span>
                    </h1>
                    <p className="text-lg text-slate-500 font-medium mx-auto max-w-lg leading-relaxed">
                        Artifacts for Project 3 "AI Resume Builder" are tracked here for final submission.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 text-left space-y-3 group hover:bg-white hover:shadow-2xl hover:shadow-indigo-100/20 transition-all cursor-default">
                        <div className="w-10 h-10 bg-white shadow-sm rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <Database size={20} />
                        </div>
                        <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest">State Manifest</h3>
                        <p className="text-xs text-slate-400 font-bold">Local storage sync status: <span className="text-green-500">Active</span></p>
                    </div>
                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 text-left space-y-3 group hover:bg-white hover:shadow-2xl hover:shadow-indigo-100/20 transition-all cursor-default">
                        <div className="w-10 h-10 bg-white shadow-sm rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <Layout size={20} />
                        </div>
                        <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest">UI Integrity</h3>
                        <p className="text-xs text-slate-400 font-bold">Skeleton components: <span className="text-green-500">Verified</span></p>
                    </div>
                </div>

                <div className="pt-12">
                    <button className="px-12 py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-2xl shadow-indigo-100 hover:scale-[1.05] active:scale-[0.95] transition-all">
                        Generate Final Artifact
                    </button>
                </div>
            </div>
        </div>
    );
};
