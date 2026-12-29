(function(){
var b=document.body,m=document.getElementById('menu');
if(m)m.addEventListener('click',function(){var o=b.classList.toggle('menu');m.setAttribute('aria-expanded',o);m.textContent=o?'Zamknij':'Menu'});
document.addEventListener('click',function(e){if(b.classList.contains('menu')&&!e.target.closest('.side')&&e.target!==m)m.click();if(e.target.closest('[data-print]'))window.print()});
var c=document.querySelector('.side [aria-current]');if(c&&c.offsetTop>innerHeight-120)document.querySelector('.side').scrollTop=c.offsetTop-200;
var f=[].slice.call(document.querySelectorAll('.fr')),i=0,p=document.querySelector('[data-present]');
if(!p||!f.length)return;
function show(n){f[i].classList.remove('on');i=Math.max(0,Math.min(f.length-1,n));f[i].classList.add('on')}
function stop(){b.classList.remove('present');if(document.fullscreenElement)document.exitFullscreen();f[i].scrollIntoView()}
p.addEventListener('click',function(){b.classList.add('present');show(0);p.blur();if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(function(){})});
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&b.classList.contains('present'))stop()});
document.addEventListener('keydown',function(e){if(!b.classList.contains('present'))return;
if(['ArrowRight','PageDown',' ','Enter'].indexOf(e.key)>-1){e.preventDefault();show(i+1)}
else if(['ArrowLeft','PageUp'].indexOf(e.key)>-1){e.preventDefault();show(i-1)}else if(e.key==='Escape')stop()});
document.querySelector('.deck').addEventListener('click',function(e){if(b.classList.contains('present'))show(i+(e.clientX<innerWidth/3?-1:1))});
})();

/* łagodne pojawianie się elementów podczas przewijania */
(function(){
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var e=[].slice.call(document.querySelectorAll('.pas,.os li,.cards .card,.schodki .card,.links li,.plan li,.say li,.two .box,main>.wrap>.box,.lista li'));
if(!e.length)return;
var h=innerHeight;
e=e.filter(function(x){return x.getBoundingClientRect().top>h*.92});
e.forEach(function(x){x.classList.add('ruch');if(x.closest('.plan,.say')){var n=[].indexOf.call(x.parentNode.children,x);x.classList.add(n%2?'prawo':'lewo')}});
document.documentElement.classList.add('js');
function pokaz(t){if(t.classList.contains('jest'))return;o.unobserve(t);t.classList.add('jest');setTimeout(function(){t.classList.remove('ruch','lewo','prawo','jest')},800)}
var o=new IntersectionObserver(function(z){z.forEach(function(w){if(w.isIntersecting)pokaz(w.target)})},{rootMargin:'0px 60px -5% 60px'});
e.forEach(function(x){o.observe(x)});
addEventListener('scroll',function(){e=e.filter(function(x){if(x.getBoundingClientRect().top<innerHeight*.9){pokaz(x);return false}return true})},{passive:true});
})();
