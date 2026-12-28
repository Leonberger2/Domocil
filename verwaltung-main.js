(() => {
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 for(const link of document.querySelectorAll('[data-tariff-link],[data-calculator-link]')){
  link.addEventListener('click',event=>{
   if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   // Tariff selection runs first; keep same-page navigation out of the global page curtain.
   event.preventDefault();event.stopPropagation();
   document.querySelector('#weg-preisrechner')?.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
  });
 }
 const guide=document.querySelector('.administration-scroll-guide'),path=guide?.querySelector('path');
 const hero=document.querySelector('.verwaltung-hero'),intro=document.querySelector('#verwaltung h2');
 if(!guide||!path||!hero||!intro)return;
 let frame=0;
 function draw(){
  frame=0;
  if(guide.dataset.architectureGuide==='true')return;
  const logo=document.querySelector('header .brand-home .brand-logo')||document.querySelector('header .brand-logo');
  if(!logo)return;
  const logoBox=logo.getBoundingClientRect(),target=intro.getBoundingClientRect();
  const startX=logoBox.left+logoBox.width/2,startY=logoBox.bottom+8;
  const progress=Math.min(1,Math.max(0,(scrollY-12)/(hero.offsetHeight*.5)));
  const fade=Math.min(1,Math.max(0,(target.top+20)/160));
  guide.setAttribute('viewBox','0 0 '+innerWidth+' '+innerHeight);
  guide.style.opacity=String(progress>0?fade:0);
  const endY=Math.min(innerHeight+90,Math.max(startY+1,target.top-24));
  const endX=Math.max(8,target.left-22);
  // Turn into the left margin above the slogan, so the guide never crosses its lettering.
  path.setAttribute('d','M '+startX+' '+startY+' C '+startX+' '+(startY+44)+', '+endX+' '+(startY+30)+', '+endX+' '+(startY+125)+' L '+endX+' '+endY);
  const length=path.getTotalLength();path.style.strokeDasharray=String(length);path.style.strokeDashoffset=String(length*(1-(reduced.matches?1:progress)));
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw)};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('load',schedule,{once:true});reduced.addEventListener('change',schedule);schedule();
})();
