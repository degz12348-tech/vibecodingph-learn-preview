(function(){
'use strict';
/* ---- constants: rename the academy in one edit ---- */
var NAME = 'AI-Skilled VA and Freelancers Training';
var SHORT = 'AI-Skilled VA';
var BRAND_LINE = NAME + ' · by Kat & Degz';

function $(s,r){return (r||document).querySelector(s)}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function sget(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function sset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* apply name constants */
document.querySelectorAll('.js-name').forEach(function(n){ n.textContent = n.parentElement && n.parentElement.tagName==='H2' ? SHORT : NAME });
document.title = BRAND_LINE;


/* ---- video catalog (from _lessons.md; plain card titles) ---- */
var V={
'_02qcRgZKU4':['Online job or freelance? Part 1',29,'T',1],
'Rml4Xew74go':['Online job or freelance? Part 2: where to look',31,'T',1],
'urNsjLpZ4IE':['Online job or freelance? Part 3: Four Circles',29,'T',0],
'wXcHYVcfGxw':['Online job or freelance? Part 4: tips and questions',24,'T',1],
'DW6Vb5HTO_E':["Kat's story: from nursing to web builder",47,'T',1],
'0drtUJbRumo':['Make a work email (Gmail)',5,'E/T',1],
'9XiLn57t5HE':['Make a strong password and keep it safe',2,'E',1],
'PvuC7kLchcA':['Find your Google Drive',1,'E/T',1],
'wl9n5_OrdcY':['Sign up for free Zoom',1,'E',1],
'62_8X2-PRq0':['Let clients book you (Calendly)',2,'E',1],
'i3kquWRo2D0':['Make a free task board (Trello)',2,'E',1],
'fxBHgnUpmMI':['Make a free work timer (Clockify)',1,'E',1],
'tS_Omd1xUQs':['Open a GCash wallet',1,'E',1],
'ANQIVSq_-ac':['Open a PayPal account',5,'E',1],
'fkq5Qfijo8U':['Open a Payoneer account',7,'E',1],
'ms4SjUxGkNk':['Why online payment tools beat plain bank transfers',35,'E/T',1],
'ejekxx6sQS8':['An AI helper cleans a very full inbox',4,'T',1],
'xE3WzgV7nis':['A small app built in one afternoon',7,'T',0],
'65UsDpexmm8':['A learning games app for kids',2,'E',0],
'RLsTx-RS1xk':['An app that reads a receipt photo',2,'E',0],
'Rp0WMNjyL6Y':['Vibe Coding PH: the first call',210,'T',1],
'snXUi2lyG2M':['Vibe coding co-working, Monday',107,'T',1],
'Wng2tYCNMOI':['Vibe coding co-working, Wednesday',168,'T',1],
'FsTf6urOBeE':['AI links a store to email, then we test it',7,'T',0],
'R3vyk6f69gQ':['Describe your ideal client',20,'E/T',0],
'D6B9BTcAFOQ':['Ways to set a price',25,'T',1],
'IEoHNElNf40':['A practice job interview',31,'E',1],
'Rrn3NGmJhG0':['A website is a house: domain, host, address',54,'T',1],
'90gpv0DqPJM':['Buy a domain name',8,'T',1],
'IO1uMT3Zltw':['Domain, hosting and picking a store platform',36,'E/T',1],
'D1LRrKh5LnU':['Shopify: the whole map',5,'E',0],
'71ZImCPWC1A':['Shopify: build a store in order',7,'E/T',0],
'YulnIiGY6OY':['Connect your domain to Shopify',7,'T',0],
'B9WXXh5OKms':['Show your products on the home page',3,'T',0],
'bJ4fagt-ims':['Build a simple sales page',39,'T',1],
'khpSy7vFbMs':['A first look at AI funnel building',4,'E/T',1],
'CiETl8-Cr5M':['AI drafts a ladder of offers',4,'T',1],
'_zvV0-JQLU8':['A sample AI phone helper',3,'E',0],
'GtQ7xpcTARg':['A live test of a payment plugin',23,'T',1]
};
function vlist(ids){
  var ul=el('ul','vids');
  ids.forEach(function(id){
    var v=V[id]; if(!v) return;
    var li=el('li');
    var a=el('a',null,esc(v[0])); a.href='https://youtu.be/'+id; a.target='_blank'; a.rel='noopener';
    li.appendChild(a);
    li.appendChild(el('span','tag',v[1]+' min'));
    li.appendChild(el('span','tag',v[2]==='T'?'Taglish':(v[2]==='E'?'English':'English and Taglish')));
    if(v[3]) li.appendChild(el('span','tag old','Older video, ideas still work'));
    if(v[1]>=100) li.appendChild(el('span','tag','Long, watch in parts'));
    ul.appendChild(li);
  });
  return ul;
}

/* ---- roadmap ---- */
var STEPS=[
 ['Pick your road','Job, freelance, or both? Find what you like. Find what you are good at. Find what people need. Then see what pays.',['_02qcRgZKU4','Rml4Xew74go','urNsjLpZ4IE','wXcHYVcfGxw','DW6Vb5HTO_E'],''],
 ['Set up your safe desk','Make your work email. Make a strong password and keep it safe. Open the ways to get paid. Keep it boring and safe. Boring is good here.',['0drtUJbRumo','9XiLn57t5HE','PvuC7kLchcA','wl9n5_OrdcY','62_8X2-PRq0','i3kquWRo2D0','fxBHgnUpmMI','tS_Omd1xUQs','ANQIVSq_-ac','fkq5Qfijo8U','ms4SjUxGkNk'],''],
 ['Meet your AI helper','AI is a worker. You are the boss. A good boss gives clear orders. A good boss also checks the work.',['ejekxx6sQS8','xE3WzgV7nis','Rp0WMNjyL6Y','snXUi2lyG2M'],''],
 ['Find the real problem','Who is your client? What hurts them? Say it in their own words, not yours.',['R3vyk6f69gQ'],''],
 ['Build one small thing','A page. A small store. A tiny app. Small and real beats big and fake.',['65UsDpexmm8','RLsTx-RS1xk','Wng2tYCNMOI','Rrn3NGmJhG0','90gpv0DqPJM','IO1uMT3Zltw','D1LRrKh5LnU','71ZImCPWC1A','YulnIiGY6OY','B9WXXh5OKms','bJ4fagt-ims','khpSy7vFbMs'],''],
 ['Test it. Check it twice.','Does it work? Does it still work on a phone? Write down what broke.',['FsTf6urOBeE','_zvV0-JQLU8','GtQ7xpcTARg'],''],
 ['Show the value, then name a price','Say what changed for the business in plain words. Then price the problem you solved. Do not price only your hours.',['D6B9BTcAFOQ','CiETl8-Cr5M'],''],
 ['Get chosen and keep going','Pitch. Interview. Follow up. Then own the result. A person decides. A person checks. A person answers for it. That is you.',['IEoHNElNf40','DW6Vb5HTO_E','Rp0WMNjyL6Y'],'']
];
var ICONS=[
 '<path d="M12 40V24l12-12 12 12v16"/><path class="a" d="M20 40V30h8v10"/>',
 '<rect x="10" y="22" width="28" height="18" rx="3"/><path class="a" d="M16 22v-5a8 8 0 0116 0v5"/>',
 '<rect x="12" y="14" width="24" height="20" rx="4"/><circle class="a" cx="19" cy="24" r="2"/><circle class="a" cx="29" cy="24" r="2"/><path d="M24 14V8M18 40h12"/>',
 '<circle cx="21" cy="21" r="10"/><path class="a" d="M29 29l10 10"/>',
 '<path d="M10 36l16-16 6 6-16 16-8 2z"/><path class="a" d="M30 12l6 6"/>',
 '<path d="M12 24l8 8 16-18"/><circle class="a" cx="24" cy="24" r="16"/>',
 '<path d="M10 34h28M14 34V22M24 34V14M34 34V26"/><circle class="a" cx="34" cy="14" r="3"/>',
 '<path d="M12 40V10M12 10h22l-6 8 6 8H12"/><circle class="a" cx="12" cy="10" r="2"/>'
];
var done=sget('pam.done',[]); if(!Array.isArray(done)) done=[];
/* Step lessons: a step counts as done when its workbook is complete (same rules as the engine's levelComplete) */
var lessonDone={};
function wbComplete(c,st){
  var lv=(c&&c.levels)||[]; if(!lv.length) return false; var dn=(st&&st.done)||{};
  return lv.every(function(l){
    var secs=l.sections||[]; if(!secs.length) return false;
    var proofs=secs.filter(function(x){return x.type==='proof_task'});
    if(proofs.length&&!c.open_levels) return proofs.every(function(x){return dn[x.id]});
    return secs.every(function(x){return dn[x.id]});
  });
}
function stepDone(n){return done.indexOf(n)>-1||!!lessonDone[n]}
var stepsEl=$('#steps');
function renderRoadmap(){
  stepsEl.innerHTML='';
  var last=0; for(var k=1;k<=8;k++) if(stepDone(k)) last=k;
  var c=0; for(var j=1;j<=8;j++) if(stepDone(j)) c++;
  var all=c>=8, here=Math.min(last+1,8);
  STEPS.forEach(function(s,i){
    var n=i+1, auto=!!lessonDone[n], isDone=stepDone(n);
    var li=el('li','step'+(isDone?' done':'')+((!all&&n===here)?' here':''));
    li.id='step'+n;
    var num=el('div','n',isDone?'✓':String(n)); num.setAttribute('aria-hidden','true');
    var b=el('div','body');
    b.innerHTML='<h3>Step '+n+'. '+esc(s[0])+'<span class="here-tag">You are here</span></h3><p class="with">with Kat &amp; Degz</p><p>'+esc(s[1])+'</p>'+(s[3]?'<p class="soon">'+esc(s[3])+'</p>':'');
    var go=el('p','go'); go.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 4px';
    var isHere=!all&&n===here; var a=el('a','btn small'+(isHere?'':' ghost'),(auto?'Review':'Open')+' the Step '+n+' lesson'); a.href='https://learn.vibecodingph.com/workbooks/roadmap-step-'+n+'/';
    go.appendChild(a); go.appendChild(el('span','fine',auto?' Lesson finished. Well done.':' Gamified: XP and badges.'));
    b.appendChild(go);
    var d=el('details'); var sm=el('summary',null,"Extra: Kat's videos for this step ("+s[2].length+')'); d.appendChild(sm); d.appendChild(vlist(s[2])); b.appendChild(d);
    if(auto){
      b.appendChild(el('p','fine mark','Done: you finished the Step '+n+' lesson.'));
    } else {
      var btn=el('button','btn small mark ghost',isDone?'Done. Undo':'Mark as done');
      btn.type='button'; btn.setAttribute('aria-pressed',isDone);
      btn.addEventListener('click',function(){
        var k=done.indexOf(n); if(k>-1)done.splice(k,1); else done.push(n);
        sset('pam.done',done); renderRoadmap();
      });
      b.appendChild(btn);
    }
    li.appendChild(num); li.appendChild(b); stepsEl.appendChild(li);
  });
  $('#pfill').style.width=(c/8*100)+'%';
  $('#pbar').setAttribute('aria-valuenow',c);
  $('#ptext').textContent=all?'All 8 steps done. Well done. Now keep building proof.':(c+' of 8 steps done. You are here: step '+here+'.');
}
renderRoadmap();
(function(){
  var any=false, jobs=[];
  for(var n=1;n<=8;n++){ (function(n){
    var st=sget('aisva.wb.roadmap-step-'+n+'.v1',null);
    if(!st||!st.done||!Object.keys(st.done).length) return;
    any=true;
    jobs.push(fetch('https://learn.vibecodingph.com/workbooks/roadmap-step-'+n+'/content.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(c){
      if(c&&wbComplete(c,st)) lessonDone[n]=true;
    }).catch(function(){}));
  })(n); }
  if(any&&window.Promise) Promise.all(jobs).then(renderRoadmap);
})();

/* ---- level quiz ---- */
var QS=[
 ['Have you earned money working online?',['Not yet. I have never worked online.','Not yet, but I am getting ready to find a client.','Yes, from one to three clients.','Yes, I earn steadily from online work.','Yes, and I run a team or an agency, or I build systems for others.']],
 ['How do you feel about your tools (email, files, getting paid)?',['I am not sure what I need, or if it is safe.','I have the basics, but I am not set up to find clients.','I use them every week with clients.','I have my own systems and know what I like to use.','I build tools and processes that other people use.']],
 ['How do you use AI today?',['I have not really used it.','I try it for drafts, and I am learning to check it.','I use it in my work with a review step.','I design AI steps for clients, with a person checking.','I build, govern and teach AI use.']],
 ['What is your biggest question right now?',['"Can I even do this, and is it safe?"','"What do I offer, to whom, and can I prove it?"','"How do I deliver well and get paid without drama?"','"Where am I most valuable, and how do I charge for it?"','"How do I build systems that deliver without me?"']],
 ['What can you show a client right now?',['Nothing yet.','A few practice pieces.','A real result for one to three clients.','A clear specialty with reports.','A system that works, and people who run it.']],
 ['When you talk about your price, you...',['have never named one.','are not sure how to start.','charge for time, and I want to do better.','price the value I bring.','price packages, and I help others price too.']]
];
var LV=[
 {n:'Newbie',d:'You have not earned online yet. That is a fine place to start.',go:'Start at step 1 and step 2. Pick your road, then set up your safe desk.',a:'step1'},
 {n:'Aspiring',d:'You are getting ready for your first client hunt.',go:'Go to step 4. Find the real problem, and start to build a small proof pack. Use the translator below on your own skills.',a:'step4'},
 {n:'Beginner',d:'You have your first one to three clients. Now you want to deliver well.',go:'Go to steps 5 and 6. Build one small thing, then test it and check it twice.',a:'step5'},
 {n:'Intermediate',d:'Your income is steady. You want to find your best spot and show it.',go:'Go to step 7. Show the value, then price the problem you solved.',a:'step7'},
 {n:'Advanced',d:'You build systems and teach others.',go:'Go to step 8, and take the P.R.O.V.E. method into your own team. Our full "Prove it" path is still coming. For now, use Level 2 of the Free Academy Workbook and the free toolkit.',a:'step8'}
];
var quiz=$('#quiz');
QS.forEach(function(q,i){
  var fs=el('fieldset'); fs.appendChild(el('legend',null,(i+1)+'. '+esc(q[0])));
  q[1].forEach(function(o,j){
    var l=el('label','opt'); l.innerHTML='<input type="radio" name="q'+i+'" value="'+j+'"><span>'+esc(o)+'</span>'; fs.appendChild(l);
  });
  quiz.appendChild(fs);
});
var qb=el('button','btn',"Find my level"); qb.type='submit'; quiz.appendChild(qb);
quiz.addEventListener('submit',function(e){
  e.preventDefault();
  var tot=0,cnt=0,miss=0;
  QS.forEach(function(q,i){var c=quiz.querySelector('input[name=q'+i+']:checked'); if(c){tot+=+c.value;cnt++}else miss++});
  var out=$('#qresult');
  if(miss){out.innerHTML='<p class="err">Please answer all six questions. You have '+miss+' left.</p>';return}
  var lv=LV[Math.min(4,Math.round(tot/cnt))];
  out.innerHTML='<div class="result"><p class="eyebrow" style="color:#ded4be">Your level</p><h3>You look like a <em>'+lv.n+'</em></h3><p>'+esc(lv.d)+'</p><p><b>What to do next:</b> '+esc(lv.go)+'</p><p><a href="#'+lv.a+'">Take me there</a></p><p class="fine" style="color:#ded4be">This is a friendly guess, not a test score. You can start anywhere.</p></div>';
  out.scrollIntoView({block:'nearest'});
});

/* ---- paths ---- */
var PATHS=[
 ['Start here: job or freelance?',['_02qcRgZKU4','Rml4Xew74go','urNsjLpZ4IE','wXcHYVcfGxw','DW6Vb5HTO_E'],'For anyone who is not sure where to begin. Job or freelance, where to look safely, and four simple circles that help you find your path.',0,'path-start-here',5,3],
 ['Safe setup kit',['0drtUJbRumo','9XiLn57t5HE','PvuC7kLchcA','wl9n5_OrdcY','62_8X2-PRq0','i3kquWRo2D0','fxBHgnUpmMI','tS_Omd1xUQs','ANQIVSq_-ac','fkq5Qfijo8U','ms4SjUxGkNk'],'Make your work email. Keep your passwords safe. Set up your work tools. Open ways to get paid. Mostly short steps.',0,'path-safe-setup',11,4],
 ['Your AI helper and vibe coding',['ejekxx6sQS8','xE3WzgV7nis','65UsDpexmm8','RLsTx-RS1xk','Rp0WMNjyL6Y','snXUi2lyG2M','Wng2tYCNMOI','FsTf6urOBeE'],'See an AI helper clean a very full inbox and small apps made in one afternoon. Then learn to lead the AI, build small, test and prove it.',0,'path-ai-helper',8,3],
 ['Know your client, price it, get chosen',['R3vyk6f69gQ','D6B9BTcAFOQ','IEoHNElNf40'],'Learn to describe one real client. Learn ways to set a price. See how a strong job interview sounds, rate and all.',0,'path-client-price',3,3],
 ['Your first website or online store',['Rrn3NGmJhG0','90gpv0DqPJM','IO1uMT3Zltw','D1LRrKh5LnU','71ZImCPWC1A','YulnIiGY6OY','B9WXXh5OKms','bJ4fagt-ims'],'A website is like a house. It needs land and an address. Learn what that means, plan a store, build one on Shopify, and make a page that sells.',0,'path-first-website',8,4],
 ['Funnels, payments and automation',['khpSy7vFbMs','CiETl8-Cr5M','_zvV0-JQLU8','GtQ7xpcTARg','FsTf6urOBeE'],'For people who already build. Let AI draft it, then learn how to test a thing and check that it truly worked.',0,'path-funnels',5,3],
 ['Prove it: baseline, test, report',[],'Our big idea. The full path is still coming. We would rather make it right than make it fast. Until then, two free places already teach it: Level 2 of the Free Academy Workbook (count a before, test one small fix, show what changed; it opens after you finish Level 1) and the free toolkit pages.',1]
];
var pc=$('#pathcards');
PATHS.forEach(function(p,i){
  var c=el('div','card path'+(p[3]?' coming':''));
  c.innerHTML='<p class="count">Path '+(i+1)+(p[3]?' · full path coming soon':' · '+p[5]+' lessons · '+p[6]+' levels')+'</p><h3>'+esc(p[0])+'</h3><p>'+esc(p[2])+'</p>';
  if(!p[3]){
    c.insertAdjacentHTML('beforeend','<p class="fine">Gamified: earn XP and badges, and a certificate for each level.</p><p><a class="btn small" href="/workbooks/'+p[4]+'/">Start the lessons ('+p[5]+')</a></p>');
    var d=el('details'); d.appendChild(el('summary',null,'Extra: watch the videos ('+p[1].length+')')); d.appendChild(vlist(p[1])); c.appendChild(d);
  } else {
    c.insertAdjacentHTML('beforeend','<p><a class="btn small" href="https://learn.vibecodingph.com/learn/c/free-academy">Free Academy Workbook</a> <a class="btn small ghost" href="https://learn.vibecodingph.com/tools/kit/">Free toolkit</a></p>');
  }
  pc.appendChild(c);
});

/* ---- practice ---- */
var SITS=[
 ['"I can follow up on leads."','A small shop owner asks what you can do. You want to say, "I can automate lead follow up." What do you say instead?','That is only a skill. Ask three questions first. How many leads get no reply now? How much time does your team spend on follow up now? How fast do people get a first reply now? Write the answers down before you build. That is your "before". Later, count the same way. Then say it like this. "Because of this, your shop now does this, which means this for you." Never make up a number.'],
 ['The empty room.','You run a free training. Almost nobody comes. You feel not good enough. Is it you?','Probably not. Kat and Degz once ran free webinars where almost no one signed up. It stung. So look for the real problem. Who was it for? What did the title promise? Where did people hear about it? Change one thing. Count again. Then tell people what you learned, even the flop.'],
 ['The messy website.','A coach has a website with 29 pages. It does not match what he sells. Where do you start?','Read his own emails first. Make a list of what he asked for and where each ask landed. If two emails disagree, the newest one wins. But say it back to him in writing. In Kat\'s real project, 29 pages became 14. Take pictures before and after. Be honest. How many people booked after? That is still "to measure".'],
 ['"The last helper said it was done."','You take over a project. It was marked finished. You have a feeling. What do you do on day one?','Do not trust it. Test it. Run it live and list what breaks. Fix it. Check it again on the real link. Then write a note. What was asked? What is done? What is open? How does the next person continue?'],
 ['"It feels slow."','A client says their tool is slow. What is your first move?','Measure first. Change one thing. Measure again. Write every number down. Do not say how much you saved until you really measured it.'],
 ['"AI wrote it with big confidence."','An AI draft sounds great. But it has claims nobody gave you. What is your rule?','Mark every fact as "proven" or "a guess". AI writes the draft. A person approves it. Never put in a fact, a number or a review that is not real. Our rule is simple. Never trust AI blindly. Always check.']
];
var sits=$('#sits');
SITS.forEach(function(s,i){
  var c=el('div','card sit');
  c.innerHTML='<h3>Situation '+(i+1)+'. '+esc(s[0])+'</h3><p>'+esc(s[1])+'</p><label for="ans'+i+'">Your answer</label><textarea id="ans'+i+'" placeholder="Type what you would say or do..."></textarea>';
  var b=el('button','btn small',"See Kat & Degz's answer"); b.type='button'; b.style.marginTop='10px'; b.setAttribute('aria-expanded','false');
  var a=el('div','answer'); a.hidden=true; a.id='kd'+i; a.innerHTML='<b>Our answer.</b> '+esc(s[2]);
  b.setAttribute('aria-controls','kd'+i);
  b.addEventListener('click',function(){a.hidden=!a.hidden; b.setAttribute('aria-expanded',!a.hidden); b.textContent=a.hidden?"See Kat & Degz's answer":'Hide our answer'});
  c.appendChild(b); c.appendChild(a); sits.appendChild(c);
});

/* ---- translator ---- */
var SK=[
 ['Follow up on leads','I can set up automatic follow up for leads.',['How many leads get no reply today?','How long does it take for a new lead to get a first reply?','How much time does the team spend on follow up each week?'],'Time and sales'],
 ['Answer customer emails','I can set up clear replies for customer emails.',['How many emails wait more than a day for an answer?','How long does one reply take today?','How many repeat questions come each week?'],'Time and customer experience'],
 ['Build a website','I can build a clear website.',['How many people visit, and how many contact the owner?','Can a new visitor find what the owner sells in a few seconds?','How many pages are there, and how many are really needed?'],'Sales and customer experience'],
 ['Tidy a spreadsheet','I can clean up and organize a messy spreadsheet.',['How long does it take to find one answer today?','How many mistakes were found in the last month?','Who uses it, and what do they decide with it?'],'Efficiency and fewer mistakes'],
 ['Build a small AI helper','I can build a small AI helper for one job.',['How long does this job take a person today?','How often is it done wrong or late?','Who checks the result before it goes out?'],'Time, with a person still checking'],
 ['Handle customer chat','I can answer customer chat messages.',['How fast does a customer get a first reply?','How many chats end with the problem solved?','Which question comes up the most?'],'Customer experience']
];
var chips=$('#chips'), tout=$('#tout'), own=$('#own'), curChip=null;
function showTr(cap,qs,outcome){
  var h='<p><b>Step B.</b> What does the owner care about? Time. Money. Speed. Sales. Happy customers. Smooth work.'+(outcome?' For this one, think: <em>'+esc(outcome)+'</em>.':'')+'</p>';
  h+='<p><b>Step C.</b> Count before. Then count after. Use the same way each time. Ask the owner:</p><ol>'+qs.map(function(q){return '<li>'+esc(q)+'</li>'}).join('')+'</ol>';
  h+='<p><b>Step D.</b> Say it in one sentence.</p><div class="fill">Because of [what I built], [the business] now [what changed], which means [why the owner cares].</div>';
  h+='<p class="fine" style="margin-top:10px">Your skill: "'+esc(cap)+'" Fill the brackets only with numbers you really counted. If you did not count it, write "to measure".</p>';
  tout.innerHTML=h;
}
SK.forEach(function(s,i){
  var b=el('button','chip',esc(s[0])); b.type='button'; b.setAttribute('aria-pressed','false');
  b.addEventListener('click',function(){
    chips.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed','false')});
    b.setAttribute('aria-pressed','true'); own.value=''; showTr(s[1],s[2],s[3]);
  });
  chips.appendChild(b);
});
own.addEventListener('input',function(){
  chips.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed','false')});
  var v=own.value.trim();
  if(!v){tout.innerHTML='';return}
  showTr(v,['How long does this take, or how often does it go wrong, today?','What does that cost the owner (time, money, sales or happy customers)?','How will we count it again after the change, the same way?'],'');
});

/* ---- toolkit: fill-in pages (data in /tools/kit/kit-data.js) ---- */
var tg=$('#tools-grid');
function kitCard(h,p,href,label,ghost){
  var c=el('div','card tool'); c.innerHTML='<h3>'+h+'</h3><p>'+esc(p)+'</p>';
  var row=el('div','row'); row.appendChild(el('span','ready','Ready'));
  var a=el('a','btn small'+(ghost?' ghost':''),label); a.href=href; row.appendChild(a); c.appendChild(row); tg.appendChild(c);
}
var K=window.KIT;
if(K&&K.biz){ var bg=$('#biz-grid'); K.biz.forEach(function(t,i){ var c=el('div','card tool'); c.innerHTML='<h3>'+(i+1)+'. '+esc(t.name)+'</h3><p>'+esc(t.short)+'</p>'; var row=el('div','row'); row.appendChild(el('span','ready','Ready')); var a=el('a','btn small','Open the tool'); a.href=t.href; row.appendChild(a); c.appendChild(row); bg.appendChild(c); }); }
if(K){
  K.order.forEach(function(k,i){ var t=K.pages[k]; kitCard((i+1)+'. '+esc(t.name), t.short, 'https://learn.vibecodingph.com/tools/kit/'+k+'/', 'Open and fill in'); });
}
kitCard('The translator','Turn "I can do X" into "here is what changed". It lives on this page, right above.','#translator','Open it',true);

/* ---- tools checklist ---- */
var CL=[
 ['Start here',['A place for documents and sheets.','A screen recorder for short videos.','A chat AI that you use as a helper, not a boss.','A simple design tool for slides and pictures.','A task board. Any one will do.','A calendar page so people can book you.']],
 ['Build more',['A website maker.','A tool for making online courses.','A store maker.','A tool for funnels and a tool for email.','An automation tool that links other tools.']],
 ['Go deeper',['An AI coding helper.','A place to keep your work and track changes.','A place to host your apps.','A voice AI helper.','A bug log, so you can write down what broke.']]
];
var chk=sget('pam.tools',{}); if(!chk||typeof chk!=='object') chk={};
var clEl=$('#cl');
CL.forEach(function(g,gi){
  var d=el('div'); d.appendChild(el('h3',null,esc(g[0]))); var ul=el('ul');
  g[1].forEach(function(t,ti){
    var key=gi+'-'+ti, li=el('li'), l=el('label'), i=el('input'); i.type='checkbox'; i.checked=!!chk[key];
    i.addEventListener('change',function(){chk[key]=i.checked;sset('pam.tools',chk)});
    l.appendChild(i); l.appendChild(el('span',null,esc(t))); li.appendChild(l); ul.appendChild(li);
  });
  d.appendChild(ul); clEl.appendChild(d);
});

/* ---- reminders ---- */
var RM=['Knowing the workflow is good. Knowing how to prove its business impact is even better.','Clients do not pay for the code. They pay for the result.','Best known beats the best. Show up.','Find the problem first. Then find the idea.','AI is not the boss. You are the boss. AI is the worker.','Never trust AI blindly. Always check.','Do not compare yourself to others. Compare you now with you before.','You do not need a client to build a portfolio. Make things and keep them.','Do not just wait to be picked. Keep applying. Keep making. Every no teaches you something.','Do not make up numbers. Write your start. Write what changed. Be honest about the rest.'];
var ri=Math.floor(Date.now()/86400000)%RM.length;
function showR(){$('#rtext').textContent=RM[ri]}
$('#rnext').addEventListener('click',function(){var j;do{j=Math.floor(Math.random()*RM.length)}while(j===ri&&RM.length>1);ri=j;showR()});
showR();

/* ---- share ---- */
$('#copy').addEventListener('click',function(){
  var t=$('#msg').textContent.replace(/^"|"$/g,''), st=$('#copystatus');
  function ok(){st.textContent='Copied. Now go tell someone.'}
  function fallback(){
    try{var r=document.createRange();r.selectNodeContents($('#msg'));var s=getSelection();s.removeAllRanges();s.addRange(r);
      var good=document.execCommand('copy'); st.textContent=good?'Copied. Now go tell someone.':'Select the message and copy it by hand.'}catch(e){st.textContent='Select the message and copy it by hand.'}
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fallback)}else fallback();
});

/* ---- tools we use (referral links, from /api/offers) ---- */
if(window.Site){Site.loadOffers().then(function(d){Site.affiliate($('#aff-box'),d)}).catch(function(){})}
})();
