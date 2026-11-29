/* 위젯 모음 1: 공용 도우미 + 그래프 그리기 + 1~3장 (차수 · 그래프 종류 · 표현 · 메모리 · 걷기 · 연결 요소) + 데이터 시각화(차수 막대 · 행렬 열지도)
   외부 라이브러리 없음, 브라우저 저장소 사용 안 함 */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'説明図'});s.style.maxWidth=w+'px';s.style.touchAction='manipulation';el.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){H('span','glabel',label,par);var r=H('input',null,null,par);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',par);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':14,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#c9d1da',acc:'#0f7c7a',node:'#dff3f2',soft:'#eef2f6'};
var PAL=['#0f7c7a','#c9302c','#1e55c8','#a35c00','#9b3fb5','#13733a','#5b6874','#d6336c'];

/* ── 그래프 자료: 이름, 자리, 선 [i, j, 무게] ── */
function G(names,pos,edges,dir){return {names:names,pos:pos,edges:edges.map(function(e){return e.slice();}),dir:!!dir};}
function clone(g){return G(g.names.slice(),g.pos.map(function(p){return p.slice();}),g.edges,g.dir);}
function idx(g,nm){return g.names.indexOf(nm);}
function mk(names,pos,list,dir){var g=G(names,pos,[],dir);list.forEach(function(e){g.edges.push([names.indexOf(e[0]),names.indexOf(e[1]),e[2]==null?1:e[2]]);});return g;}
var P={
  src0:function(){return mk(['a','b','c','d','e'],[[320,40],[175,105],[465,105],[195,225],[445,225]],[['a','b'],['a','c'],['b','d'],['b','e'],['c','e'],['d','e']]);},
  diamond:function(){return mk(['A','B','C','D'],[[320,40],[190,135],[450,135],[320,230]],[['A','B'],['A','C'],['B','D'],['C','D']]);},
  dirdia:function(){return mk(['A','B','C','D'],[[320,40],[190,135],[450,135],[320,230]],[['A','B'],['A','D'],['A','C'],['B','D'],['C','D']],true);},
  wdia:function(){return mk(['A','B','C','D'],[[320,40],[190,135],[450,135],[320,230]],[['A','B',3],['A','C',5],['B','C',1],['B','D',2],['C','D',4]]);},
  rep:function(){return mk(['A','B','C','D'],[[170,60],[400,60],[270,200],[480,200]],[['A','B'],['A','C'],['B','C'],['C','D']]);},
  walk:function(){return mk(['s','a','b','c','d','t'],[[70,140],[210,55],[420,55],[210,225],[420,225],[560,140]],[['s','a'],['a','b'],['b','t'],['a','c'],['c','d'],['d','b']]);},
  comp:function(){return mk(['1','2','3','4','5','6','7','8'],[[90,60],[250,60],[170,190],[330,135],[440,60],[560,60],[440,215],[560,215]],[['1','2'],['1','3'],['2','3'],['3','4'],['4','5'],['5','6'],['4','7'],['7','8'],['6','8']]);},
  friends:function(){var nm=['ジミン','ソジュン','ハウン','ドヨン','ミンソ','イェジュン','スア','シウ','ジア','ジウォン','チェウォン','建宇'];
    var pos=[[80,60],[200,40],[150,150],[60,200],[230,210],[330,130],[440,60],[560,50],[600,160],[480,170],[400,240],[540,250]];
    return mk(nm,pos,[['ジミン','ソジュン'],['ジミン','ハウン'],['ジミン','ドヨン'],['ソジュン','ハウン'],['ハウン','ドヨン'],['ハウン','ミンソ'],['ドヨン','ミンソ'],['ソジュン','イェジュン'],['ハウン','イェジュン'],['イェジュン','スア'],['スア','シウ'],['スア','ジウォン'],['シウ','ジア'],['シウ','ジウォン'],['ジア','ジウォン'],['ジウォン','チェウォン'],['ジウォン','建宇'],['チェウォン','建宇'],['ジア','建宇']]);}
};
function adj(g){var A=g.names.map(function(){return [];});g.edges.forEach(function(e,k){A[e[0]].push({to:e[1],k:k,w:e[2]});if(!g.dir)A[e[1]].push({to:e[0],k:k,w:e[2]});});return A;}
function deg(g,i){var d=0;g.edges.forEach(function(e){if(e[0]===i)d++;if(e[1]===i)d++;});return d;}
function comps(g,on){var n=g.names.length,lab=new Array(n).fill(-1),c=0,A=g.names.map(function(){return [];});
  g.edges.forEach(function(e,k){if(on&&!on[k])return;A[e[0]].push(e[1]);A[e[1]].push(e[0]);});
  for(var i=0;i<n;i++){if(lab[i]>=0)continue;var q=[i];lab[i]=c;while(q.length){var x=q.pop();A[x].forEach(function(y){if(lab[y]<0){lab[y]=c;q.push(y);}});}c++;}
  return {n:c,lab:lab};}
function hasCycle(n,edges){var p=[];for(var i=0;i<n;i++)p[i]=i;function f(x){while(p[x]!==x)x=p[x]=p[p[x]];return x;}
  for(var k=0;k<edges.length;k++){var a=f(edges[k][0]),b=f(edges[k][1]);if(a===b)return true;p[a]=b;}return false;}
function matrix(g){var n=g.names.length,M=[];for(var i=0;i<n;i++){M.push(new Array(n).fill(0));}g.edges.forEach(function(e){M[e[0]][e[1]]+=1;if(!g.dir)M[e[1]][e[0]]+=1;});return M;}

/* ── 그래프 그리기: o = {r, nodeFill(i), nodeStroke(i), nodeLabel(i), below(i), edgeColor(k), edgeWidth(k), edgeDash(k), edgeOp(k), weights, onNode(i), onEdge(k), drag} ── */
function drawG(s,g,o){
  o=o||{};var r=o.r||20;s.innerHTML='';
  var pairCount={},pairSeen={};g.edges.forEach(function(e){var key=Math.min(e[0],e[1])+'-'+Math.max(e[0],e[1]);pairCount[key]=(pairCount[key]||0)+1;});
  var eg=E('g',{},s),ng=E('g',{},s);
  g.edges.forEach(function(e,k){
    var A=g.pos[e[0]],B=g.pos[e[1]],key=Math.min(e[0],e[1])+'-'+Math.max(e[0],e[1]),cnt=pairCount[key],nth=(pairSeen[key]=(pairSeen[key]||0)+1)-1;
    var dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
    var off=cnt>1?(nth-(cnt-1)/2)*44:0;if(cnt>1&&e[0]>e[1])off=-off;
    var mx=(A[0]+B[0])/2+nx*off,my=(A[1]+B[1])/2+ny*off;
    var col=o.edgeColor?o.edgeColor(k):C.k,wd=o.edgeWidth?o.edgeWidth(k):2.5,op=o.edgeOp?o.edgeOp(k):1;
    var d='M'+A[0]+' '+A[1]+' Q'+(2*mx-(A[0]+B[0])/2)+' '+(2*my-(A[1]+B[1])/2)+' '+B[0]+' '+B[1];
    var at={d:d,fill:'none',stroke:col,'stroke-width':wd,opacity:op,'stroke-linecap':'round'};if(o.edgeDash&&o.edgeDash(k))at['stroke-dasharray']='6 6';
    E('path',at,eg);
    if(g.dir){var t=0.5,qx=2*mx-(A[0]+B[0])/2,qy=2*my-(A[1]+B[1])/2;
      /* 끝점 근처의 화살촉: 곡선 위 t=0.5보다 끝쪽 */
      var tt=1-(r+4)/L;if(tt<0.5)tt=0.5;var px=(1-tt)*(1-tt)*A[0]+2*(1-tt)*tt*qx+tt*tt*B[0],py=(1-tt)*(1-tt)*A[1]+2*(1-tt)*tt*qy+tt*tt*B[1];
      var tx2=2*(1-tt)*(qx-A[0])+2*tt*(B[0]-qx),ty2=2*(1-tt)*(qy-A[1])+2*tt*(B[1]-qy),tl=Math.hypot(tx2,ty2)||1;tx2/=tl;ty2/=tl;
      E('polygon',{points:[px,py,px-tx2*13-ty2*6,py-ty2*13+tx2*6,px-tx2*13+ty2*6,py-ty2*13-tx2*6].join(' '),fill:col,opacity:op},eg);}
    var lab=o.weights?(o.edgeLabel?o.edgeLabel(k):String(e[2])):'';if(lab!==''){var wx=mx,wy=my,tw=lab.length*8+10;E('rect',{x:wx-tw/2,y:wy-11,width:tw,height:20,rx:5,fill:'#fff',stroke:o.edgeColor?o.edgeColor(k):C.rule,'stroke-width':1},eg);tx(eg,wx-tw/2+5,wy+4,lab,{'font-size':13,fill:col,'font-weight':700});}
    if(o.onEdge){var hit=E('path',{d:d,fill:'none',stroke:'transparent','stroke-width':22,tabindex:0,role:'button','aria-label':'線 '+g.names[e[0]]+'–'+g.names[e[1]]},eg);hit.style.cursor='pointer';
      hit.addEventListener('click',function(){o.onEdge(k);});hit.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();o.onEdge(k);}});}
  });
  g.names.forEach(function(nm,i){var p=g.pos[i];
    var gg=E('g',{'class':'gnode',tabindex:o.onNode||o.drag?0:-1,role:o.onNode?'button':'img','aria-label':'点 '+nm+(o.below?' · '+o.below(i):'')},ng);
    E('circle',{cx:p[0],cy:p[1],r:r,fill:o.nodeFill?o.nodeFill(i):C.node,stroke:o.nodeStroke?o.nodeStroke(i):C.k,'stroke-width':o.nodeSW?o.nodeSW(i):2.5},gg);
    var lb=o.nodeLabel?o.nodeLabel(i):nm;var fs=lb.length>2?12:15;
    tx(gg,p[0]-lb.length*fs*0.33,p[1]+5,lb,{'font-size':fs,'font-weight':700,fill:o.labelFill?o.labelFill(i):C.k});
    if(o.below){var bl=o.below(i);if(bl)tx(gg,p[0]-bl.length*3.6,(o.above&&o.above(i))?p[1]-r-8:p[1]+r+17,bl,{'font-size':12,fill:o.belowFill?o.belowFill(i):C.mu,'font-weight':700});}
    if(o.onNode){gg.addEventListener('click',function(){if(gg.__dragged){gg.__dragged=false;return;}o.onNode(i);});gg.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();o.onNode(i);}});}
    if(o.drag){gg.style.cursor='grab';gg.addEventListener('pointerdown',function(ev){ev.preventDefault();var sv=s,rr=sv.getBoundingClientRect(),vb=sv.viewBox.baseVal;
      function mv(e2){var x=(e2.clientX-rr.left)*vb.width/rr.width,y=(e2.clientY-rr.top)*vb.height/rr.height;g.pos[i]=[Math.max(r,Math.min(vb.width-r,x)),Math.max(r,Math.min(vb.height-r,y))];gg.__dragged=true;o.drag();}
      function up(){removeEventListener('pointermove',mv);removeEventListener('pointerup',up);}
      addEventListener('pointermove',mv);addEventListener('pointerup',up);});
      gg.addEventListener('keydown',function(ev){var st={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[ev.key];if(!st)return;ev.preventDefault();g.pos[i]=[g.pos[i][0]+st[0],g.pos[i][1]+st[1]];o.drag();var f=s.querySelectorAll('.gnode')[i];if(f)f.focus();});}
  });
}
/* 고윳값: 대칭 행렬 야코비 회전 (작은 그래프용) */
function eig(M){var n=M.length,A=M.map(function(r){return r.slice();}),V=[];for(var i=0;i<n;i++){V.push(new Array(n).fill(0));V[i][i]=1;}
  for(var sweep=0;sweep<100;sweep++){var off=0;for(var p=0;p<n;p++)for(var q=p+1;q<n;q++)off+=A[p][q]*A[p][q];if(off<1e-20)break;
    for(p=0;p<n;p++)for(q=p+1;q<n;q++){if(Math.abs(A[p][q])<1e-14)continue;var th=(A[q][q]-A[p][p])/(2*A[p][q]),t=(th>=0?1:-1)/(Math.abs(th)+Math.sqrt(th*th+1)),c=1/Math.sqrt(t*t+1),sn=t*c;
      for(var k=0;k<n;k++){var akp=A[k][p],akq=A[k][q];A[k][p]=c*akp-sn*akq;A[k][q]=sn*akp+c*akq;}
      for(k=0;k<n;k++){var apk=A[p][k],aqk=A[q][k];A[p][k]=c*apk-sn*aqk;A[q][k]=sn*apk+c*aqk;}
      for(k=0;k<n;k++){var vkp=V[k][p],vkq=V[k][q];V[k][p]=c*vkp-sn*vkq;V[k][q]=sn*vkp+c*vkq;}}}
  var ev=[];for(i=0;i<n;i++)ev.push({v:Math.abs(A[i][i])<1e-9?0:A[i][i],vec:V.map(function(r){return r[i];})});ev.sort(function(a,b){return a.v-b.v;});return ev;}
