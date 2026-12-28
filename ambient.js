(() => {
  const body = document.body;
  body.classList.add('brown-cinema');

  const initScrollMotion = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const style = document.createElement('style');
    style.textContent = `
      .motion-ready .motion-photo{opacity:0;clip-path:inset(0 0 0 16%);transform:translate3d(42px,0,0) scale(1.035);transition:opacity .75s ease,clip-path 1s cubic-bezier(.2,.8,.2,1),transform 1s cubic-bezier(.2,.8,.2,1),filter .7s ease;transition-delay:var(--motion-delay,0ms);will-change:opacity,clip-path,transform}
      .motion-ready .motion-photo.motion-from-left{clip-path:inset(0 16% 0 0);transform:translate3d(-42px,0,0) scale(1.035)}
      .motion-ready .motion-photo.motion-visible{opacity:1;clip-path:inset(0);transform:translate3d(0,0,0) scale(1);will-change:auto}
      .motion-ready .motion-panel{opacity:0;transform:translate3d(var(--motion-x,34px),28px,0) scale(.975);transition:opacity .7s ease,transform .9s cubic-bezier(.2,.8,.2,1);transition-delay:var(--motion-delay,0ms)}
      .motion-ready .motion-panel.motion-visible{opacity:1;transform:none}
      .motion-ready .motion-card{opacity:0;transform:translateY(30px);transition:opacity .6s ease,transform .75s cubic-bezier(.2,.8,.2,1),border-color .3s ease,background .3s ease;transition-delay:var(--motion-delay,0ms)}
      .motion-ready .motion-card.motion-visible{opacity:1;transform:none}
      body .button{position:relative;overflow:hidden;isolation:isolate}
      body .button::before{content:"";position:absolute;z-index:1;pointer-events:none;inset:-40% auto -40% -35%;width:22%;background:linear-gradient(100deg,transparent,rgba(255,245,216,.2),transparent);transform:skewX(-18deg);transition:left .65s ease}
      body .button:hover::before{left:118%}
      @media(max-width:760px){.motion-ready .motion-photo,.motion-ready .motion-photo.motion-from-left{clip-path:inset(0 0 12%);transform:translateY(28px) scale(1.025)}}
    `;
    document.head.append(style);

    const photos = [...document.querySelectorAll('main img:not(.brand-logo):not(.footer-lockup):not(.leaflet-tile)')];
    photos.forEach((photo, index) => {
      photo.classList.add('motion-photo', index % 2 ? 'motion-from-left' : 'motion-from-right');
      photo.style.setProperty('--motion-delay', `${(index % 3) * 75}ms`);
    });

    const panels = [...document.querySelectorAll('main :is(.property-img,.portrait,.lifecycle-detail-image)')];
    panels.forEach((panel, index) => {
      panel.classList.add('motion-panel');
      panel.style.setProperty('--motion-x', index % 2 ? '-34px' : '34px');
      panel.style.setProperty('--motion-delay', `${(index % 3) * 70}ms`);
    });

    const cards = [...document.querySelectorAll('main :is(.process-card,.plan-card,.change-step,.service):not(.reveal)')];
    cards.forEach((card, index) => {
      card.classList.add('motion-card');
      card.style.setProperty('--motion-delay', `${(index % 4) * 70}ms`);
    });

    const targets = [...photos, ...panels, ...cards];
    body.classList.add('motion-ready');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('motion-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((target) => observer.observe(target));
  };

  initScrollMotion();
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let frame = 0;
  let idleTimer = 0;
  let pointerX = window.innerWidth * 0.82;
  let pointerY = window.innerHeight * 0.14;
  let glideX = window.innerWidth * 0.38;
  let glideY = window.innerHeight * 0.28;
  let litElement = null;

  const paint = () => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const targetX = window.innerWidth * 0.14 + pointerX * 0.62;
    const targetY = window.innerHeight * 0.1 + pointerY * 0.55;
    glideX += (targetX - glideX) * 0.075;
    glideY += (targetY - glideY) * 0.075;
    body.style.setProperty('--glide-x', `${glideX}px`);
    body.style.setProperty('--glide-y', `${glideY}px`);
    body.style.setProperty('--glide2-x', `${centerX + (glideX - centerX) * 0.5}px`);
    body.style.setProperty('--glide2-y', `${centerY + (glideY - centerY) * 0.5}px`);
    body.style.setProperty('--flare-x', `${centerX + (centerX - glideX) * 0.78}px`);
    body.style.setProperty('--flare-y', `${centerY + (centerY - glideY) * 0.78}px`);
    if (Math.abs(targetX - glideX) > 0.35 || Math.abs(targetY - glideY) > 0.35) {
      frame = requestAnimationFrame(paint);
    } else {
      frame = 0;
    }
  };

  const updateLitElement = (event) => {
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const candidate = target?.closest('img, .property-img, .portrait, .hero#start');
    const isLogo = candidate?.matches('.brand-logo, .footer-lockup, .leaflet-tile');
    const nextElement = isLogo ? null : candidate;
    if (nextElement === litElement) return;
    litElement?.classList.remove('sunlit-image', 'sunlit-surface');
    litElement = nextElement;
    if (!litElement) return;
    litElement.classList.add(litElement.tagName === 'IMG' ? 'sunlit-image' : 'sunlit-surface');
  };

  window.addEventListener('pointermove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    body.style.setProperty('--ambient-opacity', '.46');
    body.style.setProperty('--trail-opacity', '.13');
    body.classList.add('ambient-active');
    updateLitElement(event);
    if (!frame) frame = requestAnimationFrame(paint);
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      body.style.setProperty('--ambient-opacity', '.24');
      body.style.setProperty('--trail-opacity', '.015');
      body.classList.remove('ambient-active');
    }, 190);
  }, { passive: true });

  document.documentElement.addEventListener('mouseleave', () => {
    body.style.setProperty('--ambient-opacity', '.22');
    body.style.setProperty('--trail-opacity', '0');
    body.classList.remove('ambient-active');
    litElement?.classList.remove('sunlit-image', 'sunlit-surface');
    litElement = null;
  });
})();
