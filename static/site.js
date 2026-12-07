/* Shared helpers for every page. Plain JavaScript, no libraries. */
(function(){
'use strict';
var b=document.getElementById('burger'),m=document.getElementById('mnav');
if(b&&m){
  b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded','false')}});
}
/* h('div', {class:'x'}, ['text', childNode]) builds nodes with textContent only, so nothing is ever read as HTML. */
function h(tag,attrs,kids){
  var e=document.createElement(tag);
  if(attrs)Object.keys(attrs).forEach(function(k){if(attrs[k]!=null&&attrs[k]!==false)e.setAttribute(k,attrs[k])});
  (kids==null?[]:Array.isArray(kids)?kids:[kids]).forEach(function(c){
    if(c==null||c===false)return;
    e.appendChild(typeof c==='string'||typeof c==='number'?document.createTextNode(String(c)):c);
  });
  return e;
}
function money(n){return '₱'+Number(n).toLocaleString('en-PH')}
function loadOffers(){
  return fetch('/api/offers',{headers:{'Accept':'application/json'}}).then(function(r){if(!r.ok)throw new Error('bad');return r.json()});
}
function badge(status){
  var open=status==='open for reservations'||status==='open';
  var label=status==='open for reservations'?'Open for reservations':status==='coming soon'?'Coming soon':status==='open'?'Free, open now':status;
  return h('span',{'class':'badge'+(open?' open':'')},label);
}
function ul(items){return h('ul',null,(items||[]).map(function(t){return h('li',null,t)}))}
/* Referral links list. Always shown with the disclosure sentence. */
function affiliate(box,data){
  var a=data&&data.recommended_tools_and_affiliate; if(!a||!box)return;
  box.textContent='';
  box.appendChild(h('p',{'class':'notice'},a.disclosure));
  var titles=a.group_titles||{};
  ['taught','other'].forEach(function(grp){
    var items=a.links.filter(function(l){return (l.group||'taught')===grp}); if(!items.length)return;
    if(titles[grp])box.appendChild(h('h3',null,titles[grp]));
    var g=h('div',{'class':'aff'});
    items.forEach(function(l){
      var kids=[h('h3',null,l.name),h('p',null,l.use)];
      if(l.url)kids.push(h('a',{'class':'btn small ghost',href:l.url,target:'_blank',rel:'sponsored noopener noreferrer'},'Open '+l.name+' (referral link)'));
      g.appendChild(h('div',{'class':'card'},kids));
    });
    box.appendChild(g);
  });
}
window.Site={h:h,money:money,loadOffers:loadOffers,badge:badge,ul:ul,affiliate:affiliate};
})();
