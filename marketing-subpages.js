(() => {
 'use strict';
 const details=document.querySelector('.marketing-deep-dive'),content=details?.querySelector('.marketing-legacy');if(!details||!content)return;
 content.querySelectorAll('img[src^="http"]').forEach(img=>{
  if(/ansprechpartner|mitarbeiter|team|portrait/i.test(img.alt))return;
  const fallback=()=>{img.src=/wohn|innen|raum/i.test(img.alt)?'assets/kueche-ridgeback.png':'assets/fassade.png'};
  if(img.complete&&!img.naturalWidth)fallback();else img.addEventListener('error',fallback,{once:true});
 });
 let previous='dark';
 [...content.children].filter(n=>n.tagName==='SECTION').forEach((section,index)=>{
  const tone=index%2?'light':'dark';section.classList.add('legacy-'+tone);
  if(tone!==previous){const fade=document.createElement('div');fade.className='legacy-fade legacy-fade-'+previous+'-to-'+tone;fade.setAttribute('aria-hidden','true');section.before(fade)}previous=tone;
 });
 if(previous!=='dark'){const fade=document.createElement('div');fade.className='legacy-fade legacy-fade-light-to-dark';fade.setAttribute('aria-hidden','true');content.append(fade)}
 const targetFor=hash=>{let target;try{target=document.getElementById(decodeURIComponent(hash.slice(1)))}catch{return null}if(!target)return null;if(target===details||details.contains(target)){for(let parent=target;parent;parent=parent.parentElement){if(parent.tagName==='DETAILS')parent.open=true;if(parent===details)break}}return target};
 document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{if(event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;const target=targetFor(link.hash);if(!target)return;event.preventDefault();event.stopPropagation();target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}));
 const initial=targetFor(location.hash);if(initial&&(initial===details||details.contains(initial)))requestAnimationFrame(()=>initial.scrollIntoView());
 addEventListener('hashchange',()=>targetFor(location.hash));
})();
