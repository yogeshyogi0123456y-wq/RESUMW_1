
import React, { createContext, useContext, useState, useEffect } from 'react';

export interface PersonalInfo {
    name: string;
    email: string;
    phone: string;
    location: string;
}

export interface Education {
    id: string;
    school: string;
    degree: string;
    date: string;
}

export interface Experience {
    id: string;
    company: string;
    position: string;
    date: string;
    description: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    liveUrl?: string;
    githubUrl?: string;
}

export interface ResumeData {
    personalInfo: PersonalInfo;
    summary: string;
    education: Education[];
    experience: Experience[];
    projects: Project[];
    skills: {
        technical: string[];
        soft: string[];
        tools: string[];
    };
    links: {
        github: string;
        linkedin: string;
    };
}

const initialData: ResumeData = {
    personalInfo: { name: '', email: '', phone: '', location: '' },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: {
        technical: [],
        soft: [],
        tools: []
    },
    links: { github: '', linkedin: '' }
};

export type ResumeTemplate = 'classic' | 'modern' | 'minimal';

interface ResumeContextType {
    resumeData: ResumeData;
    template: ResumeTemplate;
    atsScore: number;
    suggestions: string[];
    updatePersonalInfo: (info: PersonalInfo) => void;
    updateSummary: (summary: string) => void;
    addEducation: () => void;
    updateEducation: (id: string, education: Partial<Education>) => void;
    removeEducation: (id: string) => void;
    addExperience: () => void;
    updateExperience: (id: string, experience: Partial<Experience>) => void;
    removeExperience: (id: string) => void;
    addProject: () => void;
    updateProject: (id: string, project: Partial<Project>) => void;
    removeProject: (id: string) => void;
    updateSkills: (category: keyof ResumeData['skills'], skills: string[]) => void;
    suggestSkills: () => Promise<void>;
    updateLinks: (links: Partial<ResumeData['links']>) => void;
    setTemplate: (template: ResumeTemplate) => void;
    themeColor: string;
    setThemeColor: (color: string) => void;
    loadSampleData: () => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [resumeData, setResumeData] = useState<ResumeData>(() => {
        try {
            const savedNew = localStorage.getItem('resumeBuilderData');
            const savedOld = localStorage.getItem('ai_resume_data');
            const saved = savedNew || savedOld;
            if (saved) {
                const parsed = JSON.parse(saved);

                // Handle skills migration (string -> object)
                let migratedSkills = parsed.skills;
                if (typeof parsed.skills === 'string') {
                    migratedSkills = {
                        technical: parsed.skills.split(',').map((s: string) => s.trim()).filter(Boolean),
                        soft: [],
                        tools: []
                    };
                }

                return {
                    ...initialData,
                    ...parsed,
                    personalInfo: { ...initialData.personalInfo, ...(parsed.personalInfo || {}) },
                    links: { ...initialData.links, ...(parsed.links || {}) },
                    projects: (parsed.projects || []).map((p: any) => ({
                        ...p,
                        techStack: p.techStack || (p.technologies ? p.technologies.split(',').map((s: string) => s.trim()).filter(Boolean) : [])
                    })),
                    education: parsed.education || [],
                    experience: parsed.experience || [],
                    skills: migratedSkills || initialData.skills
                };
            }
        } catch (e) {
            console.error("Failed to parse resume data", e);
        }
        return initialData;
    });

    const [template, setTemplateState] = useState<ResumeTemplate>(() => {
        const saved = localStorage.getItem('resumeBuilderTemplate');
        return (saved as ResumeTemplate) || 'classic';
    });

    const [themeColor, setThemeColorState] = useState<string>(() => {
        const saved = localStorage.getItem('resumeBuilderThemeColor');
        return saved || 'hsl(168, 60%, 40%)';
    });

