(() => {
 'use strict';
 const intro=document.querySelector('[data-weg-archive-intro]')||document.querySelector('.detail-intro');if(!intro)return;
 const rental=location.pathname.endsWith('/mietverwaltung.html');
  const items=rental?[
    ['Persönlicher Ansprechpartner','Ein Ansprechpartner kennt Ihre Immobilie und hält die Fäden zusammen. DOMOCIL bündelt Anliegen von Eigentümern, Mietern und Fachbetrieben und organisiert die nächsten Schritte.'],
    ['Digitales Objekt-Portal','Mietunterlagen, Abrechnungen und laufende Vorgänge sind Ihrer Immobilie zugeordnet. Sie behalten den Überblick – auch wenn Sie selbst nicht vor Ort sind.'],
    ['Betriebskostenabrechnung','Wir führen die umlagefähigen Kosten zusammen und erstellen die jährliche Betriebskostenabrechnung. Belege und Berechnungen werden geordnet und nachvollziehbar dokumentiert.'],
    ['Neuvermietung','Von der Präsentation bis zur Übergabe: DOMOCIL begleitet die Vermarktung, koordiniert Besichtigungen und prüft Mietinteressenten – für eine passende und verlässliche Vermietung.'],
    ['Technische Anliegen','Eine Meldung genügt. Wir erfassen technische Probleme, stimmen die Dringlichkeit ab und koordinieren die Bearbeitung. Sie können den weiteren Verlauf digital nachvollziehen.'],
    ['Mieterbetreuung','Wir sind die zentrale Anlaufstelle für Ihre Mieter. DOMOCIL beantwortet Fragen, koordiniert Termine und hält Absprachen fest – persönlich und mit klaren Zuständigkeiten.'],
    ['Reparaturen & eigene Handwerker','DOMOCIL hat eigene Handwerker in seinen Reihen. Wir koordinieren Reparaturen, stimmen den Zugang mit Mietern ab und begleiten die Arbeiten bis zum dokumentierten Abschluss.'],
    ['Regelmäßige Objektbegehungen','Wir richten Begehungen nach den Anforderungen Ihrer Immobilie aus. Auffälligkeiten werden dokumentiert, notwendige Maßnahmen abgestimmt und deren Umsetzung nachgehalten.'],
    ['Dienstleisterkoordination','Reinigung, Gartenpflege oder Wartung: Wir koordinieren die beteiligten Dienstleister und verfolgen Termine und Aufgaben. Für Sie bleibt die Betreuung zentral organisiert.'],
    ['Volle Transparenz','Mieteinnahmen, Ausgaben und laufende Maßnahmen bleiben nachvollziehbar. Das digitale Objekt-Portal verbindet die kaufmännische Übersicht mit den Vorgängen vor Ort.'],
    ['Mieteingänge im Blick','Wir kontrollieren Zahlungseingänge, ordnen Buchungen zu und dokumentieren offene Beträge. So behalten Sie die finanzielle Entwicklung Ihrer Immobilie im Blick.'],
    ['Strukturiertes Mahnwesen','Bei ausbleibenden Zahlungen klären wir den Sachverhalt und übernehmen das vereinbarte Mahnwesen. Weitere Schritte stimmen wir mit Ihnen ab und koordinieren bei Bedarf die Einbindung rechtlicher Beratung.']
  ]:[
    ['Persönlicher Ansprechpartner','Sie wissen, wer sich kümmert. Ihr zuständiger Ansprechpartner kennt Ihre Gemeinschaft, bündelt Anliegen und begleitet die nächsten Schritte.'],
    ['Digitales Eigentümerportal','Dokumente, Nachrichten und Vorgänge an einem Ort. Sie behalten den Stand Ihrer Verwaltung im Blick – unabhängig von Bürozeiten.'],
    ['Hausgeldabrechnung bis Mai','Die Hausgeldabrechnung erstellen wir bis Ende Mai eines Jahres. Klar aufbereitet und nachvollziehbar für Ihre Gemeinschaft.'],
    ['Wirtschaftsplan bis Mai','Auch Ihren Wirtschaftsplan erstellen wir bis Ende Mai eines Jahres – als verlässliche Grundlage für die Finanzplanung Ihrer WEG.'],
    ['Leistung statt Laufzeit','Auf Wunsch bieten wir Eigentümern 1-Jahresverträge mit 3-monatiger Kündigungsfrist zum Jahresende an.'],
    ['Versammlung bis Juni','Eigentümerversammlungen führen wir bis Ende Juni eines Jahres durch. Mit strukturierter Vorbereitung und klarer Moderation.'],
    ['Protokoll binnen 48 Stunden','Wir erstellen das Protokoll direkt in der Eigentümerversammlung und versenden es binnen 48 Stunden nach der Versammlung an die Eigentümer.'],
    ['Objektbegehungen nach Bedarf','Regelmäßige Objektbegehungen richten wir nach den Anforderungen Ihrer Immobilie aus. Feststellungen und nächste Schritte halten wir nachvollziehbar fest.'],
    ['Eigene Handwerker','Wir haben eigene Handwerker in unseren Reihen. DOMOCIL koordiniert Termine, begleitet die Arbeiten und behält die Ausführung im Blick.'],
    ['Jeder Schritt transparent','Von der ersten Meldung bis zum Abschluss: Zuständigkeiten, Termine und Bearbeitungsstände bleiben digital Ihrer Immobilie zugeordnet.'],
    ['Konten auf den Namen der WEG','Für größtmögliche Sicherheit eröffnen wir ausschließlich Fremdkonten auf den Namen der Gemeinschaft.'],
    ['Digitale Belege','Abrechnungen und zugehörige Belege bleiben digital geordnet. So können Eigentümer Unterlagen einsehen und Ausgaben nachvollziehen.']
  ];

 const section=document.createElement('section');section.className='service-orbit-section';section.id='leistungsuebersicht';
 const escape=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 section.innerHTML='<div class="wrap"><div class="section-heading"><p class="eyebrow">Unsere Leistungen</p><h2>'+ (rental?'Ihre Mietimmobilie. Rundum betreut.':'Ihre Gemeinschaft. Klar verwaltet.')+'</h2><p>Wählen Sie einen Leistungspunkt und erfahren Sie, was wir für Sie übernehmen.</p></div><div class="service-orbit"><svg class="service-orbit-rings" viewBox="0 0 1160 900" aria-hidden="true"><ellipse class="service-ring" cx="580" cy="450" rx="450" ry="360"/><ellipse class="service-ring service-ring-inner" cx="580" cy="450" rx="330" ry="260"/><ellipse class="service-ring service-arc" cx="580" cy="450" rx="450" ry="360"/><ellipse class="service-ring service-arc service-arc-reverse" cx="580" cy="450" rx="330" ry="260"/></svg><div class="service-orbit-center"><p class="orbit-kicker">'+(rental?'DOMOCIL Mietverwaltung':'DOMOCIL WEG-Verwaltung')+'</p><h3 id="orbit-title"></h3><div id="orbit-panel" role="region" aria-labelledby="orbit-title"><p id="orbit-description"></p></div><span class="orbit-counter" aria-hidden="true"></span></div><div class="service-orbit-nodes" role="group" aria-label="Leistung auswählen">'+items.map(([title],i)=>{const a=(i/items.length*360-90)*Math.PI/180,x=50+38.79*Math.cos(a),y=50+40*Math.sin(a);return '<button type="button" class="service-orbit-node" data-point="'+i+'" aria-pressed="false" aria-controls="orbit-panel" style="--node-x:'+x.toFixed(3)+'%;--node-y:'+y.toFixed(3)+'%">'+escape(title)+'</button>'}).join('')+'</div></div></div>';
 intro.after(section);
 const nodes=[...section.querySelectorAll('.service-orbit-node')];let active=0;
 function select(index){active=index;nodes.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===index)));section.querySelector('#orbit-title').textContent=items[index][0];section.querySelector('#orbit-description').textContent=items[index][1];section.querySelector('.orbit-counter').textContent=(index+1)+' / '+items.length}
 for(const [index,node] of nodes.entries()){
  node.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')select(index)});node.addEventListener('focus',()=>select(index));node.addEventListener('click',()=>{select(index);if(matchMedia('(max-width: 1050px)').matches)section.querySelector('.service-orbit-center').scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'})});
  node.addEventListener('keydown',event=>{const direction={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[event.key];if(direction){event.preventDefault();nodes[(index+direction+nodes.length)%nodes.length].focus()}});
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>section.classList.toggle('orbit-running',entry.isIntersecting&&!reduced.matches),{threshold:.05}).observe(section);
 reduced.addEventListener('change',()=>section.classList.toggle('orbit-running',!reduced.matches));
 select(0);window.DOMOCILDetailFlow?.refresh();
})();
