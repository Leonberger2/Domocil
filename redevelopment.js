(()=>{
 const targets=[...document.querySelectorAll('[data-redevelopment]')];if(!targets.length)return;
 const css=document.createElement('link');css.rel='stylesheet';css.href='redevelopment.css';document.head.append(css);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 targets.forEach(root=>{
  root.classList.add('redevelopment');
  root.innerHTML='<div class="redevelopment-heading"><p>DOMOCIL · Vom Bestand zum Potenzial</p><h2>Ein vertrauter Ort.<br>Eine neue Perspektive.</h2><p>Das Original bleibt der Ausgangspunkt. Entdecken Sie die illustrative Entwicklung des markierten Hauses zu einem modernen Mehrfamilienhaus.</p></div><div class="redevelopment-stage"><img class="redevelopment-original" src="assets/redevelopment/bestand.png" alt="Unverändertes Bestandsfoto des markierten Hauses mit See, Hafen und Kirche"><img class="redevelopment-layer redevelopment-shell" src="assets/redevelopment/rohbau.png" alt="" aria-hidden="true"><img class="redevelopment-layer redevelopment-finished" src="assets/redevelopment/mehrfamilienhaus.png" alt="" aria-hidden="true"><span class="redevelopment-badge">Original · Bestand</span></div><div class="redevelopment-controls"><button type="button" class="redevelopment-play" disabled>Visualisierung laden …</button><label>Entwicklung erkunden<input type="range" min="0" max="100" value="0" step="0.1" aria-label="Fortschritt der Konzeptvisualisierung"></label><div class="redevelopment-steps"><button type="button" data-stage="0">01 · Bestand</button><button type="button" data-stage="50">02 · Rohbaukonzept</button><button type="button" data-stage="100">03 · Mehrfamilienhaus</button></div></div><p class="redevelopment-note">Illustrative Konzeptstudie mit Zeitrafferwirkung. Keine Dokumentation eines tatsächlichen Bauablaufs und keine Aussage zur baurechtlichen Umsetzbarkeit.</p>';
  const shell=root.querySelector('.redevelopment-shell'),finished=root.querySelector('.redevelopment-finished'),range=root.querySelector('input'),play=root.querySelector('.redevelopment-play'),badge=root.querySelector('.redevelopment-badge');
  let progress=0,running=false,frame=0,start=0;
  const smooth=x=>{const p=Math.max(0,Math.min(1,x));return p*p*(3-2*p)};
  const render=value=>{
   progress=Math.max(0,Math.min(100,value));range.value=progress;
   shell.style.opacity=smooth((progress-8)/34);
   finished.style.opacity=smooth((progress-54)/38);
   const index=progress<20?0:progress<75?1:2;
   badge.textContent=['Original · Bestand','Konzept · Rohbau','Konzept · Mehrfamilienhaus'][index];
   range.setAttribute('aria-valuetext',`${Math.round(progress)} Prozent · ${badge.textContent}`);
   root.querySelectorAll('[data-stage]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  };
  const pause=()=>{running=false;cancelAnimationFrame(frame);play.textContent=progress>=100?'Erneut abspielen':'Zeitraffer abspielen';play.setAttribute('aria-pressed','false')};
  const tick=now=>{if(!running)return;render((now-start)/120);if(progress>=100){pause();return}frame=requestAnimationFrame(tick)};
  play.addEventListener('click',()=>{if(running){pause();return}if(progress>=100)render(0);running=true;play.textContent='Pause';play.setAttribute('aria-pressed','true');start=performance.now()-progress*120;frame=requestAnimationFrame(tick)});
  range.addEventListener('input',()=>{pause();render(Number(range.value))});
  root.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>{pause();render(Number(b.dataset.stage))}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  let autoStarted=false;
  const ready=Promise.all([...root.querySelectorAll('img')].map(img=>img.decode()));
  ready.then(()=>{play.disabled=false;pause();if(!reduced.matches){new IntersectionObserver((entries,observer)=>{if(entries.some(e=>e.isIntersecting)&&!autoStarted&&progress===0){autoStarted=true;play.click();observer.disconnect()}},{threshold:.55}).observe(root.querySelector('.redevelopment-stage'))}}).catch(()=>{play.textContent='Bild konnte nicht geladen werden';});
  reduced.addEventListener('change',()=>{if(reduced.matches)pause()});render(0);
 });
})();