    useEffect(() => {
        localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));
    }, [resumeData]);

    useEffect(() => {
        localStorage.setItem('resumeBuilderTemplate', template);
    }, [template]);

    useEffect(() => {
        localStorage.setItem('resumeBuilderThemeColor', themeColor);
    }, [themeColor]);

    const setTemplate = (t: ResumeTemplate) => setTemplateState(t);
    const setThemeColor = (c: string) => setThemeColorState(c);

    const calculateAtsScore = (data: ResumeData) => {
        let score = 0;

        // 1. Contact Info
        if (data.personalInfo.name.trim()) score += 10;
        if (data.personalInfo.email.trim()) score += 10;
        if (data.personalInfo.phone.trim()) score += 5;
        if (data.links.linkedin.trim()) score += 5;
        if (data.links.github.trim()) score += 5;

        // 2. Summary
        if (data.summary.trim().length > 50) score += 10;
        const actionVerbs = ['built', 'led', 'designed', 'improved', 'developed', 'coordinated', 'managed', 'created', 'implemented'];
        if (actionVerbs.some(verb => data.summary.toLowerCase().includes(verb))) score += 10;

        // 3. Experience
        const hasExperienceWithBullets = data.experience.some(exp =>
            exp.description.includes('•') || exp.description.includes('-') || exp.description.includes('*')
        );
        if (hasExperienceWithBullets) score += 15;

        // 4. Education
        if (data.education.length > 0) score += 10;

        // 5. Skills
        const allSkillsCount = Object.values(data.skills).flat().length;
        if (allSkillsCount >= 5) score += 10;

        // 6. Projects
        if (data.projects.length > 0) score += 10;

        return Math.min(score, 100);
    };

    const getSuggestions = (data: ResumeData) => {
        const suggs: string[] = [];

        if (!data.personalInfo.name.trim()) suggs.push("Add your name (+10 points)");
        if (!data.personalInfo.email.trim()) suggs.push("Add your email address (+10 points)");
        if (!data.personalInfo.phone.trim()) suggs.push("Add your phone number (+5 points)");
        if (!data.links.linkedin.trim()) suggs.push("Add your LinkedIn profile (+5 points)");
        if (!data.links.github.trim()) suggs.push("Add your GitHub profile (+5 points)");

        if (data.summary.trim().length <= 50) suggs.push("Expand your professional summary (> 50 chars) (+10 points)");
        const actionVerbs = ['built', 'led', 'designed', 'improved', 'developed'];
        if (!actionVerbs.some(verb => data.summary.toLowerCase().includes(verb))) {
            suggs.push("Use action verbs like 'led' or 'built' in your summary (+10 points)");
        }

        const hasExperienceWithBullets = data.experience.some(exp =>
            exp.description.includes('•') || exp.description.includes('-') || exp.description.includes('*')
        );
        if (!hasExperienceWithBullets) suggs.push("Add bullet points to your experience descriptions (+15 points)");

        if (data.education.length === 0) suggs.push("Add your education details (+10 points)");

        const allSkillsCount = Object.values(data.skills).flat().length;
        if (allSkillsCount < 5) suggs.push("Add at least 5 skills (+10 points)");

        if (data.projects.length === 0) suggs.push("Add at least one project (+10 points)");

        return suggs;
    };

    // Use useMemo to ensure derived state is strictly tied to resumeData
    const atsScore = React.useMemo(() => calculateAtsScore(resumeData), [resumeData]);
    const suggestions = React.useMemo(() => getSuggestions(resumeData), [resumeData]);

    const updatePersonalInfo = (info: PersonalInfo) =>
        setResumeData(prev => ({ ...prev, personalInfo: info }));

    const updateSummary = (summary: string) =>
        setResumeData(prev => ({ ...prev, summary }));

    const addEducation = () =>
        setResumeData(prev => ({
            ...prev,
            education: [...prev.education, { id: crypto.randomUUID(), school: '', degree: '', date: '' }]
        }));

    const updateEducation = (id: string, education: Partial<Education>) =>
        setResumeData(prev => ({
            ...prev,
            education: prev.education.map(e => e.id === id ? { ...e, ...education } : e)
        }));

    const removeEducation = (id: string) =>
        setResumeData(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));

    const addExperience = () =>
        setResumeData(prev => ({
            ...prev,
            experience: [...prev.experience, { id: crypto.randomUUID(), company: '', position: '', date: '', description: '' }]
        }));

    const updateExperience = (id: string, experience: Partial<Experience>) =>
        setResumeData(prev => ({
            ...prev,
            experience: prev.experience.map(e => e.id === id ? { ...e, ...experience } : e)
        }));

    const removeExperience = (id: string) =>
        setResumeData(prev => ({ ...prev, experience: prev.experience.filter(e => e.id !== id) }));

    const addProject = () =>
        setResumeData(prev => ({
            ...prev,
            projects: [...prev.projects, { id: crypto.randomUUID(), title: '', description: '', techStack: [], liveUrl: '', githubUrl: '' }]
        }));

    const updateProject = (id: string, project: Partial<Project>) =>
        setResumeData(prev => ({
            ...prev,
            projects: prev.projects.map(p => p.id === id ? { ...p, ...project } : p)
        }));

    const removeProject = (id: string) =>
        setResumeData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));

    const updateSkills = (category: keyof ResumeData['skills'], skills: string[]) =>
        setResumeData(prev => ({ ...prev, skills: { ...prev.skills, [category]: skills } }));

    const suggestSkills = async () => {
        // Mock loading 1s
        await new Promise(resolve => setTimeout(resolve, 1000));
        setResumeData(prev => ({
            ...prev,
            skills: {
                technical: Array.from(new Set([...prev.skills.technical, "TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"])),
                soft: Array.from(new Set([...prev.skills.soft, "Team Leadership", "Problem Solving"])),
                tools: Array.from(new Set([...prev.skills.tools, "Git", "Docker", "AWS"]))
            }
        }));
    };

    const updateLinks = (links: Partial<ResumeData['links']>) =>
        setResumeData(prev => ({ ...prev, links: { ...prev.links, ...links } }));

    const loadSampleData = () => {
        setResumeData({
            personalInfo: {
                name: 'John Doe',
                email: 'john.doe@example.com',
                phone: '+1 (555) 000-1111',
                location: 'San Francisco, CA'
            },
            summary: 'Ambitious Software Engineer with 5+ years of experience in full-stack development. Passionate about AI integration and building scalable cloud architectures. Specialized in React and Node.js with a track record of delivering high-impact projects.',
            education: [
                { id: 'e1', school: 'Tech University', degree: 'B.S. in Computer Science', date: '2016 - 2020' }
            ],
            experience: [
                {
                    id: 'x1',
                    company: 'InnoTech Solutions',
                    position: 'Senior Developer',
                    date: '2021 - Present',
                    description: 'Led the backend refactoring resulting in 40% performance gain. Integrated OpenAI API for automated content generation.'
                }
            ],
            projects: [
                {
                    id: 'p1',
                    title: 'EcoTrack App',
                    techStack: ['React', 'Node.js', 'AWS'],
                    description: 'A platform to track and reduce individual carbon footprints using real-time data.',
                    liveUrl: 'https://ecotrack.example.com',
                    githubUrl: 'https://github.com/johndoe/ecotrack'
                },
                {
                    id: 'p2',
                    title: 'SmartPortfolio',
                    techStack: ['Next.js', 'Tailwind', 'Vercel'],
                    description: 'Developed an AI-powered portfolio site with 99% uptime and lightning-fast performance.',
                    liveUrl: 'https://johndoe.me'
                }
            ],
            skills: {
                technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'PostgreSQL'],
                soft: ['Problem Solving', 'Team Leadership'],
                tools: ['Git', 'Docker', 'AWS']
            },
            links: {
                github: 'github.com/johndoe',
                linkedin: 'linkedin.com/in/johndoe'
            }
        });
    };

    return (
        <ResumeContext.Provider value={{
            resumeData,
            template,
            atsScore,
            suggestions,
            updatePersonalInfo,
            updateSummary,
            addEducation,
            updateEducation,
            removeEducation,
            addExperience,
            updateExperience,
            removeExperience,
            addProject,
            updateProject,
            removeProject,
            updateSkills,
            suggestSkills,
            updateLinks,
            setTemplate,
            themeColor,
            setThemeColor,
            loadSampleData
        }}>
            {children}
        </ResumeContext.Provider>
    );
};

export const useResume = () => {
    const context = useContext(ResumeContext);
    if (!context) throw new Error('useResume must be used within ResumeProvider');
    return context;
};
