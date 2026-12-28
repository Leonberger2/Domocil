(() => {
 'use strict';
 const root=document.querySelector('#weg-calculator');
 if(!root)return;
 const $=selector=>document.querySelector(selector);
 const count=$('#unit-number'),slider=$('#units');
 const tariffs={
  digital:[{name:'S',min:2,max:4,price:119},{name:'M',min:5,max:7,price:159},{name:'L',min:8,max:10,price:199}],
  regional:[{name:'Bis 6',min:2,max:6,price:360},{name:'7–10',min:7,max:10,price:420},{name:'11–15',min:11,max:15,price:490},{name:'Ab 16',min:16,max:Infinity,price:null}]
 };
 const euro=value=>value.toLocaleString('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:Number.isInteger(value)?0:2});
 let tariff='digital',digitalBlock=0;
 function update(){
  const regional=tariff==='regional';
  const fields=regional?[count,$('#tg-count'),$('#duplex-count')]:[];
  const valid=fields.every(input=>input.validity.valid&&Number.isFinite(input.valueAsNumber));
  const units=regional?count.valueAsNumber:tariffs.digital[digitalBlock].min;
  const block=regional?(valid?tariffs.regional.find(item=>units>=item.min&&units<=item.max):null):tariffs.digital[digitalBlock];
  const individual=valid&&regional&&(!block||block.price===null);
  if(regional&&Number.isFinite(units))slider.value=Math.min(units,Number(slider.max));
  root.querySelectorAll('[data-block]').forEach(button=>button.setAttribute('aria-pressed',String(valid&&block===tariffs[tariff][Number(button.dataset.block)])));
  $('#individual-hint').hidden=!individual;
  $('#individual-hint').textContent='Ab 16 Einheiten erstellen wir ein individuelles Angebot.';
  $('#price-result-label').textContent=regional?'Ihre Vollverwaltung':'Ihr Digital-Tarif';
  const extras=regional?4*$('#tg-count').valueAsNumber+6*$('#duplex-count').valueAsNumber:0;
  const once=!regional&&$('#online-etv').checked?249:0;
  const total=valid&&!individual?block.price+extras:null;
  const inquiry=root.querySelector('.price-cta');
  if(inquiry){
   const query=new URLSearchParams({anfrage:tariff});
   if(valid&&block){
    query.set('block',block.name);
    if(regional){query.set('einheiten',String(units));query.set('tg',$('#tg-count').value);query.set('duplex',$('#duplex-count').value)}
    else query.set('etv',once?'1':'0');
   }
   inquiry.href='index.html?'+query.toString()+'#kontakt';
   inquiry.textContent='Angebot anfragen';
   inquiry.setAttribute('aria-disabled',String(!valid));
   inquiry.tabIndex=valid?0:-1;
  }
  $('#monthly-price').textContent=!valid?'Eingaben prüfen':individual?'Individuelles Angebot':euro(total);
  $('#monthly-price').classList.toggle('is-message',total===null);
  $('#price-breakdown').textContent=!valid?'Bitte ganze, nicht negative Stückzahlen eingeben (mindestens 2 Wohneinheiten).':individual?'Wir kalkulieren Ihre Wohnanlage persönlich.':(regional?block.name+' Einheiten':'Block '+block.name+' · '+block.min+'–'+block.max+' Einheiten')+(extras?' · '+euro(block.price)+' Grundpreis + '+euro(extras)+' Stellplätze':'');
  $('#one-time-price').textContent=!valid||individual?'':once?'Zusätzlich '+euro(once)+' netto einmalig für die Online-ETV.':'Keine zusätzliche einmalige ETV-Gebühr.';
  $('#price-gross').textContent=total===null?'':euro(Math.round(total*119)/100)+' brutto / Monat (inkl. 19 % USt.)'+(once?' · Online-ETV '+euro(Math.round(once*119)/100)+' brutto einmalig':'');
 }
 function selectTariff(next){
  tariff=next;const regional=next==='regional';root.dataset.tariff=next;
  root.querySelectorAll('button[data-tariff]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.tariff===next)));
  $('#tariff-heading').textContent=regional?'WEG Vollverwaltung':'WEG Digital';
  $('#tariff-description').textContent=regional?'Persönliche Betreuung in Lindau & Umgebung – inklusive ETV und eigenem Handwerker-Team.':'Für kleine und selbstständige WEGs ab 2 Einheiten.';
  $('#etv-option').hidden=regional;$('#parking-options').hidden=!regional;$('#regional-units').hidden=!regional;
  slider.max='16';$('#units-hint').textContent='Bis 15 Einheiten · ab 16 individuelles Angebot';
  $('#price-blocks').innerHTML=tariffs[next].map((block,index)=>'<button type="button" data-block="'+index+'" aria-pressed="false"><span>'+(regional?block.name+' Einheiten':'Block '+block.name)+'</span><strong>'+(block.price===null?'Auf Anfrage':euro(block.price))+'</strong><small>'+(regional?'netto / Monat':block.min+'–'+block.max+' Einheiten · netto / Monat')+'</small></button>').join('');
  update();
 }
 root.addEventListener('click',event=>{
  if(event.target.closest('.price-cta[aria-disabled="true"]')){event.preventDefault();count.reportValidity();$('#tg-count').reportValidity();$('#duplex-count').reportValidity();return}
  const toggle=event.target.closest('button[data-tariff]');
  if(toggle){selectTariff(toggle.dataset.tariff);return}
  const button=event.target.closest('[data-block]');
  if(button){if(tariff==='digital')digitalBlock=Number(button.dataset.block);else count.value=tariffs.regional[Number(button.dataset.block)].min;update()}
 });
 root.addEventListener('input',event=>{if(event.target===slider)count.value=slider.value;update()});
 document.querySelectorAll('[data-tariff-link]').forEach(link=>link.addEventListener('click',()=>selectTariff(link.dataset.tariffLink)));
 const requestedTariff=new URLSearchParams(location.search).get('tarif');
 selectTariff(requestedTariff==='regional'?'regional':'digital');
})();
