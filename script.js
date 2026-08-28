// Seleciona todos os cards de projetos
const cards = document.querySelectorAll('.project-card');

cards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    // 1. Pega as dimensões e a posição do card na tela
    const rect = card.getBoundingClientRect();

    // 2. Calcula as coordenadas relativas do cursor
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 3. Define as variáveis CSS locais no elemento
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});

const observerOptions = {
  root: null,
  threshold: 0.15
};

const revealOnScroll = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // 1. Adiciona a classe CSS para disparar a transição
      entry.target.classList.add('revealed');

      // 2. Para de observar esse elemento específico para economizar memória
      observer.unobserve(entry.target);
    }
  });
};

const scrollObserver = new IntersectionObserver(revealOnScroll, observerOptions);

const elementsToReveal = document.querySelectorAll('.reveal-on-scroll');
elementsToReveal.forEach((el) => scrollObserver.observe(el));