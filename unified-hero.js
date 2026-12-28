(()=>{
  const finalLayout=document.createElement('script');finalLayout.src='site-final-layout.js?v=20261027-soft';finalLayout.async=false;document.head.append(finalLayout);
  const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  const hero=document.querySelector('main>section');
  const sourceTitle=hero?.querySelector('h1');
  if(!hero||!sourceTitle)return;

  const pages={
    'index.html':{heroWhite:'Immobilien verändern sich.',heroGold:'Menschen auch.',eyebrow:'DOMOCIL · Verantwortung in einem System',white:'Das Betriebssystem für Immobilien.',gold:'& ihre Eigentümer.',image:'hero-domocil-v5-no-island.png',useExistingIntro:true,blendIntoIntro:true},
    'immobilien.html':{hero:'Ausgesuchte DOMOCIL Immobilien',eyebrow:'DOMOCIL Immobilien',white:'Werte erkennen.',gold:'Diskret vermarkten.'},
    'verwalten.html':{hero:'DOMOCIL Immobilienverwaltung',eyebrow:'Das Besondere',white:'Andere Hausverwaltungen verwalten Beschlüsse.',gold:'DOMOCIL betreut Immobilien.',image:'weg-verwaltung-hero.png'},
    'mydomocil.html':{hero:'my DOMOCIL Immobilienbetreuung',eyebrow:'Private Immobilienbetreuung',white:'Sorglos betreut.',gold:'Auch in Ihrer Abwesenheit.',image:'concierge-pool.png'},
    'finden.html':{hero:'DOMOCIL Immobilien finden'},
    'entwickeln.html':{hero:'DOMOCIL Immobilienentwicklung'},
    'modernisieren.html':{hero:'DOMOCIL Modernisierung'},
    'vermieten.html':{hero:'DOMOCIL Vermietung'},
    'immobilienverkauf.html':{hero:'DOMOCIL Immobilienverkauf'},
    'bewertung.html':{hero:'DOMOCIL Immobilienbewertung'},
    'diskrete-vermarktung.html':{hero:'DOMOCIL Diskrete Vermarktung'},
    'expose-erstellung.html':{hero:'DOMOCIL Exposé-Erstellung'},
    'ratgeber.html':{hero:'DOMOCIL Immobilienratgeber'},
    'weg-verwaltung.html':{hero:'DOMOCIL WEG-Verwaltung'},
    'mietverwaltung.html':{hero:'DOMOCIL Mietverwaltung'},
    'sondereigentumsverwaltung.html':{hero:'DOMOCIL Sondereigentumsverwaltung'},
    'concierge-services.html':{hero:'DOMOCIL Concierge Services'},
    'signature-value-up.html':{hero:'DOMOCIL Signature'},
    'objekt-villa-am-see.html':{hero:'DOMOCIL Immobilienangebot'},
    'impressum.html':{hero:'DOMOCIL Rechtliches',image:'hero-domocil-v5-no-island.png'}
  };
  const custom=pages[page]||{};
  if(page==='index.html'){
    custom.image='hero-domocil-lake-v6.png';
    custom.useExistingIntro=false;
    custom.description=document.querySelector('.vision-summary')?.textContent.trim();
  }
  const referenceStyle=document.createElement('link');
  referenceStyle.rel='stylesheet';
  referenceStyle.href='reference-entry.css';
  document.head.append(referenceStyle);
  document.body.classList.add('domocil-reference-entry');
  const plain=sourceTitle.textContent.replace(/\s+/g,' ').trim();
  const originalHTML=sourceTitle.innerHTML;
  const clean=value=>value.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
  const fallbackDescription='Persönlich begleitet, klar strukturiert und mit dem Anspruch, Immobilien langfristig sicher, wertvoll und nachvollziehbar zu betreuen.';

  const imageFrom=value=>{
    if(!value||value==='none')return '';
    const match=value.match(/url\(["']?([^"')]+)["']?\)/i);
    return match?match[1]:'';
  };
  const originalImage=custom.image||imageFrom(getComputedStyle(hero).backgroundImage)||imageFrom(getComputedStyle(hero,'::before').backgroundImage)||hero.querySelector('img:not(.brand-logo)')?.getAttribute('src')||'';

  let white=custom.white||'';
  let gold=custom.gold||'';
  if(!white||!gold){
    const breakParts=originalHTML.split(/<br\s*\/?\s*>/i).map(clean).filter(Boolean);
    const directSpan=sourceTitle.querySelector(':scope > span');
    if(breakParts.length>1){white=breakParts[0];gold=breakParts.slice(1).join(' ')}
    else if(directSpan){gold=directSpan.textContent.trim();white=plain.slice(0,Math.max(0,plain.length-gold.length)).trim()}
    else{
      const sentences=plain.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map(item=>item.trim()).filter(Boolean)||[];
      if(sentences.length>1){white=sentences[0];gold=sentences.slice(1).join(' ')}
      else{
        const words=plain.split(' '),split=Math.max(1,Math.ceil(words.length*.56));
        white=words.slice(0,split).join(' ');gold=words.slice(split).join(' ');
      }
    }
  }
  if(!gold){gold=white;white=''}

  const eyebrow=hero.querySelector('.eyebrow');
  const paragraphs=[...hero.querySelectorAll('p')].filter(node=>!node.classList.contains('eyebrow'));
  const description=paragraphs.find(node=>node.textContent.trim().length>35);
  const action=hero.querySelector('a.button,a.text-link,a.form-button,a[href*="#kontakt"],a[href*="#"]');
  const sourceRoot=sourceTitle.closest('.wrap')||sourceTitle.parentElement;

  hero.classList.add('domocil-unified-hero');
  if(originalImage)hero.style.setProperty('background-image',`url("${originalImage}")`,'important');
  sourceRoot?.classList.add('domocil-unified-source');

  const imageLayout=document.createElement('div');
  imageLayout.className='domocil-unified-image-layout';
  const imageTitle=document.createElement('h1');
  imageTitle.className='domocil-unified-image-title';
  if(custom.heroWhite&&custom.heroGold){
    imageTitle.classList.add('domocil-scroll-hero-title');
    imageTitle.setAttribute('aria-label',`${custom.heroWhite} ${custom.heroGold}`);
    let letterIndex=0;
    [custom.heroWhite,custom.heroGold].forEach((lineText,lineIndex)=>{
      const line=document.createElement('span');
      line.className=`domocil-hero-line${lineIndex?' domocil-hero-line--gold':''}`;
      lineText.split(/\s+/).filter(Boolean).forEach((word,wordIndex,words)=>{
        const wordWrap=document.createElement('span');
        wordWrap.className='domocil-hero-word';
        [...word].forEach(char=>{
          const letter=document.createElement('span');
          letter.className='domocil-hero-letter';
          letter.style.setProperty('--hero-letter-index',letterIndex++);
          letter.textContent=char;
          wordWrap.append(letter);
        });
        line.append(wordWrap);
        if(wordIndex<words.length-1)line.append(document.createTextNode(' '));
      });
      imageTitle.append(line);
    });
  }else imageTitle.textContent=custom.hero||`DOMOCIL ${custom.eyebrow||eyebrow?.textContent.trim()||plain}`;
  imageLayout.append(imageTitle);
  if(custom.heroTagline){
    const heroTagline=document.createElement('p');
    heroTagline.className='domocil-unified-hero-tagline';
    heroTagline.innerHTML=`<strong>${custom.heroTagline}</strong><span>Persönlich verantwortlich. Digital erreichbar. Alles aus einer Hand.</span>`;
    imageLayout.append(heroTagline);
  }
  hero.append(imageLayout);
  const blend=document.createElement('span');
  blend.className='domocil-hero-blend';
  blend.setAttribute('aria-hidden','true');
  hero.append(blend);
  const topBlend=document.createElement('span');
  topBlend.className='domocil-hero-top-blend';
  topBlend.setAttribute('aria-hidden','true');
  hero.append(topBlend);
  if(page==='index.html'){
    const sunlight=document.createElement('span');
    sunlight.className='domocil-sunlight';
    sunlight.setAttribute('aria-hidden','true');
    hero.append(sunlight);
    const positionSun=()=>{
      const scale=Math.max(hero.clientWidth/1536,hero.clientHeight/1024);
      sunlight.style.left=`${1048*scale-(1536*scale-hero.clientWidth)*.5}px`;
      sunlight.style.top=`${479*scale-(1024*scale-hero.clientHeight)*.2}px`;
    };
    new ResizeObserver(positionSun).observe(hero);
    positionSun();
  }

  if(custom.heroWhite){
    const revealHeroCopy=()=>{
      if(window.scrollY>10){
        hero.classList.add('domocil-hero-copy-visible');
        window.removeEventListener('scroll',revealHeroCopy);
      }
    };
    window.addEventListener('scroll',revealHeroCopy,{passive:true});
    requestAnimationFrame(revealHeroCopy);
  }

  const animateTitle=(title,first,second)=>{
    title.innerHTML='';
    let index=0;
    [first,second].forEach((text,lineIndex)=>{
      const line=document.createElement('span');
      line.className='domocil-flow-line';
      text.split(/\s+/).filter(Boolean).forEach((word,wordIndex,words)=>{
        const wordWrap=document.createElement('span');
        wordWrap.className='domocil-flow-word';
        [...word].forEach(char=>{
          const span=document.createElement('span');
          span.className='domocil-flow-char';
          span.style.setProperty('--char-index',index++);
          span.textContent=char;
          wordWrap.append(span);
        });
        line.append(wordWrap);
        if(wordIndex<words.length-1)line.append(document.createTextNode(' '));
      });
      title.append(line);
    });
  };

  if(custom.useExistingIntro){
    const intro=document.querySelector('.intro-vision');
    const title=intro?.querySelector('h2');
    if(intro&&title){
      intro.classList.add('domocil-unified-intro');
      const introEyebrow=intro.querySelector('.eyebrow');
      if(introEyebrow)introEyebrow.classList.add('domocil-unified-eyebrow');
      title.className='domocil-unified-flow-title';
      animateTitle(title,white,gold);
    }
  }else{
    const intro=document.createElement('section');
    intro.className='domocil-unified-intro';
    const grid=document.createElement('div');
    grid.className='domocil-unified-intro-grid';
    const statement=document.createElement('div');
    const introEyebrow=document.createElement('p');
    introEyebrow.className='domocil-unified-eyebrow';
    introEyebrow.textContent=custom.eyebrow||eyebrow?.textContent.trim()||'DOMOCIL Property Services';
    const title=document.createElement('h2');
    title.className='domocil-unified-flow-title';
    animateTitle(title,white,gold);
    statement.append(introEyebrow,title);
    const copy=document.createElement('div');
    copy.className='domocil-unified-copy';
    const paragraph=document.createElement('p');
    paragraph.textContent=custom.description||description?.textContent.trim()||fallbackDescription;
    copy.append(paragraph);
    if(action){
      const link=document.createElement('a');
      link.className='domocil-unified-link';
      link.href=action.getAttribute('href')||'#';
      link.textContent=`${action.textContent.replace(/→/g,'').trim()}  →`;
      copy.append(link);
    }
    grid.append(statement,copy);
    intro.append(grid);
    hero.insertAdjacentElement('afterend',intro);
  }

  const intros=[...document.querySelectorAll('.domocil-unified-intro')];
  if('IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
    }),{threshold:.18});
    intros.forEach(intro=>observer.observe(intro));
  }else intros.forEach(intro=>intro.classList.add('is-visible'));

  const decorateToneCopy=root=>{
    if(!root||root.dataset.toneReady)return;
    root.dataset.toneReady='true';
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const textNodes=[];
    let node;
    while((node=walker.nextNode()))textNodes.push(node);
    let index=0;
    textNodes.forEach(textNode=>{
      if(!textNode.nodeValue.trim())return;
      const fragment=document.createDocumentFragment();
      textNode.nodeValue.split(/(\s+)/).filter(Boolean).forEach(part=>{
        if(/^\s+$/.test(part)){fragment.append(document.createTextNode(part));return}
        const word=document.createElement('span');
        word.className='domocil-copy-word';
        [...part].forEach(character=>{
          const span=document.createElement('span');
          span.className='domocil-copy-char';
          span.style.setProperty('--copy-index',index++);
          span.textContent=character;
          word.append(span);
        });
        fragment.append(word);
      });
      textNode.replaceWith(fragment);
    });
  };
  const storyBlocks=[...document.querySelectorAll('.vision-story')];
  const generatedCopyBlocks=[...document.querySelectorAll('.domocil-unified-copy,.intro-text:not(.vision-story),.administration-copy,.intro-copy,.discreet-aside,.private-alert,.notice,.changeover-note')].filter(copy=>!copy.closest('.domocil-unified-source'));
  generatedCopyBlocks.forEach(copy=>copy.classList.add('domocil-reference-copy'));
  const toneCopyRoots=[...storyBlocks,...generatedCopyBlocks.flatMap(copy=>[...copy.querySelectorAll('p')])];
  toneCopyRoots.forEach(decorateToneCopy);
  const toneTitles=[...document.querySelectorAll('.domocil-unified-flow-title')];
  const dark=[128,111,98],light=[247,235,220];
  let toneFrame=0;
  const updateTone=()=>{
    toneFrame=0;
    toneTitles.forEach(title=>{
      if(title.closest('.architecture-reading'))return;
      title.classList.add('domocil-scroll-tone');
      const rect=title.getBoundingClientRect();
      const chars=[...title.querySelectorAll('.domocil-flow-char')];
      const progress=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.max(0,Math.min(1,(innerHeight*.8-rect.top)/(Math.max(rect.height,1)+innerHeight*.28)));
      chars.forEach((char,index)=>{
        const threshold=chars.length>1?index/(chars.length-1):0;
        const intensity=Math.max(0,Math.min(1,(progress-threshold)*7+.18));
        const color=dark.map((value,channel)=>Math.round(value+(light[channel]-value)*intensity));
        char.style.color=`rgb(${color.join(',')})`;
        char.style.opacity=String(.5+intensity*.5);
      });
    });
    storyBlocks.forEach(story=>{
      if(story.closest('.architecture-reading'))return;
      const rect=story.getBoundingClientRect();
      const chars=[...story.querySelectorAll('.domocil-copy-char')];
      const progress=Math.max(0,Math.min(1,(innerHeight*.84-rect.top)/(Math.max(rect.height,1)+innerHeight*.18)));
      story.style.setProperty('--story-progress',String(progress));
      chars.forEach((char,index)=>{
        const threshold=chars.length>1?index/(chars.length-1):0;
        const intensity=Math.max(0,Math.min(1,(progress-threshold)*5+.12));
        const color=dark.map((value,channel)=>Math.round(value+(light[channel]-value)*intensity));
        char.style.color=`rgb(${color.join(',')})`;
        char.style.opacity=String(.46+intensity*.54);
      });
    });
    generatedCopyBlocks.forEach(copy=>{
      const rect=copy.getBoundingClientRect();
      const progress=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.max(0,Math.min(1,(innerHeight*.82-rect.top)/(Math.max(rect.height,1)+innerHeight*.2)));
      copy.style.setProperty('--copy-line-progress',String(progress));
    });
    toneCopyRoots.filter(root=>!root.classList.contains('vision-story')).forEach(root=>{
      if(root.closest('.architecture-reading'))return;
      const rect=root.getBoundingClientRect();
      const chars=[...root.querySelectorAll('.domocil-copy-char')];
      const progress=Math.max(0,Math.min(1,(innerHeight*.84-rect.top)/(Math.max(rect.height,1)+innerHeight*.18)));
      chars.forEach((char,index)=>{
        const threshold=chars.length>1?index/(chars.length-1):0;
        const intensity=Math.max(0,Math.min(1,(progress-threshold)*5+.12));
        const color=dark.map((value,channel)=>Math.round(value+(light[channel]-value)*intensity));
        char.style.color=`rgb(${color.join(',')})`;
        char.style.opacity=String(.46+intensity*.54);
      });
    });
  };
  const requestToneUpdate=()=>{if(!toneFrame)toneFrame=requestAnimationFrame(updateTone)};
  addEventListener('scroll',requestToneUpdate,{passive:true});
  addEventListener('resize',requestToneUpdate,{passive:true});
  updateTone();

  if(page==='index.html'){
    const story=document.querySelector('.intro-vision');
    if(story){
      story.classList.add('domocil-story-reserved');
    }
    const lifecycle=document.querySelector('.lifecycle');
    if(lifecycle&&!document.body.classList.contains('homepage-architecture')){
      document.querySelector('.domocil-unified-intro').insertAdjacentElement('afterend',lifecycle);
      lifecycle.className='lifecycle domocil-orbit-section';
      lifecycle.innerHTML=`
        <div class="domocil-orbit-wrap">
          <div class="domocil-orbit-stage">
            <svg class="domocil-orbit-lines" viewBox="0 0 800 800" aria-hidden="true">
              <circle class="orbit-ring orbit-ring--outer" cx="400" cy="400" r="344"></circle>
              <circle class="orbit-ring orbit-ring--middle" cx="400" cy="400" r="274"></circle>
              <circle class="orbit-ring orbit-ring--inner" cx="400" cy="400" r="205"></circle>
              <circle class="orbit-arc orbit-arc--one" cx="400" cy="400" r="344"></circle>
              <circle class="orbit-arc orbit-arc--two" cx="400" cy="400" r="274"></circle>
              <circle class="orbit-arc orbit-arc--three" cx="400" cy="400" r="205"></circle>
            </svg>
            <div class="domocil-orbit-center">
              <p class="domocil-orbit-kicker">Sie besitzen ein Domizil.</p>
              <h2>DOMOCIL übernimmt<br>den Betrieb.</h2>
              <p>Verwaltung, Betreuung, Aufwertung &amp; Veräußerung – verbunden zu einem Premium Service für hochwertige Immobilien &amp; Eigentümer. <strong>DIGITAL.</strong></p>
            </div>
            <nav class="domocil-orbit-links" aria-label="DOMOCIL Leistungsbereiche">
              <a class="domocil-orbit-link domocil-orbit-link--one" href="verwalten.html">Verwaltung</a>
              <a class="domocil-orbit-link domocil-orbit-link--two" href="mydomocil.html">Betreuung</a>
              <a class="domocil-orbit-link domocil-orbit-link--three" href="signature-value-up.html">Aufwertung</a>
              <a class="domocil-orbit-link domocil-orbit-link--four" href="immobilienverkauf.html">Veräußerung</a>
            </nav>
          </div>
        </div>`;
      const links=[...lifecycle.querySelectorAll('.domocil-orbit-link')];
      const arc=lifecycle.querySelector('.orbit-arc--one');
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');
      let lightFrame=0;
      const illuminate=()=>{
        const matrix=new DOMMatrixReadOnly(getComputedStyle(arc).transform);
        const angle=Math.atan2(matrix.b,matrix.a);
        const stage=lifecycle.querySelector('.domocil-orbit-stage').getBoundingClientRect();
        links.forEach(link=>{
          const rect=link.getBoundingClientRect();
          const target=Math.atan2(rect.y+rect.height/2-stage.y-stage.height/2,rect.x+rect.width/2-stage.x-stage.width/2);
          const distance=Math.abs(Math.atan2(Math.sin(target-angle-.56),Math.cos(target-angle-.56)));
          const glow=Math.max(0,1-distance/.85);
          link.style.setProperty('--signal',glow.toFixed(3));
        });
        lightFrame=requestAnimationFrame(illuminate);
      };
      if('IntersectionObserver' in window){
        new IntersectionObserver(([entry])=>{
          cancelAnimationFrame(lightFrame);
          if(entry.isIntersecting&&!reduced.matches)illuminate();
        }).observe(lifecycle);
      }
      if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const orbitObserver=new IntersectionObserver(([entry])=>{
          if(!entry.isIntersecting)return;
          lifecycle.classList.add('is-visible');
          orbitObserver.disconnect();
        },{threshold:.18});
        orbitObserver.observe(lifecycle);
      }else lifecycle.classList.add('is-visible');
    }
  }

  if(page==='immobilien.html'){
    const packages=document.querySelector('.packages');
    const packageCards=[...document.querySelectorAll('.package-grid .package')];
    if(packages&&packageCards.length){
      packages.classList.add('domocil-concept-cases');
      const visuals=[
        {src:'hero-domocil-v5-no-island.png',alt:'Hochwertig präsentierte DOMOCIL Immobilie'},
        {src:'assets/signature-value-up/wohnung-vorher-nachher-gesamt.png',alt:'Wohnung vor und nach einer gezielten DOMOCIL Signature Aufwertung'}
      ];
      packageCards.forEach((card,index)=>{
        if(card.dataset.caseReady)return;
        card.dataset.caseReady='true';
        const content=document.createElement('div');
        content.className='domocil-package-content';
        while(card.firstChild)content.append(card.firstChild);
        const visual=document.createElement('figure');
        visual.className='domocil-package-visual';
        const image=document.createElement('img');
        image.src=visuals[index]?.src||visuals[0].src;
        image.alt=visuals[index]?.alt||'';
        image.loading='lazy';
        image.decoding='async';
        visual.append(image);
        card.append(visual,content);
      });
    }
  }

  document.querySelectorAll('footer p').forEach(item=>{
    if(/Immobilien\.\s*(Ein System|Ein Lebenszyklus lang)\.?/i.test(item.textContent.trim()))item.textContent='Das Betriebssystem für Immobilien.';
  });
})();
