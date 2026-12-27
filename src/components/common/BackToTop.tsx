import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { goToSection } from '../../utils/goToSection';
import { Icon } from './Icon';
import './BackToTop.css';

export const BackToTop = () => {
    const { t } = useTranslation();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const scroller = document.querySelector('main');
        if (!scroller) return;

        const onScroll = () => setVisible(scroller.scrollTop > 600);
        scroller.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        return () => scroller.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <button
            type="button"
            className={`back-to-top${visible ? ' is-visible' : ''}`}
            onClick={() => goToSection('intro')}
            aria-label={t('back-to-top')}
            title={t('back-to-top')}
        >
            <Icon name="chevron-up" size={20} />
        </button>
    );
};
