import { ReactNode } from "react"

export interface Notification {
    message: string
}

export interface NotificationProviderProps {
    children: ReactNode
}

export interface NotificationContextProps {
    showNotification: (message: string, duration?: number) => void;
}

export type IconName =
    | 'home' | 'user' | 'briefcase' | 'layers' | 'code' | 'folder' | 'mail'
    | 'sun' | 'moon' | 'globe' | 'github' | 'linkedin' | 'arrow-up-right'
    | 'shield' | 'cloud' | 'database' | 'cpu' | 'plug' | 'boxes'
    | 'award' | 'graduation' | 'calendar' | 'rocket' | 'sparkles'
    | 'download' | 'send' | 'lock' | 'lock-open' | 'star' | 'close'
    | 'git-branch' | 'terminal' | 'menu' | 'chevron-down' | 'chevron-up';

export interface SkillBoxProps {
    label: string,
    sourceLink: string,
    sourceImage: string
}

export interface ContainerSkillProps {
    label: string,
    skills: SkillBoxProps[]
}

export type ProjectVisibility = 'public' | 'private';

export interface TagProps {
    alt: string,
    image?: string
}

export interface Project {
    title: string,
    titleKey?: string,
    descKey?: string,
    link?: string,
    appLink?: string,
    appLabelKey?: string,
    image: string,
    desktopImage?: string,
    visibility: ProjectVisibility,
    featured?: boolean,
    gradient?: string,
    tags: TagProps[]
}

export type EducationKind = 'degree' | 'postgrade' | 'certification' | 'event';
export type EducationStatus = 'done' | 'in-progress';

export interface EducationItem {
    year: string,
    kind: EducationKind,
    status: EducationStatus,
    titleKey: string,
    placeKey: string,
    detailsKey: string,
    support?: string
}

export interface ExperienceItem {
    period: string,
    company: string,
    current?: boolean,
    roleKey: string,
    descKey?: string
}

export interface ServiceItem {
    icon: IconName,
    titleKey: string,
    descKey: string
}

export interface StatItem {
    icon: IconName,
    value: number,
    suffix?: string,
    labelKey: string
}

export interface SocialLink {
    id: number,
    icon: IconName,
    alt: string,
    href: string
}

export interface FormProps {
    className?: string,
    children: ReactNode,
    onClose: () => void
}

export interface SectionFrameProps {
    id: string,
    className?: string,
    children: ReactNode
}
