
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { RBLayout } from '../../components/RBLayout';


const STEP_CONTENT: Record<string, { title: string; subtitle: string; explanation: string; body: string }> = {
    '01': {
        title: '01 — Problem Statement',
        subtitle: 'Defining the core challenge of AI-driven resume building.',
        explanation: 'Deep dive into why current resume tools fail and how AI can solve the gap between candidates and ATS systems.',
        body: 'Start by documenting the pain points candidates face: ATS rejection, inconsistent formatting, and difficulty in quantifying achievements.'
    },
    '02': {
        title: '02 — Market Analysis',
        subtitle: 'Understanding the landscape and target audience.',
        explanation: 'Analyze existing solutions and identify the unique value proposition of your AI Resume Builder.',
        body: 'Identify target personas: fresh graduates, career switchers, and senior professionals. What are their specific needs?'
    },
    '03': {
        title: '03 — Technical Architecture',
        subtitle: 'Design the system flow and AI integration.',
        explanation: 'Map out how data flows from user input to OpenAI/Gemini and back to a formatted PDF.',
        body: 'Create a high-level flowchart of the data pipeline. How do you handle transient state vs persistent resume data?'
    },
    '04': {
        title: '04 — High-Level Design (HLD)',
        subtitle: 'Defining components and services.',
        explanation: 'Break down the application into frontend modules, backend services, and external API integrations.',
        body: 'Detail the component hierarchy: Builder, Preview, Template Engine, and AI Analysis Panel.'
    },
    '05': {
        title: '05 — Low-Level Design (LLD)',
        subtitle: 'Schema, types, and utility logic.',
        explanation: 'Define the TypeScript interfaces and Zod schemas that will govern your data structures.',
        body: 'Define the `Resume` type, `TemplateConfig`, and `AISuggestion` models.'
    },
    '06': {
        title: '06 — Build & Implementation',
        subtitle: 'Coding the core features.',
        explanation: 'Implement the template system and AI prompting logic.',
        body: 'Focus on the "Build Track" — translating the designs into functional code.'
    },
    '07': {
        title: '07 — Testing & QA',
        subtitle: 'Verification and edge case handling.',
        explanation: 'Run throughput tests on the AI prompt and verify ATS readability of the generated PDFs.',
        body: 'Verify that the "Classic" template passes major ATS scanners and that AI suggestions are relevant.'
    },
    '08': {
        title: '08 — Ship & Deploy',
        subtitle: 'Going live and final polishing.',
        explanation: 'Deploy the application and prepare for the final submission.',
        body: 'Ensure all environment variables are set and the production build is optimized.'
    }
};

export const RBStepPage: React.FC = () => {
    const { step } = useParams<{ step: string }>();

    // Extract step ID from route (e.g., "01-problem" -> "01")
    const stepId = step?.split('-')[0] || '';
    const content = STEP_CONTENT[stepId];

    if (!content) {
        return <Navigate to="/" />;
    }

    return (
        <RBLayout
            stepId={stepId}
            title={content.title}
            subtitle={content.subtitle}
            stepExplanation={content.explanation}
        >
            <div className="prose prose-slate max-w-none">
                <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                    <h2 className="text-xl font-bold text-slate-900 mb-4">Task Instructions</h2>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        {content.body}
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                            <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold mt-0.5">1</div>
                            <p className="text-sm text-indigo-900 leading-tight">
                                Complete the analysis for this step as per the explanation above.
                            </p>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                            <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold mt-0.5">2</div>
                            <p className="text-sm text-indigo-900 leading-tight">
                                Copy your resulting artifact into the "Copy This Into Lovable" panel on the right.
                            </p>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                            <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold mt-0.5">3</div>
                            <p className="text-sm text-indigo-900 leading-tight">
                                Click "Next Step" to proceed once the artifact is saved.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </RBLayout>
    );
};
