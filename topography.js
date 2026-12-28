(() => {
  'use strict';
  // Temporary design pause; set true to restore the preserved contour layers.
  const TOPOGRAPHY_ENABLED = false;
  if (!TOPOGRAPHY_ENABLED) return;
  const init = () => {
    if (document.querySelector('.site-topography')) return;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return;
    canvas.className = 'site-topography';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    document.body.classList.add('has-topography');
    if (/\/(weg-verwaltung|mietverwaltung|sondereigentumsverwaltung)\.html$/.test(location.pathname)) document.body.classList.add('management-detail');
    // Each opaque panel receives the same viewport-aligned relief, behind its text.
    const darkCanvas = document.createElement('canvas');
    const darkContext = darkCanvas.getContext('2d');
    const surfaces = new Map();
    const visible = new Set();
    const visibility = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target);
        else {
          visible.delete(entry.target);
          const layer=surfaces.get(entry.target)?.canvas;
          if(layer){layer.style.width='0px';layer.style.height='0px';}
        }
      });
      copyRelief();
    }, {rootMargin:'60px'});
    const scanSurfaces = () => {
      document.querySelectorAll('main, main section, main article, main aside, main [class*="card"], main .marketing-transition, main .verwaltung-transition, main .soft-story-transition, main .theme-surface-dark, main .theme-surface-orange, main .package, main .weg-promise, main .door, main .final-cta, main .consultation, body > footer, .changeover-disclosure').forEach(surface => {
        if (surface.closest('.domocil-unified-source,[hidden]')) return;
        const style = getComputedStyle(surface);
        if (style.display === 'none' || style.backgroundImage.includes('url(')) return;
        let channels = style.backgroundColor.match(/[\d.]+/g)?.map(Number) || [0,0,0,0];
        if ((channels[3] ?? 1) < .5 && style.backgroundImage !== 'none') {
          const stops = (style.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(color => color.match(/[\d.]+/g).map(Number));
          channels = stops.find(color => (color[3] ?? 1) > .5) || channels;
        }
        const opaque = (channels[3] ?? 1) > .5;
        if (!opaque && style.backgroundImage === 'none') return;
        const orange = channels[0] > 120 && channels[0] > channels[2] * 1.45;
        const light = (channels[0] + channels[1] + channels[2]) / 3 > 150;
        surface.classList.toggle('topography-orange', orange);
        if (surfaces.has(surface)) { surfaces.get(surface).dark = orange || light; return; }
        surface.classList.add('topography-panel');
        if (style.position === 'static') surface.classList.add('topography-positioned');
        if (orange) surface.classList.add('topography-orange');
        const relief = document.createElement('canvas');
        relief.className = 'topography-relief'; relief.setAttribute('aria-hidden','true');
        surface.prepend(relief);
        surfaces.set(surface, {canvas:relief,context:relief.getContext('2d'),dark:orange || light});
        visibility.observe(surface);
      });
    };
    scanSurfaces();
    window.addEventListener('load', scanSurfaces, {once:true});
    document.addEventListener('domocil:surfaces-updated',scanSurfaces);
    let surfaceTimer;
    new MutationObserver(records => {
      if (!records.some(record => [...record.addedNodes].some(node => node.nodeType === 1 &&
        (node.matches('section,article,link[rel="stylesheet"]') || node.querySelector('section,article'))))) return;
      clearTimeout(surfaceTimer); surfaceTimer = setTimeout(scanSurfaces,120);
    }).observe(document.documentElement,{childList:true,subtree:true});
    const copyRelief = () => {
      if (!width || !height) return;
      const ratio = canvas.width / width;
      visible.forEach(surface => {
        if (!surface.isConnected) {visible.delete(surface); surfaces.delete(surface); visibility.unobserve(surface); return;}
        const rect = surface.getBoundingClientRect();
        const left = Math.max(0,rect.left), top = Math.max(0,rect.top);
        const right = Math.min(width,rect.right), bottom = Math.min(height,rect.bottom);
        const w = Math.ceil(right-left), h = Math.ceil(bottom-top);
        if (w <= 0 || h <= 0) {
          const layer=surfaces.get(surface)?.canvas;
          if(layer){layer.style.width='0px';layer.style.height='0px';}
          return;
        }
        const item = surfaces.get(surface), layer = item.canvas;
        const pixelW = Math.ceil(w*ratio), pixelH = Math.ceil(h*ratio);
        if (layer.width !== pixelW || layer.height !== pixelH) {layer.width=pixelW; layer.height=pixelH;}
        layer.style.width=w+'px'; layer.style.height=h+'px';
        layer.style.left=(left-rect.left-surface.clientLeft)+'px';
        layer.style.top=(top-rect.top-surface.clientTop)+'px';
        item.context.clearRect(0,0,layer.width,layer.height);
        item.context.drawImage(item.dark?darkCanvas:canvas,left*ratio,top*ratio,w*ratio,h*ratio,0,0,layer.width,layer.height);
      });
    };
    window.addEventListener('scroll',copyRelief,{passive:true});
    document.addEventListener('toggle',()=>{scanSurfaces();copyRelief();},true);

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, columns = 0, rows = 0, field;
    let frame = 0, lastPaint = 0, elapsed = 0, previousTime = 0;
    const step = 9;
    const levels = 15;
    const resize = () => {
      width = innerWidth; height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      darkCanvas.width=canvas.width; darkCanvas.height=canvas.height;
      darkContext.setTransform(ratio,0,0,ratio,0,0);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      columns = Math.ceil(width / step) + 1;
      rows = Math.ceil(height / step) + 1;
      field = new Float32Array(columns * rows);
      paint();
    };
    const paint = () => {
      const phase = elapsed / 1000 * Math.PI * 2 / 110;
      const aspect = width / height;
      // Slowly changing elevation, rather than moving a flat background image.
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
          const u = x * step / width, v = y * step / height;
          const warpedX = u + .035 * Math.sin(v * 8 + phase * .7);
          const warpedY = v + .025 * Math.sin(u * 10 - phase * .55);
          const hill = (cx, cy, sx, sy) => Math.exp(-(((warpedX - cx) / sx) ** 2 + ((warpedY - cy) / sy) ** 2));
          field[y * columns + x] =
            hill(.18 + .045 * Math.sin(phase), 1.08, .38 / Math.sqrt(aspect), .52) * 1.25 +
            hill(.84, -.13 + .055 * Math.cos(phase * .8), .48, .47) * 1.1 +
            hill(1.12, .91, .32, .31 + .025 * Math.sin(phase)) * .9 +
            .055 * Math.sin(warpedX * 15 + warpedY * 9 + phase * .4) +
            .025 * Math.cos(warpedY * 23 - warpedX * 11 - phase * .6);
        }
      }
      context.clearRect(0, 0, width, height);
      darkContext.clearRect(0,0,width,height);
      const reveal = reduced.matches ? 1 : Math.min(1, .35 + elapsed / 6500);
      for (let level = 0; level < levels; level++) {
        const elevation = .12 + level * .069;
        const path = new Path2D();
        for (let y = 0; y < rows - 1; y++) {
          for (let x = 0; x < columns - 1; x++) {
            const i = y * columns + x;
            const a = field[i], b = field[i + 1], c = field[i + columns + 1], d = field[i + columns];
            if ((a >= elevation) === (b >= elevation) && (a >= elevation) === (c >= elevation) && (a >= elevation) === (d >= elevation)) continue;
            const values = [a, b, c, d];
            const points = [];
            const corners = [[x * step, y * step], [(x + 1) * step, y * step], [(x + 1) * step, (y + 1) * step], [x * step, (y + 1) * step]];
            for (let edge = 0; edge < 4; edge++) {
              const next = (edge + 1) % 4;
              if ((values[edge] >= elevation) === (values[next] >= elevation)) continue;
              const t = (elevation - values[edge]) / (values[next] - values[edge]);
              points.push([corners[edge][0] + t * (corners[next][0] - corners[edge][0]), corners[edge][1] + t * (corners[next][1] - corners[edge][1])]);
            }
            // Resolve ambiguous saddle cells according to the centre elevation.
            if (points.length === 4 && values.reduce((sum, value) => sum + value, 0) / 4 >= elevation) points.push(points.shift());
            for (let p = 0; p + 1 < points.length; p += 2) {
              path.moveTo(...points[p]); path.lineTo(...points[p + 1]);
            }
          }
        }
        const emergence = Math.max(0, Math.min(1, reveal * 2 - level / levels));
        context.globalAlpha = emergence;
        // Fine contours with a small edge highlight, without raised cast shadows.
        context.lineWidth = level % 5 === 0 ? 1 : .65;
        context.strokeStyle='rgba(15,9,5,.22)'; context.stroke(path);
        context.save(); context.translate(0,-.65);
        context.strokeStyle=level%5===0?'rgba(211,173,123,.28)':'rgba(226,205,176,.18)';
        context.stroke(path); context.restore();
        darkContext.globalAlpha=emergence;
        darkContext.lineWidth=level%5===0?1:.65;
        darkContext.strokeStyle=level%5===0?'rgba(20,14,9,.25)':'rgba(25,16,9,.16)';
        darkContext.stroke(path);
        darkContext.save(); darkContext.translate(0,-.65);
        darkContext.lineWidth=.5; darkContext.strokeStyle='rgba(255,228,167,.12)';
        darkContext.stroke(path); darkContext.restore();
      }
      context.globalAlpha = 1;
      darkContext.globalAlpha = 1;
      copyRelief();
      canvas.classList.add('is-ready');
    };
    const animate = now => {
      frame = 0;
      if (document.hidden || reduced.matches) { previousTime = 0; return; }
      if (previousTime) elapsed += Math.min(now - previousTime, 100);
      previousTime = now;
      if (now - lastPaint >= 1000 / 20) { paint(); lastPaint = now; }
      frame = requestAnimationFrame(animate);
    };
    const resume = () => {
      cancelAnimationFrame(frame); previousTime = 0;
      if (reduced.matches) { paint(); return; }
      if (!document.hidden) frame = requestAnimationFrame(animate);
    };
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', resume);
    reduced.addEventListener('change', resume);
    resize(); resume();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
