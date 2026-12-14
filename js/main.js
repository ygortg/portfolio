/**
 * ============================================================================
 * MAIN UI ENGINE: Interatividade, Acessibilidade, Modais & Micro-interações
 * ============================================================================
 * Responsabilidades:
 * 1. Tema Claro / Escuro com persistência em localStorage
 * 2. Typewriter dinâmico de cargos no Hero
 * 3. Efeitos Spotlight (Pointer Tracking) e 3D Tilt nos cards
 * 4. Barra de progresso de scroll + Scroll-Spy na Navbar + Menu Mobile
 * 5. Scroll Reveal + Contadores KPI animados com IntersectionObserver
 * 6. Renderização dinâmica e filtros de Projetos + Modal <dialog> de Case Study
 * 7. Renderização dinâmica e filtros de Stack Técnica
 * 8. Saudação interativa de idiomas (PT / EN / 中文)
 * 9. Command Palette (Ctrl + K) com navegação por teclado
 * 10. Relógio ao vivo (BRT), Copy Email + Formulário inteligente com validação
 */

(function initMainUI() {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  /* --------------------------------------------------------------------------
     UTILITÁRIO: Toast Notifications
     -------------------------------------------------------------------------- */
  function showToast(message, iconClass = 'fas fa-circle-check') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
      setTimeout(() => toast.remove(), 240);
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     UTILITÁRIO: Copiar texto (Clipboard API com fallback seguro)
     -------------------------------------------------------------------------- */
  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      showToast(successMsg);
    } catch {
      showToast('Não foi possível copiar automaticamente.', 'fas fa-triangle-exclamation');
    }
  }

  /* --------------------------------------------------------------------------
     1. TEMA CLARO / ESCURO (CSS Custom Properties + localStorage)
     -------------------------------------------------------------------------- */
  function initTheme() {
    const toggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    const saved = localStorage.getItem('ygor-portfolio-theme');
    const initialTheme = saved || 'dark';

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('ygor-portfolio-theme', theme);
      if (themeIcon) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
      }
      window.CanvasEngine?.refresh();
    }

    applyTheme(initialTheme);

    function toggleTheme() {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(next === 'dark' ? 'Tema Escuro ativado' : 'Tema Claro ativado', next === 'dark' ? 'fas fa-moon' : 'fas fa-sun');
    }

    toggleBtn?.addEventListener('click', toggleTheme);
    window.PortfolioActions = window.PortfolioActions || {};
    window.PortfolioActions.toggleTheme = toggleTheme;
  }

  /* --------------------------------------------------------------------------
     2. TYPEWRITER DE CARGOS NO HERO
     -------------------------------------------------------------------------- */
  function initTypewriter() {
    const el = document.getElementById('typewriterRole');
    if (!el) return;

    const roles = DATA.profile.roles;
    if (reducedMotion) {
      el.textContent = `${roles[0]} • ${roles[1]}`;
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
      const currentRole = roles[roleIdx];

      if (deleting) {
        charIdx--;
        el.textContent = currentRole.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 360);
          return;
        }
        setTimeout(tick, 38);
      } else {
        charIdx++;
        el.textContent = currentRole.slice(0, charIdx);
        if (charIdx === currentRole.length) {
          deleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 68);
      }
    }

    setTimeout(tick, 2000);
  }

  /* --------------------------------------------------------------------------
     3. SPOTLIGHT POINTER TRACKING + 3D TILT NOS CARDS
     -------------------------------------------------------------------------- */
  function bindSpotlightAndTilt() {
    if (isTouchDevice || reducedMotion) return;

    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });

    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        const rotateY = (px - 0.5) * 11;
        const rotateX = (0.5 - py) * 9;

        card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
      });
    });

    // Efeito Magnético sutil nos botões principais (.magnetic)
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
        btn.style.transform = `translate(${offsetX.toFixed(1)}px, ${(offsetY - 2).toFixed(1)}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. SCROLL PROGRESS + SCROLL-SPY + MENU MOBILE
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const progressEl = document.getElementById('scrollProgress');
    const header = document.getElementById('siteHeader');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');

    function updateScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (progressEl) progressEl.style.width = `${pct.toFixed(2)}%`;
      header?.classList.toggle('scrolled', scrollTop > 24);

      // Scroll-Spy para destacar a seção atual
      let currentId = 'inicio';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 160;
        if (scrollTop >= top) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', isActive);
      });
    }

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    // Menu Mobile
    function setMobileOpen(open) {
      if (!mobileDrawer || !mobileBtn) return;
      mobileDrawer.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
      mobileBtn.innerHTML = open
        ? '<i class="fas fa-xmark" aria-hidden="true"></i>'
        : '<i class="fas fa-bars" aria-hidden="true"></i>';
    }

    mobileBtn?.addEventListener('click', () => {
      setMobileOpen(mobileDrawer.hidden);
    });

    mobileDrawer?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileOpen(false));
    });

    // Atalho global para fechar drawer mobile se estiver aberto
    window.PortfolioActions = window.PortfolioActions || {};
    window.PortfolioActions.closeMobileDrawer = () => setMobileOpen(false);

    // Atalho do Telemetry Card no Hero para pular e rodar SQL
    document.getElementById('heroQuickQueryBtn')?.addEventListener('click', () => {
      document.getElementById('data-lab')?.scrollIntoView({ behavior: 'smooth' });
      window.AnalyticsLab?.runPreset('data-stack');
      showToast('Executando consulta SQL de Stack de Dados!', 'fas fa-database');
    });
  }

  /* --------------------------------------------------------------------------
     5. INTERSECTION OBSERVER: Scroll Reveal + Contadores KPI
     -------------------------------------------------------------------------- */
  function initScrollAnimations() {
    const revealEls = document.querySelectorAll('.reveal');

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      document.querySelectorAll('.count-up').forEach((c) => {
        c.textContent = c.dataset.target;
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    // Contadores numéricos (Count-up)
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target || 0);
          const duration = 900;
          const start = performance.now();

          function frame(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(frame);
          }

          requestAnimationFrame(frame);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    document.querySelectorAll('.count-up').forEach((el) => counterObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     6. PROJETOS: Renderização, Filtros & Modal <dialog> Case Study
     -------------------------------------------------------------------------- */
  function initProjects() {
    const grid = document.getElementById('projectsGrid');
    const filterBtns = document.querySelectorAll('#projectFilters .filter-pill');
    const modal = document.getElementById('projectModal');
    const modalContent = document.getElementById('projectModalContent');
    const closeModalBtn = document.getElementById('closeProjectModal');

    if (!grid) return;

    function openProjectModal(projectId) {
      const project = DATA.projects.find((p) => p.id === projectId);
      if (!project || !modal || !modalContent) return;

      modalContent.innerHTML = `
        <img
          src="${project.image}"
          alt="${project.title}"
          class="modal-hero-img"
          onerror="this.src='${project.fallbackImage}'"
        >
        <span class="section-tag mono">${project.categoryLabel} • ${project.year}</span>
        <h3 id="modalProjectTitle" class="section-title" style="font-size: 1.75rem; margin-bottom: 0.35rem;">
          ${project.title}
        </h3>
        <p style="color: var(--text-muted); font-size: 0.96rem;">${project.subtitle}</p>

        <div class="modal-metrics-row">
          ${project.metrics
            .map((m) => `<div class="modal-metric-box"><span>${m.label}</span><strong class="mono">${m.value}</strong></div>`)
            .join('')}
        </div>

        <div class="modal-section-block">
          <h4>Desafio &amp; Objetivo</h4>
          <p>${project.challenge}</p>
        </div>

        <div class="modal-section-block">
          <h4>Decisões Técnicas &amp; Arquitetura</h4>
          <ul class="modal-arch-list">
            ${project.architecture.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>

        <div class="project-tags" style="margin-top: 1.2rem; margin-bottom: 0;">
          ${project.tags.map((tag) => `<span>${tag}</span>`).join('')}
        </div>

        <div class="modal-footer-actions">
          <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
            <span>Acessar Demo Online</span>
          </a>
          <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <i class="fab fa-github" aria-hidden="true"></i>
            <span>Ver Código no GitHub</span>
          </a>
        </div>
      `;

      modal.showModal();
    }

    function renderProjects(filter = 'all') {
      const list = filter === 'all'
        ? DATA.projects
        : DATA.projects.filter((p) => p.category.includes(filter));

      grid.innerHTML = list
        .map(
          (project) => `
          <article class="project-card spotlight-card">
            <div class="project-thumb">
              <img
                src="${project.image}"
                alt="Preview do projeto ${project.title}"
                loading="lazy"
                onerror="this.src='${project.fallbackImage}'"
              >
              <span class="project-category-badge mono">${project.categoryLabel}</span>
            </div>
            <div class="project-body">
              <h3 class="project-title">${project.title}</h3>
              <p class="project-desc">${project.description}</p>
              <div class="project-tags">
                ${project.tags.map((t) => `<span>${t}</span>`).join('')}
              </div>
              <div class="project-actions">
                <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="project-btn primary">
                  <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> Demo
                </a>
                <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="project-btn">
                  <i class="fab fa-github" aria-hidden="true"></i> Código
                </a>
                <button type="button" class="project-btn btn-details" data-project-id="${project.id}" title="Ver detalhes técnicos">
                  <i class="fas fa-circle-info" aria-hidden="true"></i> Case
                </button>
              </div>
            </div>
          </article>
        `
        )
        .join('');

      grid.querySelectorAll('.btn-details').forEach((btn) => {
        btn.addEventListener('click', () => openProjectModal(btn.dataset.projectId));
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        renderProjects(btn.dataset.filter);
      });
    });

    closeModalBtn?.addEventListener('click', () => modal?.close());
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });

    renderProjects('all');
  }

  /* --------------------------------------------------------------------------
     7. STACK TÉCNICA: Renderização Dinâmica & Filtros
     -------------------------------------------------------------------------- */
  function initSkills() {
    const grid = document.getElementById('skillsGrid');
    const filterBtns = document.querySelectorAll('#skillFilters .filter-pill');
    if (!grid) return;

    function renderSkills(filter = 'all') {
      const list = filter === 'all'
        ? DATA.skills
        : DATA.skills.filter((s) => s.area === filter);

      grid.innerHTML = list
        .map(
          (skill) => `
          <article class="skill-card spotlight-card">
            <div class="skill-card-top">
              <div class="skill-title-wrap">
                <div class="skill-icon-box">
                  <i class="${skill.icon}" style="color: ${skill.color};" aria-hidden="true"></i>
                </div>
                <span class="skill-name">${skill.name}</span>
              </div>
              <span class="skill-pct mono">${skill.level}%</span>
            </div>
            <p class="skill-detail">${skill.detail}</p>
            <div class="skill-bar" aria-label="Proficiência ${skill.level}%">
              <div class="skill-bar-fill" style="width: ${skill.level}%"></div>
            </div>
          </article>
        `
        )
        .join('');
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        renderSkills(btn.dataset.skillFilter);
      });
    });

    renderSkills('all');
  }

  /* --------------------------------------------------------------------------
     8. IDIOMAS INTERATIVOS (Bento Grid)
     -------------------------------------------------------------------------- */
  function initLanguageInteractive() {
    const greetingEl = document.getElementById('langGreeting');
    const pills = document.querySelectorAll('.lang-pill');
    if (!greetingEl || !pills.length) return;

    pills.forEach((pill) => {
      const activate = () => {
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        greetingEl.textContent = pill.dataset.greeting;
      };
      pill.addEventListener('click', activate);
      pill.addEventListener('mouseenter', activate);
    });
  }

  /* --------------------------------------------------------------------------
     8.5. CENTRAL DE CURRÍCULOS (Modal Dual-Track Full-Stack & Analista de Dados)
     -------------------------------------------------------------------------- */
  function initResumeHub() {
    const modal = document.getElementById('resumeModal');
    const grid = document.getElementById('resumeCardsGrid');
    const closeBtn = document.getElementById('closeResumeModal');
    const triggers = document.querySelectorAll('.open-resume-trigger');

    if (!modal || !grid || !Array.isArray(DATA.resumes)) return;

    function triggerProgrammaticDownload(resume) {
      const link = document.createElement('a');
      link.href = resume.filePath;
      link.download = resume.downloadName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast(`Download iniciado: Currículo ${resume.title} (PDF)`, 'fas fa-file-arrow-down');
    }

    function renderResumeCards() {
      grid.innerHTML = DATA.resumes
        .map(
          (cv) => `
          <article class="resume-track-card spotlight-card ${cv.accent === 'secondary' ? 'track-secondary' : ''}">
            <div class="resume-track-top">
              <span class="resume-track-badge mono">${cv.badge}</span>
              <div class="resume-track-icon">
                <i class="${cv.icon}" aria-hidden="true"></i>
              </div>
            </div>

            <h4>${cv.title}</h4>
            <p class="resume-track-sub mono">${cv.subtitle}</p>
            <p class="resume-track-summary">${cv.summary}</p>

            <ul class="resume-highlights">
              ${cv.highlights.map((item) => `<li>${item}</li>`).join('')}
            </ul>

            <div class="resume-ideal-box">
              <strong>Indicado para:</strong> ${cv.idealFor}
            </div>

            <div class="resume-track-actions">
              <a
                href="${cv.filePath}"
                download="${cv.downloadName}"
                class="btn btn-primary cv-download-link"
                data-cv-label="${cv.title}"
              >
                <i class="fas fa-download" aria-hidden="true"></i>
                <span>Baixar PDF</span>
              </a>
              <a
                href="${cv.filePath}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary"
                title="Visualizar PDF em uma nova aba"
              >
                <i class="fas fa-eye" aria-hidden="true"></i>
                <span>Ver</span>
              </a>
            </div>
          </article>
        `
        )
        .join('');
    }

    function openResumeModal() {
      window.PortfolioActions?.closeMobileDrawer?.();
      modal.showModal();
    }

    renderResumeCards();

    triggers.forEach((btn) => btn.addEventListener('click', openResumeModal));
    closeBtn?.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });

    // Feedback Toast em qualquer clique de download de currículo (Modal ou Contato)
    document.addEventListener('click', (e) => {
      const link = e.target.closest('.cv-download-link');
      if (!link) return;
      const label = link.dataset.cvLabel || 'PDF';
      showToast(`Download iniciado: Currículo ${label} (PDF)`, 'fas fa-file-arrow-down');
    });

    // Expõe ações para a Command Palette (Ctrl+K)
    window.PortfolioActions = window.PortfolioActions || {};
    window.PortfolioActions.openResumeModal = openResumeModal;
    window.PortfolioActions.downloadResumeById = (id) => {
      const found = DATA.resumes.find((r) => r.id === id);
      if (found) triggerProgrammaticDownload(found);
    };
  }

  /* --------------------------------------------------------------------------
     9. COMMAND PALETTE (Ctrl + K) + EASTER EGG DATA RAIN
     -------------------------------------------------------------------------- */
  function initCommandPalette() {
    const dialog = document.getElementById('commandPalette');
    const input = document.getElementById('cmdSearchInput');
    const listEl = document.getElementById('cmdList');
    const openBtn = document.getElementById('openCmdBtn');
    const matrixBtn = document.getElementById('matrixToggleBtn');

    if (!dialog || !input || !listEl) return;

    function toggleDataRain() {
      const active = window.CanvasEngine?.toggleMatrixMode();
      matrixBtn?.classList.toggle('active', Boolean(active));
      showToast(
        active ? 'Modo Data Rain ativado! 🌧️' : 'Constelação de Dados restaurada ✨',
        'fas fa-wand-magic-sparkles'
      );
    }

    matrixBtn?.addEventListener('click', toggleDataRain);

    const commands = [
      {
        label: 'Abrir Central de Currículos (Full-Stack & Dados)',
        category: 'Currículo',
        icon: 'fas fa-file-arrow-down',
        keywords: 'curriculo cv resume pdf baixar download recrutador',
        action: () => window.PortfolioActions?.openResumeModal?.()
      },
      {
        label: 'Baixar Currículo — Desenvolvedor Full-Stack (PDF)',
        category: 'Download',
        icon: 'fas fa-code',
        keywords: 'curriculo cv fullstack dev c# dotnet react python pdf baixar',
        action: () => window.PortfolioActions?.downloadResumeById?.('fullstack')
      },
      {
        label: 'Baixar Currículo — Analista de Dados (PDF)',
        category: 'Download',
        icon: 'fas fa-chart-line',
        keywords: 'curriculo cv analista dados data analytics sql sas databricks pdf baixar',
        action: () => window.PortfolioActions?.downloadResumeById?.('data')
      },
      {
        label: 'Ir para Data Lab (Radar + SQL/SAS)',
        category: 'Seção',
        icon: 'fas fa-database',
        keywords: 'sql sas dados grafico radar lab',
        action: () => document.getElementById('data-lab')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        label: 'Ir para Projetos em Destaque',
        category: 'Seção',
        icon: 'fas fa-layer-group',
        keywords: 'projetos portfolio cases react',
        action: () => document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        label: 'Ir para Sobre Mim (Bento Grid)',
        category: 'Seção',
        icon: 'fas fa-user',
        keywords: 'sobre bio idiomas ciencia computacao',
        action: () => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        label: 'Ir para Stack Técnica',
        category: 'Seção',
        icon: 'fas fa-code',
        keywords: 'habilidades stack tecnologias',
        action: () => document.getElementById('habilidades')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        label: 'Ir para Contato',
        category: 'Seção',
        icon: 'fas fa-paper-plane',
        keywords: 'contato email mensagem falar',
        action: () => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        label: 'Alternar Tema Claro / Escuro',
        category: 'Ação',
        icon: 'fas fa-circle-half-stroke',
        keywords: 'tema dark light escuro claro',
        action: () => window.PortfolioActions?.toggleTheme()
      },
      {
        label: 'Copiar e-mail (ygort97@gmail.com)',
        category: 'Ação',
        icon: 'fas fa-copy',
        keywords: 'copiar email contato gmail',
        action: () => copyToClipboard(DATA.profile.email, 'E-mail ygort97@gmail.com copiado!')
      },
      {
        label: 'Executar consulta SAS de carreira',
        category: 'Data Lab',
        icon: 'fas fa-chart-bar',
        keywords: 'sas proc sql query executar',
        action: () => {
          document.getElementById('data-lab')?.scrollIntoView({ behavior: 'smooth' });
          window.AnalyticsLab?.runPreset('sas-summary');
          showToast('Consulta PROC SQL (SAS) executada!', 'fas fa-chart-bar');
        }
      },
      {
        label: 'Ativar / Desativar Modo Data Rain (Easter Egg)',
        category: 'Diversão',
        icon: 'fas fa-wand-magic-sparkles',
        keywords: 'matrix easter egg chuva data rain fundo',
        action: toggleDataRain
      },
      {
        label: 'Abrir GitHub de Ygor Torres',
        category: 'Link',
        icon: 'fab fa-github',
        keywords: 'github codigo repositorios',
        action: () => window.open(DATA.profile.github, '_blank', 'noopener,noreferrer')
      },
      {
        label: 'Abrir LinkedIn de Ygor Torres',
        category: 'Link',
        icon: 'fab fa-linkedin',
        keywords: 'linkedin perfil conectar',
        action: () => window.open(DATA.profile.linkedin, '_blank', 'noopener,noreferrer')
      }
    ];

    let filtered = [...commands];
    let selectedIndex = 0;

    function renderList() {
      if (!filtered.length) {
        listEl.innerHTML = `<li style="padding: 1rem; text-align: center; color: var(--text-muted); font-size: 0.9rem;">Nenhum comando encontrado.</li>`;
        return;
      }

      listEl.innerHTML = filtered
        .map(
          (cmd, idx) => `
          <li>
            <button type="button" class="cmd-item${idx === selectedIndex ? ' selected' : ''}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === selectedIndex}">
              <span class="cmd-item-left">
                <i class="${cmd.icon}" aria-hidden="true"></i>
                <span>${cmd.label}</span>
              </span>
              <span class="cmd-item-cat">${cmd.category}</span>
            </button>
          </li>
        `
        )
        .join('');

      listEl.querySelectorAll('.cmd-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.cmdIdx);
          runCommand(idx);
        });
      });
    }

    function runCommand(index) {
      const cmd = filtered[index];
      if (!cmd) return;
      dialog.close();
      cmd.action();
    }

    function openPalette() {
      input.value = '';
      filtered = [...commands];
      selectedIndex = 0;
      renderList();
      dialog.showModal();
      input.focus();
    }

    openBtn?.addEventListener('click', openPalette);

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      filtered = q
        ? commands.filter((c) => `${c.label} ${c.category} ${c.keywords}`.toLowerCase().includes(q))
        : [...commands];
      selectedIndex = 0;
      renderList();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % Math.max(1, filtered.length);
        renderList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + filtered.length) % Math.max(1, filtered.length);
        renderList();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        runCommand(selectedIndex);
      }
    });

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    // Atalho global Ctrl+K / Cmd+K
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.open) {
          dialog.close();
        } else {
          openPalette();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     10. CONTATO: Relógio BRT, Copy Email & Formulário Inteligente
     -------------------------------------------------------------------------- */
  function initContact() {
    // Botões de copiar e-mail (Hero + Contato)
    document.querySelectorAll('.copy-email-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyToClipboard(DATA.profile.email, 'E-mail ygort97@gmail.com copiado!');
      });
    });

    // Relógio em tempo real no fuso de Brasília
    const clockEl = document.getElementById('liveClock');
    if (clockEl) {
      const formatter = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      const updateClock = () => {
        clockEl.textContent = `${formatter.format(new Date())} BRT`;
      };
      updateClock();
      setInterval(updateClock, 1000);
    }

    // Formulário inteligente
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('senderName');
    const emailInput = document.getElementById('senderEmail');
    const msgInput = document.getElementById('senderMessage');
    const charCounter = document.getElementById('charCounter');
    const copyDraftBtn = document.getElementById('copyDraftBtn');
    const topicBtns = document.querySelectorAll('#topicChips .topic-chip');

    if (!form) return;

    let selectedTopic = 'Oportunidade Front-end';

    topicBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        topicBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-checked', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-checked', 'true');
        selectedTopic = btn.dataset.topic;
      });
    });

    msgInput?.addEventListener('input', () => {
      if (charCounter) {
        charCounter.textContent = `${msgInput.value.length} / 500`;
      }
    });

    function validateForm() {
      let valid = true;

      const nameErr = document.getElementById('nameError');
      const emailErr = document.getElementById('emailError');
      const msgErr = document.getElementById('messageError');

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = msgInput.value.trim();

      if (nameVal.length < 2) {
        nameErr.textContent = 'Por favor, informe seu nome.';
        nameInput.classList.add('invalid');
        valid = false;
      } else {
        nameErr.textContent = '';
        nameInput.classList.remove('invalid');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        emailErr.textContent = 'Digite um e-mail válido.';
        emailInput.classList.add('invalid');
        valid = false;
      } else {
        emailErr.textContent = '';
        emailInput.classList.remove('invalid');
      }

      if (msgVal.length < 10) {
        msgErr.textContent = 'Escreva pelo menos 10 caracteres na mensagem.';
        msgInput.classList.add('invalid');
        valid = false;
      } else {
        msgErr.textContent = '';
        msgInput.classList.remove('invalid');
      }

      return valid;
    }

    function buildFormattedMessage() {
      return `Olá Ygor!\n\nAssunto: ${selectedTopic}\nNome: ${nameInput.value.trim()}\nE-mail: ${emailInput.value.trim()}\n\nMensagem:\n${msgInput.value.trim()}`;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm()) {
        showToast('Revise os campos destacados no formulário.', 'fas fa-circle-exclamation');
        return;
      }

      const subject = encodeURIComponent(`[Portfólio] ${selectedTopic} — ${nameInput.value.trim()}`);
      const body = encodeURIComponent(buildFormattedMessage());
      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      showToast('Rascunho aberto no seu aplicativo de e-mail!', 'fas fa-paper-plane');
    });

    copyDraftBtn?.addEventListener('click', () => {
      if (!validateForm()) {
        showToast('Preencha o formulário antes de copiar a mensagem.', 'fas fa-circle-exclamation');
        return;
      }
      copyToClipboard(buildFormattedMessage(), 'Mensagem formatada copiada! Agora é só enviar.');
    });
  }

  // Inicialização ordenada
  initTheme();
  initTypewriter();
  bindSpotlightAndTilt();
  initNavigation();
  initScrollAnimations();
  initProjects();
  initSkills();
  initLanguageInteractive();
  initResumeHub();
  initCommandPalette();
  initContact();
})();
