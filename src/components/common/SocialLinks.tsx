import { IconName } from 'types/props';
import { socials } from '../../data';
import { Icon } from './Icon';

const socialLabel: Partial<Record<IconName, string>> = {
    github: 'github',
    linkedin: 'linkedin',
    mail: 'email'
};

interface SocialLinksProps {
    icons?: IconName[];
    className?: string;
}

export const SocialLinks = ({ icons, className = '' }: SocialLinksProps) => (
    <ul className={`flex flex-wrap gap-3 list-none p-0 ${className}`}>
        {socials.filter(({ icon }) => !icons || icons.includes(icon)).map(({ id, alt, href, icon }) => (
            <li key={id}>
                <a className="social-link" title={alt} href={href} aria-label={alt} target="_blank" rel="noopener noreferrer">
                    <Icon name={icon} size={18} />
                    {socialLabel[icon] ?? ''}
                </a>
            </li>
        ))}
    </ul>
);