function r2(x){return Math.round(x*100)/100;}
function fmt(x){var v=r2(x);return (Object.is(v,-0)?0:v).toString().replace('-','−');}

window.WU={E:E,H:H,svg:svg,ctrl:ctrl,btn:btn,radio:radio,slider:slider,out:out,tx:tx};
window.GT={G:G,mk:mk,clone:clone,P:P,adj:adj,deg:deg,comps:comps,hasCycle:hasCycle,matrix:matrix,drawG:drawG,eig:eig,fmt:fmt,r2:r2,PAL:PAL,idx:idx};
window.WC=C;

/* ═══ 1-1 차수와 악수 정리: 두 점을 차례로 눌러 선 잇기·끊기 ═══ */
W.degree=function(el,o){
  var key=o.preset||'diamond',g=P[key](),sel=-1;
  var c=ctrl(el);radio(c,'開始図:',[['diamond','ひし形(元データ1枚)'],['src0','五つの点 (原データ表紙)'],['friends','クラスの友達12人']],key,function(v){key=v;g=P[v]();sel=-1;draw();});
  btn(c,'すべての線を消す',function(){g.edges=[];sel=-1;draw();});
  H('p','note','点を1つ押してから別の点を押すと線ができ、すでにあれば消えます。点の下の数字がその点の次数（つながった線の数）です。',el);
  var s=svg(el,640,270,'点と線の図、点の下に次数を表示'),ou=out(el);
  function toggle(i,j){var k=-1;g.edges.forEach(function(e,kk){if((e[0]===i&&e[1]===j)||(e[0]===j&&e[1]===i))k=kk;});if(k>=0)g.edges.splice(k,1);else g.edges.push([i,j,1]);}
  function draw(){var big=g.names.length>6;
    drawG(s,g,{r:big?17:20,nodeFill:function(i){return i===sel?'#fde7a8':C.node;},below:function(i){return '次数 '+deg(g,i);},
      onNode:function(i){if(sel<0){sel=i;}else if(sel===i){sel=-1;}else{toggle(sel,i);sel=-1;}draw();}});
    var ds=g.names.map(function(_,i){return deg(g,i);}),sum=ds.reduce(function(a,b){return a+b;},0),odd=ds.filter(function(d){return d%2;}).length;
    ou.innerHTML='<p>次数 '+ds.join(' + ')+' = <b>'+sum+'</b> · 辺の数 |E| = '+g.edges.length+' → 2 × '+g.edges.length+' = <b>'+(2*g.edges.length)+'</b> '+(sum===2*g.edges.length?'<span class="g">✓ いつも同じです</span>':'')+'</p>'+
      '<p>次数が奇数の点: <b>'+odd+'個</b> <span class="note">(辺1本は両端の2点の次数をそれぞれ1ずつ増やします。そのため次数の合計は常に偶数で、奇数次数の点の数も常に偶数です。)</span></p>'+
      (sel>=0?'<p class="a">点 '+g.names[sel]+'を選びました。つなぐ別の点を押してください。</p>':'');}
  draw();
};

/* ═══ 1-2 세 종류 그래프: 방향 없음 / 방향 있음 / 무게 있음 ═══ */
W.kinds=function(el,o){
  var kind=o.kind||'u',sel=1;
  var c=ctrl(el);radio(c,'グラフの種類:',[['u','向きなし'],['d','向きあり'],['w','重み付きあり']],kind,function(v){kind=v;draw();});
  H('p','note','点を押すと、その点につながる線が赤く表示され、次数を種類別に数えます。',el);
  var s=svg(el,640,270,'3種類のグラフ'),ou=out(el);
  function draw(){var g=kind==='u'?P.diamond():kind==='d'?P.dirdia():P.wdia();
    var inc=function(k){return g.edges[k][0]===sel||g.edges[k][1]===sel;};
    drawG(s,g,{weights:kind==='w',nodeFill:function(i){return i===sel?'#f8d7d6':C.node;},edgeColor:function(k){return inc(k)?C.r:C.k;},edgeWidth:function(k){return inc(k)?4:2.5;},onNode:function(i){sel=i;draw();}});
    var nm=g.names[sel],d=deg(g,sel),h='';
    if(kind==='u')h='<p>点 '+nm+'の次数 deg('+nm+') = <b>'+d+'</b> — 接続された辺をそのまま数えます。</p><p class="note">友達関係のように「お互いさま」の関係です。</p>';
    if(kind==='d'){var ins=g.edges.filter(function(e){return e[1]===sel;}).length,outs=g.edges.filter(function(e){return e[0]===sel;}).length;
      h='<p>点 '+nm+': 入ってくる矢印 <b>'+ins+'個</b>(入る次数)、出る矢印 <b>'+outs+'個</b>(出る次数) → 合計 '+d+'</p><p class="note">フォローのように「片方向だけ」の関係です。私が追いかけても、相手が私を追いかけてくるとは限りません。</p>';}
    if(kind==='w'){var ws=g.edges.filter(function(e){return e[0]===sel||e[1]===sel;}).map(function(e){return e[2];}),sw=ws.reduce(function(a,b){return a+b;},0);
      h='<p>点 '+nm+': 接続された辺 <b>'+d+'個</b>(次数) · 辺に書かれた重みの合計 '+ws.join(' + ')+' = <b>'+sw+'</b>(重み付き次数)</p><p class="note">元データの deg(B) = 3は「辺の数」です。重さ(距離・費用)を足した値は、別に「重み付き次数」と呼びます。</p>';}
    ou.innerHTML=h;}
  draw();
};

/* ═══ 데이터 시각화: 차수 막대그래프 (조별발표용) ═══ */
W.degbar=function(el,o){
  var g=P[o.preset||'friends'](),hi=-1;
  var two=H('div','gviews',null,el);two.style.gridTemplateColumns='minmax(0,1.4fr) minmax(0,1fr)';
  var a=H('div',null,'<h4>関係図（点の縁が太いほど友だちが多い）</h4>',two),b=H('div',null,'<h4>友だちの数ごとの人数（棒をクリックしてみてください）</h4>',two);
  var s1=svg(a,640,290,'クラスの友達12人の友達関係図'),s2=svg(b,320,240,'友達の数別の人数の棒グラフ'),ou=out(el);
  var ds=g.names.map(function(_,i){return deg(g,i);}),mx=Math.max.apply(null,ds);
  function draw(){
    drawG(s1,g,{r:16,nodeLabel:function(i){return g.names[i];},nodeFill:function(i){return ds[i]===hi?'#fde7a8':C.node;},nodeSW:function(i){return 1.5+ds[i];}});
    s2.innerHTML='';var cnt=[];for(var d=0;d<=mx;d++)cnt.push(ds.filter(function(x){return x===d;}).length);
    var bw=240/(mx+1);E('line',{x1:40,y1:200,x2:300,y2:200,stroke:C.mu},s2);
    cnt.forEach(function(v,d){var h=v*34,x=46+d*bw;var r=E('rect',{x:x,y:200-h,width:bw-8,height:h,fill:d===hi?C.a:C.acc,tabindex:0,role:'button','aria-label':'友達 '+d+'人の人 '+v+'人'},s2);r.style.cursor='pointer';
      r.addEventListener('click',function(){hi=hi===d?-1:d;draw();});r.addEventListener('keydown',function(e){if(e.key==='Enter'){hi=hi===d?-1:d;draw();}});
      tx(s2,x+bw/2-8,218,String(d),{'font-size':13});if(v)tx(s2,x+bw/2-7,195-h,String(v),{'font-size':13,'font-weight':700});});
    tx(s2,120,236,'友達の数（次数）',{'font-size':12,fill:C.mu});tx(s2,0,20,'人数',{'font-size':12,fill:C.mu});
    var sum=ds.reduce(function(x,y){return x+y;},0);
    ou.innerHTML='<p>12명의 친구 수를 모두 더하면 <b>'+sum+'</b>、友だち関係（線）は<b>'+g.edges.length+'個</b> — ちょうど2倍です。</p>'+(hi>=0?'<p class="a">友だち '+hi+'人の人: '+g.names.filter(function(_,i){return ds[i]===hi;}).join(', ')+'</p>':'<p class="note">最も友だちが多い人は '+g.names.filter(function(_,i){return ds[i]===mx;}).join(', ')+' ('+mx+'人).</p>');}
  draw();
};

