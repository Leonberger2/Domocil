(() => {
 'use strict';
 if(!document.querySelector('script[src^="site-architecture.js"]')){
  const load=()=>{const script=document.createElement('script');script.src='site-architecture.js';document.head.append(script)};
  if(window.DOMOCIL_FAQS)load();else{const data=document.createElement('script');data.src='architecture-faq-data.js';data.onload=load;document.head.append(data)}
 }
 const header=document.querySelector('body > header'),logo=header?.querySelector('img');
 if(!logo)return;
 document.body.classList.add('domocil-brand-system','domocil-centered-brand');header.classList.add('nav','domocil-brand-header');
 logo.classList.add('brand-logo');logo.src='domocil-red.svg?v=20261210';logo.removeAttribute('srcset');logo.alt='DOMOCIL Property Services';
 const home=logo.closest('a');if(home){home.classList.add('brand-home');home.href='index.html';home.setAttribute('aria-label','DOMOCIL Startseite')}
 if(!document.querySelector('link[href^="site-navigation.css"]')){const link=document.createElement('link');link.rel='stylesheet';link.href='site-navigation.css?v=20261210';document.head.append(link)}
 if(!document.querySelector('.site-menu-toggle')){const script=document.createElement('script');script.src='site-navigation.js?v=20261210';document.head.append(script)}

 const seasonPages=['index.html','immobilien.html','verwalten.html','mydomocil.html'];
 if(seasonPages.includes(location.pathname.split('/').pop()||'index.html')&&!document.querySelector('script[src^="saison-config.js"]')){
  const style=document.createElement('link');style.rel='stylesheet';style.href='saison.css';document.head.append(style);
  const load=(src,next)=>{const script=document.createElement('script');script.src=src;if(next)script.onload=next;document.head.append(script)};
  load('saison-config.js',()=>load('saison-core.js',()=>load('saison.js')));
 }
 const current=location.pathname.split('/').pop()||'index.html';
 const addNav=(side,items)=>{const nav=document.createElement('nav');nav.className='brand-nav brand-nav-'+side;nav.setAttribute('aria-label',side==='left'?'Leistungsbereiche':'Unternehmen und Kontakt');if(side==='left')nav.hidden=true;for(const [title,href] of items){const a=document.createElement('a');a.textContent=title;a.href=href;if(href===current)a.setAttribute('aria-current','page');if(title==='Kontakt')a.className='brand-contact';nav.append(a)}header.append(nav)};
 addNav('left',[['Immobilien','immobilien.html'],['Verwaltung','verwalten.html'],['Betreuung','mydomocil.html']]);
 addNav('right',[['Über uns','ueber-uns.html'],['Ratgeber','ratgeber.html'],['Kontakt','index.html#kontakt']]);
 document.dispatchEvent(new Event('domocil:navigation-ready'));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const curtain=document.createElement('div');curtain.className='brand-page-transition';curtain.setAttribute('aria-hidden','true');curtain.innerHTML='<img src="domocil-red.svg?v=20261210" alt="">';document.body.append(curtain);
 let navigating=false,revealTimer;
 const clear=()=>{clearTimeout(revealTimer);curtain.classList.remove('is-covering');navigating=false;try{sessionStorage.removeItem('domocil-page-transition')}catch{}};
 const reveal=()=>{clearTimeout(revealTimer);revealTimer=setTimeout(clear,reduced.matches?0:220)};
 try{const pending=JSON.parse(sessionStorage.getItem('domocil-page-transition')||'null');sessionStorage.removeItem('domocil-page-transition');if(performance.getEntriesByType('navigation')[0]?.type==='navigate'&&pending&&Date.now()-pending.time<6000&&pending.path===location.pathname){curtain.classList.add('is-covering');reveal()}}catch{}
 // Preserve native new-tab, download and external-link behaviour.
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.hasAttribute('download')||link.target&&link.target!=='_self')return;
  const target=new URL(link.href,location.href),sameOrigin=target.origin===location.origin&&target.protocol===location.protocol;
  if(!sameOrigin||!['http:','https:','file:'].includes(target.protocol)||!(/\.html$/i.test(target.pathname)||target.pathname.endsWith('/')))return;
  if(target.href===location.href&&!target.hash||reduced.matches)return;
  event.preventDefault();if(navigating)return;navigating=true;curtain.classList.add('is-covering');revealTimer=setTimeout(clear,1800);
  setTimeout(()=>{
   if(target.pathname===location.pathname&&target.search===location.search){location.assign(target.href);reveal();return}
   try{sessionStorage.setItem('domocil-page-transition',JSON.stringify({time:Date.now(),path:target.pathname}))}catch{}
   location.assign(target.href);
  },460);
 });
 addEventListener('pageshow',event=>{if(event.persisted)clear()});
 addEventListener('pagehide',()=>{curtain.classList.remove('is-covering');navigating=false;clearTimeout(revealTimer)});
 let frame=0;const media=[];
 const update=()=>{frame=0;header.classList.toggle('brand-scrolled',scrollY>45);for(const {hero,layer} of media){const r=hero.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)layer.style.setProperty('--brand-parallax',reduced.matches?'0px':Math.max(-24,Math.min(24,-r.top*.065))+'px')}};
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
 reduced.addEventListener('change',()=>{if(reduced.matches)clear();schedule()});
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{for(const entry of entries)entry.target.classList.toggle('brand-motion-visible',entry.isIntersecting)}):null;
 const installMotion=()=>{for(const hero of document.querySelectorAll('.domocil-unified-hero')){const existing=hero.querySelector('.brand-hero-backdrop'),image=getComputedStyle(hero).backgroundImage;if(existing){existing.style.backgroundImage=image;continue}if(!image||image==='none')continue;const layer=document.createElement('div');layer.className='brand-hero-backdrop';layer.setAttribute('aria-hidden','true');layer.style.backgroundImage=image;hero.prepend(layer);hero.classList.add('brand-motion-hero');media.push({hero,layer});if(observer)observer.observe(hero);else hero.classList.add('brand-motion-visible')}schedule()};
 document.addEventListener('domocil:layout-ready',installMotion);document.addEventListener('domocil:story-ready',installMotion);
 document.addEventListener('visibilitychange',()=>document.body.classList.toggle('brand-motion-paused',document.hidden));
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('load',installMotion,{once:true});installMotion();
})();
