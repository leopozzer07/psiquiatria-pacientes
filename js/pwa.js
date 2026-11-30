/* Instalación como app (PWA): funcionamiento sin internet y aviso para agregar a la pantalla de inicio */
(function(){
 if('serviceWorker' in navigator){
  window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
 }
 var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
 if(standalone) return;
 var off = false; try { off = localStorage.getItem('install_hint_off') === '1'; } catch(e){}
 if(off) return;
 var ua = navigator.userAgent || '';
 var ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
 var deferred = null;
 function close(forever){
  var d = document.getElementById('installHint'); if(d) d.remove();
  if(forever){ try { localStorage.setItem('install_hint_off','1'); } catch(e){} }
 }
 function show(){
  if(document.getElementById('installHint')) return;
  var d = document.createElement('div'); d.id = 'installHint'; d.className = 'install-hint';
  var txt = ios
   ? '<b class="ih-t">Instalá la app en tu iPhone</b>En Safari, tocá el botón <b>Compartir</b> (el cuadrado con la flecha hacia arriba) y elegí <b>"Agregar a pantalla de inicio"</b>. Así funciona sin internet.'
   : '<b class="ih-t">Instalá la app</b>Agregala a tu pantalla de inicio para usarla como una app, también sin internet.';
  d.innerHTML = txt + '<div class="ih-row">' + (deferred ? '<button class="ih-ok" id="ihOk">Instalar</button>' : '') + '<button class="ih-no" id="ihNo">' + (deferred ? 'Ahora no' : 'Entendido') + '</button></div>';
  document.body.appendChild(d);
  var ok = document.getElementById('ihOk');
  if(ok) ok.onclick = function(){ deferred.prompt(); deferred.userChoice.finally(function(){ deferred = null; close(true); }); };
  document.getElementById('ihNo').onclick = function(){ close(true); };
 }
 window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); deferred = e; close(false); show(); });
 window.addEventListener('appinstalled', function(){ close(true); });
 if(ios) setTimeout(show, 2500);
})();