/* ═══ 2-1 같은 구조, 네 가지 모양: 그림 · 인접 리스트 · 인접 행렬 · 선 목록 ═══ */
W.reps=function(el,o){
  var g=P.rep(),sel=-1,dir=false;
  var c=ctrl(el);radio(c,'関係:',[[false,'向きなし(友達)'],[true,'向きあり(フォロー)']],false,function(v){dir=v;g.dir=v;draw();});btn(c,'最初に戻る',function(){g=P.rep();g.dir=dir;sel=-1;draw();});
  H('p','note','図の二つの点を順にクリックするか、表の0/1の欄を押してみてください。残りの三つの形も一緒に変わります。',el);
  var s=svg(el,640,260,'4つの点のグラフ'),v=H('div','gviews',null,el),ou=out(el);
  function has(i,j){for(var k=0;k<g.edges.length;k++){var e=g.edges[k];if((e[0]===i&&e[1]===j)||(!dir&&e[0]===j&&e[1]===i))return k;}return -1;}
  function toggle(i,j){if(i===j)return;var k=has(i,j);if(k>=0)g.edges.splice(k,1);else g.edges.push([i,j,1]);}
  function draw(){drawG(s,g,{nodeFill:function(i){return i===sel?'#fde7a8':C.node;},onNode:function(i){if(sel<0)sel=i;else{toggle(sel,i);sel=-1;}draw();}});
    var M=matrix(g),n=g.names.length,A=adj(g);v.innerHTML='';
    var l=H('div',null,'<h4>隣接リスト（人ごとの友だちリスト）</h4>',v);l.innerHTML+=g.names.map(function(nm,i){return '<div><b>'+nm+'</b>: '+(A[i].map(function(x){return g.names[x.to];}).sort().join(', ')||'—')+'</div>';}).join('');
    var m=H('div',null,'<h4>隣接行列（0/1の表）</h4>',v),t=H('table','mtx',null,m);
    var hr='<tr><th></th>'+g.names.map(function(x){return '<th>'+x+'</th>';}).join('')+'</tr>';t.innerHTML=hr;
    for(var i=0;i<n;i++){var tr=H('tr',null,'<th>'+g.names[i]+'</th>',t);for(var j=0;j<n;j++){(function(i,j){var td=H('td',(M[i][j]?'on ':'')+(i!==j?'btn':''),String(M[i][j]),tr);if(i!==j){td.tabIndex=0;td.setAttribute('role','button');td.setAttribute('aria-label',g.names[i]+'から '+g.names[j]+' 位置 '+M[i][j]);td.onclick=function(){toggle(i,j);draw();};td.onkeydown=function(e){if(e.key==='Enter'){toggle(i,j);draw();}};}})(i,j);}}
    var e=H('div',null,'<h4>線のリスト（CSV一行 = 線一本）</h4>',v);e.innerHTML+='<div style="font-family:monospace">from,to<br>'+g.edges.map(function(x){return g.names[x[0]]+','+g.names[x[1]];}).join('<br>')+'</div>';
    var sym=true;for(i=0;i<n;i++)for(j=0;j<n;j++)if(M[i][j]!==M[j][i])sym=false;
    var ones=M.reduce(function(a,r){return a+r.reduce(function(x,y){return x+y;},0);},0);
    ou.innerHTML='<p>行列の1の個数 <b>'+ones+'</b> · 辺リストの行数 <b>'+g.edges.length+'</b> → '+(dir?'向きがある場合、1つが線1本です。':'向きがない場合、線1本が2か所(A→B、B→A)に1として記入されるため、1の個数 = 2 × 線の数です。')+'</p><p>行列が対角線を基準に '+(sym?'<span class="g">左右対称です</span>':'<span class="a">対称ではありません(片方だけがフォローしている関係があります)</span>')+'.</p>'+(sel>=0?'<p class="a">点 '+g.names[sel]+' 選択 — つなぐ点を押してください。</p>':'');}
  draw();
};

/* ═══ 2-2 저장 공간 비교: 행렬 n×n 자리 vs 리스트 2|E|자리 ═══ */
W.memory=function(el,o){
  var st={n:o.n||1000,k:o.k||10};
  var c=ctrl(el);var ns=[10,100,1000,10000,100000,1000000];
  slider(c,'人数',0,5,1,ns.indexOf(st.n),function(v){st.n=ns[v];draw();return st.n.toLocaleString()+'人';});
  var c2=ctrl(el);slider(c2,'1人あたりの平均友達数',1,50,1,st.k,function(v){st.k=v;draw();return v+'人';});
  var s=svg(el,640,200,'保存する欄数の比較棒グラフ（対数目盛り）'),ou=out(el);
  function lg(x){return Math.log10(Math.max(1,x));}
  function draw(){var n=st.n,k=Math.min(st.k,n-1),E2=n*k/2,mat=n*n,lst=n*k,el2=E2;
    s.innerHTML='';var rows=[['隣接行列(n × nの欄)',mat,C.r],['隣接リスト(友達の名前の欄)',lst,C.b],['線のリスト(行数)',el2,C.g]],mx=13;
    rows.forEach(function(r,i){var y=30+i*55,w=lg(r[1])/mx*400;E('rect',{x:210,y:y,width:Math.max(2,w),height:30,fill:r[2]},s);tx(s,0,y+20,r[0],{'font-size':13});tx(s,216+w,y+20,Math.round(r[1]).toLocaleString()+'欄',{'font-size':13,'font-weight':700,fill:r[2]});});
    tx(s,210,192,'棒の長さは桁数(10倍ごとに1目盛り)で描きました。',{'font-size':11,fill:C.mu});
    var dens=k/(n-1)*100;
    ou.innerHTML='<p>人 '+n.toLocaleString()+'人、平均友達数 '+k+'人 → 友達関係(線) '+Math.round(E2).toLocaleString()+'個。</p><p>行列の成分のうち1である割合: <b>'+(dens<0.01?dens.toExponential(1):dens.toFixed(dens<1?3:1))+'%</b> — '+(dens<5?'<span class="a">ほとんどが0です。0を保存するのに場所を無駄にするので、リストが有利です。</span>':'<span class="g">1がかなり多いので、行列も十分使えます。</span>')+'</p>';}
  draw();
};

/* ═══ 데이터 시각화: 인접 행렬 열지도 — 순서를 바꾸면 무리가 보인다 ═══ */
W.heat=function(el,o){
  var g=P.friends(),order='name',n=g.names.length;
  var c=ctrl(el);radio(c,'行の順序:',[['name','五十音順'],['comm','グループごとにまとめて']],'name',function(v){order=v;draw();});
  var s=svg(el,640,330,'クラスの友達12人の隣接行列ヒートマップ'),ou=out(el);
  var cm=comps(g,g.edges.map(function(e){var a=g.names[e[0]],b=g.names[e[1]];return !(a==='ハウン'&&b==='イェジュン')&&!(a==='ソジュン'&&b==='イェジュン');}));
  function draw(){var M=matrix(g),idx=g.names.map(function(_,i){return i;});
    if(order==='name')idx.sort(function(a,b){return g.names[a].localeCompare(g.names[b],'ko');});else idx.sort(function(a,b){return cm.lab[a]-cm.lab[b]||a-b;});
    s.innerHTML='';var cs=22,x0=70,y0=60;
    idx.forEach(function(i,r){tx(s,4,y0+r*cs+16,g.names[i],{'font-size':12});var t=tx(s,x0+r*cs+4,y0-8,g.names[i],{'font-size':11});t.setAttribute('transform','rotate(-60 '+(x0+r*cs+8)+' '+(y0-8)+')');
      idx.forEach(function(j,cc){var v=M[i][j];E('rect',{x:x0+cc*cs,y:y0+r*cs,width:cs-2,height:cs-2,fill:v?(order==='comm'?PAL[cm.lab[i]===cm.lab[j]?cm.lab[i]:6]:C.acc):'#f1f4f7'},s);});});
    tx(s,x0+n*cs+20,y0+20,'塗った欄 = 友達関係',{'font-size':12,fill:C.mu});tx(s,x0+n*cs+20,y0+40,'空欄 = 関係なし',{'font-size':12,fill:C.mu});
    ou.innerHTML=order==='name'?'<p>가나다순으로 줄을 세우면 칠한 자리가 흩어져서 무리가 잘 안 보여요.</p>':'<p class="g">同じグループ同士で線をまとめると、対角線上に四角いかたまり <b>'+cm.n+'個</b>が現れます。かたまりの外の場所(灰色)は、群れをつなぐわずかな橋です。</p><p class="note">データはそのままで、順番だけを変えました。可視化は「何を、どの順番で見せるか」が半分を占めます。</p>';}
  draw();
};

/* ═══ 3-1 걷기 · 트레일 · 경로 · 사이클 판별기 ═══ */
W.walk=function(el,o){
  var g=P.walk(),seq=[];
  var c=ctrl(el);H('span','glabel','例:',c);
  [['s a b t','経路'],['s a c d b a','トレイル'],['a b d c a b','歩き'],['a c d b a','サイクル']].forEach(function(x){btn(c,x[1]+' はい',function(){seq=x[0].split(' ').map(function(nm){return idx(g,nm);});draw();});});
  btn(c,'一歩戻る',function(){seq.pop();draw();});btn(c,'消す',function(){seq=[];draw();});
  H('p','note','点を順番に押して経路を作ってみてください。線でつながった点だけが次の点になれます。',el);
  var s=svg(el,640,280,'歩行実験グラフ'),ou=out(el);
  var A=adj(g);
  function ek(a,b){for(var k=0;k<g.edges.length;k++){var e=g.edges[k];if((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a))return k;}return -1;}
  function draw(){var used={},rep=false;for(var i=1;i<seq.length;i++){var k=ek(seq[i-1],seq[i]);if(used[k])rep=true;used[k]=(used[k]||0)+1;}
    var vs={},vrep=false;seq.forEach(function(v,i){if(vs[v]!=null&&!(i===seq.length-1&&v===seq[0]&&seq.length>3))vrep=true;vs[v]=i;});
    var closed=seq.length>3&&seq[0]===seq[seq.length-1];
    drawG(s,g,{nodeFill:function(i){return seq.length&&i===seq[seq.length-1]?'#fde7a8':seq.indexOf(i)>=0?'#d6ecff':C.node;},below:function(i){var p=[];seq.forEach(function(v,j){if(v===i)p.push(j+1);});return p.length?p.join('·')+'番目':'';},
      edgeColor:function(k){return used[k]>1?C.r:used[k]?C.b:C.k;},edgeWidth:function(k){return used[k]?5:2.5;},
      onNode:function(i){if(!seq.length||ek(seq[seq.length-1],i)>=0){seq.push(i);draw();}else{ou.innerHTML='<p class="r">'+g.names[seq[seq.length-1]]+'から '+g.names[i]+'へ直接つながる線がありません。</p>'+ou.innerHTML;}}});
    var kind=seq.length<2?'':(!rep&&!vrep&&closed&&seq.length>=4)?'サイクル(同じ点に戻り、線も点も重ならない)':(!vrep&&!rep&&!closed)?'経路（点が一つも重ならない）':(!rep)?'トレイル（線は重ならないが点は再び通る）':'歩き（同じ線をもう一度通る）';
    ou.innerHTML='<p>今の経路: <b>'+(seq.map(function(v){return g.names[v];}).join(' → ')||'—')+'</b></p>'+(kind?'<p class="'+(kind[0]==='歩'?'a':'g')+'">判定: <b>'+kind+'</b></p>':'<p class="note">点を2つ以上押すと判定が出ます。</p>')+
      '<p class="note">赤い線 = 二度以上通った線。歩き ⊃ トレイル ⊃ 経路 — 条件が一つずつ厳しくなります。</p>';}
  draw();
};

