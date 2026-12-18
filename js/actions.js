const sections = document.querySelectorAll('section');
const links = document.querySelectorAll('.menu a');
const indicators = document.querySelectorAll('.indicators div');
const menu = document.querySelector('.menu');
const pill = document.querySelector('.pill');
const burger = document.querySelector('.burger');

// Mede o link e move o fundo amarelo (.pill) com uma única função
function movePill(link) {
    if (!link) return;
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.height = `${link.offsetHeight}px`;
    pill.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;

    links.forEach(a => a.classList.remove('pill-under'));
    link.classList.add('pill-under');
}

// Atualiza link ativo, pill e indicador lateral
function setActive(id) {
    links.forEach(link => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', isActive);
        if (isActive) {
            movePill(link);
        }
    });

    indicators.forEach(dot => {
        dot.classList.toggle('active', dot.dataset.target === id);
    });
}

// Rolagem suave até a seção escolhida
function scrollToSection(section) {
    if (!section) return;
    window.scrollTo({
        top: section.offsetTop,
        behavior: 'smooth'
    });
}

// Clique nos links: rola suavemente e fecha o menu mobile
links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        scrollToSection(targetSection);

        document.body.classList.remove('menu-open');
    });

    // Hover: desliza o fundo amarelo para o link sobrevolado
    link.addEventListener('mouseenter', () => {
        movePill(link);
    });
});

// Ao sair do menu, devolve o fundo amarelo ao link ativo
menu.addEventListener('mouseleave', () => {
    const activeLink = document.querySelector('.menu a.active');
    movePill(activeLink);
});

// Clique nos indicadores à direita
indicators.forEach(dot => {
    dot.addEventListener('click', () => {
        const targetSection = document.getElementById(dot.dataset.target);
        scrollToSection(targetSection);
    });
});

// Detecta qual seção está no meio da tela durante o scroll
function updateActiveOnScroll() {
    const middle = window.innerHeight / 2;

    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= middle && rect.bottom >= middle) {
            setActive(section.id);
        }
    });
}

window.addEventListener('scroll', updateActiveOnScroll);

// Recalcula posição da pill se a janela mudar de tamanho
window.addEventListener('resize', () => {
    const activeLink = document.querySelector('.menu a.active');
    movePill(activeLink);
});

// Navegação por setas (cima/baixo) e fechamento do menu mobile com Escape
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.body.classList.remove('menu-open');
        return;
    }

    const activeIndex = Array.from(sections).findIndex(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2;
    });

    if (e.key === 'ArrowDown' && activeIndex < sections.length - 1) {
        e.preventDefault();
        scrollToSection(sections[activeIndex + 1]);
    } else if (e.key === 'ArrowUp' && activeIndex > 0) {
        e.preventDefault();
        scrollToSection(sections[activeIndex - 1]);
    }
});

// Alterna o estado do menu mobile no <body>
burger.addEventListener('click', () => {
    document.body.classList.toggle('menu-open');
});

// Posiciona a pill no carregamento inicial
window.addEventListener('load', () => {
    const activeLink = document.querySelector('.menu a.active');
    movePill(activeLink);
});