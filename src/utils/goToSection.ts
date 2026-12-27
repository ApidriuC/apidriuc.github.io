export const goToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
};

const alignWithUrl = () => document.getElementById(window.location.hash.slice(1))?.scrollIntoView();

export const openLinkedSection = () => {
    let userMoved = false;
    const onUserMove = () => { userMoved = true; };
    window.addEventListener('wheel', onUserMove, { once: true, passive: true });
    window.addEventListener('touchmove', onUserMove, { once: true, passive: true });

    alignWithUrl();
    // Al cargar las fuentes cambia el alto de los textos y hay que volver a alinear.
    document.fonts.ready.then(() => {
        if (!userMoved) alignWithUrl();
    });
};
