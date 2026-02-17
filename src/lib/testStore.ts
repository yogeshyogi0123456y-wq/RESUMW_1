export interface TestItem {
    id: string;
    label: string;
    hint?: string;
}

export const TEST_ITEMS: TestItem[] = [
    { id: 'jd-required', label: 'JD required validation works', hint: 'Go to Assess, clear JD field, click Analyze. Verify "required" error shows.' },
    { id: 'short-jd', label: 'Short JD warning shows for <200 chars', hint: 'Paste a few words. Verify yellow warning/bg appears.' },
    { id: 'extraction', label: 'Skills extraction groups correctly', hint: 'Analyze a JD with Java, React, SQL. Verify they appear in proper groups.' },
    { id: 'round-mapping', label: 'Round mapping changes based on company + skills', hint: 'Compare "Google" (Enterprise) results vs an unknown company (Startup).' },
    { id: 'score-deterministic', label: 'Score calculation is deterministic', hint: 'Analyze same JD twice. Verify base score remains consistent.' },
    { id: 'skill-toggles', label: 'Skill toggles update score live', hint: 'Toggle a skill on/off in /results and watch the circular score change (+/- 2).' },
    { id: 'persistence', label: 'Changes persist after refresh', hint: 'Toggle a skill, refresh page. Verify it remains toggled.' },
    { id: 'history', label: 'History saves and loads correctly', hint: 'Check /history page. Click past entry, verify data loads perfectly.' },
    { id: 'export', label: 'Export buttons copy the correct content', hint: 'Click Copy buttons. Paste in Notepad to verify content matches report.' },
    { id: 'no-errors', label: 'No console errors on core pages', hint: 'Open F12 Console. Browse Home, Assess, Results, History. Verify no red errors.' }
];

const STORAGE_KEY = 'prp_test_checklist';

export function getChecklistState(): Record<string, boolean> {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return {};
    try {
        return JSON.parse(data);
    } catch {
        return {};
    }
}

export function setCheckState(id: string, checked: boolean): void {
    const state = getChecklistState();
    state[id] = checked;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetChecklist(): void {
    localStorage.removeItem(STORAGE_KEY);
}

export function isChecklistComplete(): boolean {
    const state = getChecklistState();
    return TEST_ITEMS.every(item => state[item.id] === true);
}
