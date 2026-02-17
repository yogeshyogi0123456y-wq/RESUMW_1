import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { getChecklistState, setCheckState, resetChecklist, TEST_ITEMS } from '../lib/testStore';
import { CheckCircle2, Circle, RotateCcw, ShieldAlert, ShieldCheck, HelpCircle } from 'lucide-react';

const TestChecklist = () => {
    const [state, setState] = useState(getChecklistState());
    const passedCount = TEST_ITEMS.filter(item => state[item.id]).length;
    const isComplete = passedCount === TEST_ITEMS.length;

    const handleToggle = (id: string) => {
        const newValue = !state[id];
        setCheckState(id, newValue);
        setState({ ...state, [id]: newValue });
    };

    const handleReset = () => {
        if (confirm('Are you sure you want to reset all test progress?')) {
            resetChecklist();
            setState({});
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Final Verification</h1>
                    <p className="text-gray-500">Ensure all core platform features are hardened and ready for deployment.</p>
                </div>
                <button
                    onClick={handleReset}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition font-medium mb-1"
                >
                    <RotateCcw size={14} /> Reset checklist
                </button>
            </div>

            {/* Summary Stat */}
            <div className={`p-6 rounded-2xl border-2 flex items-center justify-between transition-all ${isComplete
                    ? 'bg-green-50 border-green-200 text-green-800'
                    : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}>
                <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${isComplete ? 'bg-green-100' : 'bg-amber-100'}`}>
                        {isComplete ? <ShieldCheck className="text-green-600" /> : <ShieldAlert className="text-amber-600" />}
                    </div>
                    <div>
                        <h3 className="text-xl font-black">Tests Passed: {passedCount} / {TEST_ITEMS.length}</h3>
                        <p className="text-sm opacity-80 font-medium">
                            {isComplete
                                ? 'All systems verified. You are clear to ship!'
                                : 'Fix and verify all remaining issues before shipping.'}
                        </p>
                    </div>
                </div>
                {isComplete && (
                    <div className="hidden md:block bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-sm animate-bounce">
                        READY TO SHIP
                    </div>
                )}
            </div>

            <Card>
                <CardHeader className="border-b border-gray-100">
                    <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 size={20} className="text-indigo-600" />
                        Verification Items
                    </CardTitle>
                </CardHeader>
                <CardContent className="divide-y divide-gray-50 p-0">
                    {TEST_ITEMS.map((item) => {
                        const isChecked = !!state[item.id];
                        return (
                            <div
                                key={item.id}
                                className={`flex items-start gap-4 p-5 transition-colors cursor-pointer hover:bg-gray-50/50 ${isChecked ? 'bg-indigo-50/30' : ''}`}
                                onClick={() => handleToggle(item.id)}
                            >
                                <div className="mt-1">
                                    {isChecked
                                        ? <CheckCircle2 className="text-indigo-600 fill-indigo-50" size={24} />
                                        : <Circle className="text-gray-300" size={24} />
                                    }
                                </div>
                                <div className="flex-1 space-y-1">
                                    <h4 className={`font-bold text-lg leading-none ${isChecked ? 'text-indigo-900' : 'text-gray-700'}`}>
                                        {item.label}
                                    </h4>
                                    {item.hint && (
                                        <div className="flex items-center gap-2 text-sm text-gray-400 font-medium italic">
                                            <HelpCircle size={14} className="text-indigo-300" />
                                            How to test: {item.hint}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </CardContent>
            </Card>

            {!isComplete && (
                <div className="text-center py-4">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                        Navigation to /ship remains locked until 100% completion
                    </p>
                </div>
            )}
        </div>
    );
};

export default TestChecklist;
