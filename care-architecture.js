(() => {
 'use strict';
 const detail=document.body.classList.contains('care-detail-page');
 if(!detail){
  if(['#mitgliedschaften','#demo-login','#demo-dashboard'].includes(location.hash)){location.replace('immobilienbetreuung-details.html#domocil-concierge');return}
  if(['#mitgliedschaften','#private-concierge','#concierge','#entdecken','#demo-login','#demo-dashboard','#objektaufnahme'].includes(location.hash))location.replace('immobilienbetreuung-details.html'+location.hash);
  return;
 }
 let previous='dark';
 document.querySelectorAll('main>.care-detail-section,main>.care-detail-app,main>.care-closing').forEach(section=>{
  const tone=section.classList.contains('flow-light')||section.classList.contains('care-closing')?'light':'dark';
  section.classList.add('flow-'+tone);
  if(previous!==tone){const fade=document.createElement('div');fade.className='verwaltung-fade fade-'+previous+'-to-'+tone;fade.setAttribute('aria-hidden','true');section.before(fade)}previous=tone;
 });
})();
