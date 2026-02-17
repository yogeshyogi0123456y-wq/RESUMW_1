import { NavLink, Outlet } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    ClipboardList,
    Package,
    UserCircle,
    CheckCircle2,
    Rocket,
    FileCheck,
    Award
} from 'lucide-react';
import { isChecklistComplete } from '../lib/testStore';
import { isSubmissionComplete } from '../lib/submissionStore';

const DashboardLayout = () => {
    const isShipped = isChecklistComplete() && isSubmissionComplete();

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Practice', path: '/practice', icon: BookOpen },
        { name: 'Analyze', path: '/assessments', icon: ClipboardList },
        { name: 'History', path: '/history', icon: Package },
        { name: 'Profile', path: '/profile', icon: UserCircle },
        { name: 'Test Center', path: '/prp/07-test', icon: CheckCircle2 },
        { name: 'Ship Center', path: '/prp/08-ship', icon: Rocket },
        { name: 'Proof of Work', path: '/prp/proof', icon: FileCheck },
    ];

    return (
        <div className="flex h-screen bg-[var(--color-background)] overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-slate-200/60 flex flex-col relative z-20 shadow-xl shadow-slate-200/20">
                <div className="p-8 pb-10 flex items-center gap-3">
                    <div className="w-10 h-10 premium-gradient rounded-xl shadow-lg shadow-indigo-100 flex items-center justify-center">
                        <Rocket size={20} className="text-white animate-pulse" />
                    </div>
                    <span className="font-black text-2xl tracking-tighter text-indigo-950 italic">PlatePrep</span>
                </div>

                <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-4 mb-4 opacity-60">Main Menu</div>
                    {navItems.slice(0, 5).map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-5 py-3.5 rounded-2xl font-bold transition-all duration-300 group ${isActive
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
                                }`
                            }
                        >
                            <item.icon size={20} className="transition-transform group-hover:scale-110" />
                            <span className="tracking-tight">{item.name}</span>
                        </NavLink>
                    ))}

                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-4 my-6 opacity-60">Finalization</div>
                    {navItems.slice(5).map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-5 py-3.5 rounded-2xl font-bold transition-all duration-300 group ${isActive
                                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-100'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-violet-600'
                                }`
                            }
                        >
                            <item.icon size={20} className="transition-transform group-hover:scale-110" />
                            <span className="tracking-tight">{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-6 mt-auto border-t border-slate-50">
                    <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white border-2 border-indigo-100 flex items-center justify-center text-indigo-600 font-black text-xs">JS</div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-black text-slate-900 truncate uppercase tracking-tighter">Candidate Profile</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Premium Member</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
                {/* Header */}
                <header className="h-24 backdrop-blur-md bg-white/60 border-b border-slate-200/50 flex items-center justify-between px-12 shrink-0 z-10">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase italic">
                            <span className="premium-text-gradient">Placement</span> Operating System
                        </h2>
                    </div>

                    <div className="flex items-center gap-6">
                        {isShipped && (
                            <div className="flex items-center gap-2 bg-green-50 text-green-600 px-4 py-2 rounded-full border border-green-100 animate-fade-in-up">
                                <Award size={16} />
                                <span className="text-[10px] font-black uppercase tracking-widest">Status: Shipped</span>
                            </div>
                        )}
                        <div className="h-8 w-[1px] bg-slate-200/60" />
                        <div className="flex items-center gap-4 group cursor-pointer">
                            <div className="text-right">
                                <p className="text-xs font-black text-slate-900 uppercase">JS Candidate</p>
                                <p className="text-[10px] font-bold text-green-500 uppercase flex items-center gap-1 justify-end">
                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Online
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-center shadow-sm group-hover:border-indigo-200 transition-colors overflow-hidden">
                                <div className="w-full h-full premium-gradient opacity-10 absolute inset-0 group-hover:opacity-20 transition-opacity" />
                                <UserCircle size={24} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Content */}
                <main className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
