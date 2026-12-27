import * as assets from '../assets';
import { EducationItem } from 'types/props';

export const educationItems: EducationItem[] = [
    {
        year: '2026',
        kind: 'postgrade',
        status: 'in-progress',
        titleKey: 'edu-secesp-title',
        placeKey: 'edu-secesp-place',
        detailsKey: 'edu-secesp-details'
    },
    {
        year: '2026',
        kind: 'certification',
        status: 'in-progress',
        titleKey: 'edu-aws-title',
        placeKey: 'edu-aws-place',
        detailsKey: 'edu-aws-details'
    },
    {
        year: '2023',
        kind: 'degree',
        status: 'done',
        titleKey: 'edu-eng-title',
        placeKey: 'edu-eng-place',
        detailsKey: 'edu-eng-details',
        support: assets.SupDiplomaUpb
    },
    {
        year: '2023',
        kind: 'certification',
        status: 'done',
        titleKey: 'edu-veracode-title',
        placeKey: 'edu-veracode-place',
        detailsKey: 'edu-veracode-details',
        support: assets.SupVeracode
    },
    {
        year: '2022',
        kind: 'certification',
        status: 'done',
        titleKey: 'edu-mintic-title',
        placeKey: 'edu-mintic-place',
        detailsKey: 'edu-mintic-details',
        support: assets.SupMisionTic
    },
    {
        year: '2021',
        kind: 'event',
        status: 'done',
        titleKey: 'edu-congress-title',
        placeKey: 'edu-congress-place',
        detailsKey: 'edu-congress-details',
        support: assets.SupCongresoIng
    }
];