/* ═══ 3-2 연결 요소: 선을 끊고 이으며 덩어리 세기 ═══ */
W.comp=function(el,o){
  var g=P.comp(),on=g.edges.map(function(){return true;}),showB=false;
  var c=ctrl(el);btn(c,'すべてつなぐ',function(){on=on.map(function(){return true;});draw();});btn(c,'線3–4を切る(2つの塊)',function(){on=g.edges.map(function(e){var a=g.names[e[0]],b=g.names[e[1]];return (a+b)!=='34';});draw();});
  var bb=btn(c,'切ると分かれてしまう線(橋)を見る',function(){showB=!showB;bb.setAttribute('aria-pressed',showB?'true':'false');draw();},false);
  H('p','note','線を押すと切れ(点線)、もう一度押すとつながります。同じ色の点同士が1つの塊(連結成分)です。',el);
  var s=svg(el,640,270,'線を切ってつなぐグラフ'),ou=out(el);
  function draw(){var cm=comps(g,on),bridges={};
    if(showB)g.edges.forEach(function(e,k){if(!on[k])return;var t=on.slice();t[k]=false;if(comps(g,t).n>cm.n)bridges[k]=1;});
    drawG(s,g,{nodeFill:function(i){return PAL[cm.lab[i]%PAL.length];},labelFill:function(){return '#fff';},nodeStroke:function(){return '#fff';},
      edgeColor:function(k){return !on[k]?C.rule:bridges[k]?C.r:C.k;},edgeDash:function(k){return !on[k];},edgeWidth:function(k){return bridges[k]?5:2.5;},onEdge:function(k){on[k]=!on[k];draw();}});
    var groups=[];for(var c2=0;c2<cm.n;c2++)groups.push('{'+g.names.filter(function(_,i){return cm.lab[i]===c2;}).join(', ')+'}');
    ou.innerHTML='<p>かたまり(連結成分) <b>'+cm.n+'個</b>: '+groups.join(' ')+'</p><p>'+(cm.n===1?'<span class="g">どの二つの点の間にも道があります → 連結グラフ</span>':'<span class="a">互いに道がない点があります → つながりが切れたグラフ</span>')+'</p>'+(showB?'<p class="r">赤い太い線 '+Object.keys(bridges).length+'個は、1本切るだけでかたまりが増えてしまう「橋」です。</p>':'');}
  draw();
};
})();

/* 위젯 모음 2: 4~6장 (트리 · 신장 트리 · 오일러 · 해밀턴 · 평면 그래프 · 색칠) */
(function(){
'use strict';
var U=window.WU,T=window.GT,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,out=U.out,tx=U.tx,drawG=T.drawG,mk=T.mk,PAL=T.PAL;

T.P.tree=function(){return mk(['r','a','b','c','d','e','f','h','i','g'],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],[['r','a'],['r','b'],['a','c'],['a','d'],['b','e'],['b','f'],['c','h'],['c','i'],['e','g']]);};
T.P.span=function(){return mk(['a','b','c','d','e','f','g'],[[320,35],[200,105],[440,105],[320,145],[200,215],[440,215],[320,265]],[['a','b',4],['a','d',2],['a','c',5],['b','d',1],['c','d',3],['b','e',6],['c','f',4],['e','f',7],['e','g',2],['f','g',3]]);};
T.P.square=function(){return mk(['A','B','C','D'],[[180,50],[460,50],[460,230],[180,230]],[['A','B'],['B','C'],['C','D'],['D','A']]);};
T.P.house=function(){return mk(['A','B','C','D','E'],[[200,250],[440,250],[440,130],[200,130],[320,35]],[['A','B'],['B','C'],['C','D'],['D','A'],['A','C'],['B','D'],['D','E'],['E','C']]);};
T.P.kb=function(){return mk(['北','残り','島','東'],[[300,40],[300,250],[230,145],[520,145]],[['北','島'],['北','島'],['残り','島'],['残り','島'],['北','東'],['残り','東'],['島','東']]);};
function ring(n,cx,cy,R,rot){var p=[];for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n+(rot||0);p.push([cx+R*Math.cos(a),cy+R*Math.sin(a)]);}return p;}
T.P.k5=function(){var nm=['A','B','C','D','E'],e=[];for(var i=0;i<5;i++)for(var j=i+1;j<5;j++)e.push([nm[i],nm[j]]);return mk(nm,ring(5,320,150,115),e);};
T.P.petersen=function(){var nm=['1','2','3','4','5','6','7','8','9','10'],p=ring(5,320,150,125).concat(ring(5,320,150,58)),e=[];
  for(var i=0;i<5;i++){e.push([nm[i],nm[(i+1)%5]]);e.push([nm[i],nm[i+5]]);e.push([nm[i+5],nm[(i+2)%5+5]]);}return mk(nm,p,e);};
T.P.cube=function(){var nm=['1','2','3','4','5','6','7','8'],p=[[170,240],[390,240],[390,60],[170,60],[250,200],[470,200],[470,20],[250,20]].map(function(q){return [q[0],q[1]+20];});
  return mk(nm,p,[['1','2'],['2','3'],['3','4'],['4','1'],['5','6'],['6','7'],['7','8'],['8','5'],['1','5'],['2','6'],['3','7'],['4','8']]);};
T.P.k4x=function(){return mk(['A','B','C','D'],[[200,60],[440,60],[440,240],[200,240]],[['A','B'],['B','C'],['C','D'],['D','A'],['A','C'],['B','D']]);};
T.P.wheel=function(){return mk(['A','B','C','D','O'],[[180,50],[460,50],[460,250],[180,250],[320,150]],[['A','B'],['B','C'],['C','D'],['D','A'],['A','O'],['B','O'],['C','O'],['D','O']]);};
T.P.k33=function(){return mk(['u1','u2','u3','v1','v2','v3'],[[170,50],[170,150],[170,250],[470,50],[470,150],[470,250]],[['u1','v1'],['u1','v2'],['u1','v3'],['u2','v1'],['u2','v2'],['u2','v3'],['u3','v1'],['u3','v2'],['u3','v3']]);};
T.P.k4c=function(){return mk(['A','B','C','O'],[[320,35],[150,255],[490,255],[320,170]],[['A','B'],['B','C'],['C','A'],['A','O'],['B','O'],['C','O']]);};
T.P.c5=function(){var nm=['1','2','3','4','5'];return mk(nm,ring(5,320,150,115),[['1','2'],['2','3'],['3','4'],['4','5'],['5','1']]);};
T.P.c6=function(){var nm=['1','2','3','4','5','6'];return mk(nm,ring(6,320,150,115),[['1','2'],['2','3'],['3','4'],['4','5'],['5','6'],['6','1']]);};
T.P.exam=function(){var nm=['国語','数学','英語','理科','社会','音楽','美術'];
  return mk(nm,[[110,70],[320,40],[530,70],[200,190],[440,190],[110,270],[530,270]],[['国語','数学'],['数学','英語'],['国語','理科'],['数学','理科'],['数学','社会'],['英語','社会'],['理科','社会'],['理科','音楽'],['社会','美術'],['音楽','美術'],['国語','音楽']]);};

/* ── 도우미: 경로 찾기(트리), 색칠 최소 색 수, 해밀턴 사이클 세기, 교차 세기 ── */
function treePath(g,a,b){var A=T.adj(g),prev={},q=[a];prev[a]=-1;while(q.length){var x=q.shift();A[x].forEach(function(y){if(prev[y.to]==null){prev[y.to]={v:x,k:y.k};q.push(y.to);}});}
  var ks=[],v=b;while(v!==a&&prev[v]!=null&&prev[v]!==-1){ks.push(prev[v].k);v=prev[v].v;}return ks;}
function chrom(g){var n=g.names.length,A=T.adj(g);for(var k=1;k<=n;k++){var col=new Array(n).fill(-1);if(bt(0))return k;}return n;
  function bt(i){if(i===n)return true;for(var c=0;c<k;c++){if(A[i].every(function(y){return col[y.to]!==c;})){col[i]=c;if(bt(i+1))return true;col[i]=-1;}}return false;}}
T.chrom=function(key){return chrom(T.P[key]());};
function hamCount(g){var n=g.names.length,A=T.adj(g),vis=new Array(n).fill(false),cnt=0,tried=0;vis[0]=true;
  (function go(v,d){if(d===n){tried++;if(A[v].some(function(y){return y.to===0;}))cnt++;return;}A[v].forEach(function(y){if(!vis[y.to]){vis[y.to]=true;go(y.to,d+1);vis[y.to]=false;}});})(0,1);
  return {cycles:cnt/2,tried:tried};}
T.hamCount=function(key){return hamCount(T.P[key]()).cycles;};
function crossings(g){var c=0,list=[];function ccw(a,b,d){return (d[1]-a[1])*(b[0]-a[0])-(b[1]-a[1])*(d[0]-a[0]);}
  for(var i=0;i<g.edges.length;i++)for(var j=i+1;j<g.edges.length;j++){var e=g.edges[i],f=g.edges[j];if(e[0]===f[0]||e[0]===f[1]||e[1]===f[0]||e[1]===f[1])continue;
    var p1=g.pos[e[0]],p2=g.pos[e[1]],p3=g.pos[f[0]],p4=g.pos[f[1]];var d1=ccw(p3,p4,p1),d2=ccw(p3,p4,p2),d3=ccw(p1,p2,p3),d4=ccw(p1,p2,p4);
    if(((d1>0&&d2<0)||(d1<0&&d2>0))&&((d3>0&&d4<0)||(d3<0&&d4>0))){c++;list.push(i,j);}}return {n:c,list:list};}
function kruskal(g){var p=g.names.map(function(_,i){return i;});function f(x){while(p[x]!==x)x=p[x]=p[p[x]];return x;}
  var ks=g.edges.map(function(_,k){return k;}).sort(function(a,b){return g.edges[a][2]-g.edges[b][2]||a-b;}),pick=[],w=0;
  ks.forEach(function(k){var a=f(g.edges[k][0]),b=f(g.edges[k][1]);if(a!==b){p[a]=b;pick.push(k);w+=g.edges[k][2];}});return {pick:pick,w:w};}
