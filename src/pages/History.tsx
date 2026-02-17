import { useNavigate } from 'react-router-dom';
import { getHistory, deleteHistory } from '../lib/storage';
import { Card, CardContent } from '../components/ui/Card';
import { History as HistoryIcon, Building2, Briefcase, Calendar, Trash2, ArrowRight } from 'lucide-react';

const History = () => {
    const navigate = useNavigate();
    const history = getHistory();

    const handleClear = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        deleteHistory(id);
        window.location.reload();
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Analysis History</h1>
                <p className="text-gray-500">Review your past prep strategies and JD analyses.</p>
            </div>

            {history.length === 0 ? (
                <Card className="p-12 text-center bg-gray-50 border-dashed">
                    <HistoryIcon size={48} className="mx-auto text-gray-300 mb-4" />
                    <h2 className="text-xl font-bold text-gray-600">No analyses yet</h2>
                    <p className="text-gray-400 mt-2">Start your first JD analysis to see it here.</p>
                    <button
                        onClick={() => navigate('/assessments')}
                        className="mt-6 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition"
                    >
                        Start Analysis
                    </button>
                </Card>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {history.map((item) => (
                        <Card
                            key={item.id}
                            className="group cursor-pointer hover:border-indigo-600 hover:shadow-lg transition-all"
                            onClick={() => navigate(`/results/${item.id}`)}
                        >
                            <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row md:items-center gap-6">
                                    {/* Score Circle */}
                                    <div className="w-20 h-20 rounded-full border-4 border-indigo-100 flex items-center justify-center flex-shrink-0 group-hover:border-indigo-600 transition">
                                        <span className="text-xl font-bold text-gray-900">{item.finalScore}</span>
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 space-y-2">
                                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                            <div className="flex items-center gap-2 font-bold text-gray-900">
                                                <Building2 size={16} className="text-indigo-600" />
                                                {item.company || 'Direct Client'}
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Briefcase size={16} />
                                                {item.role || 'SDE Candidate'}
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                                <Calendar size={16} />
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-2 pt-1">
                                            {Object.values(item.extractedSkills).flat().slice(0, 5).map((skill: any) => (
                                                <span key={skill} className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md">
                                                    {skill}
                                                </span>
                                            ))}
                                            {Object.values(item.extractedSkills).flat().length > 5 && (
                                                <span className="text-[10px] text-gray-400 font-bold">...</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={(e) => handleClear(item.id, e)}
                                            className="p-2 text-gray-400 hover:text-red-500 transition"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                        <ArrowRight size={20} className="text-gray-300 group-hover:text-indigo-600 transition -translate-x-2 group-hover:translate-x-0" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default History;
