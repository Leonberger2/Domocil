(() => {
  'use strict';
  const page = location.pathname.split('/').pop();
  const supported = ['verwalten.html','weg-verwaltung.html','mietverwaltung.html','sondereigentumsverwaltung.html','concierge-services.html','signature-value-up.html','mydomocil.html'];
  if (!supported.includes(page)) return;
  const init = () => {
    const main = document.querySelector('main');
    const hero = main?.querySelector('.domocil-unified-hero');
    const intro = main?.querySelector('.domocil-unified-intro');
    if (!hero || !intro || !document.body.classList.contains('final-layout') || document.body.classList.contains('soft-color-story')) return;
    document.body.classList.add('soft-color-story');
    document.querySelector('.verwaltung-previous-hero')?.remove();
    if (page === 'mydomocil.html') {
      hero.style.setProperty('background-image','url("assets/betreuung/immobilienbetreuung-hero.png")','important');
      const title = intro.querySelector('h2');
      title.classList.add('soft-care-title');
      title.innerHTML = '<span>Immobilienbetreuung.</span><span>Sorglos betreut.</span><span>Auch in Ihrer Abwesenheit.</span>';
      intro.querySelector('.domocil-unified-eyebrow')?.remove();
      intro.querySelector('.domocil-unified-copy')?.classList.add('soft-reading-copy');
    }
    const toneFor = element => {
      if (element === intro || element.matches('.care-about')) return 'orange';
      if (page === 'signature-value-up.html') return element.matches('.signature-detail-card,.signature-journey,.signature-system,.signature-process-section,.network,.value-plan,.control,.final-cta') ? 'orange' : 'dark';
      if (page === 'mydomocil.html') return element.matches('.care-services,.care-new-models,.care-intake,.betreuung-bisher') || element.closest('.betreuung-bisher') ? 'orange' : 'dark';
      if (page === 'concierge-services.html') return element.matches('.promise,.why,.signature,.final-cta') ? 'orange' : 'dark';
      if (page === 'verwalten.html') return element.matches('.memberships,.final-cta,.changeover-section') ? 'orange' : 'dark';
      return element.matches('.weg-promises,.editorial,.consultation,.final-cta') ? 'orange' : 'dark';
    };
    const gradient = (from,to) => {
      const blend = document.createElement('div');
      blend.className = `soft-story-transition${from === 'dark' ? ' marketing-dark-to-orange' : ''}`;
      blend.dataset.marketingGradient = '';
      blend.dataset.from = from;
      blend.dataset.to = to;
      blend.setAttribute('aria-hidden','true');
      return blend;
    };
    // Flatten only the colour sequence; the existing content nodes and listeners stay in place.
    const zones = [];
    const collect = parent => {
      [...parent.children].forEach(element => {
        if (element.matches('canvas,.domocil-unified-hero,script,link,[data-marketing-gradient]')) return;
        if (element.matches('.betreuung-inhalte,.verwaltung-reserved')) {
          element.classList.add('soft-story-container');
          collect(element);
        } else if (!element.matches('[hidden]') && getComputedStyle(element).display !== 'none') {
          element.dataset.storyTone = toneFor(element);
          element.classList.add('soft-story-surface');
          zones.push(element);
        } else if (element.matches('.care-about')) {
          element.dataset.storyTone = 'orange';
          element.classList.add('soft-story-surface');
        }
      });
    };
    main.querySelectorAll('.verwaltung-transition').forEach(element=>element.remove());
    collect(main);
    let previousTone = 'orange';
    zones.forEach(zone => {
      const tone = zone.dataset.storyTone;
      if (tone !== previousTone) zone.before(gradient(previousTone,tone));
      previousTone = tone;
    });
    const footer = document.querySelector('body > footer');
    if (footer) footer.dataset.storyTone = previousTone;
    document.dispatchEvent(new Event('domocil:story-ready'));
  };
  document.addEventListener('domocil:layout-ready',init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
  addEventListener('load',init,{once:true});
})();
