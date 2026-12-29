(function(){
document.querySelectorAll('.gra audio').forEach(function(a){function bez(){a.parentNode.classList.add('bez')}a.addEventListener('error',bez);if(a.error||a.networkState===3)bez()});
var s=document.createElement('div');s.id='ekran';s.innerHTML='<div style="height:100%"></div><button class="btn alt" data-p hidden>Pauza</button><button class="btn alt" data-z>Zamknij</button>';document.body.appendChild(s);
var grane=null,pz=s.querySelector('[data-p]');function stan(){if(grane)pz.textContent=grane.paused?'Wznów':'Pauza'}
document.querySelectorAll('.gra audio').forEach(function(a){['play','pause','ended'].forEach(function(z){a.addEventListener(z,stan)})});
pz.addEventListener('click',function(){if(!grane)return;if(grane.paused)grane.play().catch(function(){});else grane.pause()});
function koniec(){s.classList.remove('on');if(grane)grane.pause();grane=null;pz.hidden=true;if(document.fullscreenElement)document.exitFullscreen()}
s.querySelector('[data-z]').addEventListener('click',koniec);
document.addEventListener('keydown',function(e){if(e.key==='Escape')koniec()});
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement)koniec()});
document.addEventListener('click',function(e){var b=e.target.closest('[data-plansza],[data-kopiuj]');if(!b)return;var k=document.getElementById(b.dataset.plansza||b.dataset.kopiuj);
if(b.dataset.plansza){var w=s.firstChild;w.textContent='';w.appendChild(k.querySelector('template').content.cloneNode(true));s.classList.add('on');if(s.requestFullscreen)s.requestFullscreen().catch(function(){});
grane=k.querySelector('.gra').classList.contains('bez')?null:k.querySelector('audio');pz.hidden=!grane;if(grane){stan();grane.play().catch(function(){})}}
else{var t=[].map.call(k.querySelectorAll('.czyt p:not(.stop)'),function(p){return p.textContent}).join('\n\n').replace(/\u00a0/g,' ');navigator.clipboard.writeText(t).then(function(){b.textContent='Skopiowano';setTimeout(function(){b.textContent='Kopiuj tekst'},2000)}).catch(function(){b.textContent='Zaznacz tekst ręcznie'})}});
})();