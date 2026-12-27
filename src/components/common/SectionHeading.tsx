import { ReactNode } from 'react';

export const SectionHeading = ({ children }: { children: ReactNode }) => (
    <h2 className="section-heading">
        <span className="hash" aria-hidden="true">{'//'}</span>
        <span>{children}</span>
    </h2>
);
