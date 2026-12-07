(function(){
'use strict';
var h=Site.h, money=Site.money;
function priceBox(from,confirmed,label){
  return h('div',{'class':'price'},[label+' '+money(from),h('small',null,confirmed?'Price confirmed':'Launch price. To be confirmed.')]);
}
function reserveBtn(id,status){
  var text=status==='coming soon'?'Tell me when it opens':'Reserve my spot';
  return h('a',{'class':'btn small',href:'/vibecodingph-learn-preview/reserve/?offer='+encodeURIComponent(id)},text);
}
Site.loadOffers().then(function(d){
  var r=d.settings&&d.settings.free_paid_rule, fc=document.getElementById('fvp-cards');
  if(r){
    fc.appendChild(h('div',{'class':'card'},[h('h3',null,[h('span',{'class':'badge free'},'Free'),' ',r.free_title]),Site.ul(r.free)]));
    fc.appendChild(h('div',{'class':'card'},[h('h3',null,r.paid_title),Site.ul(r.paid)]));
    document.getElementById('fvp-note').textContent=r.note||'';
  } else document.getElementById('free-vs-paid').hidden=true;
  var f=document.getElementById('free-cards');
  d.free.forEach(function(o){
    var row=h('div',{'class':'row'});
    if(o.id==='free-academy')row.appendChild(h('a',{'class':'btn small',href:'/'},'Start the free training'));
    else if(o.id==='emergent-brevo-portfolio'){row.appendChild(h('a',{'class':'btn small',href:'https://learn.vibecodingph.com/courses/emergent-brevo-portfolio/'},'See the free course'));row.appendChild(h('a',{'class':'btn small ghost',href:'https://learn.vibecodingph.com/workbooks/emergent-brevo-portfolio/'},'Start the free workbook'));}
    else if(o.link&&o.status==='open')row.appendChild(h('a',{'class':'btn small',href:o.link},'Open it free'));
    else row.appendChild(reserveBtn(o.id,o.status));
    f.appendChild(h('article',{'class':'card offer',id:o.id},[
      h('div',null,[Site.badge(o.status==='open'?'open':o.status),' ',h('span',{'class':'badge free'},'Free')]),
      h('h3',null,o.name),h('p',null,o.tagline),
      h('p',{'class':'fine'},'What you get'),Site.ul(o.includes),
      o.not_included&&o.not_included.length?h('p',{'class':'fine'},'What it does not include'):null,
      o.not_included&&o.not_included.length?Site.ul(o.not_included):null,
      row]));
  });
  var p=document.getElementById('paid-cards');
  d.paid_programs.forEach(function(o){
    var prices=o.levels.map(function(l){return l.price_php});
    var from=Math.min.apply(null,prices);
    var anyConfirmed=o.levels.every(function(l){return l.price_confirmed});
    var openLevels=o.levels.filter(function(l){return l.status==='open for reservations'}).length;
    p.appendChild(h('article',{'class':'card offer',id:o.id},[
      h('div',null,[Site.badge(o.status)]),
      h('h3',null,o.name),h('p',{'class':'lead'},o.tagline),h('p',null,o.summary),
      h('p',{'class':'fine'},o.levels.length+(o.levels.length===1?' level':' levels')+(openLevels?(' · '+openLevels+' open for reservations now'):'')+' · about '+o.total_study_hours+' study hours'),
      priceBox(from,anyConfirmed,'From'),
      o.price_all_levels_php&&o.levels.length>1?h('p',{'class':'fine'},'All '+o.levels.length+' levels together: '+money(o.price_all_levels_php)+' ('+(o.price_confirmed?'confirmed':'launch price, to be confirmed')+')'):null,
      o.free_first?h('p',{'class':'fine'},[h('b',null,'Free first. '),o.free_first,' ',o.free_first_link?h('a',{href:o.free_first_link},'Go there free'):null]):null,
      h('p',{'class':'fine'},o.honesty_note),
      h('div',{'class':'row'},[reserveBtn(o.id,o.status),h('a',{'class':'btn small ghost',href:'/vibecodingph-learn-preview/courses/#'+o.id},'See levels and lessons')])
    ]));
  });
  var t=document.getElementById('tool-cards');
  d.tools.filter(function(x){return !x.free}).forEach(function(o){
    t.appendChild(h('article',{'class':'card offer',id:'tool-'+o.id},[
      h('div',null,[Site.badge(o.status)]),
      h('h3',null,o.name),h('p',null,o.what_it_does),
      priceBox(o.price_php,o.price_confirmed,'Launch price'),
      h('div',{'class':'row'},[reserveBtn(o.id,o.status)])
    ]));
  });
  var q=d.team_quote, tb=document.getElementById('team-box');
  tb.appendChild(h('p',null,q.summary));
  tb.appendChild(h('p',{'class':'fine'},'Options we can talk about:'));
  tb.appendChild(Site.ul(q.options.map(function(x){return x.name+' ('+x.length+', '+x.size+')'})));
  tb.appendChild(h('p',{'class':'fine'},'We do not show team prices here. Every team is different. Ask and we will message you with a quote.'));
  tb.appendChild(h('a',{'class':'btn',href:'/vibecodingph-learn-preview/reserve/?offer='+encodeURIComponent(q.id)},q.button));
  Site.affiliate(document.getElementById('aff-box'),d);
}).catch(function(){document.getElementById('nojs').hidden=false});
})();
