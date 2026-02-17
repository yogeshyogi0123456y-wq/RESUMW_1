import { Link } from 'react-router-dom';
import { isChecklistComplete } from '../lib/testStore';
import { isSubmissionComplete } from '../lib/submissionStore';
import { Card, CardContent } from '../components/ui/Card';
import { ShieldCheck, ShieldAlert, ArrowRight, Rocket, Construction, Award } from 'lucide-react';

const Ship = () => {
    const isChecksReady = isChecklistComplete();
    const isLinksReady = isSubmissionComplete();
    const isShipped = isChecksReady && isLinksReady;

    if (!isChecksReady) {
        return (
            <div className="max-w-2xl mx-auto py-20 animate-in zoom-in duration-300">
                <Card className="border-2 border-red-100 shadow-2xl shadow-red-50 overflow-hidden">
                    <div className="bg-red-50 p-12 text-center flex flex-col items-center gap-6 border-b border-red-100">
                        <div className="w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center relative">
                            <ShieldAlert size={48} className="text-red-500" />
                            <div className="absolute -top-2 -right-2 bg-red-600 text-white p-2 rounded-full shadow-lg">
                                <Construction size={16} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-4xl font-black text-gray-900">Shipment Locked</h2>
                            <p className="text-red-600 font-bold uppercase tracking-widest text-sm">Quality Assurance Bypass Denied</p>
                        </div>
                        <p className="text-gray-500 max-w-sm font-medium text-center">
                            You must pass all 10 verification tests before the production deployment link can be generated.
                        </p>
                    </div>
                    <CardContent className="p-8 bg-white text-center">
                        <Link
                            to="/prp/07-test"
                            className="inline-flex items-center gap-3 bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-gray-900 transition-all shadow-xl shadow-red-100 transform hover:-translate-y-1"
                        >
                            RETURN TO TEST CHECKLIST <ArrowRight size={20} />
                        </Link>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (!isLinksReady) {
        return (
            <div className="max-w-2xl mx-auto py-20 animate-in zoom-in duration-300">
                <Card className="border-2 border-amber-100 shadow-2xl shadow-amber-50 overflow-hidden">
                    <div className="bg-amber-50 p-12 text-center flex flex-col items-center gap-6 border-b border-amber-100">
                        <div className="w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center relative">
                            <Construction size={48} className="text-amber-500" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-4xl font-black text-gray-900">Almost Ready</h2>
                            <p className="text-amber-600 font-bold uppercase tracking-widest text-sm">Missing Final Documentation</p>
                        </div>
                        <p className="text-gray-500 max-w-sm font-medium">
                            Tests are 100% complete, but you need to provide your project links (Lovable, GitHub, Vercel) to finalize.
                        </p>
                    </div>
                    <CardContent className="p-8 bg-white text-center">
                        <Link
                            to="/prp/proof"
                            className="inline-flex items-center gap-3 bg-amber-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-gray-900 transition-all shadow-xl shadow-amber-100 transform hover:-translate-y-1"
                        >
                            PROVIDE PROOF LINKS <ArrowRight size={20} />
                        </Link>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-12 space-y-12 animate-in fade-in duration-1000">
            <div className="text-center space-y-4">
                <div className={`inline-flex items-center gap-2 ${isShipped ? 'bg-indigo-600 text-white' : 'bg-green-100 text-green-700'} px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg`}>
                    {isShipped ? <Award size={14} /> : <Rocket size={14} />}
                    Mission Status: {isShipped ? 'Shipped' : 'Ready'}
                </div>
                <h1 className="text-5xl font-black text-gray-900 tracking-tight">Deployment Ready</h1>
                <p className="text-gray-500 text-lg max-w-xl mx-auto">
                    All verification hurdles have been cleared. The Placement Readiness Platform is hardened and ready for public use.
                </p>
            </div>

            {isShipped && (
                <div className="bg-gray-900 p-12 rounded-[32px] text-center space-y-4 border-b-8 border-indigo-600 shadow-2xl animate-in scale-in duration-700">
                    <p className="text-indigo-100 text-2xl font-medium italic">
                        "You built a real product. <br />
                        Not a tutorial. Not a clone. <br />
                        A structured tool that solves a real problem."
                    </p>
                    <p className="text-green-400 font-black text-3xl uppercase tracking-widest pt-4">
                        This is your proof of work.
                    </p>
                </div>
            )}

            <Card className="border-0 bg-gradient-to-br from-indigo-900 to-indigo-800 text-white overflow-hidden shadow-2xl shadow-indigo-200">
                <CardContent className="p-12 flex flex-col items-center gap-8">
                    <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                        <ShieldCheck size={40} className="text-green-400" />
                    </div>

                    <div className="text-center space-y-2">
                        <h2 className="text-2xl font-extrabold text-white">Production Link Generated</h2>
                        <div className="p-4 bg-white/10 rounded-xl border border-white/10 font-mono text-indigo-100 select-all cursor-pointer hover:bg-white/20 transition">
                            https://placementreadynessplatform.vercel.app
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full pt-8 border-t border-white/10">
                        {[
                            { label: 'Data Model', val: 'Hardened' },
                            { label: 'Validation', val: 'Active' },
                            { label: 'Persistence', val: 'Stable' }
                        ].map(stat => (
                            <div key={stat.label} className="text-center">
                                <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest">{stat.label}</p>
                                <p className="text-lg font-black">{stat.val}</p>
                            </div>
                        ))}
                    </div>

                    <button className="bg-white text-indigo-900 px-12 py-5 rounded-2xl font-black text-xl hover:bg-green-50 transition-all shadow-xl shadow-indigo-950/20 transform hover:scale-105 active:scale-95">
                        SHIP TO PRODUCTION
                    </button>
                </CardContent>
            </Card>

            <div className="flex justify-center gap-4">
                <Link to="/dashboard" className="text-gray-400 hover:text-indigo-600 transition font-bold text-sm">Dashboard</Link>
                <div className="text-gray-200">|</div>
                <Link to="/history" className="text-gray-400 hover:text-indigo-600 transition font-bold text-sm">History</Link>
                <div className="text-gray-200">|</div>
                <Link to="/prp/07-test" className="text-gray-400 hover:text-indigo-600 transition font-bold text-sm">Test Center</Link>
            </div>
        </div>
    );
};

export default Ship;
