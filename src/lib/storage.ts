import type { AnalyzedData } from './analysis';
export type { AnalyzedData };

const STORAGE_KEY = 'placement_prep_history';

export function saveHistory(entry: AnalyzedData): void {
    const history = getHistory();
    const updatedHistory = [entry, ...history];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
}

export function getHistory(): AnalyzedData[] {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    try {
        const parsed = JSON.parse(data);
        if (!Array.isArray(parsed)) return [];

        // Filter out corrupted entries
        return parsed.filter(item => {
            const isValid = item && typeof item === 'object' && item.id && item.jdText;
            if (!isValid && item) {
                console.warn('Skipping corrupted history entry:', item);
            }
            return isValid;
        });
    } catch (e) {
        console.error('Failed to parse history', e);
        return [];
    }
}

export function getHistoryById(id: string): AnalyzedData | undefined {
    const history = getHistory();
    return history.find(item => item.id === id);
}

export function deleteHistory(id: string): void {
    const history = getHistory();
    const updatedHistory = history.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
}

export function updateHistoryEntry(id: string, updates: Partial<AnalyzedData>): void {
    const history = getHistory();
    const updatedHistory = history.map(item =>
        item.id === id ? { ...item, ...updates } : item
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
}
