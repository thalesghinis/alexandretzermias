import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE = 'https://www.alexandretzermias.com.br';

const PAGES = {
    '/': {
        title: 'Dr. Alexandre Tzermias | Psiquiatra',
        description: 'Psiquiatra e psiquiatra da infância e adolescência em Jaguariúna e Campinas, com atendimento presencial e on-line. Terapeuta DBT e co-fundador da DBT Campinas.',
    },
    '/sobre': {
        title: 'Sobre e formação | Dr. Alexandre Tzermias',
        description: 'Formação do Dr. Alexandre Tzermias: residência em Psiquiatria e em Psiquiatria da Infância e Adolescência (UNICAMP) e treinamento em DBT.',
    },
    '/contato': {
        title: 'Contato | Dr. Alexandre Tzermias',
        description: 'Agende sua consulta com o Dr. Alexandre Tzermias: presencial na Clínica Sereny, em Jaguariúna, na DBT Campinas ou on-line.',
    },
};

const PageEffects = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);

        const path = pathname.replace(/\/+$/, '') || '/';
        const page = PAGES[path];
        document.title = (page || PAGES['/']).title;

        const description = document.querySelector('meta[name="description"]');
        if (description) {
            description.setAttribute('content', (page || PAGES['/']).description);
        }

        let canonical = document.querySelector('link[rel="canonical"]');
        if (!page) {
            if (canonical) canonical.remove();
            return;
        }
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = SITE + path;
    }, [pathname]);

    return null;
}

export default PageEffects;