T.mstWeight=function(key){return kruskal(T.P[key]()).w;};
T.oddCount=function(key){var g=T.P[key]();return g.names.filter(function(_,i){return T.deg(g,i)%2;}).length;};

/* ═══ 4-1 트리: 뿌리 정하기 · 두 점 사이 하나뿐인 길 ═══ */
W.tree=function(el,o){
  var g=T.P.tree(),root=0,mode='root',pick=[];
  var c=ctrl(el);radio(c,'点を押すと:',[['root','その点を根として'],['path','2点間の経路を見る']],'root',function(v){mode=v;pick=[];draw();});
  btn(c,'線を1本追加 (h–i)',function(){if(g.edges.length===9)g.edges.push([T.idx(g,'h'),T.idx(g,'i'),1]);draw();});btn(c,'最初に戻る',function(){g=T.P.tree();root=0;pick=[];draw();});
  var s=svg(el,640,290,'根付きの木'),ou=out(el);
  function layout(){var A=T.adj(g),lv={},ch={},seen={};lv[root]=0;seen[root]=1;var q=[root],order=[];
    while(q.length){var x=q.shift();order.push(x);ch[x]=[];A[x].forEach(function(y){if(!seen[y.to]){seen[y.to]=1;lv[y.to]=lv[x]+1;ch[x].push(y.to);q.push(y.to);}});}
    var leafX=0,X={};(function dfs(v){if(!ch[v].length){X[v]=leafX++;return;}ch[v].forEach(dfs);X[v]=(X[ch[v][0]]+X[ch[v][ch[v].length-1]])/2;})(root);
    var mx=Math.max.apply(null,Object.keys(lv).map(function(k){return lv[k];}));
    g.names.forEach(function(_,i){g.pos[i]=[60+X[i]*(520/Math.max(1,leafX-1)),35+lv[i]*(220/Math.max(1,mx))];});return {lv:lv,ch:ch};}
  function draw(){var L=layout(),cyc=T.hasCycle(g.names.length,g.edges),pk=pick.length===2?treePath(g,pick[0],pick[1]):[];
    var role=function(i){if(i===root)return '根';if(!L.ch[i]||!L.ch[i].length)return '葉';return '';};
    drawG(s,g,{nodeFill:function(i){return i===root?'#f8d7d6':pick.indexOf(i)>=0?'#fde7a8':(!L.ch[i]||!L.ch[i].length)?'#e7f5ec':T.P&&C.node;},below:role,
      edgeColor:function(k){return pk.indexOf(k)>=0?C.r:k>=9?C.a:C.acc;},edgeWidth:function(k){return pk.indexOf(k)>=0?5:3;},
      onNode:function(i){if(mode==='root'){root=i;}else{pick.push(i);if(pick.length>2)pick=[i];}draw();}});
    var n=g.names.length,leaves=g.names.filter(function(_,i){return !L.ch[i]||!L.ch[i].length;}).length;
    var h='<p>点 n = '+n+'個、線 '+g.edges.length+'個 '+(g.edges.length===n-1?'<span class="g">= n − 1 ✓</span>':'<span class="r">≠ n − 1</span>')+' · サイクル '+(cyc?'<span class="r">あり → もはや木ではありません</span>':'<span class="g">なし</span>')+'</p>';
    h+='<p>根: <b>'+g.names[root]+'</b> · 葉(子を持たない点): <b>'+leaves+'個</b> · 深さ(根から最も遠い階層): <b>'+Math.max.apply(null,Object.keys(L.lv).map(function(k){return L.lv[k];}))+'</b></p>';
    if(mode==='path')h+=pick.length===2?'<p class="a">'+g.names[pick[0]]+'から '+g.names[pick[1]]+'までの道: 線 '+pk.length+'個'+(cyc?' (サイクルができたので、別の道もできました)':' — ツリーでは、この道だけになります')+'</p>':'<p class="note">点を2つ順番に押してください。</p>';
    ou.innerHTML=h;}
  draw();
};

/* ═══ 4-2 신장 트리: 선을 골라 모든 점 잇기, 공사비 최소로 ═══ */
W.span=function(el,o){
  var g=T.P.span(),on=g.edges.map(function(){return false;}),best=kruskal(g),showK=false;
  var c=ctrl(el);btn(c,'元データの図の木',function(){var want=['ad','bd','be','eg','fg','cf'];on=g.edges.map(function(e){var k=[g.names[e[0]],g.names[e[1]]].sort().join('');return want.indexOf(k)>=0;});showK=false;draw();});
  btn(c,'クラスカル法：安い線から',function(){on=g.edges.map(function(_,k){return best.pick.indexOf(k)>=0;});showK=true;draw();});btn(c,'すべてオフ',function(){on=on.map(function(){return false;});showK=false;draw();});
  H('p','note','線上の数字は工事費(億ウォン、例示値)です。線を押してオン・オフを切り替え、すべての村をつなぐ最も安い方法を探してみてください。',el);
  var s=svg(el,640,295,'工事費が書かれた村の接続グラフ'),ou=out(el);
  function draw(){var pick=g.edges.filter(function(_,k){return on[k];}),cm=T.comps(g,on),cyc=T.hasCycle(g.names.length,pick),w=pick.reduce(function(a,e){return a+e[2];},0);
    drawG(s,g,{weights:true,edgeColor:function(k){return on[k]?C.r:C.rule;},edgeWidth:function(k){return on[k]?5:2.5;},onEdge:function(k){on[k]=!on[k];showK=false;draw();},nodeFill:function(i){return PAL[cm.lab[i]%PAL.length];},labelFill:function(){return '#fff';}});
    var span=cm.n===1&&!cyc;
    ou.innerHTML='<p>고른 선 <b>'+pick.length+'個</b>(点7個 → 木は7 − 1 = 6個) · かたまり '+cm.n+'個 · サイクル '+(cyc?'<span class="r">あり(お金を無駄にしている辺があります)</span>':'なし')+' · 工事費の合計 <b>'+w+'億</b></p>'+
      (span?'<p class="'+(w===best.w?'g':'a')+'">全域木の完成! '+(w===best.w?'最安値('+best.w+'億)です。':'しかし最も安い値は '+best.w+'億です。 '+(w-best.w)+'億を余分に使っています。')+'</p>':'<p class="note">全域木 = すべての点がつながり（かたまり1つ）、サイクルのない線の集まり。</p>')+
      (showK?'<p class="note">クラスカル法：安い線から順に見て、サイクルを作らなければ選び、作ればスキップします。線が6本集まれば終わりです。</p>':'');}
  draw();
};

/* ═══ 5-1 오일러: 모든 선을 한 번씩 (한붓그리기) ═══ */
W.euler=function(el,o){
  var key=o.preset||'square',g=T.P[key](),used=[],cur=-1,trail=[];
  var c=ctrl(el);radio(c,'図:',[['square','四角 (原データ)'],['house','家の形'],['kb','ケーニヒスベルクの橋']],key,function(v){key=v;g=T.P[v]();reset();});
  btn(c,'描き直す',function(){reset();});
  H('p','note','開始する点を押した後、つながった点を順番に押してください。一度通った線は再び通れません。',el);
  var s=svg(el,640,290,'一筆書きグラフ'),ou=out(el);
  function reset(){used=g.edges.map(function(){return false;});cur=-1;trail=[];draw();}
  function draw(){var odd=g.names.filter(function(_,i){return T.deg(g,i)%2;}),left=used.filter(function(u){return !u;}).length;
    drawG(s,g,{nodeFill:function(i){return i===cur?'#fde7a8':T.deg(g,i)%2?'#f8d7d6':C.node;},below:function(i){return '次数 '+T.deg(g,i);},belowFill:function(i){return T.deg(g,i)%2?C.r:C.mu;},
      edgeColor:function(k){return used[k]?C.r:C.k;},edgeWidth:function(k){return used[k]?5:2.5;},edgeLabel:function(k){var p=trail.indexOf(k);return p>=0?String(p+1):'';},weights:trail.length>0,
      onNode:function(i){if(cur<0){cur=i;trail=[];draw();return;}var k=-1;g.edges.forEach(function(e,kk){if(k<0&&!used[kk]&&((e[0]===cur&&e[1]===i)||(e[1]===cur&&e[0]===i)))k=kk;});
        if(k<0){ou.innerHTML='<p class="r">'+g.names[cur]+'から '+g.names[i]+'へ向かう、まだ通っていない線がありません。</p>'+ou.innerHTML;return;}used[k]=true;trail.push(k);cur=i;draw();}});
    var rule=odd.length===0?'<span class="g">次数が奇数の点は0個 → どこから始めても元の場所に戻ってくる一筆書き(オイラー回路)があります。</span>':odd.length===2?'<span class="a">次数が奇数の点は2個('+odd.map(function(i){return g.names[i];}).join(', ')+') → 一点から始まり別の点で終わる一筆書き(オイラートレイル)しかありません。</span>':'<span class="r">次数が奇数の点 '+odd.length+'個 → 一筆書き不可能。</span>';
    ou.innerHTML='<p>残りの辺: <b>'+left+'個</b> / '+g.edges.length+'個'+(left===0?' — <b class="g">完成!</b>':'')+'</p><p>規則で先に見てみる：'+rule+'</p>'+(cur<0?'<p class="note">開始する点を押してください。赤い点は次数が奇数の点です。</p>':'');}
  reset();
};

/* ═══ 5-2 해밀턴: 모든 점을 한 번씩 ═══ */
W.ham=function(el,o){
  var key=o.preset||'k5',g=T.P[key](),seq=[];
  var c=ctrl(el);radio(c,'図:',[['k5','五つの点すべてを接続 (原データ)'],['cube','立方体'],['petersen','ペテルセングラフ']],key,function(v){key=v;g=T.P[v]();seq=[];draw();});
  btn(c,'一歩戻る',function(){seq.pop();draw();});btn(c,'消す',function(){seq=[];draw();});
  var cb=btn(c,'コンピュータがすべて数えてみる',function(){var r=hamCount(g);extra='<p class="b">コンピュータが点 '+g.names[0]+'から出発する経路を '+r.tried.toLocaleString()+'個まで順にたどって見つけたハミルトンサイクル: <b>'+r.cycles+'個</b>(同じ輪を逆向きにたどったものは1つと数えます)。</p>';draw();});
  H('p','note','点を順番に押して、すべての点を一度ずつ通り、最後に開始点を押して戻ってください。',el);
  var s=svg(el,640,300,'ハミルトンサイクルを探すグラフ'),ou=out(el),extra='';
  function ek(a,b){for(var k=0;k<g.edges.length;k++){var e=g.edges[k];if((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a))return k;}return -1;}
  function draw(){var on={};for(var i=1;i<seq.length;i++)on[ek(seq[i-1],seq[i])]=i;var n=g.names.length,closed=seq.length===n+1&&seq[0]===seq[n];
    drawG(s,g,{r:18,nodeFill:function(i){return seq.length&&i===seq[seq.length-1]?'#fde7a8':seq.indexOf(i)>=0?'#d6ecff':C.node;},edgeColor:function(k){return on[k]?C.r:C.rule;},edgeWidth:function(k){return on[k]?5:2;},
      weights:seq.length>1,edgeLabel:function(k){return on[k]?String(on[k]):'';},
      onNode:function(i){if(seq.length&&ek(seq[seq.length-1],i)<0)return;if(seq.indexOf(i)>=0&&!(i===seq[0]&&seq.length===n))return;seq.push(i);draw();}});
    var fact=1;for(var j=2;j<n;j++)fact*=j;
    ou.innerHTML='<p>直前の点 '+(closed?n:new Set(seq).size)+' / '+n+'個 '+(closed?'<b class="g">— ハミルトンサイクル完成！</b>':seq.length===n?'<span class="a">— では、いまスタート地点に戻れますか?</span>':'')+'</p><p class="note">ハミルトンサイクルには「この条件なら成り立つ」という簡単な規則が知られていません。点 '+n+'個なら、輪の候補は最大 '+(fact/2).toLocaleString()+'個 — 点が増えるとあっという間に大きくなります。</p>'+extra;extra='';}
  draw();
};

