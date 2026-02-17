
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Rocket, FileText, Eye, ShieldCheck } from 'lucide-react';

export const ResumeLayout: React.FC = () => {
    const navItems = [
        { name: 'Builder', path: '/builder', icon: FileText },
        { name: 'Preview', path: '/preview', icon: Eye },
        { name: 'Proof', path: '/proof', icon: ShieldCheck },
    ];

    return (
        <div className="flex flex-col h-screen bg-[var(--color-background)] overflow-hidden font-sans">
            {/* Top Navigation */}
            <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200/50 flex items-center justify-between px-12 shrink-0 z-50 no-print">
                <NavLink to="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 premium-gradient rounded-xl shadow-lg shadow-indigo-100 flex items-center justify-center transition-transform group-hover:scale-110">
                        <Rocket size={20} className="text-white" />
                    </div>
                    <span className="font-black text-2xl tracking-tighter text-indigo-950 italic">AI Resume Builder</span>
                </NavLink>

                <nav className="flex items-center gap-2 p-1 bg-slate-100 rounded-2xl">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-2 px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${isActive
                                    ? 'bg-white text-indigo-600 shadow-sm'
                                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                                }`
                            }
                        >
                            <item.icon size={14} />
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-[10px] font-black text-slate-900 uppercase">Premium Access</p>
                        <p className="text-[10px] font-bold text-indigo-500 uppercase">Builder Mode</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-slate-400 font-bold text-xs">
                        JD
                    </div>
                </div>
            </header>

            {/* Content Area */}
            <main className="flex-1 overflow-hidden relative">
                <Outlet />
            </main>
        </div>
    );
};
