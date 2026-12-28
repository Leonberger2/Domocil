(()=>{
  if(!document.querySelector('link[href="domocil-refinement.css"]')){
    const refinement=document.createElement('link');refinement.rel='stylesheet';refinement.href='domocil-refinement.css';document.head.append(refinement);
  }
  const header=document.querySelector('body > header.nav');
  if(!header||document.querySelector('.site-menu-toggle'))return;
  const groups=[
    {title:'Immobilien Vermarktung',items:[['Übersicht','immobilien.html'],['Immobilienverkauf','immobilienverkauf.html'],['DOMOCIL Signature','signature-value-up.html'],['Diskrete Vermarktung','diskrete-vermarktung.html'],['Vermietung','vermieten.html'],['Immobilienbewertung','bewertung.html'],['Exposé-Erstellung','expose-erstellung.html'],['Ratgeber','ratgeber.html'],['Aktuelle Angebote','immobilien-angebote.html']]},
    {title:'Immobilien Verwaltung',items:[['Übersicht','verwalten.html'],['WEG-Verwaltung','weg-verwaltung.html'],['Mietverwaltung','mietverwaltung.html'],['Sondereigentumsverwaltung','sondereigentumsverwaltung.html'],['Objektservice','concierge-services.html'],['Verwalterwechsel','verwalten.html#verwalterwechsel']]},
    {title:'Immobilien Betreuung',items:[['Übersicht','mydomocil.html'],['Smart Building, Haussicherheit & Schutz','immobilienbetreuung-details.html#haussicherheit'],['Energie & Werterhalt','immobilienbetreuung-details.html#energie-werterhalt'],['Zweitwohnsitze & Ferienimmobilien','immobilienbetreuung-details.html#zweitwohnsitze'],['Begleitung im Alltag','immobilienbetreuung-details.html#alltag-lebensphasen'],['DOMOCIL Concierge','mydomocil.html#domocil-concierge'],['Leistungsbausteine','immobilienbetreuung-details.html']]},
    {title:'Über uns',items:[['Übersicht','ueber-uns.html'],['Das Team','index.html#team'],['Der Lebenszyklus','index.html#lebenszyklus'],['Ratgeber','ratgeber.html'],['Kontakt','index.html#kontakt']]}
  ];
  // Reuse the full menu's destinations, including each overview.
  const attachSubmenus=()=>{
    header.querySelectorAll('.brand-nav-left > a').forEach((link,i)=>{
      const group=groups[i], wrap=document.createElement('div'), panel=document.createElement('div');
      wrap.className='nav-group';
      panel.className='nav-options';
      panel.id='nav-options-'+i;
      link.replaceWith(wrap);
      const toggle=document.createElement('button');
      toggle.type='button';
      toggle.className='nav-expand';
      toggle.setAttribute('aria-label',link.textContent+' – Untermenü');
      toggle.setAttribute('aria-controls',panel.id);
      wrap.append(link,toggle,panel);
      for(const [name,url] of group.items){
        const item=document.createElement('a');
        item.style.setProperty('--sub-index',panel.childElementCount);item.href=url;item.textContent=name;panel.append(item);
      }
      let pinned=false;
      const show=open=>{
        if(!open)pinned=false;
        panel.hidden=!open;
        toggle.setAttribute('aria-expanded',String(open));
      };
      show(false);
      wrap.addEventListener('pointerenter',e=>{
        if(e.pointerType!=='mouse')return;
        header.querySelectorAll('.nav-group').forEach(other=>{if(other!==wrap)other.dispatchEvent(new Event('dismiss-nav'))});
        show(true);
      });
      wrap.addEventListener('dismiss-nav',()=>show(false));
      wrap.addEventListener('pointerleave',()=>{if(!wrap.contains(document.activeElement))show(false)});
      wrap.addEventListener('focusout',e=>{if(!wrap.contains(e.relatedTarget))show(false)});
      toggle.addEventListener('click',()=>{pinned=!pinned;show(pinned)});
      document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))show(false)});
      document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){if(wrap.contains(document.activeElement))toggle.focus();show(false)}});
    });
  };
  if(header.querySelector('.brand-nav-left'))attachSubmenus();
  else document.addEventListener('domocil:navigation-ready',attachSubmenus,{once:true});
  const button=document.createElement('button');
  button.className='site-menu-toggle';button.type='button';button.setAttribute('aria-label','Menü öffnen');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','site-menu');button.innerHTML='<span class="site-menu-lines" aria-hidden="true"></span>';
  header.append(button);
  const overlay=document.createElement('div');
  overlay.className='site-menu-overlay';overlay.id='site-menu';overlay.setAttribute('aria-hidden','true');
  overlay.innerHTML=`<div class="site-menu-inner"><div class="site-menu-list">${groups.map((group,index)=>`<section class="menu-category" style="--menu-index:${index}"><a class="menu-category-head" href="${group.items[0][1]}">${group.title}</a><nav class="menu-subnav" aria-label="${group.title}"><div class="menu-subnav-inner">${group.items.slice(1).map((item,itemIndex)=>`<a href="${item[1]}" style="--sub-index:${itemIndex}">${item[0]}</a>`).join('')}</div></nav></section>`).join('')}</div></div>`;
  document.body.append(overlay);
  const legal=document.createElement('nav');legal.className='site-menu-legal';legal.setAttribute('aria-label','Rechtliches');legal.innerHTML='<a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a>';overlay.querySelector('.site-menu-inner').append(legal);
  const currentPage=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  const topLevelPages=new Set(['index.html','immobilien.html','verwalten.html','mydomocil.html']);
  if(!topLevelPages.has(currentPage)&&!document.querySelector('.site-back-button')){
    const administrationPages=new Set(['weg-verwaltung.html','mietverwaltung.html','sondereigentumsverwaltung.html']);
    const propertyPages=new Set(['signature-value-up.html','immobilien-angebote.html','immobilienverkauf.html','bewertung.html','diskrete-vermarktung.html','expose-erstellung.html','vermieten.html','ratgeber.html','finden.html','objekt-villa-am-see.html','entwickeln.html','modernisieren.html']);
    const fallback=administrationPages.has(currentPage)?'verwalten.html':propertyPages.has(currentPage)?'immobilien.html':currentPage==='immobilienbetreuung-details.html'?'mydomocil.html':'index.html';
    const backButton=document.createElement('button');
    backButton.className='site-back-button';backButton.type='button';backButton.textContent='Eine Seite zurück';backButton.setAttribute('aria-label','Zur vorherigen Seite zurückkehren');
    backButton.addEventListener('click',()=>{
      let sameSite=false;
      if(document.referrer){try{const referrer=new URL(document.referrer);sameSite=referrer.protocol==='file:'?referrer.pathname.split('/').slice(0,-1).join('/')===location.pathname.split('/').slice(0,-1).join('/'):referrer.origin===location.origin}catch(error){sameSite=false}}
      if(sameSite&&history.length>1)history.back();else location.href=fallback;
    });
    document.body.append(backButton);
  }
  const closeMenu=()=>{overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Menü öffnen');document.body.classList.remove('site-menu-open')};
  const openMenu=()=>{overlay.classList.add('is-open');overlay.setAttribute('aria-hidden','false');button.setAttribute('aria-expanded','true');button.setAttribute('aria-label','Menü schließen');document.body.classList.add('site-menu-open');setTimeout(()=>overlay.querySelector('.menu-category-head')?.focus(),420)};
  button.addEventListener('click',()=>overlay.classList.contains('is-open')?closeMenu():openMenu());
  overlay.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  overlay.addEventListener('click',event=>{if(event.target===overlay)closeMenu()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&overlay.classList.contains('is-open')){closeMenu();button.focus()}});
})();