/* ═══ 6-1 평면 그래프: 점을 끌어 선 교차 없애기 ═══ */
W.planar=function(el,o){
  var key=o.preset||'k4x',g=T.P[key]();
  var c=ctrl(el);radio(c,'図:',[['k4x','4点すべてを接続'],['wheel','元データの平面図'],['k5','K₅'],['k33','K₃,₃']],key,function(v){key=v;g=T.P[v]();draw();});btn(c,'最初の位置へ',function(){g=T.P[key]();draw();});
  H('p','note','点をドラッグして（キーボードはTabで選び方向キー）線が重なる場所をなくしてみてください。赤い線は今ほかの線と交差している線です。',el);
  var s=svg(el,640,300,'ドラッグして動かせるグラフ'),ou=out(el);
  function draw(){var cr=crossings(g),V=g.names.length,Ed=g.edges.length,bip=key==='k33';
    drawG(s,g,{drag:draw,edgeColor:function(k){return cr.list.indexOf(k)>=0?C.r:C.k;},edgeWidth:function(k){return cr.list.indexOf(k)>=0?3.5:2.5;}});
    var lim=bip?2*V-4:3*V-6;
    ou.innerHTML='<p>点 V = '+V+', 辺 E = '+Ed+' · 現在のずれ <b>'+cr.n+'箇所</b></p>'+
      (cr.n===0?'<p class="g">重なりなく描けました！ 面（線で囲まれた部屋 + 外側） F = '+(Ed-V+2)+' → V − E + F = '+V+' − '+Ed+' + '+(Ed-V+2)+' = 2 (オイラーの公式)</p>':'')+
      '<p>事前チェック: 平面グラフなら辺は最大 '+(bip?'2V − 4':'3V − 6')+' = '+lim+'個 → '+(Ed<=lim?'<span class="g">'+Ed+' ≤ '+lim+', 検査合格 (それでも実際に描いて確かめるのが確実です)</span>':'<span class="r">'+Ed+' > '+lim+'! どれだけ動かしても、どこかで必ず交差します(平面グラフではありません)</span>')+'</p>';}
  draw();
};

/* ═══ 6-2 색칠: 이웃끼리 다른 색 ═══ */
W.color=function(el,o){
  var key=o.preset||'k4c',g=T.P[key](),col=[],COL=['#ffffff','#e5534b','#3b82f6','#f2c12e','#22a39f','#9b3fb5'];
  var c=ctrl(el);radio(c,'図:',[['k4c','元データの三角形'],['c5','五人の円卓'],['c6','6人の円卓'],['exam','試験時間割']],key,function(v){key=v;g=T.P[v]();col=g.names.map(function(){return 0;});draw();});
  btn(c,'自動：順番に塗る',function(){var A=T.adj(g);col=g.names.map(function(){return 0;});g.names.forEach(function(_,i){var k=1;while(A[i].some(function(y){return col[y.to]===k;}))k++;col[i]=k;});draw();});
  btn(c,'消す',function(){col=g.names.map(function(){return 0;});draw();});
  H('p','note','点を押すたびに色が変わります（白 → 赤 → 青 → 黄 → 緑 → 紫）。線でつながった2点が同じ色だと、線は赤い点線になります。',el);
  var s=svg(el,640,300,'彩色グラフ'),ou=out(el);col=g.names.map(function(){return 0;});
  function draw(){var bad=g.edges.map(function(e){return col[e[0]]&&col[e[0]]===col[e[1]];}),used=new Set(col.filter(function(x){return x;})).size,all=col.every(function(x){return x;}),nb=bad.filter(Boolean).length,chi=chrom(g);
    drawG(s,g,{r:key==='exam'?26:22,nodeFill:function(i){return COL[col[i]];},onNode:function(i){col[i]=(col[i]+1)%COL.length;draw();},edgeColor:function(k){return bad[k]?C.r:C.k;},edgeDash:function(k){return bad[k];},edgeWidth:function(k){return bad[k]?4:2.5;}});
    ou.innerHTML='<p>使った色 <b>'+used+'枝</b> · 衝突(同じ色の隣接) <b>'+nb+'箇所</b> · '+(all?'すべて塗った':'まだ塗っていない点 '+col.filter(function(x){return !x;}).length+'個')+'</p>'+
      (all&&nb===0?'<p class="'+(used===chi?'g':'a')+'">正しい色塗りです! '+(used===chi?'このグラフに必要な最小の色数(彩色数) '+chi+'枝と同じです。':'ところが '+chi+'枝でもかまいません。さらに減らしてみましょうか？')+'</p>':'')+
      (key==='exam'?'<p class="note">点 = 科目、線 = 「両方の科目を受講する学生がいる」。色 = 試験の時間帯。色の数がそのまま必要な時間帯の数です。</p>':'');}
  draw();
};
})();

