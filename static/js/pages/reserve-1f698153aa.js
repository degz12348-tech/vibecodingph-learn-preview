(function(){
'use strict';
var h=Site.h, $=function(i){return document.getElementById(i)};
var offers=[], byId={};
var q=new URLSearchParams(location.search);
function fillLevels(){
  var o=byId[$('offer').value], sel=$('level'); sel.textContent='';
  if(!o||!o.levels){$('levelbox').hidden=true;return}
  $('levelbox').hidden=false;
  sel.appendChild(h('option',{value:'unsure'},'I am not sure yet'));
  o.levels.forEach(function(l){sel.appendChild(h('option',{value:String(l.level)},'Level '+l.level+': '+l.name+(l.status==='coming soon'?' (coming soon)':'')))});
  sel.appendChild(h('option',{value:'all'},'All levels'));
  var want=q.get('level'); if(want&&Array.prototype.some.call(sel.options,function(x){return x.value===want}))sel.value=want;
}
Site.loadOffers().then(function(d){
  var sel=$('offer');
  function add(group,items){
    var g=h('optgroup',{label:group});
    items.forEach(function(o){byId[o.id]=o;g.appendChild(h('option',{value:o.id},o.name))});
    sel.appendChild(g);
  }
  add('Free',d.free.filter(function(o){return o.id!=='free-academy'}));
  add('Paid programs',d.paid_programs);
  add('Templates and tools',d.tools.filter(function(t){return !t.free}));
  add('For teams',[{id:d.team_quote.id,name:d.team_quote.name+' (request a quote)'}]);
  var want=q.get('offer'); if(want&&byId[want])sel.value=want;
  fillLevels();
}).catch(function(){$('err').textContent='The list of offers did not load. Please reload the page.'});
$('offer').addEventListener('change',fillLevels);
$('rf').addEventListener('submit',function(e){
  e.preventDefault();
  var err=$('err'); err.textContent='';
  var body={
    name:$('name').value.trim(),email:$('email').value.trim(),mobile:$('mobile').value.trim(),
    offer:$('offer').value,level:$('levelbox').hidden?'':$('level').value,
    message:$('message').value.trim(),consent:$('consent').checked,website:$('website').value
  };
  if(!body.offer){err.textContent='Please choose what you want to reserve.';return}
  if(!body.name){err.textContent='Please write your name.';$('name').focus();return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)){err.textContent='Please write a real email, like name@example.com.';$('email').focus();return}
  if(!body.consent){err.textContent='Please tick the box so we may save your details.';$('consent').focus();return}
  var btn=$('send'); btn.disabled=true; btn.textContent='Sending...';
  fetch('/api/reserve',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
   .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
   .then(function(x){
     btn.disabled=false; btn.textContent='Reserve my spot';
     if(!x.ok){err.textContent=(x.j&&x.j.message)||'Something went wrong. Please try again.';return}
     var o=byId[body.offer];
     $('done-line').textContent='We saved your reservation for: '+(o?o.name:'your choice')+'.';
     $('rf').hidden=true; var dn=$('done'); dn.hidden=false; dn.focus();
   })
   .catch(function(){btn.disabled=false;btn.textContent='Reserve my spot';err.textContent='We could not reach the site. Please try again.'});
});
})();
