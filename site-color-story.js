(() => {
  'use strict';
  // Keep the separate analysis tools' data colours and tables intact.
  document.body.classList.add('domocil-color-story');
  const dark='#211d19', light='#f6f4f2', charcoal='#3a3535';
  document.body.style.setProperty('--surface-ink', light);
  const paint=(el,pale)=>{
    if(el.closest('.architecture-faq-section,[data-architecture-owned]'))return;
    el.style.setProperty('--surface-ink',pale?charcoal:light);
    el.style.setProperty('background-color',pale?light:dark,'important');
    el.style.setProperty('background-image','none','important');
  };
  const colors = value => value.match(/[\d.]+/g)?.map(Number) || [0, 0, 0, 0];
  const signaturePreview = location.pathname.endsWith('/signature-value-up.html');
  const signaturePalette = () => {
    if (!signaturePreview) return;
    document.body.classList.add('signature-orange-preview');
    const setSurface = (element, orange) => {
      element.classList.toggle('theme-surface-orange', orange);
      element.classList.toggle('theme-surface-dark', !orange);
      paint(element,orange);
    };
    // An editorial sequence, deliberately without a repeating alternation.
    const orangeSections = '.domocil-unified-intro,.signature-journey,.signature-system,.signature-process-section,.network,.value-plan,.control,.final-cta';
    document.querySelectorAll('main > section:not(.domocil-unified-hero)').forEach(section => {
      const orange = section.matches(orangeSections);
      setSurface(section, orange);
      section.querySelectorAll('.theme-surface-dark,.theme-surface-orange').forEach(panel => setSurface(panel, orange));
      // A few dark insets interrupt the larger orange fields.
      if (orange) section.querySelectorAll('.signature-system-card:nth-child(3),.project-summary').forEach(panel => setSurface(panel, false));
    });
  };
  const marketingPalette = () => {
    if (!document.body.classList.contains('marketing-editorial')) return;
    const set = (element, orange) => {
      element.classList.toggle('theme-surface-orange', orange);
      element.classList.toggle('theme-surface-dark', !orange);
      paint(element,orange);
    };
    document.querySelectorAll('main > .marketing-orange,main > .marketing-dark').forEach(zone => {
      const orange = zone.classList.contains('marketing-orange');
      set(zone,orange);
      zone.querySelectorAll('.theme-surface-dark,.theme-surface-orange').forEach(panel => set(panel,orange));
    });
    const footer = document.querySelector('body > footer');
    if (footer) {set(footer,true);footer.querySelectorAll('.theme-surface-dark,.theme-surface-orange').forEach(panel=>set(panel,true));}
  };
  const managementPalette = () => {
    if (!document.body.classList.contains('verwaltung-story-page')) return;
    document.querySelectorAll('main > :not(.domocil-unified-hero):not([data-marketing-gradient]):not(.verwaltung-reserved),body > footer').forEach(zone => {
      const orange=zone.classList.contains('verwaltung-orange');
      [zone,...zone.querySelectorAll('.theme-surface-dark,.theme-surface-orange')].forEach(panel=>{
        panel.classList.toggle('theme-surface-orange',orange);panel.classList.toggle('theme-surface-dark',!orange);
        paint(panel,orange);
      });
    });
  };
  const continuityPalette = () => {
    if (!document.body.classList.contains('soft-color-story')) return;
    document.querySelectorAll('[data-story-tone]').forEach(zone=>{
      const orange=zone.dataset.storyTone==='orange';
      [zone,...zone.querySelectorAll('.theme-surface-dark,.theme-surface-orange')].forEach(panel=>{
        if(panel.closest('[data-marketing-gradient]'))return;
        panel.classList.toggle('theme-surface-orange',orange);panel.classList.toggle('theme-surface-dark',!orange);
        paint(panel,orange);
      });
    });
    document.querySelectorAll('.soft-story-container').forEach(container=>{
      container.style.setProperty('background','transparent','important');
      container.classList.remove('theme-surface-orange','theme-surface-dark');
    });
  };
  const apply = () => {
    // The rebuilt homepage owns its dark / ivory surfaces and semantic red accents.
    if(document.body.classList.contains('homepage-architecture'))return;
    const accents = new Set(document.querySelectorAll('main .final-cta, main .consultation, main .changeover-disclosure, .reason-card:nth-child(5n+2), .topic-link:nth-child(5n+2), .service-card:nth-child(5n+2), .decision:nth-child(4n+2)'));
    document.querySelectorAll('main, main *, body > footer').forEach(element => {
      if (element.matches('canvas,svg,svg *,img,picture,video,iframe,input,select,textarea') || element.closest('[data-marketing-gradient],.domocil-unified-hero,.leaflet-container,.floor-plan,.signature-map,.verwaltung-reserved,.domocil-unified-source')) return;
      if (element.classList.contains('theme-surface-dark') || element.classList.contains('theme-surface-orange')) return;
      const style = getComputedStyle(element);
      if (style.display === 'none' || style.backgroundClip === 'text' || style.backgroundImage.includes('url(')) return;
      let rgb = colors(style.backgroundColor);
      if ((rgb[3] ?? 1) < .65 && style.backgroundImage !== 'none') {
        const stops = (style.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(colors);
        rgb = stops.find(stop => (stop[3] ?? 1) >= .65) || rgb;
      }
      if ((rgb[3] ?? 1) < .65 && !accents.has(element)) return;
      // Preserve actual graphics and semantic status colours; restyle neutral and warm surfaces.
      if (rgb[2] > rgb[0] + 35 || rgb[1] > rgb[0] + 30) return;
      const orange = accents.has(element) || (rgb[0] > 135 && rgb[0] > rgb[2] * 1.5 && rgb[1] > 65);
      element.classList.add(orange ? 'theme-surface-orange' : 'theme-surface-dark');
      paint(element,orange);
    });
    signaturePalette();
    marketingPalette();
    managementPalette();
    continuityPalette();
    // The existing transition pages start on the deep tone and fade into ivory.
    if(document.body.matches('.marketing-editorial,.soft-color-story,.verwaltung-story-page,.signature-orange-preview')){
      document.querySelectorAll('.theme-surface-orange,.theme-surface-dark').forEach(el=>paint(el,el.classList.contains('theme-surface-dark')));
    }
    const managementIntro=document.getElementById('hv-intro');
    if(managementIntro)paint(managementIntro,false);
    const home=document.body.id==='lake';
    let index=0;
    document.querySelectorAll('main > section:not(.domocil-unified-hero)').forEach(section=>{
      if(!section.offsetHeight || section.matches('[data-story-tone],.soft-story-container,.marketing-orange,.marketing-dark,[data-marketing-gradient],.soft-story-transition,.verwaltung-transition,.verwaltung-reserved,.betreuung-inhalte') || signaturePreview)return;
      if(home || section.matches('.theme-surface-orange,.theme-surface-dark'))paint(section,index++%2===1);
    });
    document.querySelectorAll('body>footer,.domocil-orbit-link,.service-card,.topic-link,.decision,.care-modules details,.service-grid>.service,.site-menu-overlay').forEach(el=>paint(el,false));
    document.querySelectorAll('main .eyebrow,main .section-kicker').forEach(el=>{
      el.style.setProperty('--surface-ink',getComputedStyle(el.parentElement).getPropertyValue('--surface-ink').trim()===light?'#d29949':'#905e25');
    });
    // Every text fragment inherits the ink of its nearest painted surface.
    // This also covers nested cards, animated words, buttons and footer links.
    document.querySelectorAll('main,main *,body > footer,body > footer *,.site-menu-overlay *,.site-back-button').forEach(element => {
      if(element.closest('.architecture-reading'))return;
      if (element.matches('canvas,svg,svg *,img,picture,video,iframe') || element.closest('.marketing-read-word,.verwaltung-reading span,body.soft-color-story .care-reading span,.leaflet-container,.floor-plan,.signature-map')) return;
      element.style.setProperty('color', 'var(--surface-ink, #f6f4f2)', 'important');
      element.style.setProperty('-webkit-text-fill-color', 'currentColor', 'important');
    });
    document.dispatchEvent(new Event('domocil:surfaces-updated'));
  };
  let timer;
  const schedule = () => { clearTimeout(timer); timer = setTimeout(apply, 80); };
  apply();
  document.addEventListener('domocil:story-ready',apply);
  window.addEventListener('load', apply, {once:true});
  document.addEventListener('load', event => {if (event.target.matches?.('link[rel="stylesheet"]')) schedule();}, true);
  new MutationObserver(records => {
    if (records.some(record => [...record.addedNodes].some(node => node.nodeType === 1 && !node.matches('canvas')))) schedule();
  }).observe(document.documentElement, {childList:true,subtree:true});
})();
