(()=>{
  const init=()=>{
    const hero=document.querySelector('.domocil-unified-hero');
    if(!hero)return;
    const style=document.createElement('link');style.rel='stylesheet';style.href='site-final-layout.css';document.head.append(style);
    document.body.classList.add('final-layout');
    const motionScript=document.createElement('script');motionScript.src='brand-choreography.js?v=20261026-marketing';document.head.append(motionScript);
    const brandStyle=document.createElement('link');brandStyle.rel='stylesheet';brandStyle.href='gold-stamp.css?v=20261026';document.head.append(brandStyle);
    if(location.pathname.endsWith('signature-value-up.html')){
      document.body.classList.add('signature-editorial');
      document.querySelectorAll('.before-after,.internal-trades,.economics').forEach(section=>section.remove());
      const details=document.createElement('section');details.className='signature-detail-card wrap';
      details.innerHTML='<p class="eyebrow">Das Signature-Verkaufskonzept</p><h2>DOMOCIL Signature</h2><p>Erst aufwerten. Dann vermarkten.</p><p>Für Immobilien mit ungenutztem Potenzial.</p><ul><li>Alle Leistungen der professionellen Immobilienvermarktung</li><li>Potenzialanalyse vor Beginn der Vermarktung</li><li>Individueller Maßnahmen-, Budget- und Zeitplan</li><li>Koordination ausgewählter regionaler Handwerksbetriebe</li><li>Einbindung von Energieberatung und weiteren Fachpartnern</li><li>Termin-, Kosten- und Qualitätskontrolle</li><li>Fotodokumentation der freigegebenen Maßnahmen</li><li>Grundreinigung, Inszenierung und verkaufsfertige Präsentation</li></ul>';
      document.querySelector('.domocil-unified-intro').after(details);
    }
    const addStamp=target=>{
      if(!target||target.querySelector('.gold-stamp'))return;
      const stamp=document.createElement('div');stamp.className='gold-stamp';
      stamp.innerHTML='<img src="domocil-red.svg?v=20261026-feathers" alt="DOMOCIL Property Services">';target.prepend(stamp);
    };
    document.querySelectorAll('.signature-launch-copy,.signature-detail-card').forEach(addStamp);
    if(location.pathname.endsWith('objekt-villa-am-see.html')){
      document.body.classList.add('property-compact-entry');
      addStamp(document.querySelector('.domocil-unified-intro-grid>div'));
    }
    document.querySelectorAll('a[href*="villa-expose-basic.html"],a[href*="villa-expose-signature.html"]').forEach(a=>{
      a.href=a.getAttribute('href').replace('villa-expose-basic.html','villa-expose-signature.html');
      a.textContent=a.textContent.replace(/(?:Premium|Basic)([- ]Exposé)?/gi,'Signature$1');
    });
    const candidates=document.querySelectorAll('main h2,main h3,.domocil-unified-copy p,.vision-story p,.care-reading p,.verwaltung-reading p,.package li,.package-description,.signature-launch p,.weg-promise p,.service p,.administration-copy p,.intro-copy p,.intro-text p,.care-feature p,.verwaltung-feature p,.management-card p,.signature-detail-card li');
    const blocks=[];
    candidates.forEach(root=>{
      if(root.closest('.architecture-reading'))return;
      if(root.closest('[data-no-reading],.home-foundation,.home-orbit,.marketing-flow,.marketing-editorial-title,.verwaltung-reading,.verwaltung-main-title,.domocil-unified-source,button,.signature-map,.floor-plan,[aria-hidden="true"],.door,.package,.signature-launch,.signature-detail-card,.team,.team-card,.signature-editorial .services'))return;
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];
      while(walker.nextNode())if(walker.currentNode.nodeValue.trim())nodes.push(walker.currentNode);
      const words=[];
      nodes.forEach(node=>{
        const fragment=document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(part=>{
          if(!part.trim()){fragment.append(document.createTextNode(part));return}
          const span=document.createElement('span');span.className='final-flow-word';span.textContent=part;words.push(span);fragment.append(span);
        });node.replaceWith(fragment);
      });
      if(words.length){root.classList.add('final-flow');blocks.push({root,words})}
    });
    const photos=[...document.querySelectorAll('.care-feature figure,.verwaltung-photo,.service-doors .door,.management-card')];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    const update=()=>{
      frame=0;
      blocks.forEach(({root,words})=>{
        if(root.closest('.architecture-reading'))return;
        if(root.closest('[hidden]'))return;
        const rect=root.getBoundingClientRect();
        if(rect.bottom< -100||rect.top>innerHeight+100)return;
        const progress=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.84-rect.top)/(rect.height+innerHeight*.18)));
        words.forEach((word,i)=>{
          const light=Math.max(0,Math.min(1,(progress-i/Math.max(1,words.length-1))*5+.12));
          word.style.setProperty('--final-tone',`rgb(${[128,111,98].map((v,k)=>Math.round(v+([247,235,220][k]-v)*light)).join(',')})`);
        });
      });
      photos.forEach(photo=>{
        const rect=photo.getBoundingClientRect();
        const progress=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight*.75)));
        photo.style.setProperty('--photo-reveal',String(progress));
      });
      hero.style.setProperty('--hero-drift',reduced.matches?'0px':`${Math.min(36,scrollY*.07)}px`);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
    document.addEventListener('click',schedule);reduced.addEventListener('change',schedule);update();
    document.dispatchEvent(new Event('domocil:layout-ready'));
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
