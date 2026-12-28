document.addEventListener('DOMContentLoaded',()=>{
  const tool=document.querySelector('.premium-plan');
  const imageWindow=document.querySelector('.plan-image-window');
  const preview=document.querySelector('#floorplan-preview');
  const upload=document.querySelector('#floorplan-upload');
  const zoom=document.querySelector('#floorplan-zoom');
  const reset=document.querySelector('#floorplan-reset');
  const state=document.querySelector('#plan-view-state');
  const feedbackTitle=document.querySelector('#plan-feedback-title');
  const feedbackCopy=document.querySelector('#plan-feedback-copy');
  if(!tool||!imageWindow||!preview||!upload||!zoom||!reset||!state||!feedbackTitle||!feedbackCopy)return;

  const defaultSource=preview.getAttribute('src');
  const filters=[...document.querySelectorAll('.plan-room-filter button')];
  const hotspots=[...document.querySelectorAll('.plan-hotspot')];
  const roomDetails={
    all:['Gesamter Grundriss','Die vollständige Raumaufteilung mit Möblierung, Wegeführung und allen wesentlichen Flächen.'],
    living:['Wohnen & Essen','Offener Mittelpunkt der Wohnung mit Essplatz, Wohnzone und direktem Bezug zum Außenbereich.'],
    sleeping:['Schlafzimmer','Ruhiger Rückzugsbereich mit klar erkennbaren Stellflächen und kurzen Wegen zum Bad.'],
    children:['Kinderzimmer','Zwei flexibel nutzbare Räume für Schlafen, Lernen, Spielen oder Homeoffice.'],
    bath:['Bad & Nebenräume','Sanitärbereiche und funktionale Nebenflächen sind auf einen Blick nachvollziehbar.'],
    custom:['Eigener Grundriss','Ihr hochgeladener Plan erscheint bereits im einheitlichen DOMOCIL-Rahmen. Die möblierte Nachzeichnung erfolgt anschließend in der finalen Aufbereitung.']
  };

  const setRoom=room=>{
    const key=roomDetails[room]?room:'all';
    imageWindow.dataset.activeRoom=key;
    filters.forEach(button=>{const active=button.dataset.room===key;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active))});
    hotspots.forEach(button=>{const active=button.dataset.room===key;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active))});
    state.textContent=key==='all'?'Gesamtansicht':roomDetails[key][0];
    feedbackTitle.textContent=roomDetails[key][0];
    feedbackCopy.textContent=roomDetails[key][1];
  };

  [...filters,...hotspots].forEach(control=>control.addEventListener('click',()=>setRoom(control.dataset.room)));
  zoom.addEventListener('input',()=>imageWindow.style.setProperty('--plan-zoom',String(Number(zoom.value)/100)));
  upload.addEventListener('change',()=>{
    const file=upload.files&&upload.files[0];
    if(!file)return;
    const reader=new FileReader();
    reader.addEventListener('load',()=>{
      preview.src=String(reader.result);
      imageWindow.classList.add('has-custom-plan');
      zoom.value='100';
      imageWindow.style.setProperty('--plan-zoom','1');
      filters.forEach(button=>button.disabled=true);
      setRoom('custom');
      tool.classList.remove('is-updated');
      void tool.offsetWidth;
      tool.classList.add('is-updated');
    });
    reader.readAsDataURL(file);
  });
  reset.addEventListener('click',()=>{
    preview.src=defaultSource;
    upload.value='';
    imageWindow.classList.remove('has-custom-plan');
    imageWindow.style.setProperty('--plan-zoom','1');
    zoom.value='100';
    filters.forEach(button=>button.disabled=false);
    setRoom('all');
  });
  setRoom('all');
});
