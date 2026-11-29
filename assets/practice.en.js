/* 마지막 장 · 실전 연습장: 그래프 사업장 시뮬레이터 (외부 라이브러리 없음, 기록은 현재 탭에만)
   route(배달 길찾기 센터) · exam(시험 시간표 사무실) · pipe(물류 관 증설 본부) */
(function(){
'use strict';
var U=window.WU,T=window.GT,C=window.WC,E=U.E,H=U.H;
var root=document.getElementById('sim');if(!root)return;
function el(tag,cls,html,par){return H(tag,cls,html,par);}
function sv(par,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label});s.style.maxWidth=w+'px';par.appendChild(s);return s;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
function says(lines){return lines.map(function(l){return '<div class="say" data-who="'+l[0]+'"><img class="who" data-who="'+l[0]+'" data-mood="'+l[1]+'" alt="" aria-hidden="true"><div><b class="name">'+window.Cast.names[l[0]]+'</b><p>'+l[2]+'</p></div></div>';}).join('');}
function card(lab,val,good){return '<div class="'+(good===true?'good':good===false?'bad':'')+'"><span>'+lab+'</span><b>'+val+'</b></div>';}
function bars(s,items,title){s.innerHTML='';var mx=Math.max.apply(null,items.map(function(x){return x.v;}).concat([1]));tx(s,10,16,title,{'font-size':12,fill:C.mu});
  items.forEach(function(it,i){var y=30+i*34,w=it.v/mx*300;E('rect',{x:150,y:y,width:Math.max(2,w),height:24,rx:4,fill:it.c||C.acc},s);tx(s,4,y+17,it.l,{'font-size':12});tx(s,156+w,y+17,it.t||String(it.v),{'font-size':12,'font-weight':700});});}

/* ── 탭 ── */
var SC=[{k:'route',t:'Delivery route-finding center'},{k:'exam',t:'Exam timetable office'},{k:'pipe',t:'Logistics pipe expansion HQ'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='route';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>Situation</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','Green box · Market conditions (conditions I can\'t change)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','Blue box · My decision',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 missions — automatically judged after you manipulate the graph',ms);var ml=el('ol',null,null,ms);
  el('p','note','Review what you learned: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">not attempted yet</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='Passed ✓';}else if(state==='try'){s.className='mstat a';s.textContent='In progress';}};}
function radioRow(par,label,opts,cur,on){var w=el('div','ctrl',null,par);el('span','glabel',label,w);var bs=opts.map(function(o){var b=el('button','bt',o[1],w);b.type='button';b.setAttribute('aria-pressed',o[0]===cur?'true':'false');b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);};return b;});return bs;}
function btnRow(par,label,on){var b=el('button','bt',label,par);b.type='button';b.onclick=on;return b;}

/* ═════════ 1. 배달 길찾기 센터 (최단 경로) ═════════ */
var ROUTE=(function(){
  var nm=['Center','A','B','C','D','E','F','Customer'],pos=[[50,150],[180,50],[180,250],[320,50],[320,150],[320,250],[460,150],[590,150]];
  var base=[['Center','A',4],['Center','B',3],['A','C',3],['A','D',5],['B','D',4],['B','E',2],['C','F',4],['D','F',2],['E','F',6],['C','Customer',9],['E','Customer',8],['F','Customer',3],['D','Customer',8]];
  var jam={'B–D':9,'D–F':7,'B–E':5};
  function graph(traffic){return T.mk(nm,pos.map(function(p){return p.slice();}),base.map(function(e){var k=e[0]+'–'+e[1];return [e[0],e[1],traffic&&jam[k]?jam[k]:e[2]];}));}
  function dij(g){var n=g.names.length,d=new Array(n).fill(Infinity),prev=new Array(n).fill(-1),done=[],A=T.adj(g);d[0]=0;
    for(var it=0;it<n;it++){var u=-1;for(var i=0;i<n;i++)if(!done[i]&&(u<0||d[i]<d[u]))u=i;done[u]=true;A[u].forEach(function(y){if(d[u]+y.w<d[y.to]){d[y.to]=d[u]+y.w;prev[y.to]=y.k;}});}
    return {d:d,prev:prev};}
  function fewest(g){var n=g.names.length,dist=new Array(n).fill(-1),prev=new Array(n).fill(-1),A=T.adj(g),q=[0];dist[0]=0;while(q.length){var u=q.shift();A[u].forEach(function(y){if(dist[y.to]<0){dist[y.to]=dist[u]+1;prev[y.to]=y.k;q.push(y.to);}});}
    var t=n-1,ks=[],v=t,w=0;while(v!==0){ks.push(prev[v]);w+=g.edges[prev[v]][2];var e=g.edges[prev[v]];v=e[0]===v?e[1]:e[0];}return {steps:dist[t],w:w,ks:ks};}
  return {graph:graph,dij:dij,fewest:fewest,jam:jam};
})();
(function(){
  var p=panes.route,F=frame(p,{title:'Delivery route-finding center — Choose the fastest delivery route',
    situ:'Deliveries go by motorcycle from the center to the customer\'s home. Each segment\'s travel time (min) is shown, and during rush hour some segments are blocked, increasing the time. Click points in order to build a delivery route and find the fastest one.',
    back:'<a href="../08_shortest_paths.html">Ch. 8 Shortest Paths</a> · <a href="../03_paths_connectivity.html">Ch. 3 Paths and Connectivity</a> · <a href="../01_graph_fundamentals.html">Ch. 1 Weighted Graphs</a>'});
  var st={traffic:false,seq:[0]},hist={okN:false,okJ:false,trap:false,touched:false};
  radioRow(F.env,'Time slot:',[[false,'Normal (light traffic)'],[true,'Rush hour (congestion on B–D · B–E · D–F)']],false,function(v){st.traffic=v;st.seq=[0];hist.touched=true;run();});
  el('p','note','Start at the center and click connected points in order. Reach the customer to complete the delivery!',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'Undo one step',function(){if(st.seq.length>1)st.seq.pop();run();});btnRow(cb,'From the beginning',function(){st.seq=[0];run();});
  var mk=missions(F,['Deliver by the fastest route during normal hours','Trap check: During rush hour, deliver via "the route with the fewest segments" and confirm it is slower than the fastest route','Change conditions: Find the fastest route both normally and during rush hour (the route changes)']);
  var s1=sv(F.g1,640,300,'Delivery map'),s2=sv(F.g2,480,150,'Bar chart comparing my route time with the fastest route');
  function ek(g,a,b){for(var k=0;k<g.edges.length;k++){var e=g.edges[k];if((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a))return k;}return -1;}
  function run(){var g=ROUTE.graph(st.traffic),R=ROUTE.dij(g),opt=R.d[7],few=ROUTE.fewest(g),used={},w=0;
    for(var i=1;i<st.seq.length;i++){var k=ek(g,st.seq[i-1],st.seq[i]);used[k]=1;w+=g.edges[k][2];}
    var done=st.seq[st.seq.length-1]===7,optE={},v=7;while(v!==0){var kk=R.prev[v];optE[kk]=1;var e=g.edges[kk];v=e[0]===v?e[1]:e[0];}
    T.drawG(s1,g,{r:22,weights:true,nodeLabel:function(i){return g.names[i];},nodeFill:function(i){return i===st.seq[st.seq.length-1]?'#fde7a8':st.seq.indexOf(i)>=0?'#d6ecff':C.node;},
      edgeColor:function(k){var key=g.names[g.edges[k][0]]+'–'+g.names[g.edges[k][1]];return used[k]?C.r:(st.traffic&&ROUTE.jam[key])?C.a:C.k;},edgeWidth:function(k){return used[k]?5:2.2;},
      onNode:function(i){if(done)return;var last=st.seq[st.seq.length-1];if(ek(g,last,i)<0||st.seq.indexOf(i)>=0)return;st.seq.push(i);hist.touched=true;run();}});
    bars(s2,[{l:'My route',v:done?w:0,t:done?w+' min':'Delivering',c:done&&w===opt?C.g:C.b},{l:'Fastest route',v:opt,t:opt+' min',c:C.g},{l:'Path with the fewest segments',v:few.w,t:few.w+' min ('+few.steps+'segments)',c:C.a}],'Delivery time comparison (min)');
    var gap=done?w-opt:null;
    F.sc.innerHTML=card('My delivery time',done?w+' min':'Delivering')+card('Fastest time',opt+' min')+card('Difference',done?(gap?'+'+gap+' min':'0 min (optimal)'):'—',done?gap===0:null)+card('Segments traveled',(st.seq.length-1)+' items');
    var myFew=done&&st.seq.length-1===few.steps;
    F.talk.innerHTML=says([['doc',done&&gap===0?'judge':'think',done?(gap===0?'That\'s the fastest route. The customer will be happy.':'Delivered! But '+gap+' min faster route exists.'):'Connect to the customer. Congested segments are orange.'],
      ['asst','report','So far '+(st.seq.length-1)+'segments, '+w+' min.'+(st.traffic?' It\'s rush hour, so the orange segment is slow.':'')],
      ['fly','magnify',st.traffic?'Avoiding congested segments can be faster even if there are more segments. Think in terms of total time, as in Dijkstra\'s algorithm.':'It\'s the sum of times, not the number of segments. Remember Haru\'s presentation in Ch. 8?'],
      ['robo','calc','Path with fewer segments ('+few.steps+'segments, '+few.w+' min) is the fastest, right!']]);window.Cast.fill(F.talk);
    if(done&&gap===0){if(st.traffic)hist.okJ=true;else hist.okN=true;}
    if(done&&st.traffic&&myFew&&w>opt)hist.trap=true;
    if(hist.touched){mk(0,hist.okN?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okN&&hist.okJ?'ok':'try');}}
  run();
})();

/* ═════════ 2. 시험 시간표 사무실 (색칠) ═════════ */
var EXAM=(function(){
  var A=function(){return T.P.exam();};
  var B=function(){return T.mk(['Physics 1','Chemistry 1','Physics 2','Chemistry 2','Physics 3','Chemistry 3'],[[120,60],[520,60],[120,160],[520,160],[120,260],[520,260]],[['Physics 1','Chemistry 2'],['Physics 1','Chemistry 3'],['Physics 2','Chemistry 1'],['Physics 2','Chemistry 3'],['Physics 3','Chemistry 1'],['Physics 3','Chemistry 2']]);};
  function chrom(g){var n=g.names.length,Ad=T.adj(g);for(var k=1;k<=n;k++){var col=new Array(n).fill(-1);if(bt(0))return k;}return n;function bt(i){if(i===n)return true;for(var c=0;c<k;c++){if(Ad[i].every(function(y){return col[y.to]!==c;})){col[i]=c;if(bt(i+1))return true;col[i]=-1;}}return false;}}
  function greedyOrder(g,order){var Ad=T.adj(g),col=g.names.map(function(){return 0;});order.forEach(function(i){var k=1;while(Ad[i].some(function(y){return col[y.to]===k;}))k++;col[i]=k;});return col;}
  return {A:A,B:B,chrom:chrom,greedy:greedyOrder};
})();
(function(){
  var p=panes.exam,F=frame(p,{title:'Exam timetable office — Use the fewest time slots',
    situ:'Assign an exam time slot (color) to each subject. Two subjects taken by the same student (connected by an edge) cannot be in the same time slot. Each additional time slot lengthens the exam period by one day. The subject conflict data differs every semester.',
    back:'<a href="../06_planarity_coloring.html">Ch. 6 Planarity and Coloring</a> · <a href="../05_euler_hamilton.html">Ch. 5 Hard Problems</a>'});
  var COL=['#ffffff','#e5534b','#3b82f6','#f2c12e','#22a39f','#9b3fb5'],st={set:'A'},g=EXAM.A(),col=g.names.map(function(){return 0;}),hist={okA:false,okB:false,trap:false,touched:false};
  radioRow(F.env,'This semester\'s conflict data:',[['A','Semester 1 (7 subjects)'],['B','Semester 2 (physics & chemistry, 6 subjects)']],'A',function(v){st.set=v;g=v==='A'?EXAM.A():EXAM.B();col=g.names.map(function(){return 0;});hist.touched=true;run();});
  el('p','note','Each time you click a subject (vertex), its time-slot color changes. The auto button uses the method of choosing the earliest available time slot in the listed order.',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'Auto: color in list order',function(){col=EXAM.greedy(g,g.names.map(function(_,i){return i;}));hist.touched=true;hist.auto=true;run();});btnRow(cb,'Clear all',function(){col=g.names.map(function(){return 0;});run();});
  var mk=missions(F,['Schedule Semester 1 (7 subjects) into the fewest time slots without conflicts','Trap check: In semester 2, see that "Auto: list order" uses more time slots than necessary','Change conditions: Schedule both semesters with no conflicts using the fewest time slots']);
  var s1=sv(F.g1,640,310,'Subject conflict graph'),s2=sv(F.g2,480,240,'Bar chart of exam subjects per time slot');
  function run(){var bad=g.edges.map(function(e){return col[e[0]]&&col[e[0]]===col[e[1]];}),nb=bad.filter(Boolean).length,all=col.every(function(x){return x;}),used=new Set(col.filter(function(x){return x;})).size,chi=EXAM.chrom(g),ok=all&&nb===0;
    T.drawG(s1,g,{r:28,nodeFill:function(i){return COL[col[i]];},onNode:function(i){col[i]=(col[i]+1)%COL.length;hist.touched=true;hist.auto=false;run();},edgeColor:function(k){return bad[k]?C.r:C.k;},edgeDash:function(k){return bad[k];},edgeWidth:function(k){return bad[k]?4:2.2;}});
    var items=[];for(var c=1;c<COL.length;c++){var cnt=col.filter(function(x){return x===c;}).length;if(cnt)items.push({l:c+'th time slot',v:cnt,t:cnt+'Subject',c:COL[c]});}
    if(!items.length)items.push({l:'Not yet',v:0,t:'—'});bars(s2,items,'Number of exam subjects per time slot');
    F.sc.innerHTML=card('Time slots used',used+' items',ok?used===chi:null)+card('Minimum time slots needed',chi+' items')+card('Conflict',nb+' places',nb===0&&all)+card('Exam period',ok?used+' days':'Scheduling',ok?used===chi:null);
    F.talk.innerHTML=says([['doc',ok&&used===chi?'judge':'think',ok?(used===chi?'No conflicts and the fewest time slots. Let\'s finalize this timetable.':'No conflicts, but '+(used-chi)+' days can be saved.'):'There are subjects not yet colored or conflicts (red dashed lines).'],
      ['asst','report','Time slot '+used+' items, conflicts '+nb+' places.'],
      ['fly','magnify',st.set==='B'?'The Semester 2 graph splits into two groups (physics and chemistry). In fact, 2 colors are enough. Don\'t trust the auto button.':'Korean, math, and science form a triangle. You need at least 3 time slots.'],
      ['robo','calc','The auto button colored it, so this must be the minimum!']]);window.Cast.fill(F.talk);
    if(ok&&used===chi){if(st.set==='A')hist.okA=true;else hist.okB=true;}
    if(st.set==='B'&&hist.auto&&ok&&used>chi)hist.trap=true;
    if(hist.touched){mk(0,hist.okA?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okA&&hist.okB?'ok':'try');}}
  run();
})();

/* ═════════ 3. 물류 관 증설 본부 (최대 흐름 · 최소 절단) ═════════ */
var PIPE=(function(){
  function graph(work,up){var g=T.P.flow();if(work)g.edges[2][2]=1;if(up!=null&&up>=0)g.edges[up][2]+=2;return g;}
  function maxflow(g){var n=g.names.length,f=g.edges.map(function(){return 0;}),tot=0;
    for(;;){var prev=new Array(n).fill(null),q=[0];prev[0]={v:-1};while(q.length){var x=q.shift();g.edges.forEach(function(e,k){if(e[0]===x&&f[k]<e[2]&&!prev[e[1]]){prev[e[1]]={v:x,k:k,fw:1};q.push(e[1]);}if(e[1]===x&&f[k]>0&&!prev[e[0]]){prev[e[0]]={v:x,k:k,fw:-1};q.push(e[0]);}});}
      if(!prev[n-1])return {v:tot,f:f,reach:prev.map(function(p){return !!p;})};var path=[],v=n-1,b=Infinity;while(v!==0){var pp=prev[v];path.push(pp);b=Math.min(b,pp.fw>0?g.edges[pp.k][2]-f[pp.k]:f[pp.k]);v=pp.v;}
      path.forEach(function(pp){f[pp.k]+=pp.fw*b;});tot+=b;}}
  return {graph:graph,maxflow:maxflow};
})();
(function(){
  var p=panes.pipe,F=frame(p,{title:'Logistics pipe expansion HQ — Which road should be widened to send more?',
    situ:'Each road has a fixed number of trucks per day (pipe size) for sending goods from logistics center s to branch t. With this year\'s budget, you can widen only one road by 2 more trucks per day. Which road should be widened to increase throughput the most? If road a→c is under construction, only 1 truck per day can pass.',
    back:'<a href="../07_matching_flow.html">Ch. 7 Matching and Flow</a> · <a href="../03_paths_connectivity.html">Ch. 3 Bridges (edges whose removal splits the graph)</a>'});
  var g0=T.P.flow(),st={work:false,up:-1},hist={tried:{},okN:false,okW:false,trap:false,touched:false};
  radioRow(F.env,'Road status:',[[false,'Normal'],[true,'a→c under construction (capacity 1)']],false,function(v){st.work=v;st.up=-1;hist.touched=true;sel.forEach(function(b){b.setAttribute('aria-pressed','false');});run();});
  var opts=g0.edges.map(function(e,k){return [k,g0.names[e[0]]+'→'+g0.names[e[1]]];});
  var sel=radioRow(F.dec,'Road to widen (+2 vehicles):',opts,-1,function(v){st.up=+v;hist.touched=true;run();});
  var mk=missions(F,['Widen the road that increases throughput the most under normal conditions','Trap check: See that widening the outgoing road s→a leaves throughput unchanged','Change conditions: Find the road with the greatest effect even when a→c is under construction (the answer changes)']);
  var s1=sv(F.g1,640,300,'Logistics road network and the narrowest cut'),s2=sv(F.g2,480,280,'Bar chart of throughput increase per widened road');
  function run(){var base=PIPE.maxflow(PIPE.graph(st.work)),gu=PIPE.graph(st.work,st.up),now=PIPE.maxflow(gu),gain=now.v-base.v,best=0;
    for(var k=0;k<g0.edges.length;k++)best=Math.max(best,PIPE.maxflow(PIPE.graph(st.work,k)).v-base.v);
    var key=(st.work?'W':'N')+st.up;if(st.up>=0)hist.tried[key]=gain;
    var cutE={};g0.edges.forEach(function(e,k){if(base.reach[e[0]]&&!base.reach[e[1]])cutE[k]=1;});
    T.drawG(s1,gu,{weights:true,edgeLabel:function(k){return now.f[k]+'/'+gu.edges[k][2];},edgeColor:function(k){return k===st.up?C.b:cutE[k]?C.m:C.k;},edgeWidth:function(k){return k===st.up?5:2+now.f[k];},nodeFill:function(i){return base.reach[i]?'#e7f5ec':'#f6ecfa';}});
    var items=Object.keys(hist.tried).filter(function(x){return x[0]===(st.work?'W':'N');}).map(function(x){var k=+x.slice(1);return {l:opts[k][1],v:hist.tried[x],t:'+'+hist.tried[x]+' (count)',c:hist.tried[x]===best?C.g:C.mu};});
    if(!items.length)items=[{l:'Not yet',v:0,t:'Pick a road'}];bars(s2,items,'Throughput increase per widened road ('+(st.work?'Under construction':'Normal')+')');
    F.sc.innerHTML=card('Current throughput',base.v+' units/day')+card('After widening',st.up>=0?now.v+' units/day':'—')+card('Increase',st.up>=0?'+'+gain+' (count)':'—',st.up>=0?gain===best:null)+card('Narrowest cut',Object.keys(cutE).map(function(k){return opts[k][1];}).join(', '));
    F.talk.innerHTML=says([['doc',st.up>=0&&gain===best?'judge':'think',st.up<0?'The purple roads are the current bottleneck (the narrowest cut). Choose which one to widen.':gain===best?'You used the budget best. '+gain+' more units.':'Even if widened '+gain+'Only 1 more unit. This may not be the bottleneck.'],
      ['asst','report','Throughput '+base.v+' (count) → '+(st.up>=0?now.v:base.v)+' units.'],
      ['fly','magnify','You need to widen a road that belongs to the bottleneck. Roads outside the bottleneck won\'t help no matter how much you widen them.'],
      ['robo','calc','Of course widening the outgoing road sends more!']]);window.Cast.fill(F.talk);
    if(st.up>=0&&gain===best&&best>0){if(st.work)hist.okW=true;else hist.okN=true;}
    if(st.up===0&&gain===0)hist.trap=true;
    if(hist.touched){mk(0,hist.okN?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okN&&hist.okW?'ok':'try');}}
  run();
})();

show((location.hash||'#route').slice(1));
addEventListener('hashchange',function(){show(location.hash.slice(1));});
window.PRACTICE={ROUTE:ROUTE,EXAM:EXAM,PIPE:PIPE};
})();