/* 위젯 모음 3: 7~9장 (매칭 · 최대 흐름 · 다익스트라 · 격자 BFS · 스펙트럼 · 라플라시안) + 대결 판정 */
(function(){
'use strict';
var U=window.WU,T=window.GT,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,drawG=T.drawG,mk=T.mk,PAL=T.PAL,fmt=T.fmt;

T.P.bip=function(){return mk(['u1','u2','u3','u4','v1','v2','v3','v4'],[[160,40],[160,110],[160,180],[160,250],[480,40],[480,110],[480,180],[480,250]],[['u1','v1'],['u1','v2'],['u2','v2'],['u2','v3'],['u3','v2'],['u3','v4'],['u4','v4']]);};
T.P.hall=function(){return mk(['u1','u2','u3','u4','v1','v2','v3','v4'],[[160,40],[160,110],[160,180],[160,250],[480,40],[480,110],[480,180],[480,250]],[['u1','v1'],['u1','v2'],['u2','v1'],['u2','v2'],['u3','v1'],['u3','v2'],['u4','v3'],['u4','v4']]);};
T.P.flow=function(){return mk(['s','a','b','c','d','t'],[[60,150],[220,55],[220,245],[420,55],[420,245],[580,150]],[['s','a',4],['s','b',3],['a','c',4],['a','b',2],['b','d',3],['c','t',3],['d','t',2]],true);};
T.P.dj=function(){return mk(['s','a','b','c','d','t'],[[60,150],[220,65],[220,245],[430,65],[430,245],[590,150]],[['s','a',2],['s','b',5],['a','b',2],['a','c',3],['b','d',3],['d','c',1],['c','t',5],['d','t',1]],true);};
T.P.k3=function(){return mk(['1','2','3'],[[320,50],[200,230],[440,230]],[['1','2'],['2','3'],['3','1']]);};
T.P.p4=function(){return mk(['1','2','3','4'],[[110,150],[250,150],[390,150],[530,150]],[['1','2'],['2','3'],['3','4']]);};
T.P.c4=function(){return mk(['1','2','3','4'],[[220,60],[420,60],[420,240],[220,240]],[['1','2'],['2','3'],['3','4'],['4','1']]);};
T.P.star=function(){return mk(['O','1','2','3','4'],[[320,150],[320,40],[470,150],[320,260],[170,150]],[['O','1'],['O','2'],['O','3'],['O','4']]);};
T.P.k4=function(){return mk(['1','2','3','4'],[[220,60],[420,60],[420,240],[220,240]],[['1','2'],['1','3'],['1','4'],['2','3'],['2','4'],['3','4']]);};

/* ── 도우미 ── */
function maxMatch(g,L){var A=T.adj(g),mR={},mL={};function aug(u,seen){for(var i=0;i<A[u].length;i++){var v=A[u][i].to;if(seen[v])continue;seen[v]=1;if(mR[v]==null||aug(mR[v],seen)){mR[v]=u;mL[u]=v;return true;}}return false;}
  var sz=0;L.forEach(function(u){if(aug(u,{}))sz++;});return {size:sz,mL:mL};}
function flowState(g){return {f:g.edges.map(function(){return 0;})};}
function residualPath(g,f){var n=g.names.length,s=0,t=n-1,prev=new Array(n).fill(null),q=[s];prev[s]={v:-1};
  while(q.length){var x=q.shift();g.edges.forEach(function(e,k){if(e[0]===x&&f[k]<e[2]&&!prev[e[1]]){prev[e[1]]={v:x,k:k,fw:1};q.push(e[1]);}if(e[1]===x&&f[k]>0&&!prev[e[0]]){prev[e[0]]={v:x,k:k,fw:-1};q.push(e[0]);}});}
  var reach=prev.map(function(p){return !!p;});if(!prev[t])return {path:null,reach:reach};
  var path=[],v=t,b=Infinity;while(v!==s){var p=prev[v];path.unshift(p);b=Math.min(b,p.fw>0?g.edges[p.k][2]-f[p.k]:f[p.k]);v=p.v;}return {path:path,b:b,reach:reach};}
T.maxflow=function(key){var g=T.P[key](),f=flowState(g).f,tot=0,r;while((r=residualPath(g,f)).path){r.path.forEach(function(p){f[p.k]+=p.fw*r.b;});tot+=r.b;}return tot;};
function dijkstraRun(g,src){var n=g.names.length,d=new Array(n).fill(Infinity),done=new Array(n).fill(false),prev=new Array(n).fill(-1),q=[[0,src]],log=[];d[src]=0;
  while(q.length){q.sort(function(a,b){return a[0]-b[0]||a[1]-b[1];});var snap=q.map(function(x){return x.slice();});var top=q.shift(),u=top[1];if(done[u])continue;done[u]=true;var rel=[];
    g.edges.forEach(function(e,k){if(e[0]===u&&!done[e[1]]&&d[u]+e[2]<d[e[1]]){d[e[1]]=d[u]+e[2];prev[e[1]]=k;q=q.filter(function(x){return x[1]!==e[1];});q.push([d[e[1]],e[1]]);rel.push([e[1],d[e[1]]]);}});
    log.push({q:snap,u:u,rel:rel,d:d.slice(),done:done.slice(),prev:prev.slice()});}
  return {d:d,prev:prev,log:log};}
T.dijkstra=function(key,a,b){var g=T.P[key]();return dijkstraRun(g,T.idx(g,a)).d[T.idx(g,b)];};
function lap(g,on){var n=g.names.length,L=[];for(var i=0;i<n;i++)L.push(new Array(n).fill(0));g.edges.forEach(function(e,k){if(on&&!on[k])return;L[e[0]][e[1]]-=1;L[e[1]][e[0]]-=1;L[e[0]][e[0]]+=1;L[e[1]][e[1]]+=1;});return L;}
T.lmax=function(key){var ev=T.eig(T.matrix(T.P[key]()));return T.r2(ev[ev.length-1].v);};
/* 고윳값 막대(줄기) 그림: vals 정렬 배열, ghost = 비교용 값 */
function stem(s,vals,o){o=o||{};s.innerHTML='';var lo=o.lo!=null?o.lo:-3,hi=o.hi!=null?o.hi:3,W0=50,W1=600,Y=180,X=function(v){return W0+(v-lo)/(hi-lo)*(W1-W0);};
  E('line',{x1:W0-10,y1:Y,x2:W1+10,y2:Y,stroke:C.k,'stroke-width':1.5},s);for(var t=Math.ceil(lo);t<=hi;t++){E('line',{x1:X(t),y1:Y,x2:X(t),y2:Y+6,stroke:C.k},s);tx(s,X(t)-(t<0?9:4),Y+24,String(t).replace('-','−'),{'font-size':13});}
  tx(s,W1-6,Y+44,'λ',{'font-size':15,'font-style':'italic'});
  function group(arr){var gr=[];arr.forEach(function(v){var r=T.r2(v);var f=gr.filter(function(x){return Math.abs(x.v-r)<0.011;})[0];if(f)f.m++;else gr.push({v:r,m:1});});return gr;}
  if(o.ghost)group(o.ghost).forEach(function(p){var x=X(p.v),y=Y-50-p.m*28;E('line',{x1:x+5,y1:Y,x2:x+5,y2:y,stroke:'#b6bec8','stroke-dasharray':'3 3'},s);E('circle',{cx:x+5,cy:y,r:7,fill:'#fff',stroke:'#9aa4b0','stroke-width':2},s);});
  group(vals).forEach(function(p){var x=X(p.v),y=Y-50-p.m*28;E('line',{x1:x,y1:Y,x2:x,y2:y,stroke:o.color||C.r,'stroke-dasharray':'4 3'},s);E('circle',{cx:x,cy:y,r:8,fill:o.color||C.r},s);tx(s,x-14,y-14,'('+p.m+')',{'font-size':12});tx(s,x-14,Y-6,fmt(p.v),{'font-size':11,fill:C.mu});});}

/* ═══ 7-1 매칭: 겹치지 않게 짝짓기 ═══ */
W.match=function(el,o){
  var key='bip',g=T.P.bip(),on=[];
  var c=ctrl(el);radio(c,'状況:',[['bip','元データのペアリング'],['hall','3人が2人だけを希望']],'bip',function(v){key=v;g=T.P[v]();on=g.edges.map(function(){return false;});draw();});
  btn(c,'コンピュータ：最大マッチングを探す',function(){var r=maxMatch(g,[0,1,2,3]);on=g.edges.map(function(e){return r.mL[e[0]]===e[1];});draw();});btn(c,'消す',function(){on=on.map(function(){return false;});draw();});
  H('p','note','左のu = メンティー、右のv = メンター（例）。線 = 「この2人は時間が合う」。線を押してペアを選んでください。1人は1組だけ！',el);
  var s=svg(el,640,290,'2列に並んだ人のマッチンググラフ'),ou=out(el);on=g.edges.map(function(){return false;});
  function draw(){var cnt={};g.edges.forEach(function(e,k){if(on[k]){cnt[e[0]]=(cnt[e[0]]||0)+1;cnt[e[1]]=(cnt[e[1]]||0)+1;}});
    var bad=g.edges.map(function(e,k){return on[k]&&(cnt[e[0]]>1||cnt[e[1]]>1);}),sz=on.filter(Boolean).length,best=maxMatch(g,[0,1,2,3]).size,nb=bad.filter(Boolean).length;
    drawG(s,g,{edgeColor:function(k){return bad[k]?C.a:on[k]?C.r:C.k;},edgeWidth:function(k){return on[k]?5:2;},edgeDash:function(k){return bad[k];},onEdge:function(k){on[k]=!on[k];draw();},
      nodeFill:function(i){return cnt[i]>1?'#fde7a8':cnt[i]?'#f8d7d6':C.node;}});
    ou.innerHTML='<p>고른 짝 <b>'+sz+'組</b> · 重複した人 '+(nb?'<span class="r">あり(オレンジの点線) — マッチングではありません</span>':'<span class="g">なし — マッチングです</span>')+'</p>'+
      (nb===0&&sz===best?'<p class="g">最大マッチング（'+best+'組)！ '+(best===4?'全員がペアを見つけた完全マッチングです。':'')+'</p>':nb===0?'<p class="note">もっと増やせるでしょうか？ 最大は '+best+'組です。</p>':'')+
      (key==='hall'?'<p class="a">u1、u2、u3の3人が望む相手はv1、v2の2人だけです。どう工夫しても、この3人のうち1人は相手がいません（ホールの条件）。</p>':'');}
  draw();
};

/* ═══ 7-2 최대 흐름: 증가 경로를 찾아 한 번씩 더 흘려보내기 ═══ */
W.flow=function(el,o){
  var g=T.P.flow(),f=g.edges.map(function(){return 0;}),last=null,cut=null,steps=0;
  var c=ctrl(el);btn(c,'① 流せる経路を探す',function(){var r=residualPath(g,f);if(!r.path){cut=r.reach;last=null;}else{last=r;cut=null;}draw();});
  btn(c,'② その経路に流す',function(){if(!last)return;last.path.forEach(function(p){f[p.k]+=p.fw*last.b;});steps++;last=null;draw();});
  btn(c,'最初に戻る',function(){f=f.map(function(){return 0;});last=null;cut=null;steps=0;draw();});
  H('p','note','管の上の数字は「現在流れている量 / 管の大きさ(容量)」です。ボタン①と②を交互に押して、sからtへ荷物をできるだけ多く送ってみてください。',el);
  var s=svg(el,640,300,'最大フローのネットワーク'),ou=out(el);
  function draw(){var onP={};if(last)last.path.forEach(function(p){onP[p.k]=1;});var val=g.edges.reduce(function(a,e,k){return a+(e[1]===5?f[k]:0);},0);
    var cutE={};if(cut)g.edges.forEach(function(e,k){if(cut[e[0]]&&!cut[e[1]])cutE[k]=1;});
    drawG(s,g,{weights:true,edgeLabel:function(k){return f[k]+'/'+g.edges[k][2];},edgeColor:function(k){return onP[k]?C.r:cutE[k]?C.m:f[k]===g.edges[k][2]?C.acc:C.k;},edgeWidth:function(k){return onP[k]?5:2+f[k];},
      nodeFill:function(i){return cut?(cut[i]?'#e7f5ec':'#f6ecfa'):C.node;}});
    var cons=g.names.slice(1,5).map(function(nm,j){var i=j+1,inn=0,ot=0;g.edges.forEach(function(e,k){if(e[1]===i)inn+=f[k];if(e[0]===i)ot+=f[k];});return nm+': 入ってきた数 '+inn+' = 出ていく '+ot+(inn===ot?' ✓':' ✗');});
    var h='<p>今tに到着する量 <b>|f| = '+val+'</b> (流した回数 '+steps+'番)</p><p class="note">フローの保存(途中の点に入ってきた分だけ出ていく): '+cons.join(' · ')+'</p>';
    if(last)h+='<p class="r">찾은 길: s → '+last.path.map(function(p){return g.names[p.fw>0?g.edges[p.k][1]:g.edges[p.k][0]]+(p.fw<0?'(元に戻す)':'');}).join(' → ')+' · この道でさらに流せる量 = いちばん狭い箇所 <b>'+last.b+'</b></p>';
    if(cut){var cc=0;Object.keys(cutE).forEach(function(k){cc+=g.edges[k][2];});h+='<p class="m">これ以上流せる道がありません！ sからまだ行ける点 S = {'+g.names.filter(function(_,i){return cut[i];}).join(', ')+'} (緑). Sから出る管(紫)の容量の合計 = <b>'+cc+'</b> = 最大流 '+val+'。もっとも狭い「切る線」が、そのまま最大流です(最大流最小カット定理)。</p>';}
    ou.innerHTML=h;}
  draw();
};

/* ═══ 8-1 다익스트라: 우선순위 큐를 한 단계씩 ═══ */
W.dijk=function(el,o){
  var base=T.P.dj(),wdt=1,step=0,run,g;
  var c=ctrl(el);btn(c,'次のステップ ▶',function(){if(step<run.log.length)step++;draw();});btn(c,'最後まで',function(){step=run.log.length;draw();});btn(c,'最初に戻る',function(){step=0;draw();});
  var c2=ctrl(el);slider(c2,'d → t 道を変える',1,9,1,1,function(v){wdt=v;rebuild();return String(v);});
  var s=svg(el,640,300,'ダイクストラ法の段階別グラフ'),tb=H('div','tw',null,el),ou=out(el);
  function rebuild(){g=T.P.dj();g.edges[7][2]=wdt;run=dijkstraRun(g,0);step=Math.min(step,run.log.length);draw();}
  function draw(){if(!run)return;var L=step?run.log[step-1]:null,d=L?L.d:g.names.map(function(_,i){return i===0?0:Infinity;}),done=L?L.done:[],prev=L?L.prev:[],fin=step===run.log.length;
    var pathE={};if(fin){var v=5;while(run.prev[v]>=0){pathE[run.prev[v]]=1;v=g.edges[run.prev[v]][0];}}
    drawG(s,g,{weights:true,above:function(i){return g.pos[i][1]<100;},below:function(i){return 'd = '+(d[i]===Infinity?'∞':d[i]);},belowFill:function(i){return done[i]?C.g:C.mu;},
      nodeFill:function(i){return L&&i===L.u?'#fde7a8':done[i]?'#e7f5ec':C.node;},edgeColor:function(k){return pathE[k]?C.r:prev.indexOf(k)>=0?C.acc:C.k;},edgeWidth:function(k){return pathE[k]?5:prev.indexOf(k)>=0?3.5:2;}});
    var rows=run.log.slice(0,step).map(function(x,i){return '<tr><td>'+(i+1)+'</td><td>['+x.q.map(function(q){return '('+q[0]+', '+g.names[q[1]]+')';}).join(', ')+']</td><td>'+g.names[x.u]+' 取り出す</td><td>'+(x.rel.map(function(r){return g.names[r[0]]+' = '+r[1];}).join(', ')||'修正箇所なし')+'</td></tr>';}).join('');
    tb.innerHTML='<table class="tb"><thead><tr><th>ステップ</th><th>待ち行列 (距離, 点)</th><th>取り出した点</th><th>距離の更新</th></tr></thead><tbody>'+(rows||'<tr><td colspan="4">「次のステップ」を押して始めてください。sの距離は0、残りは∞(まだ不明)です。</td></tr>')+'</tbody></table>';
    ou.innerHTML=fin?'<p class="g">完了！ s → t の最短距離 <b>'+run.d[5]+'</b>。赤い道をたどればいいです。</p>':'<p class="note">待ち行列から距離が最も小さい点を取り出して確定（緑）し、その点から出る矢印で隣の距離を縮められれば修正します。</p>';}
  rebuild();
};

/* ═══ 8-2 격자 BFS: 무게 없는 미로에서 몇 걸음? ═══ */
W.bfs=function(el,o){
  var Wd=12,Hd=7,wall={},PRE={none:[],wall:['5,0','5,1','5,2','5,3','5,4','5,5'],maze:['2,0','2,1','2,2','2,3','2,4','5,2','5,3','5,4','5,5','5,6','8,0','8,1','8,2','8,3','8,4','10,4','10,5','9,4'],block:['5,0','5,1','5,2','5,3','5,4','5,5','5,6']};
  var c=ctrl(el);radio(c,'マップ:',[['none','空いた中庭'],['wall','壁1つ'],['maze','迷路'],['block','完全に詰まっている']],'maze',function(v){set(v);});
  H('p','note','四角をクリックすると壁を立てたり壊したりできます。出発(S、左上)から歩数の分だけ色が濃くなり、到着(G、右下)までの最短の道が赤い点で示されます。',el);
  var s=svg(el,640,380,'格子迷路の幅優先探索'),ou=out(el);
  function set(k){wall={};PRE[k].forEach(function(x){wall[x]=1;});draw();}
  function draw(){var dist={},prev={},q=['0,0'];dist['0,0']=0;while(q.length){var cur=q.shift(),xy=cur.split(',').map(Number);[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nx=xy[0]+d[0],ny=xy[1]+d[1],kk=nx+','+ny;if(nx<0||ny<0||nx>=Wd||ny>=Hd||wall[kk]||dist[kk]!=null)return;dist[kk]=dist[cur]+1;prev[kk]=cur;q.push(kk);});}
    var G=(Wd-1)+','+(Hd-1),path={};if(dist[G]!=null){var v=G;while(v){path[v]=1;v=prev[v];}}var mx=Math.max.apply(null,Object.keys(dist).map(function(k){return dist[k];}));
    s.innerHTML='';var cs=50,x0=20,y0=15;
    for(var y=0;y<Hd;y++)for(var x=0;x<Wd;x++){(function(x,y){var k=x+','+y,dd=dist[k],fill=wall[k]?'#33414e':dd==null?'#f1f4f7':'rgba(15,124,122,'+(0.12+0.75*dd/Math.max(1,mx))+')';
      var r=E('rect',{x:x0+x*cs,y:y0+y*cs,width:cs-3,height:cs-3,rx:4,fill:fill,tabindex:0,role:'button','aria-label':'四角 '+(x+1)+', '+(y+1)+(wall[k]?' 壁':dd!=null?' '+dd+'歩':'')},s);r.style.cursor='pointer';
      function tg(){if(k==='0,0'||k===G)return;if(wall[k])delete wall[k];else wall[k]=1;draw();}r.addEventListener('click',tg);r.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();tg();}});
      if(dd!=null&&!wall[k])tx(s,x0+x*cs+(dd>9?12:18),y0+y*cs+30,String(dd),{'font-size':14,fill:dd/Math.max(1,mx)>0.5?'#fff':C.k});
      if(path[k])E('circle',{cx:x0+x*cs+cs/2-1.5,cy:y0+y*cs+cs/2+12,r:5,fill:C.r},s);})(x,y);}
    tx(s,x0+6,y0+20,'S',{'font-size':16,'font-weight':700,fill:C.r});tx(s,x0+(Wd-1)*cs+30,y0+(Hd-1)*cs+20,'G',{'font-size':16,'font-weight':700,fill:C.r});
    ou.innerHTML=dist[G]!=null?'<p class="g">SからGまでの最短経路： <b>'+dist[G]+'歩</b>。到達できるマス '+Object.keys(dist).length+'個。</p><p class="note">幅優先探索(BFS)は、1歩のマスをすべて見てから2歩のマスを見るように広がっていきます。辺ごとの重みが同じとき(1歩 = 同じコスト)は、これだけで最短距離が得られます。</p>':'<p class="r">Gに届く道がありません。二つの四角が別々の連結成分にあります（第3章）。</p>';}
  set('maze');
};

