(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('ww-visible');observer.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll('.ww-card,.ww-process li').forEach(el=>{el.classList.add('ww-reveal');observer.observe(el)});
})();
