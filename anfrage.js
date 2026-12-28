(() => {
 'use strict';
 const form=document.querySelector('#contact-form');
 if(!form)return;
 const status=form.querySelector('.inquiry-status'),submit=form.querySelector('[type=submit]');
 const selection=form.querySelector('.inquiry-selection');
 const params=new URLSearchParams(location.search);
 const tariff=params.get('anfrage');
 const validTariff=['digital','regional'].includes(tariff);
 const requestedArea=params.get('anliegen');
 const requestedAreas={vermietung:'Vermietung',besichtigung:'Signature-Besichtigung',immobilienverkauf:'Immobilienverkauf',signature:'DOMOCIL Signature / Aufwertung & Verkauf',betreuung:'Immobilienbetreuung / Sicherheit & Werterhalt',beratung:'Beratung'};
 if(!validTariff&&Object.hasOwn(requestedAreas,requestedArea)){
  const option=[...form.querySelectorAll('[name=Anliegen]')].find(input=>input.value===requestedAreas[requestedArea]);
  if(option){option.checked=true;const details=option.closest('details');if(details)details.open=true}
 }
 const block=params.get('block');
 const blocks={digital:{S:'2–4 Einheiten',M:'5–7 Einheiten',L:'8–10 Einheiten'},regional:{'Bis 6':'bis 6 Einheiten','7–10':'7–10 Einheiten','11–15':'11–15 Einheiten','Ab 16':'ab 16 Einheiten'}};
 const areaValues={digital:'WEG-Verwaltung Digital (bundesweit)',regional:'WEG-Verwaltung Regional (Vor Ort)'};
 function hidden(name,value){const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;input.dataset.quote='';form.append(input)}
 function clearSelection(){selection.hidden=true;form.querySelectorAll('[data-quote]').forEach(n=>n.remove())}
 if(validTariff){
  form.querySelectorAll('[name=Anliegen]').forEach(input=>input.checked=input.value===areaValues[tariff]);
  if(Object.hasOwn(blocks[tariff],block)){
   const etv=tariff==='digital'&&params.get('etv')==='1';
   selection.hidden=false;
   selection.querySelector('p').textContent=(tariff==='digital'?'Bundesweit Digital · Block ':'Regional vor Ort · ')+block+' · '+blocks[tariff][block]+(tariff==='digital'?(etv?' · Online-ETV: 249 € netto einmalig':' · Ohne Online-ETV'):' · ETV vor Ort inklusive');
   hidden('Tarif',areaValues[tariff]);hidden('Preisblock',block);hidden('Online-ETV',etv?'Ja · 249 € netto einmalig':'Nein');
   const change=selection.querySelector('a');change.href='verwalten.html?tarif='+tariff+'#weg-preisrechner';
   if(tariff==='regional'){
    const units=Number(params.get('einheiten'));
    const range={'Bis 6':[2,6],'7–10':[7,10],'11–15':[11,15],'Ab 16':[16,100000]}[block];
    if(Number.isInteger(units)&&units>=range[0]&&units<=range[1])form.elements.Einheiten.value=units;
    for(const [key,name] of [['tg','Tiefgaragenplätze'],['duplex','Duplex-Stellplätze']]){const value=Number(params.get(key));if(params.has(key)&&Number.isInteger(value)&&value>=0&&value<=100000)hidden(name,String(value))}
   }
  }
 }
 form.querySelectorAll('[name=Anliegen]').forEach(input=>input.addEventListener('change',()=>{if(input.checked&&input.value!==areaValues[tariff])clearSelection()}));

 let actionApplied=false;
 function clearAction(){form.querySelectorAll('[data-season-quote]').forEach(n=>n.remove());actionApplied=false}
 function selectAction(){
  const core=window.DOMOCILSeason,config=window.DOMOCIL_SEASON_CONFIG,id=params.get('aktion');if(actionApplied||validTariff||!core||!config||!id)return;
  const action=core.find(config,id);if(!action)return;
  const area=requestedAreas[action.area],option=[...form.querySelectorAll('[name=Anliegen]')].find(input=>input.value===area);if(option){option.checked=true;const details=option.closest('details');if(details)details.open=true}
  const box=document.createElement('div');box.className='inquiry-action-selection';box.dataset.seasonQuote='';const heading=document.createElement('strong');heading.textContent='Ihre gewählte Saison-Aktion';const p=document.createElement('p');p.textContent=action.label+' · '+action.start.split('-').reverse().join('.')+' – '+action.end.split('-').reverse().join('.')+(core.visible({...config,selectedCampaignId:id})?' · '+action.price:' · Außerhalb des Aktionszeitraums; Konditionen stimmen wir persönlich mit Ihnen ab.');const a=document.createElement('a');a.href='index.html';a.textContent='Zur DOMOCIL Website';box.append(heading,p,a);form.querySelector('fieldset').before(box);
  for(const [name,value] of [['Saison-Aktion',action.label],['Aktionskennung',action.id],['Aktionszeitraum',action.start+' bis '+action.end]]){const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;input.dataset.seasonQuote='';form.append(input)}actionApplied=true;
 }
 document.addEventListener('domocil:season-ready',selectAction);selectAction();
 form.querySelectorAll('[name=Anliegen]').forEach(input=>input.addEventListener('change',clearAction));
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(submit.disabled||!form.reportValidity())return;
  submit.disabled=true;form.setAttribute('aria-busy','true');status.className='inquiry-status';status.textContent='Ihre Anfrage wird gesendet …';
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
  try{
   const data=new FormData(form),payload=Object.fromEntries(data.entries());
   payload._subject='DOMOCIL Anfrage: '+data.get('Anliegen');payload._url=location.origin+location.pathname;
   if(data.get('Kontaktweg')!=='E-Mail'&&!String(data.get('Telefon')||'').trim())payload.Kontaktweg+=' gewünscht; ohne Rufnummer bitte per E-Mail antworten';
   const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:controller.signal});
   const result=await response.json();
   if(!response.ok||!(result.success===true||result.success==='true'))throw new Error('delivery');
   if(/activat|confirm|verif/i.test(result.message||''))throw new Error('activation');
   form.reset();clearSelection();clearAction();status.className='inquiry-status is-success';
   const heading=document.createElement('strong');heading.textContent='Vielen Dank für Ihre Anfrage.';
   status.replaceChildren(heading,document.createTextNode('Wir haben Ihre Angaben erhalten und prüfen die Eckdaten Ihrer Immobilie. Sie hören innerhalb von 24 Stunden (werktags) persönlich von uns – auf Wunsch direkt per WhatsApp oder E-Mail.'));
   status.focus();
  }catch(error){
   status.className='inquiry-status is-error';
   status.textContent=error.message==='activation'?'Der Versanddienst ist noch nicht freigeschaltet. Ihre Anfrage wurde nicht bestätigt. Bitte kontaktieren Sie uns direkt unter info@domocil.de oder +49 151 4250 4744.':'Der Versand konnte nicht bestätigt werden. Ihre Eingaben bleiben erhalten. Bitte versuchen Sie es erneut oder schreiben Sie an info@domocil.de.';
   status.focus();
  }finally{clearTimeout(timeout);submit.disabled=false;form.removeAttribute('aria-busy')}
 });
})();
