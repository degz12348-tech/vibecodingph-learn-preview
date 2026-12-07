(function(){
'use strict';
var h=Site.h, money=Site.money;
function level(pid,l){
  var mods=h('ul',{'class':'mods'},l.modules.map(function(m){
    return h('li',null,[m.title,' ',h('span',{'class':'fine'},'('+m.minutes+' min)'),m.in_production?h('span',{'class':'prod'},'new lessons in production'):null,m.free_how_to?h('a',{'class':'badge free',href:m.free_how_to,style:'margin-left:6px'},'basics free'):null]);
  }));
  return h('div',{'class':'lvl'},[
    h('h4',null,'Level '+l.level+': '+l.name),
    h('div',{'class':'meta'},[l.theme+' · about '+l.study_hours+' hours · '+l.duration+' · ',Site.badge(l.status)]),
    h('p',null,'After this level you can:'),Site.ul(l.outcomes),
    h('p',null,[h('b',null,'Proof task. '),l.impact_proof_task]),
    h('details',null,[h('summary',null,'Lessons in this level ('+l.modules.length+')'),mods]),
    h('p',{'class':'price',style:'margin-top:10px'},[money(l.price_php),h('small',null,l.price_confirmed?'Price confirmed':'Launch price. To be confirmed.')]),
    h('a',{'class':'btn small',href:'/vibecodingph-learn-preview/reserve/?offer='+encodeURIComponent(pid)+'&level='+l.level},l.status==='coming soon'?'Tell me when level '+l.level+' opens':'Reserve level '+l.level)
  ]);
}
Site.loadOffers().then(function(d){
  var r=d.settings&&d.settings.free_paid_rule, fc=document.getElementById('fvp-cards');
  if(r){
    fc.appendChild(h('div',{'class':'card'},[h('h3',null,[h('span',{'class':'badge free'},'Free'),' ',r.free_title]),Site.ul(r.free)]));
    fc.appendChild(h('div',{'class':'card'},[h('h3',null,r.paid_title),Site.ul(r.paid)]));
    document.getElementById('fvp-note').textContent=r.note||'';
  } else document.getElementById('free-vs-paid').hidden=true;
  var fl=document.getElementById('free-list'), free=d.free.filter(function(o){return o.link&&o.status==='open'});
  if(free.length){ fl.textContent='';
    free.forEach(function(o){
      fl.appendChild(h('article',{'class':'card offer',id:o.id},[
        h('div',null,[Site.badge('open'),' ',h('span',{'class':'badge free'},'Free')]),
        h('h3',null,o.name),h('p',null,o.tagline),
        h('div',{'class':'row'},[h('a',{'class':'btn small',href:o.link},o.id==='free-academy'?'Start the free training':'Open it free'),
          o.id==='emergent-brevo-portfolio'?h('a',{'class':'btn small ghost',href:'https://learn.vibecodingph.com/workbooks/emergent-brevo-portfolio/'},'Start the free workbook'):null])
      ]));
    });
  }
  var box=document.getElementById('course-list'); box.textContent='';
  d.paid_programs.forEach(function(p){
    box.appendChild(h('article',{id:p.id,style:'margin-bottom:48px'},[
      h('div',null,Site.badge(p.status)),
      h('h2',null,p.name),h('p',{'class':'lead'},p.tagline),h('p',null,p.summary),
      p.free_first?h('p',{'class':'notice'},[h('b',null,'Free first. '),p.free_first,' ',p.free_first_link?h('a',{href:p.free_first_link},'Go there free'):null]):null,
      h('p',null,[h('b',null,'How it works. '),p.format]),
      h('div',{'class':'cards'},[
        h('div',{'class':'card'},[h('h3',null,'What you get'),Site.ul(p.what_you_get)]),
        h('div',{'class':'card'},[h('h3',null,'Who it is for'),Site.ul(p.who_it_is_for),h('h3',null,'Who it is not for'),Site.ul(p.who_it_is_not_for)])
      ]),
      h('p',{'class':'notice'},p.honesty_note),
      h('h3',{style:'margin-top:20px'},'The levels')
    ].concat(p.levels.map(function(l){return level(p.id,l)})).concat([
      p.price_all_levels_php&&p.levels.length>1?h('p',null,['All '+p.levels.length+' levels together: ',h('b',null,money(p.price_all_levels_php)),' ('+(p.price_confirmed?'confirmed':'launch price, to be confirmed')+')']):null,
      p.levels.length>1?h('a',{'class':'btn',href:'/vibecodingph-learn-preview/reserve/?offer='+encodeURIComponent(p.id)+'&level=all'},'Reserve all levels'):null
    ])));
  });
}).catch(function(){});
})();
