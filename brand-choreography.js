(()=>{
  const init=()=>{
    const css=document.createElement('link');css.rel='stylesheet';css.href='brand-choreography.css';document.head.append(css);
    const page=location.pathname.split('/').pop()||'index.html';
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const cards=[...document.querySelectorAll('.signature-launch,.signature-detail-card')].map(card=>{
      const stamp=card.querySelector('.gold-stamp');if(!stamp||document.body.classList.contains('marketing-editorial'))return null;
      card.classList.add('signature-brand-motion');card.prepend(stamp);return{card,stamp};
    }).filter(Boolean);
    document.querySelectorAll('.verwaltung-photo,.care-feature figure').forEach(figure=>{
      figure.classList.add('gold-product-panel');
      const mark=document.createElement('img');mark.className='panel-watermark';mark.src='domocil-red.svg?v=20261026-feathers';mark.alt='';mark.setAttribute('aria-hidden','true');figure.append(mark);
    });
    document.querySelectorAll('a').forEach(a=>{
      const href=a.getAttribute('href')||'';
      if(href==='objekt-villa-am-see.html')a.href='villa-expose-signature.html';
      else if(href==='immobilien.html#angebote'||href==='#angebote'||a.textContent.trim()==='Aktuelle Angebote')a.href='immobilien-angebote.html';
    });
    
    const ease=p=>p*p*(3-2*p);let frame=0;
    const update=()=>{
      frame=0;
      cards.forEach(({card,stamp})=>{
        const r=card.getBoundingClientRect(),p=reduced.matches?1:ease(Math.max(0,Math.min(1,(innerHeight*.72-r.top)/(innerHeight*.5))));
        const start=Math.min(r.width*.6,470),end=Math.min(r.width*.32,260),w=start+(end-start)*p;
        stamp.style.width=`${w}px`;stamp.style.left=`${(r.width-w)/2*(1-p)+(r.width-w-32)*p}px`;
        stamp.style.top=`${70*(1-p)+30*p}px`;
      });
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',schedule);update();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
