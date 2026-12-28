(() => {
 'use strict';
 const hero=document.querySelector('#start'),lifecycle=document.querySelector('#lebenszyklus'),intro=document.querySelector('.domocil-unified-intro');
 if(!hero||!lifecycle||!intro)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const heroTitle=hero.querySelector('.domocil-unified-image-title');
 if(heroTitle){
  heroTitle.classList.remove('domocil-scroll-hero-title');heroTitle.classList.add('home-hero-title');heroTitle.removeAttribute('aria-label');
  heroTitle.replaceChildren(...["Wir werden älter, mit uns unsere Immobilien.","Domocil begleitet uns in allen Lebensphasen."].map(text=>{const line=document.createElement('span');line.textContent=text;return line}));
  const kicker=document.createElement('p');kicker.className='home-hero-eyebrow';kicker.textContent='DOMOCIL PROPERTY SERVICES';heroTitle.before(kicker);
  const caption=document.createElement('p');caption.className='home-hero-caption';caption.textContent='Zwischenmenschlich neu gedacht.';heroTitle.after(caption);
 }
 hero.classList.add('domocil-hero-copy-visible');
 lifecycle.className='lifecycle home-orbit';lifecycle.dataset.marketingGradient='';
 const links=[['Vermarktung','immobilien.html',-90],['Aufwertung','signature-value-up.html',-42],['Entwicklung','entwickeln.html',42],['Betreuung','mydomocil.html',138],['Verwaltung','verwalten.html',222],['Beratung','index.html?anliegen=beratung#kontakt',90]];
 lifecycle.innerHTML=`<div class="wrap"><div class="home-orbit-stage"><svg class="home-orbit-lines" viewBox="0 0 800 800" preserveAspectRatio="none" aria-hidden="true"><circle cx="400" cy="400" r="328" class="home-orbit-ring"/><circle cx="400" cy="400" r="270" class="home-orbit-inner"/><g class="home-orbit-signal"><path d="M 602 141 A 328 328 0 0 1 728 400"/></g></svg><div class="home-orbit-center"><p class="home-orbit-kicker">Immobilien</p><h2><span>DOMOCIL übernimmt</span><span>den Betrieb.</span></h2><p class="home-orbit-system">Das neue Immobilien-Betriebssystem in allen Lebensphasen.</p><p class="home-orbit-promise">Verbunden zu einem Premium Service für begehrenswerte Immobilien &amp; Eigentümer.</p><strong class="home-orbit-digital">DIGITAL.</strong></div><nav class="home-orbit-links" aria-label="DOMOCIL Lebenszyklus">${links.map(([name,href,angle])=>`<a href="${href}" data-orbit-angle="${angle}" style="--node-x:${50+43*Math.cos(angle*Math.PI/180)}%;--node-y:${50+43*Math.sin(angle*Math.PI/180)}%">${name}</a>`).join('')}</nav></div><button class="home-orbit-motion" type="button" aria-pressed="false">Animation pausieren</button></div>`;
 const content=window.DOMOCIL_HOME_CONTENT;
 const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 if(!content)return;
 intro.id='fundament';intro.className='home-foundation home-flow-dark';intro.dataset.architectureOwned='';intro.dataset.noReading='';
 intro.innerHTML='<span id="ueber-uns" aria-hidden="true"></span><div class="wrap home-foundation-grid"><div><h2>'+content.foundation.title.map(line=>'<span>'+escape(line)+'</span>').join('')+'</h2></div><div class="architecture-copy-block">'+content.foundation.paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('')+'<a class="architecture-link" href="'+content.foundation.href+'">'+escape(content.foundation.link)+'</a></div></div>';
 const worlds=document.createElement('section');worlds.id='drei-welten';worlds.className='home-worlds home-flow-light';worlds.dataset.architectureOwned='';
 worlds.innerHTML='<div class="wrap"><div class="home-worlds-heading"><p class="eyebrow">'+escape(content.worlds.eyebrow)+'</p><h2>'+escape(content.worlds.title)+'</h2></div><div class="home-worlds-grid">'+content.worlds.items.map((item,i)=>'<article class="architecture-pillar"><p class="eyebrow">'+String(i+1).padStart(2,'0')+' · '+escape(item.label)+'</p><h3>'+escape(item.title)+'</h3><p>'+escape(item.text)+'</p><a class="architecture-link" href="'+item.href+'">'+escape(item.link)+'</a></article>').join('')+'</div></div>';
 hero.after(intro);intro.after(worlds);worlds.after(lifecycle);
 const surfaces=[[intro,'dark'],[worlds,'light'],[lifecycle,'dark'],[document.querySelector('.numbers'),'light'],[document.querySelector('#team'),'dark'],[document.querySelector('#faq'),'light'],[document.querySelector('#kontakt'),'dark']];
 let previous='dark';
 for(const [section,tone] of surfaces){
  if(!section)continue;section.classList.add('home-flow-'+tone);section.dataset.marketingGradient='';
  if(previous!==tone){const fade=document.createElement('div');fade.className='home-fade home-fade-'+previous+'-to-'+tone;fade.setAttribute('aria-hidden','true');section.before(fade)}previous=tone;
 }
 if(location.hash==='#domocil-hintergrund')location.replace('ueber-uns.html#domocil-hintergrund');
 const footer=document.querySelector('body>footer');footer?.classList.add('home-flow-dark');
 const faqEyebrow=document.querySelector('#faq .eyebrow');if(faqEyebrow)faqEyebrow.textContent='Gut zu wissen';
 document.querySelectorAll('.team-card .team-photo').forEach(img=>{
  const fallback=()=>{if(img.hidden)return;img.hidden=true;const card=img.closest('.team-card'),name=card.querySelector('h3')?.textContent.trim()||'DOMOCIL';const initials=name==='Name folgt'?'D':name.split(/\s+/).slice(0,2).map(part=>part[0]).join('');const placeholder=document.createElement('div');placeholder.className='team-photo-placeholder';placeholder.setAttribute('role','img');placeholder.setAttribute('aria-label','DOMOCIL · '+name);const monogram=document.createElement('span');monogram.textContent=initials;const label=document.createElement('small');label.textContent='DOMOCIL';placeholder.append(monogram,label);img.after(placeholder)};
  if(img.complete&&!img.naturalWidth)fallback();else img.addEventListener('error',fallback,{once:true});
 });
 // A rotating signal reveals each text link on approach; focus always reveals a link immediately.
 const signal=lifecycle.querySelector('.home-orbit-signal'),nodes=[...lifecycle.querySelectorAll('[data-orbit-angle]')],motion=lifecycle.querySelector('.home-orbit-motion');
 const counterSignal=signal.cloneNode(true);counterSignal.classList.add('home-orbit-signal-counter');counterSignal.querySelector('path').setAttribute('d','M 566 187 A 270 270 0 0 1 670 400');signal.after(counterSignal);
 let frame=0,visible=false,paused=false,angle=-90,lastTime=0;
 const paint=()=>{
  signal.setAttribute('transform','rotate('+angle+' 400 400)');
  const counterAngle=120-angle;counterSignal.setAttribute('transform','rotate('+counterAngle+' 400 400) scale(1 -1) translate(0 -800)');
  const distance=(a,b)=>Math.abs(((a-b+540)%360+360)%360-180);
  nodes.forEach(node=>{const gap=Math.min(distance(Number(node.dataset.orbitAngle),angle),distance(Number(node.dataset.orbitAngle),counterAngle));if(gap<46||reduced.matches)node.classList.add('is-revealed');node.classList.toggle('is-lit',gap<25&&!reduced.matches)});
 };
 const tick=time=>{frame=0;if(!visible||paused||reduced.matches||document.hidden){lastTime=0;return}if(lastTime)angle=(angle+(time-lastTime)*360/18000)%360;lastTime=time;paint();frame=requestAnimationFrame(tick)};
 const sync=()=>{cancelAnimationFrame(frame);frame=0;lastTime=0;motion.hidden=reduced.matches;if(reduced.matches)nodes.forEach(n=>n.classList.add('is-revealed'));paint();if(visible&&!paused&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick)};
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.08}).observe(lifecycle);
 motion.addEventListener('click',()=>{paused=!paused;motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Animation fortsetzen':'Animation pausieren';if(paused)nodes.forEach(n=>n.classList.add('is-revealed'));sync()});
 nodes.forEach(node=>node.addEventListener('focus',()=>node.classList.add('is-revealed')));
 reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);paint();
 // Continue the logo's architectural guide down the outer margin, clear of the text.
 const guide=document.createElementNS('http://www.w3.org/2000/svg','svg');guide.classList.add('administration-scroll-guide');guide.setAttribute('aria-hidden','true');
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('fill','none');guide.append(path);document.body.append(guide);
 let guideFrame=0;
 const drawGuide=()=>{guideFrame=0;if(guide.dataset.architectureGuide==='true')return;const logo=document.querySelector('header .brand-logo'),target=intro.querySelector('h2');if(!logo||!target)return;const box=logo.getBoundingClientRect(),to=target.getBoundingClientRect(),x=box.left+box.width/2,y=box.bottom+8,endX=Math.max(8,to.left-22),endY=Math.min(innerHeight+90,Math.max(y+1,to.top-24)),progress=Math.min(1,Math.max(0,(scrollY-12)/(hero.offsetHeight*.5)));guide.setAttribute('viewBox','0 0 '+innerWidth+' '+innerHeight);guide.style.opacity=String(progress?Math.min(1,Math.max(0,(to.top+20)/160)):0);path.setAttribute('d',`M ${x} ${y} C ${x} ${y+44}, ${endX} ${y+30}, ${endX} ${y+125} L ${endX} ${endY}`);const length=path.getTotalLength();path.style.strokeDasharray=String(length);path.style.strokeDashoffset=String(length*(1-(reduced.matches?1:progress)))};
 const scheduleGuide=()=>{if(!guideFrame)guideFrame=requestAnimationFrame(drawGuide)};
 addEventListener('scroll',scheduleGuide,{passive:true});addEventListener('resize',scheduleGuide);addEventListener('load',scheduleGuide,{once:true});scheduleGuide();
})();
