(function(){
var L = window.LOTM;
window.byKey = function(k){ return L.pathways.find(function(p){return p.key===k;}); };
window.esc = function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
// text size control, remembered on this device
var fs = 20;
try { fs = parseInt(localStorage.getItem('lotm_fs')||'20',10) || 20; } catch(e){}
function applyFs(){ document.documentElement.style.setProperty('--fs', fs+'px'); try{localStorage.setItem('lotm_fs',fs);}catch(e){} }
applyFs();
window.buildNav = function(active){
  var f=document.createElement('div'); f.className='fog'; f.setAttribute('aria-hidden','true'); f.innerHTML='<i></i><i></i><i></i>'; document.body.appendChild(f);
  var items=[['index.html','Home'],['pathways.html','Pathways'],['creator.html','Creator'],['Beyond_the_Fog_Players_Handbook.pdf','Handbook']];
  var h = '<b>BEYOND THE FOG<span class="v">v'+L.version+'</span></b>' + items.map(function(i){ return '<a href="'+i[0]+'"'+(i[2]||i[1]===active?' class="on"':'')+'>'+i[1]+'</a>'; }).join('');
  h += '<button id="fsm" aria-label="Smaller text">A&minus;</button><button id="fsp" aria-label="Bigger text">A+</button>';
  var n = document.createElement('nav'); n.innerHTML = h; document.body.insertBefore(n, document.body.firstChild);
  document.getElementById('fsm').onclick=function(){ fs=Math.max(14,fs-2); applyFs(); };
  document.getElementById('fsp').onclick=function(){ fs=Math.min(34,fs+2); applyFs(); };
};
window.SEQ_LABEL = function(step){ var i=step-1; return L.SEQ[i] + ['a','b','c'][i%3]; };
window.MOD = function(s){ return Math.floor((s-10)/2); };
window.SIGN = function(n){ return (n>=0?'+':'')+n; };
})();
