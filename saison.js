(() => {
 'use strict';if(window.DOMOCILSeasonStarted)return;window.DOMOCILSeasonStarted=true;
 const core=window.DOMOCILSeason,config=window.DOMOCIL_SEASON_CONFIG;if(!core||core.validate(config).length)return;
 const page=location.pathname.split('/').pop()||'index.html';let timer;
 function mount(){
  const existing=document.querySelector('[data-domocil-season]');
  if(!config.pages.includes(page)||!core.visible(config)){existing?.remove();return}
  const main=document.querySelector('main'),hero=main?.querySelector(':scope>.architecture-hero,:scope>.verwaltung-hero,:scope>.domocil-unified-hero,:scope>section.hero');if(!hero)return;
  const anchor=page==='index.html'?(main.querySelector('#fundament')||hero):hero;
  if(existing){if(existing.previousElementSibling!==anchor)anchor.after(existing);return}
  const template=document.createElement('template');template.innerHTML=core.banner(core.find(config),config);const banner=template.content.firstElementChild;banner.dataset.domocilSeason='';banner.id='saison-aktion';anchor.after(banner);
 }
 function signup(){
  const host=document.querySelector('#newsletter-registration');if(!host)return;host.replaceChildren();const copy=document.createElement('div');copy.className='newsletter-registration-copy';
  const heading=document.createElement('h2');heading.textContent='Saisonpost von DOMOCIL.';const p=document.createElement('p');copy.append(heading,p);host.append(copy);
  if(!core.newsletterReady(config)){p.textContent='Die Anmeldung zur Saisonpost ist derzeit noch nicht freigeschaltet. Für persönliche Anfragen sind wir gern für Sie da.';const a=document.createElement('a');a.className='season-text-link';a.href='index.html#kontakt';a.textContent='Persönlich anfragen';copy.append(a);return}
  p.textContent='Saisonale Aktionen und Informationen rund um Ihr Domizil. Nach Ihrer Anmeldung erhalten Sie eine E-Mail mit einem Bestätigungslink. Erst nach Ihrer Bestätigung erhalten Sie unsere Saisonpost.';
  const consent=document.createElement('p');consent.textContent=config.newsletter.consent;copy.append(consent);const privacy=document.createElement('p');privacy.innerHTML='Das Anmeldeformular wird von Brevo bereitgestellt und erst auf Ihren Klick geladen. Informationen finden Sie im <a href="datenschutz.html#newsletter">Datenschutz</a>.';copy.append(privacy);
  const button=document.createElement('button');button.type='button';button.className='season-text-link';button.textContent='Brevo-Anmeldeformular anzeigen';copy.append(button);
  button.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src=core.formUrl(config.newsletter.formUrl);frame.title='DOMOCIL Saisonpost · Anmeldung mit Double-Opt-In';frame.className='newsletter-frame';frame.referrerPolicy='no-referrer';host.append(frame);button.remove()},{once:true});
 }
 function footer(){if(!core.newsletterReady(config)||!config.pages.includes(page))return;const target=document.querySelector('body>footer nav,body>footer .wrap');if(!target||target.querySelector('.season-footer-link'))return;const a=document.createElement('a');a.href='newsletter.html';a.className='season-footer-link';a.textContent='DOMOCIL Saisonpost';target.append(a)}
 const schedule=()=>{clearTimeout(timer);timer=setTimeout(mount,50)};
 new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.matches('.season-banner,svg,path,span'))))schedule()}).observe(document.body,{childList:true,subtree:true});
 document.addEventListener('domocil:layout-ready',schedule);document.addEventListener('domocil:story-ready',schedule);addEventListener('load',schedule,{once:true});document.addEventListener('visibilitychange',mount);setInterval(mount,60000);mount();signup();footer();document.dispatchEvent(new Event('domocil:season-ready'));
})();
