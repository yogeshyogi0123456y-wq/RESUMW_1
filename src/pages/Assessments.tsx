import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { analyzeJD } from '../lib/analysis';
import { saveHistory } from '../lib/storage';
import { AlertCircle, ClipboardList, Building2, Briefcase, Zap } from 'lucide-react';

const Assessments = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jd: ''
    });

    const isShortJD = formData.jd.length > 0 && formData.jd.length < 200;

    const handleAnalyze = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.jd.trim()) return;

        const result = analyzeJD(formData.company, formData.role, formData.jd);
        saveHistory(result);
        navigate(`/results/${result.id}`);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">JD Analysis</h1>
                <p className="text-gray-500">Analyze your Job Description to get a personalized preparation strategy.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ClipboardList className="text-indigo-600" />
                        Job Details
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleAnalyze} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                    <Building2 size={16} /> Company Name (Optional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. Google, Amazon"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                    <Briefcase size={16} /> Job Role (Optional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. SDE-1, Frontend Engineer"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Job Description</label>
                            <textarea
                                placeholder="Paste the job description here..."
                                required
                                rows={10}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none ${isShortJD ? 'border-amber-300 bg-amber-50/30' : 'border-gray-200'
                                    }`}
                                value={formData.jd}
                                onChange={(e) => setFormData({ ...formData, jd: e.target.value })}
                            />
                            {isShortJD && (
                                <p className="text-[xs] text-amber-600 flex items-center gap-1 font-medium mt-1">
                                    <AlertCircle size={12} />
                                    This JD is too short to analyze deeply. Paste full JD for better output.
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-indigo-200 transition-all transform active:scale-[0.98]"
                        >
                            <Zap size={20} />
                            Start Real-Time Analysis
                        </button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default Assessments;
