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
var SC=[{k:'route',t:'Trung tâm tìm đường giao hàng'},{k:'exam',t:'Văn phòng thời khóa biểu thi'},{k:'pipe',t:'Trung tâm mở rộng đường ống logistics'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='route';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>Tình huống</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','Ô xanh lá · Môi trường thị trường (điều kiện tôi không thể thay đổi)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','Ô xanh dương · Quyết định của tôi',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 nhiệm vụ — Tự động chấm sau khi thao tác',ms);var ml=el('ol',null,null,ms);
  el('p','note','Xem lại phần đã học: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">Chưa thử lần nào</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='Đã qua ✓';}else if(state==='try'){s.className='mstat a';s.textContent='Đang tiến hành';}};}
function radioRow(par,label,opts,cur,on){var w=el('div','ctrl',null,par);el('span','glabel',label,w);var bs=opts.map(function(o){var b=el('button','bt',o[1],w);b.type='button';b.setAttribute('aria-pressed',o[0]===cur?'true':'false');b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);};return b;});return bs;}
function btnRow(par,label,on){var b=el('button','bt',label,par);b.type='button';b.onclick=on;return b;}

/* ═════════ 1. 배달 길찾기 센터 (최단 경로) ═════════ */
var ROUTE=(function(){
  var nm=['Trung tâm','A','B','C','D','E','F','Khách hàng'],pos=[[50,150],[180,50],[180,250],[320,50],[320,150],[320,250],[460,150],[590,150]];
  var base=[['Trung tâm','A',4],['Trung tâm','B',3],['A','C',3],['A','D',5],['B','D',4],['B','E',2],['C','F',4],['D','F',2],['E','F',6],['C','Khách hàng',9],['E','Khách hàng',8],['F','Khách hàng',3],['D','Khách hàng',8]];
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
  var p=panes.route,F=frame(p,{title:'Trung tâm tìm đường giao hàng — Chọn tuyến giao nhanh nhất',
    situ:'Giao hàng bằng xe máy từ trung tâm đến nhà khách hàng. Mỗi đoạn có ghi thời gian (phút), và vào giờ tan tầm một số đoạn bị tắc nên thời gian tăng lên. Hãy nhấn lần lượt các điểm để tạo tuyến giao hàng và tìm tuyến nhanh nhất.',
    back:'<a href="../08_shortest_paths.html">Chương 08: Đường đi ngắn nhất</a> · <a href="../03_paths_connectivity.html">Chương 03: Đường đi và liên thông</a> · <a href="../01_graph_fundamentals.html">Chương 01: Đồ thị có trọng số</a>'});
  var st={traffic:false,seq:[0]},hist={okN:false,okJ:false,trap:false,touched:false};
  radioRow(F.env,'khung giờ:',[[false,'Bình thường (vắng)'],[true,'Giờ tan tầm (tắc B–D · B–E · D–F)']],false,function(v){st.traffic=v;st.seq=[0];hist.touched=true;run();});
  el('p','note','Bắt đầu từ trung tâm và nhấn lần lượt các điểm được nối. Đến khách hàng là giao xong!',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'Quay lại một bước',function(){if(st.seq.length>1)st.seq.pop();run();});btnRow(cb,'Từ đầu',function(){st.seq=[0];run();});
  var mk=missions(F,['Giao hàng theo tuyến nhanh nhất vào giờ thường','Quan sát bẫy: Thử giao hàng vào giờ tan tầm theo 「tuyến có ít đoạn nhất」 và kiểm tra xem có chậm hơn tuyến nhanh nhất không','Đổi điều kiện: Tìm tuyến nhanh nhất cả vào giờ thường và giờ tan tầm (tuyến sẽ thay đổi)']);
  var s1=sv(F.g1,640,300,'Bản đồ giao hàng'),s2=sv(F.g2,480,150,'Biểu đồ cột so sánh thời gian giữa đường của tôi và đường nhanh nhất');
  function ek(g,a,b){for(var k=0;k<g.edges.length;k++){var e=g.edges[k];if((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a))return k;}return -1;}
  function run(){var g=ROUTE.graph(st.traffic),R=ROUTE.dij(g),opt=R.d[7],few=ROUTE.fewest(g),used={},w=0;
    for(var i=1;i<st.seq.length;i++){var k=ek(g,st.seq[i-1],st.seq[i]);used[k]=1;w+=g.edges[k][2];}
    var done=st.seq[st.seq.length-1]===7,optE={},v=7;while(v!==0){var kk=R.prev[v];optE[kk]=1;var e=g.edges[kk];v=e[0]===v?e[1]:e[0];}
    T.drawG(s1,g,{r:22,weights:true,nodeLabel:function(i){return g.names[i];},nodeFill:function(i){return i===st.seq[st.seq.length-1]?'#fde7a8':st.seq.indexOf(i)>=0?'#d6ecff':C.node;},
      edgeColor:function(k){var key=g.names[g.edges[k][0]]+'–'+g.names[g.edges[k][1]];return used[k]?C.r:(st.traffic&&ROUTE.jam[key])?C.a:C.k;},edgeWidth:function(k){return used[k]?5:2.2;},
      onNode:function(i){if(done)return;var last=st.seq[st.seq.length-1];if(ek(g,last,i)<0||st.seq.indexOf(i)>=0)return;st.seq.push(i);hist.touched=true;run();}});
    bars(s2,[{l:'Đường của tôi',v:done?w:0,t:done?w+'phút':'Đang giao hàng',c:done&&w===opt?C.g:C.b},{l:'Đường nhanh nhất',v:opt,t:opt+'phút',c:C.g},{l:'Đường có ít đoạn nhất',v:few.w,t:few.w+'phút ('+few.steps+'đoạn)',c:C.a}],'So sánh thời gian giao hàng (phút)');
    var gap=done?w-opt:null;
    F.sc.innerHTML=card('Thời gian giao hàng của tôi',done?w+'phút':'Đang giao hàng')+card('Thời gian nhanh nhất',opt+'phút')+card('Chênh lệch',done?(gap?'+'+gap+'phút':'0 phút (tối ưu)'):'—',done?gap===0:null)+card('Đoạn đã đi qua',(st.seq.length-1)+'cái');
    var myFew=done&&st.seq.length-1===few.steps;
    F.talk.innerHTML=says([['doc',done&&gap===0?'judge':'think',done?(gap===0?'Đây là đường nhanh nhất. Khách hàng chắc sẽ vui lắm.':'Đã giao xong! Nhưng '+gap+'phút có tuyến nhanh hơn.'):'Hãy nối đến khách hàng. Đoạn tắc nghẽn có màu cam.'],
      ['asst','report','Cho đến nay '+(st.seq.length-1)+'đoạn, '+w+'phút.'+(st.traffic?' Đang là giờ tan làm nên đoạn màu cam chạy chậm.':'')],
      ['fly','magnify',st.traffic?'Nếu tránh các đoạn tắc nghẽn thì dù số đoạn tăng lên vẫn có thể nhanh hơn. Hãy xét theo tổng thời gian như Dijkstra.':'Không phải số đoạn mà là tổng thời gian. Nhớ bài thuyết trình hằng ngày ở chương 08 không?'],
      ['robo','calc','Đường có ít đoạn ('+few.steps+'đoạn, '+few.w+'phút) chắc chắn là nhanh nhất!']]);window.Cast.fill(F.talk);
    if(done&&gap===0){if(st.traffic)hist.okJ=true;else hist.okN=true;}
    if(done&&st.traffic&&myFew&&w>opt)hist.trap=true;
    if(hist.touched){mk(0,hist.okN?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okN&&hist.okJ?'ok':'try');}}
  run();
})();

