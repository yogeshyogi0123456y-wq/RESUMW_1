import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Progress } from '../components/ui/Progress';
import ReadinessCircle from '../components/dashboard/ReadinessCircle';
import SkillRadar from '../components/dashboard/SkillRadar';
import WeeklyGoals from '../components/dashboard/WeeklyGoals';
import {
    Calendar,
    Clock,
    ChevronRight,
    Zap,
    Target,
    TrendingUp
} from 'lucide-react';

const Dashboard = () => {
    const assessments = [
        { title: 'DSA Mock Test', time: 'Tomorrow, 10:00 AM', type: 'Test', color: 'bg-indigo-500' },
        { title: 'System Design Review', time: 'Wed, 2:00 PM', type: 'Review', color: 'bg-violet-500' },
        { title: 'HR Interview Prep', time: 'Friday, 11:00 AM', type: 'Interview', color: 'bg-orange-500' },
    ];

    const stats = [
        { label: 'Avg Readiness', value: '72%', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { label: 'Active Goals', value: '4/6', icon: Target, color: 'text-violet-600', bg: 'bg-violet-50' },
        { label: 'JD Tracked', value: '12', icon: Zap, color: 'text-orange-600', bg: 'bg-orange-50' },
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-10 animate-fade-in-up">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <Card key={i} className="border-0 shadow-lg shadow-slate-200/40 group hover:scale-[1.02] transition-transform duration-300">
                        <CardContent className="p-6 flex items-center gap-6">
                            <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center shadow-inner`}>
                                <stat.icon size={28} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">{stat.label}</p>
                                <p className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Main Content Area (8 Cols) */}
                <div className="lg:col-span-8 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Overall Readiness */}
                        <Card className="border-0 shadow-xl shadow-slate-200/30 overflow-hidden relative group">
                            <div className="absolute top-0 right-0 w-32 h-32 premium-gradient opacity-5 rounded-bl-[100px] group-hover:opacity-10 transition-opacity" />
                            <CardHeader className="p-8 pb-4">
                                <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-400">Survival Readiness</CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 flex items-center justify-center">
                                <ReadinessCircle score={72} size={200} />
                            </CardContent>
                        </Card>

                        {/* Skill Breakdown */}
                        <Card className="border-0 shadow-xl shadow-slate-200/30">
                            <CardHeader className="p-8 pb-4">
                                <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-400">Skill Radar</CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 pt-0">
                                <SkillRadar />
                            </CardContent>
                        </Card>
                    </div>

                    {/* Continue Practice */}
                    <Card className="border-0 shadow-xl shadow-slate-200/30">
                        <CardHeader className="p-8 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-lg font-black uppercase tracking-tight italic">Active Sprint</CardTitle>
                            <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase">Priority</span>
                        </CardHeader>
                        <CardContent className="p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                                <div className="space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-end">
                                            <h4 className="text-2xl font-black text-slate-900 leading-none">Dynamic Programming</h4>
                                            <span className="text-sm font-black text-indigo-600">30%</span>
                                        </div>
                                        <Progress value={30} className="h-3 bg-indigo-50" />
                                    </div>
                                    <p className="text-slate-500 font-medium text-sm">Focusing on knapsack problems and state transition optimization.</p>
                                    <button className="premium-gradient text-white py-4 px-8 rounded-2xl font-black flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-indigo-100 uppercase tracking-widest text-xs">
                                        Resume Training <ChevronRight size={18} />
                                    </button>
                                </div>
                                <div className="bg-slate-50 rounded-[32px] p-8 space-y-4 border border-white">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Next Tasks</p>
                                    <div className="space-y-3">
                                        {['Subset Sum Problem', 'Longest Common Subsequence', 'Edit Distance'].map((task, i) => (
                                            <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" /> {task}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar area (4 Cols) */}
                <div className="lg:col-span-4 space-y-10">
                    {/* Weekly Goals */}
                    <Card className="border-0 shadow-xl shadow-slate-200/30">
                        <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between">
                            <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-400">Weekly Pulse</CardTitle>
                            <TrendingUp size={16} className="text-green-500" />
                        </CardHeader>
                        <CardContent className="p-8 pt-0">
                            <WeeklyGoals />
                        </CardContent>
                    </Card>

                    {/* Upcoming Assessments */}
                    <Card className="border-0 shadow-xl shadow-slate-200/30">
                        <CardHeader className="p-8 pb-4">
                            <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-400">Deployment Schedule</CardTitle>
                        </CardHeader>
                        <CardContent className="p-8 pt-0">
                            <div className="space-y-4">
                                {assessments.map((item, i) => (
                                    <div key={i} className="group relative">
                                        <div className="flex items-center gap-4 p-5 bg-white border border-slate-100 rounded-[24px] hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/40 transition-all duration-300">
                                            <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                                                <Calendar size={20} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-black text-slate-900 truncate">{item.title}</h4>
                                                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase mt-1">
                                                    <Clock size={12} /> {item.time}
                                                </div>
                                            </div>
                                            <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-8 p-4 bg-slate-50 rounded-2xl text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-100 transition-colors">
                                View Full Schedule
                            </button>
                        </CardContent>
                    </Card>

                    {/* Quick Action */}
                    <div className="premium-gradient rounded-[32px] p-8 text-white space-y-6 shadow-2xl shadow-indigo-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full group-hover:scale-110 transition-transform" />
                        <div className="space-y-2 relative z-10">
                            <h4 className="text-xl font-black tracking-tight leading-none italic uppercase">New Opportunity?</h4>
                            <p className="text-indigo-100 text-xs font-medium">Analyze a new Job Description in seconds.</p>
                        </div>
                        <button className="w-full bg-white text-indigo-900 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all">
                            Start Analysis
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
