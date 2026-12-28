(() => {
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('[data-valuation-link]').forEach(link=>link.addEventListener('click',event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();event.stopPropagation();
  document.querySelector('#wertermittlung')?.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
 }));
 const guide=document.querySelector('.administration-scroll-guide'),path=guide?.querySelector('path');
 const hero=document.querySelector('.verwaltung-hero'),intro=document.querySelector('[data-architecture-intro] h2,#marketing-strategie h2');
 if(!guide||!path||!hero||!intro)return;
 let frame=0;
 function draw(){
  frame=0;
  if(guide.dataset.architectureGuide==='true')return;
  const logo=document.querySelector('header .brand-home .brand-logo')||document.querySelector('header .brand-logo');if(!logo)return;
  const box=logo.getBoundingClientRect(),target=intro.getBoundingClientRect();
  const x=box.left+box.width/2,y=box.bottom+8;
  const progress=Math.min(1,Math.max(0,(scrollY-12)/(hero.offsetHeight*.5)));
  guide.setAttribute('viewBox','0 0 '+innerWidth+' '+innerHeight);
  guide.style.opacity=String(progress>0?Math.min(1,Math.max(0,(target.top+20)/160)):0);
  const endY=Math.min(innerHeight+90,Math.max(y+1,target.top-24)),endX=Math.max(8,target.left-22);
  path.setAttribute('d','M '+x+' '+y+' C '+x+' '+(y+44)+', '+endX+' '+(y+30)+', '+endX+' '+(y+125)+' L '+endX+' '+endY);
  const length=path.getTotalLength();path.style.strokeDasharray=String(length);path.style.strokeDashoffset=String(length*(1-(reduced.matches?1:progress)));
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw)};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('load',schedule,{once:true});reduced.addEventListener('change',schedule);schedule();
})();
