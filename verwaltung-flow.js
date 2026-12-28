(() => {
 'use strict';
 const cards=document.querySelectorAll('.management-card');
 // Touch devices reveal the description when a card reaches the viewport centre.
 if('IntersectionObserver' in window){
  const touch=matchMedia('(hover: none)');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-in-view',touch.matches&&entry.isIntersecting)),{rootMargin:'-25% 0px -25% 0px',threshold:.15});
  cards.forEach(card=>observer.observe(card));
  touch.addEventListener('change',()=>cards.forEach(card=>card.classList.remove('is-in-view')));
 }
 const button=document.querySelector('#verwaltung-about-toggle');
 const panel=document.querySelector('#verwaltung-why');
 if(!button||!panel)return;
 button.addEventListener('click',()=>{
  const open=button.getAttribute('aria-expanded')!=='true';
  button.setAttribute('aria-expanded',String(open));panel.hidden=!open;
  if(open)panel.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 });
})();
