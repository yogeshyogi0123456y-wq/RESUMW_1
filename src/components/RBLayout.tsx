
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from './TopBar';
import { ContextHeader } from './ContextHeader';
import { Layout } from './Layout';
import { SecondaryPanel } from './SecondaryPanel';
import { ProofFooter } from './ProofFooter';
import { canNavigateTo, getStepData, saveStepArtifact, STEPS } from '../lib/rbStore';
import '../styles/variables.css';
import '../index.css';

interface RBLayoutProps {
    stepId: string;
    title: string;
    subtitle: string;
    stepExplanation: string;
    children: React.ReactNode;
}

export const RBLayout: React.FC<RBLayoutProps> = ({
    stepId,
    title,
    subtitle,
    stepExplanation,
    children
}) => {
    const navigate = useNavigate();
    const [promptText, setPromptText] = useState('');
    const [isComplete, setIsComplete] = useState(false);

    const currentStepIndex = STEPS.findIndex(s => s.id === stepId);
    const stepNumber = currentStepIndex + 1;

    useEffect(() => {
        if (!canNavigateTo(stepId)) {
            const prevStep = STEPS[currentStepIndex - 1];
            if (prevStep) {
                navigate(prevStep.route);
            } else {
                navigate('/');
            }
        }

        const data = getStepData(stepId);
        if (data) {
            setPromptText(data.content);
            setIsComplete(data.completed);
        } else {
            setPromptText('');
            setIsComplete(false);
        }
    }, [stepId, navigate, currentStepIndex]);

    const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        setPromptText(val);
        saveStepArtifact(stepId, val);
        setIsComplete(val.trim().length > 0);
    };

    const handleNext = () => {
        if (isComplete && currentStepIndex < STEPS.length - 1) {
            navigate(STEPS[currentStepIndex + 1].route);
        } else if (isComplete && currentStepIndex === STEPS.length - 1) {
            navigate('/rb/proof');
        }
    };

    const checklistItems = STEPS.map(s => ({
        id: s.id,
        label: `Step ${s.id}: ${s.title}`,
        completed: s.id === stepId ? isComplete : (getStepData(s.id)?.completed ?? false)
    }));

    return (
        <div className="rb-layout-wrapper">
            <TopBar
                projectName="AI Resume Builder"
                currentStep={stepNumber}
                totalSteps={STEPS.length}
                status={isComplete ? 'Shipped' : 'In Progress'}
            />

            <div className="rb-content-container">
                <ContextHeader title={title} subtitle={subtitle} />

                <Layout
                    secondaryPanel={
                        <div className="rb-secondary-panel-content">
                            <SecondaryPanel
                                stepExplanation={stepExplanation}
                                promptText={promptText}
                            />
                            <div className="p-6 mt-auto border-t border-slate-100 bg-slate-50/50">
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 opacity-70">
                                    Copy This Into Lovable
                                </label>
                                <textarea
                                    className="w-full h-48 p-4 bg-white border border-slate-200 rounded-2xl text-sm font-mono focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm resize-none"
                                    placeholder="Enter your artifact here..."
                                    value={promptText}
                                    onChange={handlePromptChange}
                                />
                                <button
                                    onClick={handleNext}
                                    disabled={!isComplete}
                                    className={`w-full mt-6 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl ${isComplete
                                        ? 'bg-indigo-600 text-white shadow-indigo-100 hover:scale-[1.02] active:scale-[0.98]'
                                        : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                                        }`}
                                >
                                    {currentStepIndex === STEPS.length - 1 ? 'Go to Proof' : 'Next Step'}
                                </button>
                            </div>
                        </div>
                    }
                >
                    <div className="p-4">
                        {children}
                    </div>
                </Layout>
            </div>

            <ProofFooter items={checklistItems} />

            <style dangerouslySetInnerHTML={{
                __html: `
                .rb-layout-wrapper {
                    display: flex;
                    flex-direction: column;
                    height: 100vh;
                    overflow: hidden;
                    background-color: var(--color-background);
                }
                .rb-content-container {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                }
                .rb-secondary-panel-content {
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                }
                .rb-secondary-panel-content .panel-content {
                    flex: 1;
                    overflow-y: auto;
                }
            `}} />
        </div>
    );
};
