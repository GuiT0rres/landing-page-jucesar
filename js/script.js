(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ========================================================================
     1. Dados do Portfólio (Abas + Carrossel)
     ======================================================================== */
  const PORTFOLIO_PROJECTS = {
    'governo-alagoas': {
      name: 'Governo de Alagoas',
      slides: [
        {
          src: 'assets/portfolio/governo/governo-alagoas-1.jpg',
          width: 640,
          height: 800,
          alt: 'Peça institucional 1º de Maio Dia do Trabalhador criada para a Sedics e Governo de Alagoas',
          tag: 'Campanha Institucional',
          title: 'Governo de Alagoas — 1º de Maio, Dia do Trabalhador (Sedics)',
        },
        {
          src: 'assets/portfolio/governo/governo-alagoas-2.jpg',
          width: 800,
          height: 469,
          alt: 'Projeto de Stand 3D institucional do Governo de Alagoas com painel de LED, elementos regionais e balcões expositores',
          tag: 'Cenografia & Stand 3D',
          title: 'Governo de Alagoas — Stand 3D Institucional para Feiras',
        },
        {
          src: 'assets/portfolio/governo/governo-alagoas-3.jpg',
          width: 640,
          height: 800,
          alt: 'Arte ilustrada da campanha 25 de Julho Mulheres Negras Extraordinárias para a Sedics e Governo de Alagoas',
          tag: 'Ilustração & Campanha',
          title: 'Governo de Alagoas — 25 de Julho, Mulheres Negras Extraordinárias',
        },
      ],
    },
    solara: {
      name: 'Solara',
      slides: [
        {
          src: 'assets/portfolio/solara/solara-1.jpg',
          width: 640,
          height: 800,
          alt: 'Manipulação publicitária da garrafa Solara Água Mineral em cadeira de praia à beira da piscina',
          tag: 'Manipulação & Lifestyle',
          title: 'Solara Água Mineral — Direção de Arte Verão',
        },
        {
          src: 'assets/portfolio/solara/solara-2.jpg',
          width: 640,
          height: 800,
          alt: 'Peça comemorativa do Dia da Amazônia com garrafa Solara integrada à floresta e arara em voo',
          tag: 'Campanha Sazonal',
          title: 'Solara Água Mineral — Dia da Amazônia (5 de Setembro)',
        },
        {
          src: 'assets/portfolio/solara/solara-3.jpg',
          width: 640,
          height: 800,
          alt: 'Campanha de Carnaval Solara Água Mineral com modelo segurando garrafa tematizada com máscara festiva',
          tag: 'Campanha Publicitária',
          title: 'Solara Água Mineral — Campanha de Carnaval',
        },
      ],
    },
    'new-case': {
      name: 'New Case',
      slides: [
        {
          src: 'assets/portfolio/new-case/new-case-1.jpg',
          width: 600,
          height: 800,
          alt: 'Campanha Dia das Mães New Case com mãe e filha segurando caneca personalizada sobre fundo rosa',
          tag: 'Campanha Promocional',
          title: 'New Case — Dia das Mães: Amor Personalizado',
        },
        {
          src: 'assets/portfolio/new-case/new-case-2.jpg',
          width: 600,
          height: 800,
          alt: 'Peça promocional junina New Case destacando credenciais personalizadas com dois mosquetões',
          tag: 'Direção de Arte & 3D',
          title: 'New Case — Credenciais Personalizadas de São João',
        },
        {
          src: 'assets/portfolio/new-case/new-case-3.jpg',
          width: 600,
          height: 800,
          alt: 'Arte promocional Ocupa Carambola Jaraguá da New Case apresentando valores de copos americanos, ecobags e combo',
          tag: 'Varejo & Eventos',
          title: 'New Case — Tabela Promocional Ocupa Carambola Jaraguá',
        },
      ],
    },
  };

  /* ========================================================================
     2. Header Translúcido ao Rolar & Navegação Ativa
     ======================================================================== */
  function initHeader() {
    const header = document.querySelector('.site-header');
    const sentinel = document.querySelector('.scroll-sentinel');

    if (header && sentinel && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const isAtTop = entries[0]?.isIntersecting ?? true;
          header.classList.toggle('is-scrolled', !isAtTop);
        },
        { threshold: 0 }
      );
      observer.observe(sentinel);
    }

    // Destaque do link da seção atual
    const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
    const sections = ['sobre', 'portfolio', 'servicos', 'duvidas']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length && 'IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const currentId = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === currentId;
              link.classList.toggle('is-active', isMatch);
              if (isMatch) {
                link.setAttribute('aria-current', 'location');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );

      sections.forEach((section) => sectionObserver.observe(section));
    }
  }

  /* ========================================================================
     3. Menu Mobile Acessível
     ======================================================================== */
  function initMobileMenu() {
    const header = document.querySelector('.site-header');
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!header || !toggle || !drawer) return;

    const setOpen = (isOpen, { restoreFocus = false } = {}) => {
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
      header.classList.toggle('menu-open', isOpen);
      drawer.hidden = !isOpen;

      if (!isOpen && restoreFocus) {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', () => {
      const currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!currentlyOpen);
    });

    drawer.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false, { restoreFocus: true });
      }
    });

    document.addEventListener('click', (event) => {
      if (toggle.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) {
        setOpen(false);
      }
    });

    const desktopMedia = window.matchMedia('(min-width: 54rem)');
    desktopMedia.addEventListener?.('change', (event) => {
      if (event.matches) setOpen(false);
    });
  }

  /* ========================================================================
     4. Portfólio: Abas WAI-ARIA + Carrossel Responsivo com Swipe & Teclado
     ======================================================================== */
  function initPortfolioCarousel() {
    const tabs = Array.from(document.querySelectorAll('[role="tab"][data-project]'));
    const tabpanel = document.getElementById('portfolio-tabpanel');
    const carouselRegion = document.getElementById('carousel-region');
    const viewport = document.getElementById('carousel-viewport');
    const track = document.getElementById('carousel-track');
    const dotsContainer = document.getElementById('carousel-dots');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const counterEl = document.getElementById('carousel-counter');
    const tagEl = document.getElementById('carousel-tag');
    const titleEl = document.getElementById('carousel-title');
    const liveEl = document.getElementById('carousel-live');

    if (!tabs.length || !tabpanel || !viewport || !track || !dotsContainer) return;

    const projectKeys = tabs.map((tab) => tab.dataset.project);
    const params = new URLSearchParams(window.location.search);
    const urlProject = params.get('projeto');

    let activeProjectKey = projectKeys.includes(urlProject) ? urlProject : projectKeys[0];
    let currentIndex = 0;

    const padTwo = (num) => String(num).padStart(2, '0');

    const announce = (message) => {
      if (!liveEl) return;
      liveEl.textContent = '';
      window.requestAnimationFrame(() => {
        liveEl.textContent = message;
      });
    };

    const syncUrlParam = (key) => {
      try {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set('projeto', key);
        window.history.replaceState(null, '', nextUrl.toString());
      } catch {
        // Ignora ambientes file:// onde replaceState pode restringir query params
      }
    };

    const updateCarouselView = ({ announceChange = false } = {}) => {
      const project = PORTFOLIO_PROJECTS[activeProjectKey];
      if (!project) return;
      const total = project.slides.length;

      track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

      const slides = track.querySelectorAll('.carousel-slide');
      slides.forEach((slideEl, index) => {
        const isCurrent = index === currentIndex;
        slideEl.setAttribute('aria-hidden', String(!isCurrent));
        slideEl.inert = !isCurrent;
      });

      if (counterEl) {
        counterEl.textContent = `${padTwo(currentIndex + 1)} / ${padTwo(total)}`;
      }

      const activeSlide = project.slides[currentIndex];
      if (tagEl && activeSlide) {
        tagEl.textContent = activeSlide.tag;
      }
      if (titleEl && activeSlide) {
        titleEl.textContent = activeSlide.title;
      }

      const dots = dotsContainer.querySelectorAll('.carousel-dot');
      dots.forEach((dot, index) => {
        if (index === currentIndex) {
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.removeAttribute('aria-current');
        }
      });

      if (announceChange) {
        const slide = project.slides[currentIndex];
        announce(`${project.name}: peça ${currentIndex + 1} de ${total}. ${slide.title}`);
      }
    };

    const renderProjectSlides = (projectKey, { announceChange = false } = {}) => {
      const project = PORTFOLIO_PROJECTS[projectKey];
      if (!project) return;

      activeProjectKey = projectKey;
      currentIndex = 0;

      if (carouselRegion) {
        carouselRegion.setAttribute('aria-label', `Peças do projeto ${project.name}`);
      }

      // Renderiza slides usando criação segura de DOM
      const slideFragment = document.createDocumentFragment();
      project.slides.forEach((slide, index) => {
        const article = document.createElement('article');
        article.className = 'carousel-slide';
        article.setAttribute('aria-roledescription', 'slide');
        article.setAttribute('aria-label', `${index + 1} de ${project.slides.length}`);
        article.setAttribute('aria-hidden', String(index !== 0));
        article.inert = index !== 0;

        const img = document.createElement('img');
        img.src = slide.src;
        img.width = slide.width || 640;
        img.height = slide.height || 800;
        img.alt = slide.alt;
        img.loading = 'lazy';
        img.decoding = 'async';

        article.append(img);
        slideFragment.append(article);
      });

      track.replaceChildren(slideFragment);

      // Renderiza indicadores
      const dotsFragment = document.createDocumentFragment();
      project.slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute(
          'aria-label',
          `Ir para a peça ${index + 1} de ${project.slides.length} do projeto ${project.name}`
        );
        dot.addEventListener('click', () => goToSlide(index, { announceChange: true }));
        dotsFragment.append(dot);
      });

      dotsContainer.replaceChildren(dotsFragment);
      updateCarouselView({ announceChange });
    };

    const activateTab = (projectKey, { focusTab = false, announceChange = true, updateUrl = true } = {}) => {
      tabs.forEach((tab) => {
        const isSelected = tab.dataset.project === projectKey;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
        if (isSelected) {
          tabpanel.setAttribute('aria-labelledby', tab.id);
          if (focusTab) {
            tab.focus();
            tab.scrollIntoView({
              behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
              block: 'nearest',
              inline: 'nearest',
            });
          }
        }
      });

      renderProjectSlides(projectKey, { announceChange });
      if (updateUrl) syncUrlParam(projectKey);
    };

    const goToSlide = (targetIndex, { announceChange = true } = {}) => {
      const project = PORTFOLIO_PROJECTS[activeProjectKey];
      if (!project) return;
      const total = project.slides.length;
      currentIndex = ((targetIndex % total) + total) % total;
      updateCarouselView({ announceChange });
    };

    // Eventos das abas (clique + teclado WAI-ARIA: ArrowLeft/Right, Home, End)
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        activateTab(tab.dataset.project, { focusTab: false, announceChange: true });
      });

      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex].dataset.project, { focusTab: true, announceChange: true });
        }
      });
    });

    // Setas do carrossel
    prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));

    // Teclado no painel do carrossel
    tabpanel.addEventListener('keydown', (event) => {
      const total = PORTFOLIO_PROJECTS[activeProjectKey]?.slides.length ?? 0;
      if (!total) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(currentIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(currentIndex - 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        goToSlide(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToSlide(total - 1);
      }
    });

    // Suporte a Swipe (Pointer Events unificado para touch & mouse)
    let isPointerDown = false;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let viewportWidth = 1;
    const DRAG_THRESHOLD = 10;

    viewport.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      isPointerDown = true;
      isDragging = false;
      startX = event.clientX;
      startY = event.clientY;
      deltaX = 0;
      viewportWidth = viewport.clientWidth || 1;
    });

    viewport.addEventListener('pointermove', (event) => {
      if (!isPointerDown) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;

      if (!isDragging) {
        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > DRAG_THRESHOLD) {
          // Usuário está rolando verticalmente a página
          isPointerDown = false;
          return;
        }
        if (Math.abs(dx) > DRAG_THRESHOLD) {
          isDragging = true;
          viewport.classList.add('is-dragging');
          track.inert = true;
          if (viewport.setPointerCapture) {
            try {
              viewport.setPointerCapture(event.pointerId);
            } catch {
              // Ignora se o ponteiro não puder ser capturado
            }
          }
        }
      }

      if (isDragging) {
        deltaX = dx;
        if (!reducedMotionQuery.matches) {
          const offsetPercent = (deltaX / viewportWidth) * 100;
          track.style.transform = `translate3d(${-currentIndex * 100 + offsetPercent}%, 0, 0)`;
        }
      }
    });

    const endDrag = () => {
      if (!isPointerDown) return;
      isPointerDown = false;

      if (isDragging) {
        isDragging = false;
        viewport.classList.remove('is-dragging');
        track.inert = false;

        const swipeThreshold = Math.min(80, viewportWidth * 0.16);
        if (deltaX <= -swipeThreshold) {
          goToSlide(currentIndex + 1);
        } else if (deltaX >= swipeThreshold) {
          goToSlide(currentIndex - 1);
        } else {
          updateCarouselView({ announceChange: false });
        }
      }
      deltaX = 0;
    };

    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
    viewport.addEventListener('lostpointercapture', endDrag);

    // Estado inicial respeitando ?projeto= na URL (sem reescrever a URL à toa)
    activateTab(activeProjectKey, {
      focusTab: false,
      announceChange: false,
      updateUrl: Boolean(urlProject && projectKeys.includes(urlProject)),
    });
  }

  /* ========================================================================
     5. Acordeão FAQ Exclusivo e Acessível (WAI-ARIA Accordion + Teclado)
     ======================================================================== */
  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll('.faq-trigger'));
    if (!triggers.length) return;

    const setItemState = (trigger, isOpen) => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const item = trigger.closest('.faq-item');
      if (!panel) return;

      trigger.setAttribute('aria-expanded', String(isOpen));
      panel.hidden = !isOpen;
      item?.classList.toggle('is-open', isOpen);
    };

    const toggleItem = (clickedTrigger) => {
      const wasExpanded = clickedTrigger.getAttribute('aria-expanded') === 'true';

      // Comportamento exclusivo: fecha qualquer outra pergunta aberta
      triggers.forEach((otherTrigger) => {
        if (otherTrigger !== clickedTrigger && otherTrigger.getAttribute('aria-expanded') === 'true') {
          setItemState(otherTrigger, false);
        }
      });

      setItemState(clickedTrigger, !wasExpanded);
    };

    triggers.forEach((trigger, index) => {
      trigger.addEventListener('click', () => toggleItem(trigger));

      trigger.addEventListener('keydown', (event) => {
        let targetIndex = null;
        if (event.key === 'ArrowDown') targetIndex = (index + 1) % triggers.length;
        else if (event.key === 'ArrowUp') targetIndex = (index - 1 + triggers.length) % triggers.length;
        else if (event.key === 'Home') targetIndex = 0;
        else if (event.key === 'End') targetIndex = triggers.length - 1;

        if (targetIndex !== null) {
          event.preventDefault();
          triggers[targetIndex].focus();
        }
      });
    });
  }

  /* ========================================================================
     6. Animação Sutil de Entrada (IntersectionObserver + Reduced Motion)
     ======================================================================== */
  function initScrollReveal() {
    const items = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    if (reducedMotionQuery.matches || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-enhanced');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    items.forEach((item) => observer.observe(item));
  }

  /* ========================================================================
     Inicialização
     ======================================================================== */
  initHeader();
  initMobileMenu();
  initPortfolioCarousel();
  initFaqAccordion();
  initScrollReveal();
})();
