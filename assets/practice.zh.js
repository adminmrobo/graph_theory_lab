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
var SC=[{k:'route',t:'配送路径规划中心'},{k:'exam',t:'考试时间表办公室'},{k:'pipe',t:'物流管道扩建指挥部'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='route';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>情境</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','绿色框 · 市场环境(我无法改变的条件)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','蓝色框 · 我的决定',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 个任务 — 操作后自动判定',ms);var ml=el('ol',null,null,ms);
  el('p','note','复习学过的内容:'+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">尚未尝试</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='已通过 ✓';}else if(state==='try'){s.className='mstat a';s.textContent='进行中';}};}
function radioRow(par,label,opts,cur,on){var w=el('div','ctrl',null,par);el('span','glabel',label,w);var bs=opts.map(function(o){var b=el('button','bt',o[1],w);b.type='button';b.setAttribute('aria-pressed',o[0]===cur?'true':'false');b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);};return b;});return bs;}
function btnRow(par,label,on){var b=el('button','bt',label,par);b.type='button';b.onclick=on;return b;}

/* ═════════ 1. 배달 길찾기 센터 (최단 경로) ═════════ */
var ROUTE=(function(){
  var nm=['中心','A','B','C','D','E','F','客户'],pos=[[50,150],[180,50],[180,250],[320,50],[320,150],[320,250],[460,150],[590,150]];
  var base=[['中心','A',4],['中心','B',3],['A','C',3],['A','D',5],['B','D',4],['B','E',2],['C','F',4],['D','F',2],['E','F',6],['C','客户',9],['E','客户',8],['F','客户',3],['D','客户',8]];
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
  var p=panes.route,F=frame(p,{title:'配送路径规划中心 — 选择最快的配送路线',
    situ:'从中心用摩托车配送到客户家。每段路程都标有所需时间(分钟),下班高峰时有几段路堵塞导致时间增加。依次点击节点来规划配送路线,并找出最快的路径。',
    back:'<a href="../08_shortest_paths.html">第08章 最短路径</a> · <a href="../03_paths_connectivity.html">第03章 路径与连通</a> · <a href="../01_graph_fundamentals.html">第01章 带权图</a>'});
  var st={traffic:false,seq:[0]},hist={okN:false,okJ:false,trap:false,touched:false};
  radioRow(F.env,'时段:',[[false,'平时(不拥堵)'],[true,'下班高峰(B–D · B–E · D–F 拥堵)']],false,function(v){st.traffic=v;st.seq=[0];hist.touched=true;run();});
  el('p','note','从中心开始,依次点击相连的节点。到达客户即配送完成!',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'撤销一步',function(){if(st.seq.length>1)st.seq.pop();run();});btnRow(cb,'从头开始',function(){st.seq=[0];run();});
  var mk=missions(F,['在平时时段以最快路线配送','陷阱观察:在下班高峰以「路段数最少的路线」配送,确认其比最快路线更慢','改变条件:找出平时和下班高峰都最快的路线(路线会改变)']);
  var s1=sv(F.g1,640,300,'配送地图'),s2=sv(F.g2,480,150,'我的路径与最快路径用时对比柱状图');
  function ek(g,a,b){for(var k=0;k<g.edges.length;k++){var e=g.edges[k];if((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a))return k;}return -1;}
  function run(){var g=ROUTE.graph(st.traffic),R=ROUTE.dij(g),opt=R.d[7],few=ROUTE.fewest(g),used={},w=0;
    for(var i=1;i<st.seq.length;i++){var k=ek(g,st.seq[i-1],st.seq[i]);used[k]=1;w+=g.edges[k][2];}
    var done=st.seq[st.seq.length-1]===7,optE={},v=7;while(v!==0){var kk=R.prev[v];optE[kk]=1;var e=g.edges[kk];v=e[0]===v?e[1]:e[0];}
    T.drawG(s1,g,{r:22,weights:true,nodeLabel:function(i){return g.names[i];},nodeFill:function(i){return i===st.seq[st.seq.length-1]?'#fde7a8':st.seq.indexOf(i)>=0?'#d6ecff':C.node;},
      edgeColor:function(k){var key=g.names[g.edges[k][0]]+'–'+g.names[g.edges[k][1]];return used[k]?C.r:(st.traffic&&ROUTE.jam[key])?C.a:C.k;},edgeWidth:function(k){return used[k]?5:2.2;},
      onNode:function(i){if(done)return;var last=st.seq[st.seq.length-1];if(ek(g,last,i)<0||st.seq.indexOf(i)>=0)return;st.seq.push(i);hist.touched=true;run();}});
    bars(s2,[{l:'我的路径',v:done?w:0,t:done?w+'分钟':'配送中',c:done&&w===opt?C.g:C.b},{l:'最快的路径',v:opt,t:opt+'分钟',c:C.g},{l:'区间数最少的路径',v:few.w,t:few.w+'分钟 ('+few.steps+'区间）',c:C.a}],'配送时间对比(分钟)');
    var gap=done?w-opt:null;
    F.sc.innerHTML=card('我的配送时间',done?w+'分钟':'配送中')+card('最快用时',opt+'分钟')+card('差异',done?(gap?'+'+gap+'分钟':'0分钟（最优）'):'—',done?gap===0:null)+card('已经过的路段',(st.seq.length-1)+'个');
    var myFew=done&&st.seq.length-1===few.steps;
    F.talk.innerHTML=says([['doc',done&&gap===0?'judge':'think',done?(gap===0?'这是最快的路径。客户会很高兴的。':'配送完成!不过 '+gap+'分钟更快的路线。'):'请连接到客户处。拥堵路段为橙色。'],
      ['asst','report','到目前为止 '+(st.seq.length-1)+'区间，'+w+'分钟。'+(st.traffic?' 因为是下班高峰，橙色路段较慢。':'')],
      ['fly','magnify',st.traffic?'避开拥堵路段,即使路段数增加也可能更快。像 Dijkstra 一样按时间总和来看。':'不是区间数，而是时间总和。还记得第08章的一天汇报吗？'],
      ['robo','calc','区间较少的路径（'+few.steps+'区间，'+few.w+'分钟)最快吧!']]);window.Cast.fill(F.talk);
    if(done&&gap===0){if(st.traffic)hist.okJ=true;else hist.okN=true;}
    if(done&&st.traffic&&myFew&&w>opt)hist.trap=true;
    if(hist.touched){mk(0,hist.okN?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okN&&hist.okJ?'ok':'try');}}
  run();
})();

