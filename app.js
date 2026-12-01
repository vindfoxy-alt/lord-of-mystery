(function(){
var L = window.LOTM;
window.byKey = function(k){ return L.pathways.find(function(p){return p.key===k;}); };
window.esc = function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
window.buildNav = function(active){
  var f=document.createElement('div'); f.className='fog'; f.setAttribute('aria-hidden','true'); f.innerHTML='<i></i><i></i><i></i>'; document.body.appendChild(f);
  var items=[['index.html','Home'],['pathways.html','Pathways'],['creator.html','Creator'],['Beyond_the_Fog_Players_Handbook.pdf','Handbook']];
  var h = '<b>BEYOND THE FOG<span class="v">v'+L.version+'</span><span class="wip">IN PROGRESS</span></b>' + items.map(function(i){ return '<a href="'+i[0]+'"'+(i[2]||i[1]===active?' class="on"':'')+'>'+i[1]+'</a>'; }).join('');
    var n = document.createElement('nav'); n.innerHTML = h; document.body.insertBefore(n, document.body.firstChild);
};
window.SEQ_LABEL = function(step){ return String(L.SEQ[step-1]); };
window.MOD = function(s){ return Math.floor((s-10)/2); };
window.SIGN = function(n){ return (n>=0?'+':'')+n; };
})();

window.XRP={"c4ins": 18, "c4mad": 19, "c3seq": 14, "c3act": 16, "c3steps": 13, "c4gifts": 18, "c5groups": 22, "c2der": 10, "c2ab": 10, "c2save": 12, "c2persona": 12, "c8rit": 204, "c8items": 205, "c8combat": 203, "c7weap": 200};
window.XRL=[[/\b(?:Insanity Limit|Overreach(?:es|ing)?|Insanity)\b/,'c4ins'],[/\b(?:Madness Stages?|Madness table|Scars?)\b/,'c4mad'],[/\b(?:Advancement Save|Sequence Boon|Sequence advancement)\b/,'c3seq'],[/\b(?:Acting Marks?|Acting Principle|Acting Method)\b/,'c3act'],[/\b(?:Spirituality slots?)\b/,'c3steps'],[/\b(?:Gifts?|Techniques?|short rests?|long rests?)\b/,'c4gifts'],[/\b(?:Group buffs?|side effects?)\b/,'c5groups'],[/\b(?:Proficiency [Bb]onus|Armor Class|hit points|Initiative)\b/,'c2der'],[/\b(?:death saving throws?|saving throws?|saves?)\b/,'c2save'],[/\b(?:Sealed Artifacts?)\b/,'c8items'],[/\b(?:Ritual Craft|rituals?|divination)\b/,'c8rit'],[/\b(?:death saves?|opportunity attacks?)\b/,'c8combat']];
window.XR=function(h){ var seen={}; return String(h).split(/(<[^>]*>)/).map(function(t){ if(t.charAt(0)==='<'||!t.trim()) return t; var pos=0,res=''; for(;;){ var best=null; XRL.forEach(function(r){ if(seen[r[1]]) return; var m=r[0].exec(t.slice(pos)); if(m&&(!best||m.index<best.m.index)) best={m:m,a:r[1]}; }); if(!best) break; var st=pos+best.m.index; res+=t.slice(pos,st)+'<a class="x" target="_blank" href="Beyond_the_Fog_Players_Handbook.pdf#page='+XRP[best.a]+'">'+best.m[0]+'</a>'; seen[best.a]=1; pos=st+best.m[0].length; } return res+t.slice(pos); }).join(''); };
