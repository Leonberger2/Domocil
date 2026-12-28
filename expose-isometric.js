/* Orthographic 3D room study from editable concept geometry. No external renderer required. */
(() => {
 'use strict';
 const NS='http://www.w3.org/2000/svg',esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 window.DOMOCILFloorStudy={mount(host,floors,logo){
  const enabled=floors.filter(f=>f.enabled!==false);let floor=enabled[0],zoom=100,angle=0,selected=-1;
  host.classList.add('expose-floor-study');host.dataset.noReading='';
  host.innerHTML='<aside class="study-sidebar"><p class="study-kicker">Isometrische Raumstudie</p><div class="study-tabs" role="group" aria-label="Etage auswählen"></div><p class="study-caption">Räumliche Orientierung auf Basis schematischer Konzeptpläne. Keine maßstäbliche Bauplanung.</p><div class="study-rooms" role="group" aria-label="Räume"></div><p class="study-status" role="status" aria-live="polite"></p></aside><div class="study-main"><div class="study-tools"><label>Zoom <input type="range" min="75" max="165" step="5" value="100" data-study-zoom><output>100 %</output></label><label>Ansicht drehen <input type="range" min="-65" max="65" step="5" value="0" data-study-angle></label><button type="button" data-study-reset>Ansicht zurücksetzen</button></div><div class="study-viewport" tabindex="0" aria-label="Isometrische Raumstudie; Zoom und Drehung über die Regler"><div class="study-scene"></div><img class="study-watermark" alt="" aria-hidden="true"></div><p class="study-note">Illustrative Raumstudie. Maße, Raumaufteilung und Ausstattung sind anhand der Originalunterlagen zu prüfen.</p></div>';
  const scene=host.querySelector('.study-scene'),tabs=host.querySelector('.study-tabs'),rooms=host.querySelector('.study-rooms'),status=host.querySelector('.study-status');host.querySelector('.study-watermark').src=logo;
  function choose(index){selected=index;rooms.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));scene.querySelectorAll('[data-room]').forEach(n=>n.classList.toggle('is-selected',Number(n.dataset.room)===index));status.textContent=index<0?floor?.name||'Noch kein Grundriss hinterlegt':floor.rooms[index]?.name||floor.name}
  function render(){
   scene.style.transform='scale('+zoom/100+')';
   if(!floor){scene.innerHTML='<p class="study-empty">Noch kein Grundriss hinterlegt.</p>';return}
   if(floor.image){const img=document.createElement('img');img.className='study-custom-plan';img.src=floor.image;img.alt='3D-Grundriss · '+floor.name;scene.replaceChildren(img);return}
   if(!floor.rooms.length){scene.innerHTML='<p class="study-empty">Hier können Sie einen eigenen 3D-Grundriss oder eine Raumaufteilung ergänzen.</p>';return}
   const a=angle*Math.PI/180,rotate=(x,y)=>[Math.cos(a)*(x-50)-Math.sin(a)*(y-50),Math.sin(a)*(x-50)+Math.cos(a)*(y-50)];
   const project=([x,y,z])=>{const [u,v]=rotate(x,y);return [(u-v)*.866,(u+v)*.5-z]},faces=[];let layer=0;
   function poly(points,fill,room=-1,stroke='#6d62531f',width=.22){const depth=points.reduce((s,[x,y,z])=>{const p=rotate(x,y);return s+p[0]+p[1]+z*1.5},0)/points.length;faces.push({points,fill,room,stroke,width,depth,layer})}
   function box(x,y,w,d,h,fill,room,z=0){if(w<=0||d<=0)return;const top=[[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]];const dark=fill==='white'?'#ddd7cc':'#b9ad9b',mid=fill==='white'?'#eee9df':'#ccbfab';poly(top,fill==='white'?'#fbf8f0':fill,room);if(Math.cos(a)+Math.sin(a)>0)poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],dark,room);else poly([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],dark,room);if(Math.cos(a)-Math.sin(a)>0)poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],mid,room);else poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],mid,room)}
   function ellipse(x,y,rx,ry,z,fill,room){const points=Array.from({length:24},(_,i)=>[x+Math.cos(i*Math.PI/12)*rx,y+Math.sin(i*Math.PI/12)*ry,z]);poly(points,fill,room)}
   function plant(x,y,size,room){box(x-size*.32,y-size*.32,size*.64,size*.64,size*.65,'#b6a48b',room);ellipse(x,y,size*.8,size*.65,size*1.55,'#84947a',room);ellipse(x+size*.4,y-size*.2,size*.5,size*.55,size*1.8,'#6f8569',room)}
   box(-2,-2,104,104,1.8,'#ddd3c4',-1,-2);floor.rooms.forEach((r,i)=>{
    layer=1;const {x,y,width:w,depth:d,type}=r;const tile=type==='bath'||type==='utility'||type==='garage',out=type==='outdoor';
    poly([[x,y,0],[x+w,y,0],[x+w,y+d,0],[x,y+d,0]],out?'#c3cdb6':tile?'#dddcd4':'#d6b990',i,'#b5a58d',.25);
    for(let n=3;n<d;n+=tile?6:2.1)poly([[x,y+n,.03],[x+w,y+n,.03]],tile?'none':'none',i,tile?'#aab0a34a':'#a48b674f',.12);
    if(tile)for(let n=6;n<w;n+=6)poly([[x+n,y,.04],[x+n,y+d,.04]],'none',i,'#aab0a34a',.12);
    layer=2;if(!out){box(x-.65,y-.65,w+.65,.7,11.5,'white',i);box(x-.65,y,.7,d,11.5,'white',i)}
    layer=3;const bx=(px,py,pw,pd,h,color,z=0)=>box(x+w*px,y+d*py,w*pw,d*pd,h,color,i,z);
    if(type==='bed'){
     bx(.2,.1,.6,.64,1.6,'#baaa92');bx(.18,.08,.64,.04,4.2,'#9b8b76');bx(.22,.13,.56,.58,.8,'white',1.6);bx(.23,.18,.24,.14,.5,'#f3eddf',2.4);bx(.53,.18,.24,.14,.5,'#f3eddf',2.4);bx(.22,.53,.56,.19,.3,'#9ca89b',2.4);bx(.02,.13,.13,.19,2,'#c7af8c');bx(.85,.13,.13,.19,2,'#c7af8c');
    }else if(type==='living'){
     poly([[x+w*.15,y+d*.32,.1],[x+w*.66,y+d*.32,.1],[x+w*.66,y+d*.82,.1],[x+w*.15,y+d*.82,.1]],'#e4ded0',i);
     bx(.1,.12,.43,.22,2.4,'#afb4a3');bx(.1,.1,.43,.05,4,'#9ba493');bx(.1,.12,.045,.23,3.8,'#9ba493');for(let j=0;j<3;j++)bx(.155+j*.12,.16,.11,.14,.4,'#c3c7b5',2.4);bx(.28,.47,.25,.16,2,'#a08361');ellipse(x+w*.8,y+d*.55,w*.115,d*.16,3,'#c3a781',i);for(const [px,py] of [[.67,.51],[.9,.51],[.77,.31],[.77,.72]])bx(px,py,.08,.13,1.8,'#e9dfcb');plant(x+w*.87,y+d*.13,2.6,i);
    }else if(type==='kitchen'){
     bx(.05,.06,.87,.19,3.2,'white');bx(.05,.06,.87,.19,.3,'#8e928a',3.2);bx(.05,.25,.2,.6,3.2,'white');bx(.05,.25,.2,.6,.3,'#8e928a',3.2);bx(.42,.43,.42,.23,3.5,'#b1aa9b');bx(.41,.42,.44,.25,.35,'#f2eee4',3.5);ellipse(x+w*.71,y+d*.14,1.6,1.6,3.6,'#555b55',i);ellipse(x+w*.81,y+d*.14,1.6,1.6,3.6,'#555b55',i);
    }else if(type==='bath'){
     bx(.12,.12,.7,.27,2.3,'white');bx(.17,.16,.6,.18,.12,'#bfcfca',2.3);bx(.16,.66,.64,.2,3,'#b5aa97');ellipse(x+w*.48,y+d*.76,w*.15,d*.075,3.12,'#fbfaf4',i);
    }else if(type==='stairs'){
     for(let j=0;j<8;j++)box(x+w*.16,y+d*(.05+j*.11),w*.68,d*.105,.5+j*.7,'#cbbca5',i);
    }else if(type==='office'){
     bx(.18,.2,.64,.3,2.8,'#c2a983');bx(.43,.29,.26,.05,2,'#58635b',2.8);bx(.42,.63,.24,.2,1.8,'#afb4a4');plant(x+w*.83,y+d*.78,1.8,i);
    }else if(out){
     for(const px of [.16,.5]){bx(px,.2,.23,.55,1,'#eee5d4');bx(px,.2,.23,.2,1.8,'#d7cdb9')}plant(x+w*.88,y+d*.5,2,i);
    }else if(type==='garage'){
     bx(.15,.16,.63,.68,1.9,'#a7ada9');bx(.23,.3,.47,.34,1.2,'#d7ddd8',1.9);bx(.3,.34,.33,.23,.2,'#64726d',3.1);
    }else if(type==='wellness'){
     bx(.15,.15,.25,.6,1.8,'#ece7db');bx(.58,.42,.22,.33,1.3,'#9da895');plant(x+w*.85,y+d*.15,2.2,i);
    }else{bx(.1,.08,.8,.2,4.2,'#e9e5db');bx(.2,.53,.3,.25,2.5,'#c1c6b8')}
   });
   const all=faces.flatMap(f=>f.points.map(project)),minX=Math.min(...all.map(p=>p[0]))-10,minY=Math.min(...all.map(p=>p[1]))-10,maxX=Math.max(...all.map(p=>p[0]))+10,maxY=Math.max(...all.map(p=>p[1]))+10;
   faces.sort((a,b)=>a.layer-b.layer||a.depth-b.depth);scene.innerHTML='<svg xmlns="'+NS+'" viewBox="'+[minX,minY,maxX-minX,maxY-minY].join(' ')+'" role="img" aria-label="Möblierte isometrische Raumstudie · '+esc(floor.name)+'"><title>'+esc(floor.name)+' · schematische 3D-Raumstudie</title><defs><filter id="study-shadow"><feDropShadow dx="1" dy="3" stdDeviation="2.4" flood-color="#6c6045" flood-opacity=".2"/></filter></defs><g filter="url(#study-shadow)">'+faces.map(f=>'<'+(f.points.length===2?'polyline':'polygon')+' points="'+f.points.map(p=>project(p).map(n=>n.toFixed(2)).join(',')).join(' ')+'" fill="'+f.fill+'" stroke="'+f.stroke+'" stroke-width="'+f.width+'"'+(f.room>=0?' data-room="'+f.room+'"':'')+'/>').join('')+'</g></svg>';choose(selected);
  }
  function switchFloor(value){floor=value;selected=-1;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.floor===floor.id)));rooms.replaceChildren(...floor.rooms.map((r,i)=>{const b=document.createElement('button');b.type='button';b.textContent=r.name;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>choose(i));return b}));render();status.textContent=floor.name}
  enabled.forEach(f=>{const b=document.createElement('button');b.type='button';b.dataset.floor=f.id;b.textContent=f.name;b.addEventListener('click',()=>switchFloor(f));tabs.append(b)});
  host.querySelector('[data-study-zoom]').addEventListener('input',e=>{zoom=Number(e.target.value);host.querySelector('output').textContent=zoom+' %';scene.style.transform='scale('+zoom/100+')'});
  host.querySelector('[data-study-angle]').addEventListener('input',e=>{angle=Number(e.target.value);render()});host.querySelector('[data-study-reset]').addEventListener('click',()=>{zoom=100;angle=0;selected=-1;host.querySelector('[data-study-zoom]').value=100;host.querySelector('[data-study-angle]').value=0;host.querySelector('output').textContent='100 %';render()});
  scene.addEventListener('click',e=>{const face=e.target.closest('[data-room]');if(face)choose(Number(face.dataset.room))});if(floor)switchFloor(floor);else render();return {render,switchFloor};
 }};
})();
