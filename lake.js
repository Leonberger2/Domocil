(()=>{
 const hero=document.querySelector('#start');
 if(!hero)return;
 const architecture=document.body.classList.contains('homepage-architecture');
 const files=['hero-domocil-lake-v6','assets/fassade','assets/kueche-ridgeback','domocil-villa-exterior-concept','assets/balkonbogen','assets/treppe','assets/innenhof'];
 const frames=document.createElement('div'), title=document.createElement('h1'), button=document.createElement('button');
 frames.className='frames';
 frames.setAttribute('aria-hidden','true');
 title.className='lake-title';
 title.innerHTML='Immobilien begehrenswert machen.<br><span>Domocil entwickelt, betreibt, verwaltet ...</span><br><em>wie unsere eigenen Domizile.</em><br><span>Digital gedacht, vom Mensch betreut.</span>';
 button.className='pause';
 if(architecture)hero.append(frames,button);else hero.append(frames,title,button);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const slides=files.map(file=>{
   const el=document.createElement('div');
   el.style.backgroundImage='url("'+file+'.png")';
   frames.append(el);
   return el;
 });
 let paused=false;
 function setup(){
   frames.getAnimations({subtree:true}).forEach(a=>a.cancel());
   slides.forEach((el,i)=>{
     el.style.opacity=i?0:1;
     if(reduced.matches)return;
     const pose=t=> 'scale('+(1+.12*(i%2?1-t:t))+')';
     el.animate([{opacity:0,transform:pose(0)},{offset:5/70,opacity:1,transform:pose(1/3)},{offset:10/70,opacity:1,transform:pose(2/3)},{offset:15/70,opacity:0,transform:pose(1)},{opacity:0,transform:pose(1)}],{duration:70000,delay:i*10000-5000,iterations:Infinity});
   });
   sync();
 }
 function sync(){
   button.textContent=paused?'▶':'Ⅱ';
   button.setAttribute('aria-label',paused?'Bildwechsel starten':'Bildwechsel pausieren');
   frames.getAnimations({subtree:true}).forEach(a=>paused||document.hidden?a.pause():a.play());
 }
 button.onclick=()=>{paused=!paused;hero.classList.toggle('is-paused',paused);sync()};
 reduced.addEventListener('change',setup);
 document.addEventListener('visibilitychange',sync);
 setup();
})();
