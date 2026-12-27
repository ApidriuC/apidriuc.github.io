import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
    NavOptions,
    BgAnimation,
    HelloSection,
    StatsSection,
    AboutMeSection,
    ExperienceSection,
    ServicesSection,
    SkillsSection,
    ProjectsSection,
    ConnectMeSection,
    BackToTop,
    NotificationProvider
} from './components';
import { openLinkedSection } from './utils/goToSection';

export const App = () => {
    const { t, i18n } = useTranslation();

    useEffect(() => {
        document.title = t('document-title');
        document.documentElement.lang = i18n.language;
    }, [t, i18n.language]);

    useEffect(openLinkedSection, []);

    return (
        <>
            <BgAnimation />
            <NotificationProvider>
                <main className="w-full h-full overflow-auto">
                    <NavOptions />
                    <HelloSection />
                    <StatsSection />
                    <ExperienceSection />
                    <ProjectsSection />
                    <AboutMeSection />
                    <ServicesSection />
                    <SkillsSection />
                    <ConnectMeSection />
                    <BackToTop />
                </main>
            </NotificationProvider>
        </>
    );
};