/* ═════════ 2. 시험 시간표 사무실 (색칠) ═════════ */
var EXAM=(function(){
  var A=function(){return T.P.exam();};
  var B=function(){return T.mk(['Vật lý 1','Hóa học 1','Vật lý 2','Hóa học 2','Vật lý 3','Hóa học 3'],[[120,60],[520,60],[120,160],[520,160],[120,260],[520,260]],[['Vật lý 1','Hóa học 2'],['Vật lý 1','Hóa học 3'],['Vật lý 2','Hóa học 1'],['Vật lý 2','Hóa học 3'],['Vật lý 3','Hóa học 1'],['Vật lý 3','Hóa học 2']]);};
  function chrom(g){var n=g.names.length,Ad=T.adj(g);for(var k=1;k<=n;k++){var col=new Array(n).fill(-1);if(bt(0))return k;}return n;function bt(i){if(i===n)return true;for(var c=0;c<k;c++){if(Ad[i].every(function(y){return col[y.to]!==c;})){col[i]=c;if(bt(i+1))return true;col[i]=-1;}}return false;}}
  function greedyOrder(g,order){var Ad=T.adj(g),col=g.names.map(function(){return 0;});order.forEach(function(i){var k=1;while(Ad[i].some(function(y){return col[y.to]===k;}))k++;col[i]=k;});return col;}
  return {A:A,B:B,chrom:chrom,greedy:greedyOrder};
})();
(function(){
  var p=panes.exam,F=frame(p,{title:'Văn phòng thời khóa biểu thi — Ít khung giờ nhất',
    situ:'Mỗi môn học được gán một khung giờ thi (màu). Hai môn mà cùng một học sinh học (nối bằng cạnh) thì không thể thi cùng khung giờ. Cứ thêm một khung giờ là kỳ thi kéo dài thêm một ngày. Dữ liệu xung đột môn học thay đổi theo từng học kỳ.',
    back:'<a href="../06_planarity_coloring.html">Chương 06: Tính phẳng và tô màu</a> · <a href="../05_euler_hamilton.html">Chương 05: Bài toán khó</a>'});
  var COL=['#ffffff','#e5534b','#3b82f6','#f2c12e','#22a39f','#9b3fb5'],st={set:'A'},g=EXAM.A(),col=g.names.map(function(){return 0;}),hist={okA:false,okB:false,trap:false,touched:false};
  radioRow(F.env,'Dữ liệu xung đột học kỳ này:',[['A','Học kỳ 1 (7 môn)'],['B','Học kỳ 2 (6 môn Vật lý·Hóa học)']],'A',function(v){st.set=v;g=v==='A'?EXAM.A():EXAM.B();col=g.names.map(function(){return 0;});hist.touched=true;run();});
  el('p','note','Mỗi lần nhấn vào môn học (điểm), màu khung giờ sẽ thay đổi. Nút tự động là cách chọn « khung giờ sớm nhất có thể dùng » theo thứ tự đã ghi.',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'Tự động: tô theo thứ tự danh sách',function(){col=EXAM.greedy(g,g.names.map(function(_,i){return i;}));hist.touched=true;hist.auto=true;run();});btnRow(cb,'Xóa tất cả',function(){col=g.names.map(function(){return 0;});run();});
  var mk=missions(F,['Xếp lịch Học kỳ 1 (7 môn) không trùng lặp với số khung giờ ít nhất','Quan sát bẫy: Kiểm tra xem 「Tự động: theo thứ tự danh sách」 ở học kỳ 2 có dùng nhiều khung giờ hơn mức cần thiết không','Đổi điều kiện: Xếp lịch học kỳ 1 và học kỳ 2 với ít khung giờ nhất mà không xung đột']);
  var s1=sv(F.g1,640,310,'Đồ thị xung đột môn học'),s2=sv(F.g2,480,240,'Biểu đồ cột số môn thi theo khung giờ');
  function run(){var bad=g.edges.map(function(e){return col[e[0]]&&col[e[0]]===col[e[1]];}),nb=bad.filter(Boolean).length,all=col.every(function(x){return x;}),used=new Set(col.filter(function(x){return x;})).size,chi=EXAM.chrom(g),ok=all&&nb===0;
    T.drawG(s1,g,{r:28,nodeFill:function(i){return COL[col[i]];},onNode:function(i){col[i]=(col[i]+1)%COL.length;hist.touched=true;hist.auto=false;run();},edgeColor:function(k){return bad[k]?C.r:C.k;},edgeDash:function(k){return bad[k];},edgeWidth:function(k){return bad[k]?4:2.2;}});
    var items=[];for(var c=1;c<COL.length;c++){var cnt=col.filter(function(x){return x===c;}).length;if(cnt)items.push({l:c+'khung giờ thứ',v:cnt,t:cnt+'Môn học',c:COL[c]});}
    if(!items.length)items.push({l:'Chưa có',v:0,t:'—'});bars(s2,items,'Số môn thi theo khung giờ');
    F.sc.innerHTML=card('Khung giờ đã dùng',used+'cái',ok?used===chi:null)+card('Số khung giờ ít nhất cần thiết',chi+'cái')+card('Xung đột',nb+'nơi',nb===0&&all)+card('Kỳ thi',ok?used+'ngày':'Đang xếp',ok?used===chi:null);
    F.talk.innerHTML=says([['doc',ok&&used===chi?'judge':'think',ok?(used===chi?'Không xung đột và số khung giờ cũng ít nhất. Hãy chốt thời khóa biểu này.':'Không có xung đột nhưng '+(used-chi)+'có thể giảm số ngày.'):'Vẫn còn môn chưa tô màu hoặc xung đột (nét đứt đỏ).'],
      ['asst','report','khung giờ '+used+'cái, xung đột '+nb+'nơi.'],
      ['fly','magnify',st.set==='B'?'Đồ thị Học kỳ 2 được chia thành hai nhóm (Vật lý·Hóa học). Thực ra 2 màu là đủ. Đừng tin vào nút tự động.':'Ngữ văn–Toán–Khoa học tạo thành một tam giác. Cần ít nhất 3 khung giờ.'],
      ['robo','calc','Nút tự động đã tô, nên đây chắc chắn là ít nhất!']]);window.Cast.fill(F.talk);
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
  var p=panes.pipe,F=frame(p,{title:'Trung tâm mở rộng đường ống logistics — Mở rộng chỗ nào để gửi được nhiều hơn?',
    situ:'Số xe tải có thể gửi mỗi ngày từ trung tâm logistics s đến chi nhánh t (kích thước đường ống) được quy định cho từng con đường. Với ngân sách năm nay, chỉ có thể mở rộng thêm 2 xe mỗi ngày trên một con đường. Mở rộng chỗ nào thì lưu lượng tăng nhiều nhất? Nếu đường a→c đang thi công thì chỉ có 1 xe mỗi ngày đi qua.',
    back:'<a href="../07_matching_flow.html">Chương 07: Ghép cặp và luồng</a> · <a href="../03_paths_connectivity.html">Chương 03: Cầu (cạnh mà nếu cắt đi thì đồ thị bị tách rời)</a>'});
  var g0=T.P.flow(),st={work:false,up:-1},hist={tried:{},okN:false,okW:false,trap:false,touched:false};
  radioRow(F.env,'Tình trạng đường:',[[false,'Bình thường'],[true,'a→c đang thi công (sức chứa 1)']],false,function(v){st.work=v;st.up=-1;hist.touched=true;sel.forEach(function(b){b.setAttribute('aria-pressed','false');});run();});
  var opts=g0.edges.map(function(e,k){return [k,g0.names[e[0]]+'→'+g0.names[e[1]]];});
  var sel=radioRow(F.dec,'Tuyến đường mở rộng (+2 xe):',opts,-1,function(v){st.up=+v;hist.touched=true;run();});
  var mk=missions(F,['Chọn con đường làm tăng lưu lượng nhiều nhất vào lúc bình thường để mở rộng','Quan sát bẫy: Kiểm tra xem mở rộng đường xuất phát s→a thì lưu lượng có vẫn không đổi không','Đổi điều kiện: Tìm con đường có hiệu quả lớn nhất khi đường a→c đang thi công (đáp án sẽ thay đổi)']);
  var s1=sv(F.g1,640,300,'Mạng lưới đường logistics và lát cắt hẹp nhất'),s2=sv(F.g2,480,280,'Biểu đồ cột mức tăng lưu lượng theo từng tuyến đường khi mở rộng');
  function run(){var base=PIPE.maxflow(PIPE.graph(st.work)),gu=PIPE.graph(st.work,st.up),now=PIPE.maxflow(gu),gain=now.v-base.v,best=0;
    for(var k=0;k<g0.edges.length;k++)best=Math.max(best,PIPE.maxflow(PIPE.graph(st.work,k)).v-base.v);
    var key=(st.work?'W':'N')+st.up;if(st.up>=0)hist.tried[key]=gain;
    var cutE={};g0.edges.forEach(function(e,k){if(base.reach[e[0]]&&!base.reach[e[1]])cutE[k]=1;});
    T.drawG(s1,gu,{weights:true,edgeLabel:function(k){return now.f[k]+'/'+gu.edges[k][2];},edgeColor:function(k){return k===st.up?C.b:cutE[k]?C.m:C.k;},edgeWidth:function(k){return k===st.up?5:2+now.f[k];},nodeFill:function(i){return base.reach[i]?'#e7f5ec':'#f6ecfa';}});
    var items=Object.keys(hist.tried).filter(function(x){return x[0]===(st.work?'W':'N');}).map(function(x){var k=+x.slice(1);return {l:opts[k][1],v:hist.tried[x],t:'+'+hist.tried[x]+'đôi',c:hist.tried[x]===best?C.g:C.mu};});
    if(!items.length)items=[{l:'Chưa có',v:0,t:'Hãy chọn một con đường'}];bars(s2,items,'Mức tăng lưu lượng theo từng tuyến đường khi mở rộng ('+(st.work?'Đang thi công':'Bình thường')+')');
    F.sc.innerHTML=card('Lưu lượng hiện tại',base.v+'đôi/ngày')+card('Sau khi mở rộng',st.up>=0?now.v+'đôi/ngày':'—')+card('Lượng tăng thêm',st.up>=0?'+'+gain+'đôi':'—',st.up>=0?gain===best:null)+card('Đường cắt hẹp nhất',Object.keys(cutE).map(function(k){return opts[k][1];}).join(', '));
    F.talk.innerHTML=says([['doc',st.up>=0&&gain===best?'judge':'think',st.up<0?'Các con đường màu tím là điểm nghẽn hiện tại (lát cắt hẹp nhất). Hãy chọn chỗ muốn mở rộng.':gain===best?'Đã sử dụng ngân sách hiệu quả nhất. Mỗi ngày '+gain+'đôi được tăng thêm.':'Dù mở rộng '+gain+'chỉ tăng thêm được đôi. Có thể đây không phải là điểm nghẽn.'],
      ['asst','report','Lưu lượng '+base.v+'đôi → '+(st.up>=0?now.v:base.v)+'đôi.'],
      ['fly','magnify','Phải mở rộng con đường thuộc điểm nghẽn. Mở rộng các con đường không phải điểm nghẽn thì lưu lượng vẫn không đổi.'],
      ['robo','calc','Mở rộng đường xuất phát thì tất nhiên sẽ đi ra được nhiều hơn!']]);window.Cast.fill(F.talk);
    if(st.up>=0&&gain===best&&best>0){if(st.work)hist.okW=true;else hist.okN=true;}
    if(st.up===0&&gain===0)hist.trap=true;
    if(hist.touched){mk(0,hist.okN?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okN&&hist.okW?'ok':'try');}}
  run();
})();

show((location.hash||'#route').slice(1));
addEventListener('hashchange',function(){show(location.hash.slice(1));});
window.PRACTICE={ROUTE:ROUTE,EXAM:EXAM,PIPE:PIPE};
})();
