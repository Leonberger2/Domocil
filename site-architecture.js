(() => {
 'use strict';
 if(window.DOMOCILArchitectureStarted)return;
 window.DOMOCILArchitectureStarted=true;document.body.classList.add('architecture-system');document.documentElement.classList.add('architecture-document');
 document.documentElement.id='domocil-design-system';document.body.classList.add('domocil-typography');if(!document.querySelector('link[href^="site-typography.css"]')){const link=document.createElement('link');link.rel='stylesheet';link.href='site-typography.css';document.head.append(link)}
 if(!document.querySelector('link[href^="site-architecture.css"]')){const link=document.createElement('link');link.rel='stylesheet';link.href='site-architecture.css';document.head.append(link)}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),page=(location.pathname.split('/').pop()||'index.html');
 const kind=page==='index.html'?'home':/^(verwalten|weg-verwaltung|mietverwaltung|sondereigentumsverwaltung)\./.test(page)?'management':/mydomocil|betreuung|concierge/.test(page)?'care':'marketing';
 const roots=new Map();let frame=0,scanTimer=0,faqIndex=0;
 const blocked='.expose-fullbleed,.expose-floor-study,[data-no-reading],.verwaltung-hero,.domocil-unified-hero,.architecture-hero,header,footer,form,button:not(.faq-question),.weg-calculator,.project-calculator,.valuation-form,.demo-dashboard,#demo-dashboard,.floor-plan,.premium-plan,.signature-map,.service-orbit,.eyebrow,.domocil-unified-eyebrow,.section-kicker,.home-orbit-links,.home-orbit-motion';
 const clamp=value=>Math.max(0,Math.min(1,value));
 function background(element){for(let node=element;node;node=node.parentElement){const color=getComputedStyle(node).backgroundColor.match(/[\d.]+/g)?.map(Number);if(color&&(color[3]??1)>.6)return color.slice(0,3)}return [33,29,25]}
 const light=element=>{const c=background(element);return c[0]*.2126+c[1]*.7152+c[2]*.0722>145};
 function decorate(root){
  if(root.closest(blocked)||root.parentElement?.closest('.architecture-reading'))return;
  const cached=roots.get(root);if(cached&&cached.units.every(n=>n.isConnected&&root.contains(n)))return;
  root.classList.add('architecture-reading');
  const legacy='.domocil-flow-char,.domocil-copy-char,.vision-char,.final-flow-word';
  let units=[...root.querySelectorAll(legacy)].filter(n=>!n.querySelector(legacy));
  root.querySelectorAll(legacy).forEach(n=>{n.style.setProperty('opacity','1','important');n.style.setProperty('color','inherit','important')});
  if(!units.length){
   const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),texts=[];let node;
   while((node=walker.nextNode())){const control=node.parentElement.closest('a,button,input,textarea,select,script,style,svg,.architecture-reading-unit');if(node.nodeValue.trim()&&(!control||!root.contains(control)))texts.push(node)}
   for(const text of texts){const fragment=document.createDocumentFragment();for(const part of text.nodeValue.split(/(\s+)/)){if(!part.trim()){fragment.append(document.createTextNode(part));continue}const word=document.createElement('span');word.className='architecture-reading-unit';word.textContent=part;units.push(word);fragment.append(word)}text.replaceWith(fragment)}
  }
  for(const unit of units){unit.classList.add('architecture-reading-unit');unit.style.setProperty('color','var(--architecture-reading-ink)','important');unit.style.setProperty('-webkit-text-fill-color','currentColor','important');unit.style.setProperty('opacity','1','important')}
  if(units.length)roots.set(root,{units});
 }
 function faq(){
  const entries=window.DOMOCIL_FAQS?.[kind];if(!entries)return;
  for(const section of document.querySelectorAll('main .faq,main .faq-section,main .detail-faq')){
   if(section.dataset.architectureFaq==='ready')continue;
   section.dataset.architectureFaq='ready';section.dataset.architectureOwned='';section.classList.add('architecture-faq-section');section.style.setProperty('--surface-ink','#211d19','important');
   const wrap=document.createElement('div');wrap.className='wrap';const head=document.createElement('div');head.className='architecture-faq-head faq-head';head.innerHTML='<div><p class="eyebrow">Gut zu wissen</p><h2>Häufig gestellte Fragen.</h2></div><p>Klare Antworten zu unseren Leistungen und Ihrer persönlichen Begleitung.</p>';
   const list=document.createElement('div');list.className='faq-list';
   entries.forEach(([topic,question,answer],index)=>{
    const item=document.createElement('details');item.className='architecture-faq-item faq-item';
    const summary=document.createElement('summary');summary.className='faq-question';summary.setAttribute('aria-expanded','false');
    const number=document.createElement('span');number.className='faq-number';number.textContent=String(index+1).padStart(2,'0');
    const title=document.createElement('span');title.className='faq-question-text';const label=document.createElement('small');label.className='faq-topic';label.textContent=topic;const text=document.createElement('span');text.className='architecture-faq-title';text.textContent=question;title.append(label,text);
    const icon=document.createElement('span');icon.className='faq-icon';icon.setAttribute('aria-hidden','true');summary.append(number,title,icon);
    const content=document.createElement('div');content.className='architecture-faq-answer faq-answer';content.id='architecture-faq-answer-'+(++faqIndex);content.setAttribute('aria-hidden','true');summary.setAttribute('aria-controls',content.id);const p=document.createElement('p');p.textContent=answer;content.append(p);item.append(summary,content);list.append(item);
    item.addEventListener('toggle',()=>{summary.setAttribute('aria-expanded',String(item.open));content.setAttribute('aria-hidden',String(!item.open));if(item.open)for(const other of list.children)if(other!==item)other.open=false;schedule()});
   });wrap.append(head,list);section.replaceChildren(wrap);
  }
 }
 function faqFades(){
  for(const section of document.querySelectorAll('.architecture-faq-section')){
   for(const direction of ['before','after']){
    const before=direction==='before';let adjacent=before?section.previousElementSibling:section.nextElementSibling;
    if(!adjacent)continue;
    let fade=adjacent.matches('.verwaltung-fade,.home-fade,.legacy-fade,.soft-story-transition,.architecture-faq-transition')?adjacent:null;
    const surface=fade?(before?fade.previousElementSibling:fade.nextElementSibling):adjacent;if(!surface)continue;
    if(!fade){fade=document.createElement('div');fade.className='architecture-faq-transition';fade.setAttribute('aria-hidden','true');if(before)section.before(fade);else section.after(fade)}
    fade.dataset.architectureOwned='';const neighbor='rgb('+background(surface).join(',')+')',gradient=before?'linear-gradient('+neighbor+', #f6f4f2)':'linear-gradient(#f6f4f2, '+neighbor+')';fade.style.setProperty('background',gradient,'important');
   }
  }
 }
 function heroes(){
  for(const hero of document.querySelectorAll('main>.verwaltung-hero,main>.domocil-unified-hero,main>.architecture-hero,main>section.hero,main>.ww-hero,main>.offers-intro')){
   hero.classList.add('architecture-hero');
   const copy=hero.querySelector('.hero-message,.domocil-unified-image-layout,.hero-copy,.ww-wrap')||(hero.matches('.offers-intro')?hero.querySelector('.wrap'):null);
   if(copy&&!copy.querySelector('.architecture-hero-copy')){const inner=document.createElement('div');inner.className='architecture-hero-copy';while(copy.firstChild)inner.append(copy.firstChild);copy.append(inner)}
   if(!hero.querySelector('.architecture-hero-shade')){const shade=document.createElement('div');shade.className='architecture-hero-shade';shade.setAttribute('aria-hidden','true');hero.append(shade)}
  }
 }
 function typography(){
  for(const section of document.querySelectorAll('main section')){
   if(section.closest('form,.weg-calculator,.project-calculator,.floor-plan,.premium-plan,.expose-floor-study,.service-orbit,.demo-dashboard,dialog,.modal,.lightbox'))continue;
   if(section.matches('.architecture-hero,.verwaltung-hero,.domocil-unified-hero,.hero,.ww-hero,.offers-intro,.marketing-previous,.verwaltung-reserved,.expose-fullbleed,.expose-location'))continue;
   if(section.parentElement?.matches('main,.marketing-legacy,.legacy-weg-content,.legal-content')||section.querySelector(':scope>.wrap'))section.classList.add('type-section');
  }
  for(const hero of document.querySelectorAll('main>.architecture-hero,main>.verwaltung-hero,main>.domocil-unified-hero')){
   if(hero.hasAttribute('data-chapter'))continue;
   for(const p of hero.querySelectorAll('.hero-message p,.hero-copy p,.hero-content p,.home-hero-caption,.domocil-unified-hero-tagline,.ww-wrap>p,.offers-intro .wrap>p'))if(!p.matches('[class*="eyebrow"],.expose-edition,.season-eyebrow'))p.classList.add('type-hero-subline');
  }
  document.querySelectorAll('.legal-hero>p:not(.legal-eyebrow)').forEach(p=>p.classList.add('type-hero-subline'));
 }
 function compactFeatures(){
  const features=[...document.querySelectorAll('main>.legacy-feature')];if(!features.length)return;
  const section=document.createElement('section');section.className='architecture-feature-gallery flow-dark';section.dataset.architectureOwned='';section.setAttribute('aria-label','DOMOCIL Leistungen im Alltag');const grid=document.createElement('div');grid.className='wrap architecture-tile-grid';features[0].before(section);section.append(grid);
  features.forEach((feature,index)=>{if(index&&feature.previousElementSibling?.matches('.verwaltung-fade'))feature.previousElementSibling.remove();feature.classList.add('architecture-image-tile');const wrap=feature.querySelector('.wrap'),figure=feature.querySelector('figure');if(wrap&&figure)wrap.prepend(figure);grid.append(feature)});
 }
 function backLink(){
  let button=document.querySelector('.site-back-button');
  if(!button){button=document.createElement('button');button.type='button';button.className='site-back-button';button.setAttribute('aria-label','Zur vorherigen Seite zurückkehren');button.addEventListener('click',()=>{let same=false;try{const ref=new URL(document.referrer);same=ref.origin===location.origin&&(ref.protocol!=='file:'||ref.pathname.split('/').slice(0,-1).join('/')===location.pathname.split('/').slice(0,-1).join('/'))}catch{}if(same&&history.length>1)history.back();else if(page==='index.html')scrollTo({top:0,behavior:reduced.matches?'auto':'smooth'});else location.href=/betreuung|mydomocil|concierge/.test(page)?'mydomocil.html':/verwaltung/.test(page)?'verwalten.html':/impressum|datenschutz/.test(page)?'index.html':'immobilien.html'});document.body.append(button)}
  if(!button.classList.contains('architecture-back-link')){button.classList.add('architecture-back-link');button.innerHTML='<span aria-hidden="true">←</span><span>Eine Seite zurück</span>'}
 }
 let guide;
 function guideSetup(){if(guide?.isConnected)return;guide=document.querySelector('.administration-scroll-guide');if(!guide&&document.querySelector('main .architecture-hero')){guide=document.createElementNS('http://www.w3.org/2000/svg','svg');guide.classList.add('administration-scroll-guide');guide.setAttribute('aria-hidden','true');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('fill','none');guide.append(path);document.body.append(guide)}if(guide)guide.dataset.architectureGuide='true'}
 function updateGuide(){
  if(!guide)return;const path=guide.querySelector('path');if(!path)return;
  const scroller=document.scrollingElement||document.documentElement,range=Math.max(0,scroller.scrollHeight-innerHeight),progress=range?clamp(scroller.scrollTop/range):0,x=innerWidth<=600?8:16;
  guide.setAttribute('viewBox','0 0 '+innerWidth+' '+innerHeight);path.setAttribute('d',`M ${x} 0 L ${x} ${innerHeight}`);
  // The line reaches the bottom only at the actual end of the document, in either scroll direction.
  path.style.strokeDasharray=String(innerHeight);path.style.strokeDashoffset=String(innerHeight*(1-progress));guide.style.opacity=progress>0?'1':'0';guide.dataset.scrollProgress=String(progress);
 }
 function update(){
  frame=0;
  for(const [root,data] of roots){if(!root.isConnected){roots.delete(root);continue}const rect=root.getBoundingClientRect();if(!rect.height||rect.bottom< -40||rect.top>innerHeight+60)continue;const pale=light(root),from=pale?[151,144,138]:[123,115,108],to=pale?[33,29,25]:[246,244,242],progress=reduced.matches?1:clamp((innerHeight*.9-rect.top)/(rect.height+innerHeight*.4));data.units.forEach((unit,index)=>{const amount=reduced.matches?1:clamp((progress-index/Math.max(1,data.units.length-1)*.7)*4+.18);unit.style.setProperty('--architecture-reading-ink','rgb('+from.map((v,c)=>Math.round(v+(to[c]-v)*amount)).join(',')+')')})}
  updateGuide();
  const button=document.querySelector('.architecture-back-link');if(button){const elements=document.elementsFromPoint(28,Math.max(0,innerHeight-35));const below=elements.find(n=>!n.closest('.site-back-button,.administration-scroll-guide'));button.style.setProperty('--architecture-back-ink',below&&light(below)?'#211d19':'#f6f4f2')}
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 function scan(){scanTimer=0;heroes();typography();compactFeatures();faq();faqFades();backLink();guideSetup();for(const root of document.querySelectorAll('main h2,main h3,main p,main li,main .architecture-faq-title'))decorate(root);schedule();document.body.dataset.architectureReady='true'}
 const requestScan=()=>{clearTimeout(scanTimer);scanTimer=setTimeout(scan,70)};
 new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.matches('svg,path'))))requestScan()}).observe(document.body,{childList:true,subtree:true});
 document.addEventListener('click',event=>{const link=event.target.closest('a[href]');if(!link||event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||link.hasAttribute('download')||link.matches('[data-tariff-link],[data-calculator-link],[data-valuation-link]'))return;let url;try{url=new URL(link.href,location.href)}catch{return}if(url.pathname!==location.pathname||url.search!==location.search||!url.hash)return;let target;try{target=document.getElementById(decodeURIComponent(url.hash.slice(1)))}catch{}if(!target)return;event.preventDefault();event.stopPropagation();if(link.closest('.site-menu-overlay')&&document.body.classList.contains('site-menu-open'))document.querySelector('.site-menu-toggle')?.click();link.closest('.nav-group')?.dispatchEvent(new Event('dismiss-nav'));for(let n=target;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;target.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});schedule()},true);
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);document.addEventListener('toggle',schedule,true);document.addEventListener('click',schedule);document.addEventListener('domocil:layout-ready',requestScan);document.addEventListener('domocil:surfaces-updated',schedule);reduced.addEventListener('change',schedule);addEventListener('load',requestScan,{once:true});document.fonts?.ready.then(schedule);if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(schedule);observer.observe(document.body);observer.observe(document.documentElement)}scan();
})();
