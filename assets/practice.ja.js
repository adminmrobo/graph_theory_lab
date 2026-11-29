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
var SC=[{k:'route',t:'配達経路センター'},{k:'exam',t:'試験時間割事務室'},{k:'pipe',t:'物流パイプ増設本部'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='route';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>状況</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','緑の箱・市場環境（自分では変えられない条件）',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','青い箱・自分の決定',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'ミッション3つ — 操作後に自動判定',ms);var ml=el('ol',null,null,ms);
  el('p','note','学んだ箇所を振り返る: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">まだ試していません</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='通過 ✓';}else if(state==='try'){s.className='mstat a';s.textContent='進行中';}};}
function radioRow(par,label,opts,cur,on){var w=el('div','ctrl',null,par);el('span','glabel',label,w);var bs=opts.map(function(o){var b=el('button','bt',o[1],w);b.type='button';b.setAttribute('aria-pressed',o[0]===cur?'true':'false');b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);};return b;});return bs;}
function btnRow(par,label,on){var b=el('button','bt',label,par);b.type='button';b.onclick=on;return b;}

/* ═════════ 1. 배달 길찾기 센터 (최단 경로) ═════════ */
var ROUTE=(function(){
  var nm=['センター','A','B','C','D','E','F','お客さま'],pos=[[50,150],[180,50],[180,250],[320,50],[320,150],[320,250],[460,150],[590,150]];
  var base=[['センター','A',4],['センター','B',3],['A','C',3],['A','D',5],['B','D',4],['B','E',2],['C','F',4],['D','F',2],['E','F',6],['C','お客さま',9],['E','お客さま',8],['F','お客さま',3],['D','お客さま',8]];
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
  var p=panes.route,F=frame(p,{title:'配達経路センター — 最速の配達ルートを選ぶ',
    situ:'センターから顧客宅までバイクで配達します。区間ごとの所要時間(分)が書かれており、退勤時間には一部の区間が渋滞して時間が延びます。点を順番に押して配達ルートを作り、最速の経路を探してみてください。',
    back:'<a href="../08_shortest_paths.html">第8章 最短経路</a> · <a href="../03_paths_connectivity.html">第3章 経路と連結</a> · <a href="../01_graph_fundamentals.html">第1章 重み付きグラフ</a>'});
  var st={traffic:false,seq:[0]},hist={okN:false,okJ:false,trap:false,touched:false};
  radioRow(F.env,'時間帯:',[[false,'通常（空いている）'],[true,'退勤時間（B–D・B–E・D–F 渋滞）']],false,function(v){st.traffic=v;st.seq=[0];hist.touched=true;run();});
  el('p','note','センターから始めて、つながった点を順番に押してください。顧客に届けば配達完了！',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'一歩戻る',function(){if(st.seq.length>1)st.seq.pop();run();});btnRow(cb,'最初から',function(){st.seq=[0];run();});
  var mk=missions(F,['通常時間帯に最速の経路で配達する','落とし穴の観察：退勤時間に「区間数が最も少ない経路」で配達してみて、最速の経路より遅いことを確認する','条件を変える：通常時と退勤時間の両方で最速の経路を探す（経路が変わります）']);
  var s1=sv(F.g1,640,300,'配達マップ'),s2=sv(F.g2,480,150,'私の道と最速の道の時間比較棒グラフ');
  function ek(g,a,b){for(var k=0;k<g.edges.length;k++){var e=g.edges[k];if((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a))return k;}return -1;}
  function run(){var g=ROUTE.graph(st.traffic),R=ROUTE.dij(g),opt=R.d[7],few=ROUTE.fewest(g),used={},w=0;
    for(var i=1;i<st.seq.length;i++){var k=ek(g,st.seq[i-1],st.seq[i]);used[k]=1;w+=g.edges[k][2];}
    var done=st.seq[st.seq.length-1]===7,optE={},v=7;while(v!==0){var kk=R.prev[v];optE[kk]=1;var e=g.edges[kk];v=e[0]===v?e[1]:e[0];}
    T.drawG(s1,g,{r:22,weights:true,nodeLabel:function(i){return g.names[i];},nodeFill:function(i){return i===st.seq[st.seq.length-1]?'#fde7a8':st.seq.indexOf(i)>=0?'#d6ecff':C.node;},
      edgeColor:function(k){var key=g.names[g.edges[k][0]]+'–'+g.names[g.edges[k][1]];return used[k]?C.r:(st.traffic&&ROUTE.jam[key])?C.a:C.k;},edgeWidth:function(k){return used[k]?5:2.2;},
      onNode:function(i){if(done)return;var last=st.seq[st.seq.length-1];if(ek(g,last,i)<0||st.seq.indexOf(i)>=0)return;st.seq.push(i);hist.touched=true;run();}});
    bars(s2,[{l:'私の道',v:done?w:0,t:done?w+'分':'配達中',c:done&&w===opt?C.g:C.b},{l:'最短経路',v:opt,t:opt+'分',c:C.g},{l:'区間数が最小の道',v:few.w,t:few.w+'分 ('+few.steps+'区間)',c:C.a}],'配達時間の比較(分)');
    var gap=done?w-opt:null;
    F.sc.innerHTML=card('私の配達時間',done?w+'分':'配達中')+card('最短時間',opt+'分')+card('差',done?(gap?'+'+gap+'分':'0分 (最適)'):'—',done?gap===0:null)+card('通過した区間',(st.seq.length-1)+'個');
    var myFew=done&&st.seq.length-1===few.steps;
    F.talk.innerHTML=says([['doc',done&&gap===0?'judge':'think',done?(gap===0?'最短経路です。お客さまも喜ぶでしょうね。':'配達完了！ ところで '+gap+'分速い経路があります。'):'お客さままでつないでみてください。渋滞区間はオレンジ色です。'],
      ['asst','report','これまで '+(st.seq.length-1)+'区間、'+w+'分です。'+(st.traffic?' 退勤時間のため、オレンジ区間が遅くなっています。':'')],
      ['fly','magnify',st.traffic?'渋滞区間を避ければ、区間数が増えても速くなることがあります。ダイクストラ法のように所要時間の合計で見てください。':'区間数ではなく時間の合計だよ。08章の「一日の発表」を覚えてる？'],
      ['robo','calc','区間が少ない道('+few.steps+'区間、'+few.w+'分)が一番速いでしょう！']]);window.Cast.fill(F.talk);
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
  var p=panes.exam,F=frame(p,{title:'試験時間割事務室 — 時間帯を最も少なく',
    situ:'科目ごとに試験の時間帯(色)を決めます。同じ学生が履修する二つの科目(線で結ばれたもの)は、同じ時間帯に試験を行えません。時間帯が一つ増えるたびに試験期間が一日長くなります。学期ごとに科目衝突データは異なります。',
    back:'<a href="../06_planarity_coloring.html">第6章 平面性と彩色</a> · <a href="../05_euler_hamilton.html">第5章 難しい問題</a>'});
  var COL=['#ffffff','#e5534b','#3b82f6','#f2c12e','#22a39f','#9b3fb5'],st={set:'A'},g=EXAM.A(),col=g.names.map(function(){return 0;}),hist={okA:false,okB:false,trap:false,touched:false};
  radioRow(F.env,'今学期の衝突データ:',[['A','1学期 (7科目)'],['B','2学期 (物理・化学 6科目)']],'A',function(v){st.set=v;g=v==='A'?EXAM.A():EXAM.B();col=g.names.map(function(){return 0;});hist.touched=true;run();});
  el('p','note','科目(点)をクリックするたびに時間帯の色が変わります。自動ボタンは、並んでいる順に「使える一番前の時間帯」を選ぶ方法です。',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'自動：リストの順に塗る',function(){col=EXAM.greedy(g,g.names.map(function(_,i){return i;}));hist.touched=true;hist.auto=true;run();});btnRow(cb,'すべて消す',function(){col=g.names.map(function(){return 0;});run();});
  var mk=missions(F,['1学期(7科目)を衝突なく、もっとも少ない時間帯で組むこと','落とし穴の観察：2学期で「自動：リストの順に」が必要以上に時間帯を使うことを確認する','条件を変える：1学期と2学期の両方で衝突なく最も少ない時間帯で組む']);
  var s1=sv(F.g1,640,310,'科目衝突グラフ'),s2=sv(F.g2,480,240,'時間帯別の試験科目数の棒グラフ');
  function run(){var bad=g.edges.map(function(e){return col[e[0]]&&col[e[0]]===col[e[1]];}),nb=bad.filter(Boolean).length,all=col.every(function(x){return x;}),used=new Set(col.filter(function(x){return x;})).size,chi=EXAM.chrom(g),ok=all&&nb===0;
    T.drawG(s1,g,{r:28,nodeFill:function(i){return COL[col[i]];},onNode:function(i){col[i]=(col[i]+1)%COL.length;hist.touched=true;hist.auto=false;run();},edgeColor:function(k){return bad[k]?C.r:C.k;},edgeDash:function(k){return bad[k];},edgeWidth:function(k){return bad[k]?4:2.2;}});
    var items=[];for(var c=1;c<COL.length;c++){var cnt=col.filter(function(x){return x===c;}).length;if(cnt)items.push({l:c+'番目の時間帯',v:cnt,t:cnt+'科目',c:COL[c]});}
    if(!items.length)items.push({l:'まだありません',v:0,t:'—'});bars(s2,items,'時間帯別の試験科目数');
    F.sc.innerHTML=card('使った時間帯',used+'個',ok?used===chi:null)+card('必要な最小の時間帯',chi+'個')+card('衝突',nb+'箇所',nb===0&&all)+card('試験期間',ok?used+'日':'組んでいる途中',ok?used===chi:null);
    F.talk.innerHTML=says([['doc',ok&&used===chi?'judge':'think',ok?(used===chi?'衝突がなく時間帯も最小です。この時間割で確定しましょう。':'衝突はありませんが '+(used-chi)+'日を減らせます。'):'まだ塗っていない科目や衝突（赤い点線）があります。'],
      ['asst','report','時間帯 '+used+'個、衝突 '+nb+'箇所です。'],
      ['fly','magnify',st.set==='B'?'2学期のグラフは二つ(物理・化学)に分かれます。実は2色で足ります。自動ボタンは信用しないでください。':'国語–数学–理科は三角形だよ。最低3つの時間帯が必要だね。'],
      ['robo','calc','自動ボタンが塗ったので、これが最小のはずです！']]);window.Cast.fill(F.talk);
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
  var p=panes.pipe,F=frame(p,{title:'物流パイプ増設本部 — どこを広げればより多く送れるか',
    situ:'物流センターsから拠点tへ1日に送れるトラック数(パイプの大きさ)は道路ごとに決まっています。今年の予算で道路1本だけ1日2台分広げられます。どこを広げると処理量が最も増えるでしょうか？ 道路a→cが工事中なら1日1台しか通れません。',
    back:'<a href="../07_matching_flow.html">第7章 マッチングと流れ</a> · <a href="../03_paths_connectivity.html">第3章 橋（切ると分かれる線）</a>'});
  var g0=T.P.flow(),st={work:false,up:-1},hist={tried:{},okN:false,okW:false,trap:false,touched:false};
  radioRow(F.env,'道路の状況:',[[false,'通常'],[true,'a→c 工事中 (容量1)']],false,function(v){st.work=v;st.up=-1;hist.touched=true;sel.forEach(function(b){b.setAttribute('aria-pressed','false');});run();});
  var opts=g0.edges.map(function(e,k){return [k,g0.names[e[0]]+'→'+g0.names[e[1]]];});
  var sel=radioRow(F.dec,'広げる道路 (+2台):',opts,-1,function(v){st.up=+v;hist.touched=true;run();});
  var mk=missions(F,['通常時に処理量が最も増える道路を選んで広げる','落とし穴の観察：出発道路s→aを広げても処理量が変わらないことを確認する','条件を変える：a→cが工事中のときも最も効果の大きい道路を探す（答えが変わります）']);
  var s1=sv(F.g1,640,300,'物流道路網と最も狭い切断線'),s2=sv(F.g2,480,280,'道路を広げた場合の道路別処理量増加棒グラフ');
  function run(){var base=PIPE.maxflow(PIPE.graph(st.work)),gu=PIPE.graph(st.work,st.up),now=PIPE.maxflow(gu),gain=now.v-base.v,best=0;
    for(var k=0;k<g0.edges.length;k++)best=Math.max(best,PIPE.maxflow(PIPE.graph(st.work,k)).v-base.v);
    var key=(st.work?'W':'N')+st.up;if(st.up>=0)hist.tried[key]=gain;
    var cutE={};g0.edges.forEach(function(e,k){if(base.reach[e[0]]&&!base.reach[e[1]])cutE[k]=1;});
    T.drawG(s1,gu,{weights:true,edgeLabel:function(k){return now.f[k]+'/'+gu.edges[k][2];},edgeColor:function(k){return k===st.up?C.b:cutE[k]?C.m:C.k;},edgeWidth:function(k){return k===st.up?5:2+now.f[k];},nodeFill:function(i){return base.reach[i]?'#e7f5ec':'#f6ecfa';}});
    var items=Object.keys(hist.tried).filter(function(x){return x[0]===(st.work?'W':'N');}).map(function(x){var k=+x.slice(1);return {l:opts[k][1],v:hist.tried[x],t:'+'+hist.tried[x]+'台',c:hist.tried[x]===best?C.g:C.mu};});
    if(!items.length)items=[{l:'まだありません',v:0,t:'道路を選んでみてください'}];bars(s2,items,'道路を広げた場合の道路別処理量増加 ('+(st.work?'工事中':'通常')+')');
    F.sc.innerHTML=card('現在の処理量',base.v+'台/日')+card('広げた後',st.up>=0?now.v+'台/日':'—')+card('増えた量',st.up>=0?'+'+gain+'台':'—',st.up>=0?gain===best:null)+card('最も狭い切断線',Object.keys(cutE).map(function(k){return opts[k][1];}).join(', '));
    F.talk.innerHTML=says([['doc',st.up>=0&&gain===best?'judge':'think',st.up<0?'紫色の道路が現在のボトルネック(最も狭い切断線)です。どこを広げるか選んでください。':gain===best?'予算を最も効率よく使いました。1日 '+gain+'台増えます。':'広げても '+gain+'台しか増えません。ボトルネックではない場所かもしれません。'],
      ['asst','report','処理量 '+base.v+'台 → '+(st.up>=0?now.v:base.v)+'台です。'],
      ['fly','magnify','ボトルネックに含まれる道路を広げる必要があります。ボトルネックでない道路はどれだけ広げても変わりません。'],
      ['robo','calc','出発する道路を広げれば、当然より多く出ていくでしょう！']]);window.Cast.fill(F.talk);
    if(st.up>=0&&gain===best&&best>0){if(st.work)hist.okW=true;else hist.okN=true;}
    if(st.up===0&&gain===0)hist.trap=true;
    if(hist.touched){mk(0,hist.okN?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okN&&hist.okW?'ok':'try');}}
  run();
})();

show((location.hash||'#route').slice(1));
addEventListener('hashchange',function(){show(location.hash.slice(1));});
window.PRACTICE={ROUTE:ROUTE,EXAM:EXAM,PIPE:PIPE};
})();
