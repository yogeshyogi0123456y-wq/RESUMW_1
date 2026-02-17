export interface FinalSubmission {
    lovableLink: string;
    githubLink: string;
    deployedUrl: string;
}

const STORAGE_KEY = 'prp_final_submission';

export function getSubmission(): FinalSubmission {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return { lovableLink: '', githubLink: '', deployedUrl: '' };
    try {
        return JSON.parse(data);
    } catch {
        return { lovableLink: '', githubLink: '', deployedUrl: '' };
    }
}

export function saveSubmission(submission: FinalSubmission): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submission));
}

export function isValidUrl(url: string): boolean {
    try {
        const parsed = new URL(url);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
        return false;
    }
}

export function isSubmissionComplete(): boolean {
    const sub = getSubmission();
    return (
        isValidUrl(sub.lovableLink) &&
        isValidUrl(sub.githubLink) &&
        isValidUrl(sub.deployedUrl)
    );
}
