
export interface RBStepData {
    artifactId: string;
    content: string;
    completed: boolean;
    timestamp: number;
}

const STORAGE_PREFIX = 'rb_step_';

export const STEPS = [
    { id: '01', title: 'Problem', route: '/rb/01-problem' },
    { id: '02', title: 'Market', route: '/rb/02-market' },
    { id: '03', title: 'Architecture', route: '/rb/03-architecture' },
    { id: '04', title: 'HLD', route: '/rb/04-hld' },
    { id: '05', title: 'LLD', route: '/rb/05-lld' },
    { id: '06', title: 'Build', route: '/rb/06-build' },
    { id: '07', title: 'Test', route: '/rb/07-test' },
    { id: '08', title: 'Ship', route: '/rb/08-ship' },
];

export function getStepData(stepId: string): RBStepData | null {
    const data = localStorage.getItem(`${STORAGE_PREFIX}${stepId}_artifact`);
    if (!data) return null;
    try {
        return JSON.parse(data);
    } catch {
        return null;
    }
}

export function saveStepArtifact(stepId: string, content: string): void {
    const data: RBStepData = {
        artifactId: `rb_step_${stepId}_artifact`,
        content,
        completed: content.trim().length > 0,
        timestamp: Date.now()
    };
    localStorage.setItem(`${STORAGE_PREFIX}${stepId}_artifact`, JSON.stringify(data));
}

export function isStepComplete(stepId: string): boolean {
    const data = getStepData(stepId);
    return data?.completed ?? false;
}

export function canNavigateTo(stepId: string): boolean {
    const stepIndex = STEPS.findIndex(s => s.id === stepId);
    if (stepIndex <= 0) return true;
    
    // Check if previous step is complete
    const prevStep = STEPS[stepIndex - 1];
    return isStepComplete(prevStep.id);
}

export function getSubmissionData(): Record<string, string> {
    const submission = localStorage.getItem('rb_final_submission');
    if (!submission) return { reachable: '', github: '', deploy: '' };
    try {
        return JSON.parse(submission);
    } catch {
        return { reachable: '', github: '', deploy: '' };
    }
}

export function saveSubmissionData(data: { lovable: string, github: string, deploy: string }): void {
    localStorage.setItem('rb_final_submission', JSON.stringify(data));
}
