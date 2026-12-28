(() => {
 'use strict';
 const details=document.querySelector('.signature-process-details');
 const revealTarget=hash=>{
  let target;try{target=document.getElementById(decodeURIComponent(hash.slice(1)))}catch{return null}
  if(target&&details?.contains(target))details.open=true;
  return target;
 };
 const redAccents=()=>{
  document.querySelectorAll('[data-net-plus]').forEach(node=>node.style.setProperty('--surface-ink','#ed3436','important'));
  const node=document.querySelector('.signature-journey .process-step:first-child .journey-node');
  if(node){node.style.setProperty('background-color','#c82b30','important');node.style.setProperty('--surface-ink','#fff','important')}
 };
 // The existing colour system repaints on late font/image loads; preserve these semantic accents.
 document.addEventListener('domocil:surfaces-updated',redAccents);redAccents();
 document.querySelectorAll('.journey-link').forEach(link=>link.addEventListener('click',event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const target=revealTarget(link.hash);if(!target)return;
  event.preventDefault();event.stopPropagation();
  target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }));
 addEventListener('hashchange',()=>revealTarget(location.hash));
 const initial=revealTarget(location.hash);if(initial&&details?.contains(initial))requestAnimationFrame(()=>initial.scrollIntoView());
})();
