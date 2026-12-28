(() => {
 'use strict';
 for(const details of document.querySelectorAll('details.weg-deep-dive')){
  const content=details.querySelector('.legacy-weg-content');if(!content)continue;
  const parentTone=details.closest('.flow-dark,.flow-light')?.classList.contains('flow-dark')?'dark':'light';
  let previous=parentTone;
  const sections=[...content.children].filter(node=>node.tagName==='SECTION');
  sections.forEach((section,index)=>{
   const tone=index%2?(parentTone==='light'?'dark':'light'):parentTone;
   section.classList.add('legacy-weg-section','detail-section');section.classList.toggle('flow-light',tone==='light');section.classList.toggle('flow-dark',tone==='dark');
   if(previous!==tone){const fade=document.createElement('div');fade.className='verwaltung-fade fade-'+previous+'-to-'+tone;fade.setAttribute('aria-hidden','true');section.before(fade)}previous=tone;
  });
  if(previous!==parentTone){const fade=document.createElement('div');fade.className='verwaltung-fade fade-'+previous+'-to-'+parentTone;fade.setAttribute('aria-hidden','true');content.append(fade)}
  for(const link of content.querySelectorAll('a[href^="#"]'))link.addEventListener('click',event=>{
   if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const target=document.getElementById(link.getAttribute('href').slice(1));if(!target||!content.contains(target))return;
   event.preventDefault();event.stopPropagation();
   for(let parent=target.parentElement;parent&&parent!==content;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
   target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
 }
})();
