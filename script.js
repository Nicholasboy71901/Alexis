(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const header = document.querySelector('[data-header]');
  const hero = document.querySelector('[data-hero]');
  const heroMedia = document.querySelector('[data-hero-media]');
  const heroObject = document.querySelector('[data-hero-object]');
  const processSection = document.querySelector('[data-process]');
  const processSteps = [...document.querySelectorAll('[data-step]')];
  const engagementSection = document.querySelector('.engagements');
  const engagementItems = [...document.querySelectorAll('.engagement')];
  const leadershipSection = document.querySelector('.perspectives');
  const leadershipItems = [...document.querySelectorAll('.perspective-list article')];
  const revealItems = [...document.querySelectorAll('[data-reveal]')];
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const contactForm = document.querySelector('[data-contact-form]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const darkSurfaces = [
    document.querySelector('.bridge'),
    document.querySelector('.engagements'),
    document.querySelector('.perspectives'),
    document.querySelector('.site-footer'),
  ].filter(Boolean);

  const navLinks = [...document.querySelectorAll('.desktop-nav a')];
  const navSections = navLinks
    .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
    .filter((item) => item.section);

  let ticking = false;

  const updateHeaderSurface = () => {
    if (!header) return;

    header.classList.toggle('is-scrolled', window.scrollY > 24);
    const probeY = Math.max(28, header.getBoundingClientRect().bottom * 0.52);
    const overDark = darkSurfaces.some((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= probeY && rect.bottom >= probeY;
    });
    header.classList.toggle('on-dark', overDark);
  };

  const updateActiveNavigation = () => {
    if (!navSections.length) return;

    const probe = window.innerHeight * 0.38;
    let active = navSections[0];
    let bestDistance = Infinity;

    navSections.forEach((item) => {
      const rect = item.section.getBoundingClientRect();
      const inRange = rect.top <= probe && rect.bottom >= probe;
      const distance = inRange ? 0 : Math.min(Math.abs(rect.top - probe), Math.abs(rect.bottom - probe));
      if (distance < bestDistance) {
        bestDistance = distance;
        active = item;
      }
    });

    navLinks.forEach((link) => link.removeAttribute('aria-current'));
    active?.link.setAttribute('aria-current', 'true');
  };

  const updateProcess = () => {
    if (!processSection || !processSteps.length) return;

    const rect = processSection.getBoundingClientRect();
    const start = window.innerHeight * 0.78;
    const end = window.innerHeight * 0.2;
    const travel = Math.max(1, rect.height - end + start);
    const progress = clamp((start - rect.top) / travel);
    root.style.setProperty('--process-progress', progress.toFixed(4));

    const activeIndex = Math.min(
      processSteps.length - 1,
      Math.max(0, Math.floor(progress * processSteps.length + 0.04))
    );

    processSteps.forEach((step, index) => {
      step.classList.toggle('is-active', index === activeIndex && progress > 0.02);
      step.classList.toggle('is-complete', index < activeIndex || progress > 0.995);
    });
  };

  const updateEngagementArchive = () => {
    if (!engagementSection || !engagementItems.length) return;

    const selectionLine = window.innerHeight * 0.48;
    const firstRect = engagementItems[0].getBoundingClientRect();
    const lastRect = engagementItems[engagementItems.length - 1].getBoundingClientRect();
    const listTravel = Math.max(1, lastRect.bottom - firstRect.top);
    const progress = clamp((selectionLine - firstRect.top) / listTravel);
    let activeIndex = 0;
    let closestDistance = Infinity;

    engagementItems.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height * 0.5 - selectionLine);
      if (distance < closestDistance) {
        closestDistance = distance;
        activeIndex = index;
      }
    });

    engagementSection.classList.add('has-scroll-state');
    engagementSection.style.setProperty('--engagement-progress', progress.toFixed(4));
    engagementItems.forEach((item, index) => {
      item.classList.toggle('is-active', index === activeIndex);
    });
  };

  const updateLeadership = () => {
    if (!leadershipSection || !leadershipItems.length) return;

    const selectionLine = window.innerHeight * 0.48;
    const firstRect = leadershipItems[0].getBoundingClientRect();
    const lastRect = leadershipItems[leadershipItems.length - 1].getBoundingClientRect();
    const listTravel = Math.max(1, lastRect.bottom - firstRect.top);
    const progress = clamp((selectionLine - firstRect.top) / listTravel);
    let activeIndex = 0;
    let closestDistance = Infinity;

    leadershipItems.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height * 0.5 - selectionLine);
      if (distance < closestDistance) {
        closestDistance = distance;
        activeIndex = index;
      }
    });

    leadershipSection.classList.add('has-scroll-state');
    leadershipSection.style.setProperty('--leadership-progress', progress.toFixed(4));
    leadershipItems.forEach((item, index) => {
      item.classList.toggle('is-active', index === activeIndex);
    });
  };

  const revealItem = (item) => {
    if (item.classList.contains('is-visible')) return;
    item.classList.add('is-visible');

    if (!reducedMotion.matches) {
      item.classList.add('is-revealing');
      window.setTimeout(() => item.classList.remove('is-revealing'), 1100);
    }
  };

  const revealPassedItems = () => {
    const revealLine = window.innerHeight * 0.92;
    revealItems.forEach((item) => {
      if (item.getBoundingClientRect().top <= revealLine) revealItem(item);
    });
  };

  const updateScrollState = () => {
    ticking = false;

    const doc = document.documentElement;
    const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pageProgress = clamp(window.scrollY / scrollable);
    root.style.setProperty('--page-progress', pageProgress.toFixed(5));

    if (hero) {
      const heroRect = hero.getBoundingClientRect();
      const heroProgress = clamp(-heroRect.top / Math.max(1, heroRect.height * 0.9));
      root.style.setProperty('--hero-progress', heroProgress.toFixed(4));
    }

    updateHeaderSurface();
    updateActiveNavigation();
    updateProcess();
    updateEngagementArchive();
    updateLeadership();
    revealPassedItems();
  };

  const requestScrollUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateScrollState);
  };

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  window.addEventListener('load', requestScrollUpdate, { once: true });
  updateScrollState();

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealItem(entry.target);
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: '0px 0px -9% 0px',
      threshold: 0.08,
    });

    revealItems.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${(index % 4) * 58}ms`);
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => revealItem(item));
  }

  if (heroMedia && heroObject && !reducedMotion.matches && finePointer.matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;

    const renderTilt = () => {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;
      heroObject.style.setProperty('--pointer-x', `${currentX.toFixed(2)}deg`);
      heroObject.style.setProperty('--pointer-y', `${currentY.toFixed(2)}deg`);

      const stillMoving = Math.abs(targetX - currentX) > 0.015 || Math.abs(targetY - currentY) > 0.015;
      frame = stillMoving ? window.requestAnimationFrame(renderTilt) : 0;
    };

    const startTilt = () => {
      if (!frame) frame = window.requestAnimationFrame(renderTilt);
    };

    heroMedia.addEventListener('pointermove', (event) => {
      const rect = heroMedia.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / rect.width, 0, 1) - 0.5;
      const y = clamp((event.clientY - rect.top) / rect.height, 0, 1) - 0.5;
      targetX = x * 5.4;
      targetY = -y * 4.2;
      startTilt();
    });

    heroMedia.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      startTilt();
    });
  }

  const setMenu = (open) => {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.querySelector('.sr-only').textContent = open ? 'Close navigation' : 'Open navigation';
    body.classList.toggle('menu-open', open);

    if (open) {
      mobileMenu.hidden = false;
      window.requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
      const firstLink = mobileMenu.querySelector('a');
      window.setTimeout(() => firstLink?.focus({ preventScroll: true }), reducedMotion.matches ? 0 : 260);
    } else {
      mobileMenu.classList.remove('is-open');
      window.setTimeout(() => {
        if (!mobileMenu.classList.contains('is-open')) mobileMenu.hidden = true;
      }, reducedMotion.matches ? 0 : 430);
    }
  };

  menuToggle?.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && menuToggle?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
    }
  }, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;

      if (reducedMotion.matches) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (history.pushState && window.location.protocol !== 'file:') {
        try {
          history.pushState(null, '', id);
        } catch (_) {
          // Sandboxed and local-file previews may reject history mutations.
        }
      }
    });
  });

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const recipient = contactForm.dataset.recipient || '';
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const organization = String(data.get('organization') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = `Muse & Molecule inquiry${organization ? ` — ${organization}` : ''}`;
    const bodyText = [
      `Name: ${name}`,
      `Email: ${email}`,
      organization ? `Organization: ${organization}` : '',
      '',
      message,
    ].filter((line, index, all) => line || (index > 0 && all[index - 1] !== '')).join('\n');

    const status = contactForm.querySelector('.form-status');
    if (status) status.textContent = 'Opening a prepared email in your mail app…';

    const href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    window.setTimeout(() => {
      window.location.href = href;
    }, 80);
  });

  const handleMotionPreference = () => {
    if (!reducedMotion.matches) return;
    revealItems.forEach((item) => revealItem(item));
    heroObject?.style.removeProperty('--pointer-x');
    heroObject?.style.removeProperty('--pointer-y');
  };

  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', handleMotionPreference);
  }
  handleMotionPreference();
})();
