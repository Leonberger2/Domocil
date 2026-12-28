(() => {
 'use strict';
 const main=document.querySelector('main');if(!main)return;
 const sections=[...main.children].filter(n=>n.tagName==='SECTION'&&!n.classList.contains('verwaltung-hero'));
 let previous='dark';
 sections.forEach((section,index)=>{
  const tone=index%2?'light':'dark';section.classList.add('marketing-section');section.classList.toggle('flow-light',tone==='light');section.classList.toggle('flow-dark',tone==='dark');
  if(previous!==tone){const fade=document.createElement('div');fade.className='verwaltung-fade fade-'+previous+'-to-'+tone;fade.setAttribute('aria-hidden','true');section.before(fade)}previous=tone;
 });
 const footer=document.querySelector('body>footer');footer?.classList.add('flow-'+previous);
 const logo=footer?.querySelector('img');if(logo)logo.src='domocil-red.svg';
 const announcement=main.querySelector('.marketing-announcement');if(announcement)announcement.innerHTML='<span class="marketing-line">Immobilien begehrenswert machen.</span><span class="marketing-line">Das neue DOMOCIL Signature.</span>';
 const fallbackPhotos=['hero-domocil-v5-no-island.png','assets/kueche-ridgeback.png','weg-verwaltung-hero.png','assets/verwaltung/hausverwaltung-hero.png','assets/fassade.png','assets/balkonbogen.png','hero-domocil-lake-v6.png','assets/verwaltung/altbau.png','assets/kueche-ridgeback.png','objektservice-ferienimmobilien.png'];
 main.querySelectorAll('img[src^="http"]').forEach((img,index)=>{
  const fallback=()=>{img.src=fallbackPhotos[index%fallbackPhotos.length]};
  if(img.complete&&!img.naturalWidth)fallback();else img.addEventListener('error',fallback,{once:true});
 });
})();