/* ═══ 9-1 스펙트럼: 인접 행렬의 고윳값 줄기 그림 ═══ */
W.spec=function(el,o){
  var key=o.preset||'src0';
  var c=ctrl(el);radio(c,'グラフ:',[['src0','元データの5つの点'],['k3','三角形'],['p4','一直線の4点'],['c4','四角'],['star','星'],['k4','4点すべてを接続']],key,function(v){key=v;draw();});
  var two=H('div','gviews',null,el);two.style.gridTemplateColumns='minmax(0,1fr) minmax(0,1.6fr)';var a=H('div',null,'<h4>グラフ</h4>',two),b=H('div',null,'<h4>固有値（赤、括弧 = 重複の個数）</h4>',two);
  var s1=svg(a,640,300,'グラフ'),s2=svg(b,640,240,'固有値の幹の図'),ou=out(el);
  function draw(){var g=T.P[key](),ev=T.eig(T.matrix(g)).map(function(x){return x.v;}),n=g.names.length,m=g.edges.length;
    drawG(s1,g,{r:24,below:function(i){return '次数 '+T.deg(g,i);}});
    stem(s2,ev,{ghost:key==='src0'?[-2,-1,0,0,1,3]:null});
    var sum=ev.reduce(function(x,y){return x+y;},0),sq=ev.reduce(function(x,y){return x+y*y;},0),mxd=Math.max.apply(null,g.names.map(function(_,i){return T.deg(g,i);})),lm=ev[ev.length-1],avg=2*m/n;
    var sym=ev.every(function(v,i){return Math.abs(v+ev[n-1-i])<1e-6;});
    ou.innerHTML='<p>固有値 '+n+'個: { '+ev.map(fmt).join(', ')+' }</p>'+
      '<p>① 모두 더하면 '+fmt(sum)+' <span class="note">(対角成分がすべて0なので、和は常に0になります)</span> · ② 2乗して足し合わせると '+fmt(sq)+' = 2 × 辺の数 '+m+' ✓ · ③ 最大の値 '+fmt(lm)+'の平均次数 '+fmt(avg)+' 以上、最大次数 '+mxd+' 以下 ✓</p>'+
      (sym?'<p class="b">値が0を基準に左右対称です → 二つの組に分けて塗り分けられるグラフ（二部グラフ）というサイン。</p>':'')+
      (key==='src0'?'<p class="a">灰色の空いた丸は、元データに書かれた値 {−2, −1, 0, 0, 1, 3} です。点は5個なのに値は6個あり、合計も0ではないので合いません。このページでは計算した値（赤）に置き換えます。</p>':'');}
  draw();
};

/* ═══ 9-2 라플라시안: 0의 개수 = 덩어리 수, 둘째 값으로 무리 나누기 ═══ */
W.lap=function(el,o){
  var g=T.P.friends(),on=g.edges.map(function(){return true;});
  var c=ctrl(el);btn(c,'すべてつなぐ',function(){on=on.map(function(){return true;});draw();});btn(c,'2つのグループ間の橋を切る',function(){on=g.edges.map(function(e){var a=g.names[e[0]],b=g.names[e[1]];return !((a==='ソジュン'||a==='ハウン')&&b==='イェジュン');});draw();});
  H('p','note','線を押して切ったりつないだりしてみてください。下の茎葉図はラプラシアン(次数表 − 隣接行列)の固有値です。',el);
  var s1=svg(el,640,290,'クラスの友達関係グラフ (色 = 2番目の固有ベクトルの符号)'),s2=svg(el,640,240,'ラプラシアン固有値の茎葉図'),ou=out(el);
  function draw(){var L=lap(g,on),ev=T.eig(L),vals=ev.map(function(x){return x.v;}),z=vals.filter(function(v){return Math.abs(v)<1e-6;}).length,cm=T.comps(g,on),f=ev[1].vec,l2=vals[1];
    drawG(s1,g,{r:17,nodeFill:function(i){return z>1?PAL[cm.lab[i]%PAL.length]:(f[i]>=0?'#1e55c8':'#c9302c');},labelFill:function(){return '#fff';},nodeStroke:function(){return '#fff';},
      edgeColor:function(k){return on[k]?C.k:C.rule;},edgeDash:function(k){return !on[k];},onEdge:function(k){on[k]=!on[k];draw();}});
    stem(s2,vals,{lo:0,hi:Math.ceil(Math.max.apply(null,vals)),color:C.acc});
    ou.innerHTML='<p>固有値0の個数 <b>'+z+'</b> = 連結成分の数 <b>'+cm.n+'</b> '+(z===cm.n?'✓':'')+'</p>'+
      (z===1?'<p>2番目に小さい値 λ₂ = <b>'+fmt(l2)+'</b> '+(l2<0.5?'<span class="a">(0に近い → わずかにしかつながっていない二つのかたまりがあるサイン)</span>':'<span class="g">(かなり大きい → 全体がしっかりつながっている)</span>')+'</p><p class="b">点の色はλ₂に属する数の列（固有ベクトル）の符号です。青/赤がそのままコンピュータが見つけた二つのグループです。</p>':'<p class="a">かたまりが複数あれば、0がその分だけ重なって現れます。点の色 = かたまり。</p>');}
  draw();
};

/* ═══ 대결 판정: 계산식 ═══ */
DUELS.expr=function(){var c=(window.PAGE&&PAGE.duel&&PAGE.duel.calc)||{};var v;try{v=Function('"use strict";return ('+c.expr+');')();}catch(e){v=NaN;}
  function same(a,b){return typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-9:String(a)===String(b);}
  return {fly:same(v,c.fly),robo:same(v,c.robo),report:String(c.fmt||'計算結果: {v}').replace(/\{v\}/g,'<b>'+v+'</b>')};};
})();

