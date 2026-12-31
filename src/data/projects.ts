import { Project } from 'types/props';
import * as assets from '../assets';

export const projects: Project[] = [
    {
        title: 'Quenido',
        descKey: 'project-quenido-desc',
        link: 'https://github.com/ApidriuC/quenido',
        appLink: 'https://quenido.pages.dev',
        image: assets.quenidoImage,
        desktopImage: assets.quenidoDesktopImage,
        visibility: 'public',
        featured: true,
        tags: [
            { alt: 'React Native' },
            { alt: 'Expo' },
            { image: assets.typeScriptImage, alt: 'TypeScript' },
            { alt: 'Supabase' },
            { image: assets.postgreSqlImage, alt: 'PostgreSQL' }
        ]
    },
    {
        title: 'Jaque al Vacío',
        descKey: 'project-jaque-desc',
        link: 'https://github.com/ApidriuC/jaque-al-vacio',
        appLink: 'https://jaque-al-vacio.pages.dev',
        appLabelKey: 'project-play',
        image: assets.jaqueAlVacioImage,
        visibility: 'public',
        featured: true,
        tags: [
            { alt: 'Three.js' },
            { image: assets.typeScriptImage, alt: 'TypeScript' },
            { alt: 'Web Audio' },
            { alt: 'Cloudflare' }
        ]
    },
    {
        title: 'EscApp',
        descKey: 'project-escapp-desc',
        link: 'https://github.com/ApidriuC/escapp',
        appLink: 'https://apidriuc.github.io/escapp/',
        appLabelKey: 'project-play',
        image: assets.escappImage,
        visibility: 'public',
        featured: true,
        tags: [
            { alt: 'Three.js' },
            { image: assets.typeScriptImage, alt: 'TypeScript' },
            { alt: 'Web Audio' },
            { alt: 'Vite' }
        ]
    },
    {
        title: 'Enrabichados',
        descKey: 'project-enrabichados-desc',
        link: 'https://github.com/ApidriuC/enrabichados',
        appLink: 'https://enrabichados.pages.dev',
        appLabelKey: 'project-play',
        image: assets.enrabichadosImage,
        visibility: 'public',
        featured: true,
        tags: [
            { image: assets.javascriptImage, alt: 'JavaScript' },
            { alt: 'Canvas 2D' },
            { alt: 'WebSocket' },
            { alt: 'Cloudflare' }
        ]
    },
    {
        title: 'LLM Agent Lab',
        descKey: 'project-llm-lab-desc',
        link: 'https://github.com/ApidriuC/evaluacion-vulnerabilidades-agentes-llm',
        image: assets.llmAgentLabImage,
        visibility: 'public',
        tags: [
            { image: assets.pythonImage, alt: 'Python' },
            { alt: 'OWASP LLM Top 10' },
            { alt: 'MITRE ATLAS' },
            { alt: 'Ollama' }
        ]
    },
    {
        title: 'Payment Checkout',
        descKey: 'project-payment-checkout-desc',
        link: 'https://github.com/ApidriuC/payment-checkout',
        image: assets.paymentCheckoutImage,
        visibility: 'public',
        gradient: 'linear-gradient(135deg, rgb(99, 102, 241) 0%, rgb(56, 189, 248) 100%)',
        tags: [
            { image: assets.typeScriptImage, alt: 'TypeScript' },
            { image: assets.reactImage, alt: 'React' },
            { image: assets.nestJsImage, alt: 'NestJS' },
            { image: assets.postgreSqlImage, alt: 'PostgreSQL' },
            { image: assets.awsImage, alt: 'AWS' },
            { image: assets.terraformImage, alt: 'Terraform' },
            { image: assets.nodeJsImage, alt: 'Node.js' }
        ]
    },
    {
        title: 'Control Studio',
        descKey: 'project-control-studio-desc',
        link: 'https://github.com/ApidriuC/control-studio',
        image: assets.controlStudioImage,
        visibility: 'public',
        tags: [
            { image: assets.javascriptImage, alt: 'JavaScript' },
            { alt: 'WebHID' },
            { image: assets.cSharpImage, alt: 'C#' },
            { image: assets.netFrameworkImage, alt: '.NET Framework' },
            { image: assets.htmlImage, alt: 'HTML' },
            { image: assets.styleSheetImage, alt: 'CSS' }
        ]
    },
    {
        title: 'EDESK Prisma',
        descKey: 'project-edesk-desc',
        link: 'https://edeskprisma.syc.com.co/NoClient.html',
        image: assets.edeskPrismaImage,
        visibility: 'private',
        gradient: 'linear-gradient(135deg, rgb(168, 202, 186) 0%, rgb(93, 65, 87) 100%)',
        tags: [
            { image: assets.cSharpImage, alt: 'C#' },
            { image: assets.netFrameworkImage, alt: '.NET Framework' },
            { image: assets.javascriptImage, alt: 'JavaScript' },
            { image: assets.htmlImage, alt: 'HTML' },
            { image: assets.styleSheetImage, alt: 'CSS' },
            { image: assets.boostrapImage, alt: 'Bootstrap' }
        ]
    },
    {
        title: 'Stream For Labs',
        descKey: 'project-streamlabs-desc',
        link: 'https://github.com/IngDeiver/streams-for-labs-web-client',
        image: assets.streamLabsImage,
        visibility: 'public',
        gradient: 'linear-gradient(135deg, rgb(100, 179, 244) 0%, rgb(194, 229, 156) 100%)',
        tags: [
            { image: assets.nodeJsImage, alt: 'Node.js' },
            { image: assets.reactImage, alt: 'React' },
            { image: assets.javascriptImage, alt: 'JavaScript' },
            { image: assets.tailwindcssImage, alt: 'Tailwind CSS' },
            { image: assets.boostrapImage, alt: 'Bootstrap' }
        ]
    },
    {
        title: 'SyCaptcha',
        descKey: 'project-sycaptcha-desc',
        link: 'https://github.com/ApidriuC/SyCaptcha.Client',
        image: assets.SyCaptcha,
        visibility: 'public',
        gradient: 'linear-gradient(135deg, rgb(135, 77, 162) 0%, rgb(196, 58, 48) 100%)',
        tags: [
            { image: assets.htmlImage, alt: 'HTML' },
            { image: assets.styleSheetImage, alt: 'CSS' },
            { image: assets.javascriptImage, alt: 'JavaScript' },
            { image: assets.typeScriptImage, alt: 'TypeScript' },
            { image: assets.reactImage, alt: 'React' },
            { image: assets.cSharpImage, alt: 'C#' },
            { image: assets.netFrameworkImage, alt: '.NET Framework' }
        ]
    },
    {
        title: 'Dispensador - Casa Libro Total',
        descKey: 'project-dispensador-desc',
        image: assets.dispensadorImage,
        visibility: 'private',
        gradient: 'linear-gradient(135deg, rgb(19, 84, 122) 0%, rgb(128, 208, 199) 100%)',
        tags: [
            { image: assets.cSharpImage, alt: 'C#' },
            { image: assets.netFrameworkImage, alt: '.NET Framework' },
            { image: assets.javascriptImage, alt: 'JavaScript' },
            { image: assets.htmlImage, alt: 'HTML' },
            { image: assets.styleSheetImage, alt: 'CSS' },
            { image: assets.boostrapImage, alt: 'Bootstrap' }
        ]
    },
    {
        title: 'MercAnalyzer - WebScraping',
        descKey: 'project-mercanalyzer-desc',
        link: 'https://github.com/ApidriuC/MercAnalyzer.Client',
        image: assets.MercAnalyzer,
        visibility: 'public',
        gradient: 'linear-gradient(135deg, rgb(58, 181, 176) 0%, rgb(86, 49, 122) 100%)',
        tags: [
            { image: assets.htmlImage, alt: 'HTML' },
            { image: assets.styleSheetImage, alt: 'CSS' },
            { image: assets.javascriptImage, alt: 'JavaScript' },
            { image: assets.typeScriptImage, alt: 'TypeScript' },
            { image: assets.reactImage, alt: 'React' },
            { image: assets.nodeJsImage, alt: 'Node.js' },
            { image: assets.pythonImage, alt: 'Python' }
        ]
    },
    {
        title: 'Bingo',
        titleKey: 'bingo-project-label',
        descKey: 'project-bingo-desc',
        link: 'https://github.com/ApidriuC/Bingo_Alcaldia_Risaralda',
        image: assets.bingoImage,
        visibility: 'public',
        gradient: 'linear-gradient(135deg, rgb(147, 165, 207) 0%, rgb(118, 75, 162) 100%)',
        tags: [{ image: assets.javaImage, alt: 'Java' }]
    }
];
