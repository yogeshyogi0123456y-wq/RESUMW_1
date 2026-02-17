export interface ExtractedSkills {
    coreCS: string[];
    languages: string[];
    web: string[];
    data: string[];
    cloud: string[];
    testing: string[];
    other: string[];
    [key: string]: string[];
}

export interface RoundMappingItem {
    roundTitle: string;
    focusAreas: string[];
    whyItMatters: string;
}

export interface StandardChecklistItem {
    roundTitle: string;
    items: string[];
}

export interface DayPlanItem {
    day: string;
    focus: string;
    tasks: string[];
}

export interface AnalyzedData {
    id: string;
    createdAt: string;
    updatedAt: string;
    company: string;
    role: string;
    jdText: string;
    extractedSkills: ExtractedSkills;
    roundMapping: RoundMappingItem[];
    checklist: StandardChecklistItem[];
    plan7Days: DayPlanItem[];
    questions: string[];
    baseScore: number;
    finalScore: number;
    skillConfidenceMap: Record<string, 'know' | 'practice'>;
}

const SKILL_CATEGORIES_MAP = [
    { key: 'coreCS', keywords: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'Data Structures', 'Algorithms', 'Computer Architecture'] },
    { key: 'languages', keywords: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'PHP', 'Swift'] },
    { key: 'web', keywords: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'Frontend', 'Backend', 'HTML', 'CSS', 'Svelte', 'Vue', 'Angular'] },
    { key: 'data', keywords: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Oracle', 'Elasticsearch', 'Cassandra'] },
    { key: 'cloud', keywords: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Terraform', 'Jenkins', 'Cloud Computing', 'Serverless'] },
    { key: 'testing', keywords: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Mocha', 'Testing', 'Unit Test', 'Integration Test'] },
];

export function analyzeJD(company: string, role: string, jdText: string): AnalyzedData {
    const jdLower = jdText.toLowerCase();

    // 1. Skill Extraction
    const extracted: ExtractedSkills = {
        coreCS: [], languages: [], web: [], data: [], cloud: [], testing: [], other: []
    };

    SKILL_CATEGORIES_MAP.forEach(cat => {
        extracted[cat.key] = cat.keywords.filter(kw => jdLower.includes(kw.toLowerCase()));
    });

    const hasAnySkills = Object.values(extracted).some((arr: any) => arr.length > 0);
    if (!hasAnySkills) {
        extracted.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    const allSkillsList = Object.values(extracted).flat() as string[];

    // 2. Base Score Stability
    let baseScore = 35;
    const skillCount = allSkillsList.length;
    baseScore += Math.min(skillCount * 4, 35);
    if (company.trim()) baseScore += 10;
    if (role.trim()) baseScore += 10;
    if (jdText.length > 800) baseScore += 10;
    baseScore = Math.min(baseScore, 100);

    // 3. Round Mapping & Checklist
    const enterpriseList = ['google', 'amazon', 'microsoft', 'meta', 'apple', 'tcs', 'infosys', 'wipro', 'hcl', 'accenture', 'capgemini', 'oracle', 'ibm', 'cisco'];
    const lowerCompany = company.toLowerCase().trim();
    const isEnterprise = enterpriseList.some(brand => lowerCompany.includes(brand));

    const roundMapping: RoundMappingItem[] = [];
    const checklist: StandardChecklistItem[] = [];

    if (isEnterprise) {
        roundMapping.push({ roundTitle: 'Online Assessment', focusAreas: ['DSA', 'Aptitude'], whyItMatters: 'Filters candidate pool based on speed and accuracy.' });
        roundMapping.push({ roundTitle: 'Technical Interview 1', focusAreas: ['DSA', 'Core CS'], whyItMatters: 'Deep dive into fundamental engineering principles.' });
        roundMapping.push({ roundTitle: 'Technical Interview 2', focusAreas: ['Projects', 'System Design'], whyItMatters: 'Verifies implementation skills and scalability mindset.' });
        roundMapping.push({ roundTitle: 'HR / Behavioral', focusAreas: ['Culture', 'Goals'], whyItMatters: 'Ensures long-term alignment with company values.' });

        checklist.push({ roundTitle: 'Round 1: OA', items: ['Solve 2 DSA Mediums', '30 Quantitative MCQs', 'Verbal Reasoning Prep'] });
        checklist.push({ roundTitle: 'Round 2: Tech', items: ['OS Semaphores/Deadlocks', 'DBMS Normalization', 'OOP Polymorphism/Inheritance'] });
    } else {
        roundMapping.push({ roundTitle: 'Practical Coding', focusAreas: ['Live Build', 'Bug Fix'], whyItMatters: 'Tests real-world productivity and tech stack knowledge.' });
        roundMapping.push({ roundTitle: 'Machine Coding/System Design', focusAreas: ['Architecture', 'Trade-offs'], whyItMatters: 'Evaluates ability to design clean and maintainable code.' });
        roundMapping.push({ roundTitle: 'Founders Round', focusAreas: ['Vibe Check', 'Vision'], whyItMatters: 'Checks if you are comfortable in a fast-paced environment.' });

        checklist.push({ roundTitle: 'Practical Round', items: ['Live API Consumption', 'Feature Implementation', 'Code Review Readiness'] });
        checklist.push({ roundTitle: 'Discussion Round', items: ['Deep dive in Resume Projects', 'Why this specific tech stack?', 'Fast learner proof points'] });
    }

    // 4. 7-Day Plan
    const plan7Days: DayPlanItem[] = [
        { day: 'Day 1–2', focus: 'Fundamentals', tasks: ['Review Core CS concepts', 'Refresh Language syntax'] },
        { day: 'Day 3–4', focus: 'DSA & Logic', tasks: ['LeetCode Top 50 problems', 'Practice Quantitative Aptitude'] },
        { day: 'Day 5', focus: 'Deep Dive', tasks: [`Focus on ${allSkillsList[0] || 'Modern Stack'}`, 'Mock Technical Interviews'] },
        { day: 'Day 6', focus: 'Behavioral', tasks: ['Prepare STAR stories for projects', 'Company research'] },
        { day: 'Day 7', focus: 'Review', tasks: ['Final revision of weak areas', 'Full Mock assessment'] },
    ];

    // 5. Questions
    const questions = [
        'Tell me about a time you solved a complex technical bug.',
        `How would you explain the core concepts of ${allSkillsList[0] || 'Software Engineering'} to a non-technical person?`,
        'Why do you want to join this company specifically?',
        'Describe your role in your most challenging project.',
        'How do you stay updated with the latest trends in technology?'
    ];
    if (jdLower.includes('sql')) questions.push('Write a query to find the second highest salary in an employees table.');
    if (jdLower.includes('react')) questions.push('What are the key differences between useMemo and useCallback?');

    const now = new Date().toISOString();

    return {
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
        company,
        role,
        jdText,
        extractedSkills: extracted,
        roundMapping,
        checklist: checklist.length > 0 ? checklist : [{ roundTitle: 'Preparation', items: ['Resume Review', 'Mock Interview', 'Portfolio Check'] }],
        plan7Days,
        questions: questions.slice(0, 10),
        baseScore: baseScore,
        finalScore: baseScore,
        skillConfidenceMap: Object.fromEntries(allSkillsList.map(s => [s, 'practice']))
    };
}
