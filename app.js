(function(){
var L = window.LOTM;
window.byKey = function(k){ return L.pathways.find(function(p){return p.key===k;}); };
window.esc = function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
window.buildNav = function(active){
  var f=document.createElement('div'); f.className='fog'; f.setAttribute('aria-hidden','true'); f.innerHTML='<i></i><i></i><i></i>'; document.body.appendChild(f);
  var items=[['index.html','Home'],['pathways.html','Pathways'],['creator.html','Creator'],['Beyond_the_Fog_Players_Handbook.pdf','Handbook']];
  var h = '<b>BEYOND THE FOG<span class="v">v'+L.version+'</span></b>' + items.map(function(i){ return '<a href="'+i[0]+'"'+(i[2]||i[1]===active?' class="on"':'')+'>'+i[1]+'</a>'; }).join('');
    var n = document.createElement('nav'); n.innerHTML = h; document.body.insertBefore(n, document.body.firstChild);
};
window.SEQ_LABEL = function(step){ var i=step-1; return L.SEQ[i] + ['a','b','c'][i%3]; };
window.MOD = function(s){ return Math.floor((s-10)/2); };
window.SIGN = function(n){ return (n>=0?'+':'')+n; };
})();
