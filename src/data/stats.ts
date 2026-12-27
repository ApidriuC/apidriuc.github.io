import { StatItem } from 'types/props';
import { educationItems } from './education';
import { containersSkills } from './skills';

const CAREER_START = 2022;

const yearsOfExperience = Math.max(1, new Date().getFullYear() - CAREER_START);
const technologiesCount = containersSkills.reduce((total, c) => total + c.skills.length, 0);

export const stats: StatItem[] = [
    { icon: 'calendar', value: yearsOfExperience, suffix: '+', labelKey: 'stat-years' },
    { icon: 'folder', value: 15, suffix: '+', labelKey: 'stat-projects' },
    { icon: 'layers', value: technologiesCount, suffix: '+', labelKey: 'stat-technologies' },
    { icon: 'award', value: educationItems.length, labelKey: 'stat-studies' }
];