/* ═════════ 2. 시험 시간표 사무실 (색칠) ═════════ */
var EXAM=(function(){
  var A=function(){return T.P.exam();};
  var B=function(){return T.mk(['物理1','化学1','物理2','化学2','物理3','化学3'],[[120,60],[520,60],[120,160],[520,160],[120,260],[520,260]],[['物理1','化学2'],['物理1','化学3'],['物理2','化学1'],['物理2','化学3'],['物理3','化学1'],['物理3','化学2']]);};
  function chrom(g){var n=g.names.length,Ad=T.adj(g);for(var k=1;k<=n;k++){var col=new Array(n).fill(-1);if(bt(0))return k;}return n;function bt(i){if(i===n)return true;for(var c=0;c<k;c++){if(Ad[i].every(function(y){return col[y.to]!==c;})){col[i]=c;if(bt(i+1))return true;col[i]=-1;}}return false;}}
  function greedyOrder(g,order){var Ad=T.adj(g),col=g.names.map(function(){return 0;});order.forEach(function(i){var k=1;while(Ad[i].some(function(y){return col[y.to]===k;}))k++;col[i]=k;});return col;}
  return {A:A,B:B,chrom:chrom,greedy:greedyOrder};
})();
(function(){
  var p=panes.exam,F=frame(p,{title:'考试时间表办公室 — 尽量减少时段',
    situ:'为每门课程确定考试时间段（颜色）。同一学生所选的两门课（用线相连）不能安排在同一时间段。每增加一个时间段，考试周就会延长一天。每学期的课程冲突数据都不相同。',
    back:'<a href="../06_planarity_coloring.html">第06章 平面性与着色</a> · <a href="../05_euler_hamilton.html">第05章 难题</a>'});
  var COL=['#ffffff','#e5534b','#3b82f6','#f2c12e','#22a39f','#9b3fb5'],st={set:'A'},g=EXAM.A(),col=g.names.map(function(){return 0;}),hist={okA:false,okB:false,trap:false,touched:false};
  radioRow(F.env,'本学期冲突数据:',[['A','第一学期（7门课）'],['B','第二学期（物理·化学 6门课）']],'A',function(v){st.set=v;g=v==='A'?EXAM.A():EXAM.B();col=g.names.map(function(){return 0;});hist.touched=true;run();});
  el('p','note','每次点击课程（点）时，时间段颜色都会改变。自动按钮的方法是按顺序选择「可用的最前面的时间段」。',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'自动:按列表顺序涂色',function(){col=EXAM.greedy(g,g.names.map(function(_,i){return i;}));hist.touched=true;hist.auto=true;run();});btnRow(cb,'全部清除',function(){col=g.names.map(function(){return 0;});run();});
  var mk=missions(F,['以最少的时间段安排第一学期（7门课）且无冲突','陷阱观察:确认在第二学期中「自动:按列表顺序」比所需多用了时段','改变条件:在上下两学期都无冲突的前提下,以最少时段安排']);
  var s1=sv(F.g1,640,310,'课程冲突图'),s2=sv(F.g2,480,240,'各时段考试科目数条形图');
  function run(){var bad=g.edges.map(function(e){return col[e[0]]&&col[e[0]]===col[e[1]];}),nb=bad.filter(Boolean).length,all=col.every(function(x){return x;}),used=new Set(col.filter(function(x){return x;})).size,chi=EXAM.chrom(g),ok=all&&nb===0;
    T.drawG(s1,g,{r:28,nodeFill:function(i){return COL[col[i]];},onNode:function(i){col[i]=(col[i]+1)%COL.length;hist.touched=true;hist.auto=false;run();},edgeColor:function(k){return bad[k]?C.r:C.k;},edgeDash:function(k){return bad[k];},edgeWidth:function(k){return bad[k]?4:2.2;}});
    var items=[];for(var c=1;c<COL.length;c++){var cnt=col.filter(function(x){return x===c;}).length;if(cnt)items.push({l:c+'第 个时段',v:cnt,t:cnt+'课程',c:COL[c]});}
    if(!items.length)items.push({l:'暂无',v:0,t:'—'});bars(s2,items,'各时段考试科目数');
    F.sc.innerHTML=card('使用的时段',used+'个',ok?used===chi:null)+card('所需的最少时段',chi+'个')+card('冲突',nb+'处',nb===0&&all)+card('考试期间',ok?used+'天':'正在安排',ok?used===chi:null);
    F.talk.innerHTML=says([['doc',ok&&used===chi?'judge':'think',ok?(used===chi?'没有冲突,时段也最少。就确定这个时间表吧。':'虽然没有冲突,但 '+(used-chi)+'可以减少天数。'):'还有未涂色的科目或冲突(红色虚线)。'],
      ['asst','report','时段 '+used+'个，冲突 '+nb+'处。'],
      ['fly','magnify',st.set==='B'?'第二学期的图分成两部分（物理、化学）。其实两种颜色就够了。别相信自动按钮。':'语文–数学–科学构成一个三角形，至少需要 3 个时间段。'],
      ['robo','calc','自动按钮涂色,这应该就是最少的吧!']]);window.Cast.fill(F.talk);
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
  var p=panes.pipe,F=frame(p,{title:'物流管道扩建指挥部 — 拓宽哪里才能多运送?',
    situ:'物流中心 s 到分店 t 每天可发送的卡车数(管道容量)由各条道路决定。今年预算只能将其中一条道路每天多容纳 2 台。拓宽哪里能使吞吐量增加最多?若道路 a→c 正在施工,则每天只能通过 1 台。',
    back:'<a href="../07_matching_flow.html">第07章 匹配与流</a> · <a href="../03_paths_connectivity.html">第03章 桥（断开即分离的边）</a>'});
  var g0=T.P.flow(),st={work:false,up:-1},hist={tried:{},okN:false,okW:false,trap:false,touched:false};
  radioRow(F.env,'道路状况:',[[false,'平时'],[true,'a→c 施工中（容量 1）']],false,function(v){st.work=v;st.up=-1;hist.touched=true;sel.forEach(function(b){b.setAttribute('aria-pressed','false');});run();});
  var opts=g0.edges.map(function(e,k){return [k,g0.names[e[0]]+'→'+g0.names[e[1]]];});
  var sel=radioRow(F.dec,'要拓宽的道路（+2 辆）：',opts,-1,function(v){st.up=+v;hist.touched=true;run();});
  var mk=missions(F,['选择平时能让吞吐量增加最多的道路进行拓宽','陷阱观察:确认即使拓宽出发道路 s→a,吞吐量仍不变','改变条件:a→c 施工时,找出效果最大的道路(答案会改变)']);
  var s1=sv(F.g1,640,300,'物流道路网与最窄割线'),s2=sv(F.g2,480,280,'各道路拓宽后通行量增加柱状图');
  function run(){var base=PIPE.maxflow(PIPE.graph(st.work)),gu=PIPE.graph(st.work,st.up),now=PIPE.maxflow(gu),gain=now.v-base.v,best=0;
    for(var k=0;k<g0.edges.length;k++)best=Math.max(best,PIPE.maxflow(PIPE.graph(st.work,k)).v-base.v);
    var key=(st.work?'W':'N')+st.up;if(st.up>=0)hist.tried[key]=gain;
    var cutE={};g0.edges.forEach(function(e,k){if(base.reach[e[0]]&&!base.reach[e[1]])cutE[k]=1;});
    T.drawG(s1,gu,{weights:true,edgeLabel:function(k){return now.f[k]+'/'+gu.edges[k][2];},edgeColor:function(k){return k===st.up?C.b:cutE[k]?C.m:C.k;},edgeWidth:function(k){return k===st.up?5:2+now.f[k];},nodeFill:function(i){return base.reach[i]?'#e7f5ec':'#f6ecfa';}});
    var items=Object.keys(hist.tried).filter(function(x){return x[0]===(st.work?'W':'N');}).map(function(x){var k=+x.slice(1);return {l:opts[k][1],v:hist.tried[x],t:'+'+hist.tried[x]+'台',c:hist.tried[x]===best?C.g:C.mu};});
    if(!items.length)items=[{l:'暂无',v:0,t:'请选择一条道路'}];bars(s2,items,'各道路拓宽后通行量增加（'+(st.work?'施工中':'平时')+')');
    F.sc.innerHTML=card('当前吞吐量',base.v+'台/天')+card('拓宽后',st.up>=0?now.v+'台/天':'—')+card('增加的量',st.up>=0?'+'+gain+'台':'—',st.up>=0?gain===best:null)+card('最窄的切割线',Object.keys(cutE).map(function(k){return opts[k][1];}).join(', '));
    F.talk.innerHTML=says([['doc',st.up>=0&&gain===best?'judge':'think',st.up<0?'紫色道路是当前的瓶颈(最窄割线)。请选择要拓宽的道路。':gain===best?'预算用得最好。每天 '+gain+'台会增加。':'即使拓宽 '+gain+'只增加了这么多台。可能不是瓶颈所在。'],
      ['asst','report','吞吐量 '+base.v+'台 → '+(st.up>=0?now.v:base.v)+'台。'],
      ['fly','magnify','必须拓宽属于瓶颈的道路。不属于瓶颈的道路无论怎么拓宽都不会有变化。'],
      ['robo','calc','拓宽出发道路当然会有更多车辆出发吧!']]);window.Cast.fill(F.talk);
    if(st.up>=0&&gain===best&&best>0){if(st.work)hist.okW=true;else hist.okN=true;}
    if(st.up===0&&gain===0)hist.trap=true;
    if(hist.touched){mk(0,hist.okN?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okN&&hist.okW?'ok':'try');}}
  run();
})();

show((location.hash||'#route').slice(1));
addEventListener('hashchange',function(){show(location.hash.slice(1));});
window.PRACTICE={ROUTE:ROUTE,EXAM:EXAM,PIPE:PIPE};
})();
