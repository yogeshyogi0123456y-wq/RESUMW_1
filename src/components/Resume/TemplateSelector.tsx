
import React from 'react';
import { useResume, type ResumeTemplate } from '../../context/ResumeContext';
import { Layout, Check } from 'lucide-react';

export const TemplateSelector: React.FC = () => {
    const { template, setTemplate, themeColor, setThemeColor } = useResume();

    const templates: { id: ResumeTemplate; label: string; desc: string }[] = [
        { id: 'classic', label: 'Classic', desc: 'Single-column' },
        { id: 'modern', label: 'Modern', desc: 'Sidebar layout' },
        { id: 'minimal', label: 'Minimal', desc: 'Ultra-clean' }
    ];

    const colors = [
        { name: 'Teal', value: 'hsl(168, 60%, 40%)' },
        { name: 'Navy', value: 'hsl(220, 60%, 35%)' },
        { name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
        { name: 'Forest', value: 'hsl(150, 50%, 30%)' },
        { name: 'Charcoal', value: 'hsl(0, 0%, 25%)' }
    ];

    const TemplateThumbnail: React.FC<{ type: ResumeTemplate; active: boolean }> = ({ type, active }) => {
        return (
            <div className={`w-full aspect-[4/3] rounded-lg border-2 mb-2 p-1.5 transition-all ${active ? 'border-indigo-600 ring-2 ring-indigo-600/20 bg-white' : 'border-slate-200 bg-slate-50'}`}>
                {type === 'classic' && (
                    <div className="h-full flex flex-col gap-1">
                        <div className="h-1 w-1/3 bg-slate-400 rounded-full mx-auto" />
                        <div className="h-px w-full bg-slate-200 my-1" />
                        <div className="h-1 w-full bg-slate-200 rounded-full" />
                        <div className="h-1 w-full bg-slate-200 rounded-full" />
                        <div className="h-px w-full bg-slate-200 my-1" />
                        <div className="h-1 w-full bg-slate-200 rounded-full" />
                    </div>
                )}
                {type === 'modern' && (
                    <div className="h-full flex gap-1.5">
                        <div className="w-1/3 h-full bg-indigo-100 rounded-sm p-1 flex flex-col gap-1">
                            <div className="w-full h-2 bg-indigo-200 rounded-full" />
                            <div className="w-1/2 h-1 bg-indigo-200 rounded-full" />
                        </div>
                        <div className="flex-1 flex flex-col gap-1">
                            <div className="w-full h-1 bg-slate-200 rounded-full" />
                            <div className="w-full h-1 bg-slate-200 rounded-full" />
                            <div className="w-2/3 h-1 bg-slate-200 rounded-full" />
                        </div>
                    </div>
                )}
                {type === 'minimal' && (
                    <div className="h-full flex flex-col gap-1 p-2">
                        <div className="h-1 w-1/2 bg-slate-400 rounded-full mb-1" />
                        <div className="h-0.5 w-full bg-slate-200 rounded-full" />
                        <div className="h-0.5 w-full bg-slate-200 rounded-full" />
                        <div className="h-0.5 w-full bg-slate-200 rounded-full" />
                    </div>
                )}
                {active && (
                    <div className="absolute top-1 right-1 w-3 h-3 bg-indigo-600 rounded-full flex items-center justify-center">
                        <Check size={8} className="text-white" />
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm mb-8 space-y-6">
            <div>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <Layout size={14} className="text-indigo-600" /> Style Architecture
                </h3>
                <div className="flex gap-4">
                    {templates.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setTemplate(t.id)}
                            className="group relative transition-all text-left w-[120px]"
                        >
                            <TemplateThumbnail type={t.id} active={template === t.id} />
                            <p className={`text-[10px] font-black uppercase text-center ${template === t.id ? 'text-indigo-600' : 'text-slate-500'}`}>
                                {t.label}
                            </p>
                        </button>
                    ))}
                </div>
            </div>

            <div className="pt-2">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Color Palette</h3>
                <div className="flex gap-4">
                    {colors.map((c) => (
                        <button
                            key={c.name}
                            onClick={() => setThemeColor(c.value)}
                            className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 active:scale-90 relative ${themeColor === c.value ? 'border-indigo-600 ring-2 ring-indigo-600/30' : 'border-white'}`}
                            style={{ backgroundColor: c.value }}
                            title={c.name}
                        >
                            {themeColor === c.value && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Check size={12} className="text-white drop-shadow-sm" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
