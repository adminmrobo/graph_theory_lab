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
var SC=[{k:'route',t:'Yetkazib berish yoʻl topish markazi'},{k:'exam',t:'Imtihon jadvali bo\'limi'},{k:'pipe',t:'Logistika quvurlarini kengaytirish markazi'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='route';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>Vaziyat</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','Yashil quti · bozor muhiti (men oʻzgartira olmaydigan shartlar)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','Ko\'k quti · mening qarorim',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 ta vazifa — amallarni bajargach avtomatik baholanadi',ms);var ml=el('ol',null,null,ms);
  el('p','note','Oʻrganilgan joylarni qayta koʻrish: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">hali urinish yoʻq</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='O\'tdi ✓';}else if(state==='try'){s.className='mstat a';s.textContent='Davom etmoqda';}};}
function radioRow(par,label,opts,cur,on){var w=el('div','ctrl',null,par);el('span','glabel',label,w);var bs=opts.map(function(o){var b=el('button','bt',o[1],w);b.type='button';b.setAttribute('aria-pressed',o[0]===cur?'true':'false');b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);};return b;});return bs;}
function btnRow(par,label,on){var b=el('button','bt',label,par);b.type='button';b.onclick=on;return b;}

/* ═════════ 1. 배달 길찾기 센터 (최단 경로) ═════════ */
var ROUTE=(function(){
  var nm=['Markaz','A','B','C','D','E','F','Mijoz'],pos=[[50,150],[180,50],[180,250],[320,50],[320,150],[320,250],[460,150],[590,150]];
  var base=[['Markaz','A',4],['Markaz','B',3],['A','C',3],['A','D',5],['B','D',4],['B','E',2],['C','F',4],['D','F',2],['E','F',6],['C','Mijoz',9],['E','Mijoz',8],['F','Mijoz',3],['D','Mijoz',8]];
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
  var p=panes.route,F=frame(p,{title:'Yetkazib berish yoʻl topish markazi — eng tez yetkazib berish yoʻlini tanlash',
    situ:'Markazdan mijoz uyigacha mototsiklda yetkazib beriladi. Har bir boʻlakka ketadigan vaqt (daqiqa) koʻrsatilgan, tirband soatlarda bir necha boʻlak tiqilib, vaqt ortadi. Nuqtalarni ketma-ket bosib yetkazib berish yoʻlini tuzing va eng tez yoʻlni toping.',
    back:'<a href="../08_shortest_paths.html">08-bob. Eng qisqa yoʻllar</a> · <a href="../03_paths_connectivity.html">03-bob. Yoʻllar va bogʻlanish</a> · <a href="../01_graph_fundamentals.html">01-bob. Vaznli graflar</a>'});
  var st={traffic:false,seq:[0]},hist={okN:false,okJ:false,trap:false,touched:false};
  radioRow(F.env,'vaqt oralygʻi:',[[false,'Odatdagi (bo\'sh)'],[true,'Ish tugash vaqti (B–D · B–E · D–F tiqilish)']],false,function(v){st.traffic=v;st.seq=[0];hist.touched=true;run();});
  el('p','note','Markazdan boshlab ulangan nuqtalarni ketma-ket bosing. Mijozga yetsangiz, yetkazib berildi!',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'Bir qadam ortga',function(){if(st.seq.length>1)st.seq.pop();run();});btnRow(cb,'Boshidan',function(){st.seq=[0];run();});
  var mk=missions(F,['Odatdagi vaqtda eng tez yo\'l bilan yetkazib berish','Tuzoqni kuzatish: ish tugash vaqtida «boʻlaklar soni eng kam» boʻlgan yoʻl bilan yetkazib berib, eng tez yoʻldan sekinroq ekanini tekshiring','Shartni oʻzgartirish: odatdagi va tirband soatlarning ikkalasida ham eng tez yoʻlni toping (yoʻl oʻzgaradi)']);
  var s1=sv(F.g1,640,300,'Yetkazib berish xaritasi'),s2=sv(F.g2,480,150,'Mening yo\'lim va eng tez yo\'l vaqtini solishtiruvchi ustunli diagramma');
  function ek(g,a,b){for(var k=0;k<g.edges.length;k++){var e=g.edges[k];if((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a))return k;}return -1;}
  function run(){var g=ROUTE.graph(st.traffic),R=ROUTE.dij(g),opt=R.d[7],few=ROUTE.fewest(g),used={},w=0;
    for(var i=1;i<st.seq.length;i++){var k=ek(g,st.seq[i-1],st.seq[i]);used[k]=1;w+=g.edges[k][2];}
    var done=st.seq[st.seq.length-1]===7,optE={},v=7;while(v!==0){var kk=R.prev[v];optE[kk]=1;var e=g.edges[kk];v=e[0]===v?e[1]:e[0];}
    T.drawG(s1,g,{r:22,weights:true,nodeLabel:function(i){return g.names[i];},nodeFill:function(i){return i===st.seq[st.seq.length-1]?'#fde7a8':st.seq.indexOf(i)>=0?'#d6ecff':C.node;},
      edgeColor:function(k){var key=g.names[g.edges[k][0]]+'–'+g.names[g.edges[k][1]];return used[k]?C.r:(st.traffic&&ROUTE.jam[key])?C.a:C.k;},edgeWidth:function(k){return used[k]?5:2.2;},
      onNode:function(i){if(done)return;var last=st.seq[st.seq.length-1];if(ek(g,last,i)<0||st.seq.indexOf(i)>=0)return;st.seq.push(i);hist.touched=true;run();}});
    bars(s2,[{l:'Mening yo\'lim',v:done?w:0,t:done?w+'daqiqa':'Yetkazib berilmoqda',c:done&&w===opt?C.g:C.b},{l:'Eng tez yoʻl',v:opt,t:opt+'daqiqa',c:C.g},{l:'Bo\'laklar soni eng kam yo\'l',v:few.w,t:few.w+'daqiqa ('+few.steps+'bo\'lak)',c:C.a}],'Yetkazib berish vaqtini solishtirish (daqiqa)');
    var gap=done?w-opt:null;
    F.sc.innerHTML=card('Mening yetkazib berish vaqtim',done?w+'daqiqa':'Yetkazib berilmoqda')+card('Eng tez vaqt',opt+'daqiqa')+card('farq',done?(gap?'+'+gap+'daqiqa':'0 daqiqa (optimal)'):'—',done?gap===0:null)+card('Oʻtilgan boʻlak',(st.seq.length-1)+'ta');
    var myFew=done&&st.seq.length-1===few.steps;
    F.talk.innerHTML=says([['doc',done&&gap===0?'judge':'think',done?(gap===0?'Bu eng tez yoʻl. Mijoz xursand boʻladi.':'Yetkazib berildi! Lekin '+gap+'daqiqa tezroq yoʻl bor.'):'Mijozgacha bogʻlab koʻring. Tirbandlik qismlari to\'q sariq rangda.'],
      ['asst','report','Hozirgacha '+(st.seq.length-1)+'bo\'lak, '+w+'daqiqa.'+(st.traffic?' Chiqish vaqti bo‘lgani uchun to‘q sariq qism sekin ishlaydi.':'')],
      ['fly','magnify',st.traffic?'Tiqilgan boʻlaklardan qochsangiz, boʻlaklar soni koʻpayganda ham tezlashishi mumkin. Dijkstra kabi vaqt yigʻindisiga qarang.':'Bu bo\'laklar soni emas, vaqt yig\'indisi. 08-bobdagi kunlik e\'lonni eslaysizmi?'],
      ['robo','calc','bo\'laklari kam yo\'l ('+few.steps+'bo\'lak, '+few.w+'daqiqa) eng tezi boʻladi!']]);window.Cast.fill(F.talk);
    if(done&&gap===0){if(st.traffic)hist.okJ=true;else hist.okN=true;}
    if(done&&st.traffic&&myFew&&w>opt)hist.trap=true;
    if(hist.touched){mk(0,hist.okN?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okN&&hist.okJ?'ok':'try');}}
  run();
})();

/* ═════════ 2. 시험 시간표 사무실 (색칠) ═════════ */
var EXAM=(function(){
  var A=function(){return T.P.exam();};
  var B=function(){return T.mk(['Fizika1','Kimyo1','Fizika2','Kimyo2','Fizika3','Kimyo3'],[[120,60],[520,60],[120,160],[520,160],[120,260],[520,260]],[['Fizika1','Kimyo2'],['Fizika1','Kimyo3'],['Fizika2','Kimyo1'],['Fizika2','Kimyo3'],['Fizika3','Kimyo1'],['Fizika3','Kimyo2']]);};
  function chrom(g){var n=g.names.length,Ad=T.adj(g);for(var k=1;k<=n;k++){var col=new Array(n).fill(-1);if(bt(0))return k;}return n;function bt(i){if(i===n)return true;for(var c=0;c<k;c++){if(Ad[i].every(function(y){return col[y.to]!==c;})){col[i]=c;if(bt(i+1))return true;col[i]=-1;}}return false;}}
  function greedyOrder(g,order){var Ad=T.adj(g),col=g.names.map(function(){return 0;});order.forEach(function(i){var k=1;while(Ad[i].some(function(y){return col[y.to]===k;}))k++;col[i]=k;});return col;}
  return {A:A,B:B,chrom:chrom,greedy:greedyOrder};
})();
(function(){
  var p=panes.exam,F=frame(p,{title:'Imtihon jadvali bo\'limi — vaqt oralig\'ini eng kam qilish',
    situ:'Har bir fan uchun imtihon vaqt oraligʻi (rang)ni belgilang. Bir talaba oladigan ikki fan (chiziq bilan bogʻlangan) bir vaqt oraligʻida boʻlishi mumkin emas. Vaqt oraligʻi bittaga oshganda imtihon davri bir kunga uzayadi. Har semestrda fanlar toʻqnashuvi maʼlumotlari turlicha.',
    back:'<a href="../06_planarity_coloring.html">06-bob. Tekislik va boʻyash</a> · <a href="../05_euler_hamilton.html">05-bob. Qiyin masalalar</a>'});
  var COL=['#ffffff','#e5534b','#3b82f6','#f2c12e','#22a39f','#9b3fb5'],st={set:'A'},g=EXAM.A(),col=g.names.map(function(){return 0;}),hist={okA:false,okB:false,trap:false,touched:false};
  radioRow(F.env,'Bu semestrdagi ziddiyat ma\'lumotlari:',[['A','1-semestr (7 fan)'],['B','2-semestr (fizika·kimyo, 6 fan)']],'A',function(v){st.set=v;g=v==='A'?EXAM.A():EXAM.B();col=g.names.map(function(){return 0;});hist.touched=true;run();});
  el('p','note','Fan (nuqta)ni bosganda vaqt oraligʻi rangi oʻzgaradi. Avtomatik tugma yozilgan tartibda «foydalanish mumkin boʻlgan eng oldingi vaqt oraligʻi»ni tanlash usulidir.',F.dec);
  var cb=el('div','ctrl',null,F.dec);btnRow(cb,'Avtomatik: ro\'yxat tartibida bo\'yash',function(){col=EXAM.greedy(g,g.names.map(function(_,i){return i;}));hist.touched=true;hist.auto=true;run();});btnRow(cb,'Hammasini tozalash',function(){col=g.names.map(function(){return 0;});run();});
  var mk=missions(F,['1-semestr (7 fan)ni toʻqnashuvsiz, eng kam vaqt oraliqlarida tuzish','Tuzoqni kuzatish: 2-semestrda «Avtomatik: ro\'yxat tartibida» kerakligidan ko\'proq vaqt oralig\'ini ishlatishini tekshiring','Shartni oʻzgartirish: 1- va 2-semestrning ikkalasida ham ziddiyatsiz eng kam vaqt oralig\'ida tuzing']);
  var s1=sv(F.g1,640,310,'Fanlar toʻqnashuvi grafi'),s2=sv(F.g2,480,240,'Vaqt oralig\'i bo\'yicha imtihon fanlari soni ustunli diagrammasi');
  function run(){var bad=g.edges.map(function(e){return col[e[0]]&&col[e[0]]===col[e[1]];}),nb=bad.filter(Boolean).length,all=col.every(function(x){return x;}),used=new Set(col.filter(function(x){return x;})).size,chi=EXAM.chrom(g),ok=all&&nb===0;
    T.drawG(s1,g,{r:28,nodeFill:function(i){return COL[col[i]];},onNode:function(i){col[i]=(col[i]+1)%COL.length;hist.touched=true;hist.auto=false;run();},edgeColor:function(k){return bad[k]?C.r:C.k;},edgeDash:function(k){return bad[k];},edgeWidth:function(k){return bad[k]?4:2.2;}});
    var items=[];for(var c=1;c<COL.length;c++){var cnt=col.filter(function(x){return x===c;}).length;if(cnt)items.push({l:c+'-chi vaqt oralygʻi',v:cnt,t:cnt+'fan',c:COL[c]});}
    if(!items.length)items.push({l:'Hali yo\'q',v:0,t:'—'});bars(s2,items,'Vaqt oralig\'i bo\'yicha imtihon fanlari soni');
    F.sc.innerHTML=card('Ishlatilgan vaqt oralig\'i',used+'ta',ok?used===chi:null)+card('Kerakli eng kam vaqt oralig\'i',chi+'ta')+card('Ziddiyat',nb+'joy',nb===0&&all)+card('Imtihon davri',ok?used+'kun':'Tuzilmoqda',ok?used===chi:null);
    F.talk.innerHTML=says([['doc',ok&&used===chi?'judge':'think',ok?(used===chi?'Ziddiyat yoʻq va vaqt oralig\'i ham eng kam. Shu jadvalni tasdiqlaylik.':'Ziddiyat yo\'q, lekin '+(used-chi)+'kunni qisqartirish mumkin.'):'Hali bo\'yalmagan fan yoki ziddiyat (qizil nuqtali chiziq) bor.'],
      ['asst','report','vaqt oralygʻi '+used+'ta, toʻqnashuv '+nb+'joy.'],
      ['fly','magnify',st.set==='B'?'2-semestr grafi ikki qismga (fizika va kimyo) boʻlinadi. Aslida 2 ta rang yetarli. Avtomatik tugmaga ishonmang.':'Adabiyot–matematika–fan uchburchak. Kamida 3 ta vaqt oralig\'i kerak.'],
      ['robo','calc','Avtomatik tugma bo\'yadi, demak bu eng kami bo\'lsa kerak!']]);window.Cast.fill(F.talk);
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
  var p=panes.pipe,F=frame(p,{title:'Logistika quvurlarini kengaytirish markazi — qayerni kengaytirsak koʻproq yuborish mumkin?',
    situ:'Logistika markazi s dan t nuqtaga kuniga yuborilishi mumkin boʻlgan yuk mashinalari soni (quvur hajmi) har bir yoʻl uchun belgilangan. Bu yilgi byudjet bilan bitta yoʻlni kuniga 2 ta mashinaga koʻproq kengaytirish mumkin. Qayerni kengaytirsak oʻtkazish qobiliyati eng koʻp oshadi? Agar a→c yoʻli taʼmirda boʻlsa, kuniga faqat 1 ta mashina oʻtadi.',
    back:'<a href="../07_matching_flow.html">07-bob. Moslik va oqim</a> · <a href="../03_paths_connectivity.html">03-bob. Koʻprik (uzilsa ajraladigan chiziq)</a>'});
  var g0=T.P.flow(),st={work:false,up:-1},hist={tried:{},okN:false,okW:false,trap:false,touched:false};
  radioRow(F.env,'Yoʻl holati:',[[false,'Odatdagi'],[true,'a→c qurilishda (sigʻimi 1)']],false,function(v){st.work=v;st.up=-1;hist.touched=true;sel.forEach(function(b){b.setAttribute('aria-pressed','false');});run();});
  var opts=g0.edges.map(function(e,k){return [k,g0.names[e[0]]+'→'+g0.names[e[1]]];});
  var sel=radioRow(F.dec,'Kengaytiriladigan yo\'l (+2 mashina):',opts,-1,function(v){st.up=+v;hist.touched=true;run();});
  var mk=missions(F,['Odatdagi vaqtda oʻtkazish qobiliyati eng koʻp oshadigan yoʻlni tanlab kengaytirish','Tuzoqni kuzatish: boshlanish yoʻli s→a ni kengaytirsangiz ham oʻtkazish qobiliyati oʻzgarmasligini tekshiring','Shartni oʻzgartirish: a→c taʼmirda boʻlganda ham eng samarali yoʻlni toping (javob oʻzgaradi)']);
  var s1=sv(F.g1,640,300,'Logistika yoʻl tarmogʻi va eng tor kesim chizigʻi'),s2=sv(F.g2,480,280,'Kengaytirilgan yo\'llar bo\'yicha o\'tkazuvchanlik o\'sishi ustunli diagrammasi');
  function run(){var base=PIPE.maxflow(PIPE.graph(st.work)),gu=PIPE.graph(st.work,st.up),now=PIPE.maxflow(gu),gain=now.v-base.v,best=0;
    for(var k=0;k<g0.edges.length;k++)best=Math.max(best,PIPE.maxflow(PIPE.graph(st.work,k)).v-base.v);
    var key=(st.work?'W':'N')+st.up;if(st.up>=0)hist.tried[key]=gain;
    var cutE={};g0.edges.forEach(function(e,k){if(base.reach[e[0]]&&!base.reach[e[1]])cutE[k]=1;});
    T.drawG(s1,gu,{weights:true,edgeLabel:function(k){return now.f[k]+'/'+gu.edges[k][2];},edgeColor:function(k){return k===st.up?C.b:cutE[k]?C.m:C.k;},edgeWidth:function(k){return k===st.up?5:2+now.f[k];},nodeFill:function(i){return base.reach[i]?'#e7f5ec':'#f6ecfa';}});
    var items=Object.keys(hist.tried).filter(function(x){return x[0]===(st.work?'W':'N');}).map(function(x){var k=+x.slice(1);return {l:opts[k][1],v:hist.tried[x],t:'+'+hist.tried[x]+'ta',c:hist.tried[x]===best?C.g:C.mu};});
    if(!items.length)items=[{l:'Hali yo\'q',v:0,t:'Yoʻlni tanlang'}];bars(s2,items,'Kengaytirilgan yo\'llar bo\'yicha o\'tkazuvchanlik o\'sishi ('+(st.work?'Qurilishda':'Odatdagi')+')');
    F.sc.innerHTML=card('Hozirgi oʻtkazish qobiliyati',base.v+'ta/kun')+card('Kengaytirilgandan keyin',st.up>=0?now.v+'ta/kun':'—')+card('Ortgan miqdor',st.up>=0?'+'+gain+'ta':'—',st.up>=0?gain===best:null)+card('Eng tor kesuvchi chiziq',Object.keys(cutE).map(function(k){return opts[k][1];}).join(', '));
    F.talk.innerHTML=says([['doc',st.up>=0&&gain===best?'judge':'think',st.up<0?'Binafsha yoʻllar hozirgi boʻgʻiz (eng tor kesim chizigʻi). Qayerni kengaytirishni tanlang.':gain===best?'Byudjetdan eng yaxshi foydalandingiz. Kuniga '+gain+'ta ortadi.':'Kengaytirilsa ham '+gain+'Faqat ta ortadi. Bu tor joy (boʻgʻiz) emas boʻlishi mumkin.'],
      ['asst','report','oʻtkazish qobiliyati '+base.v+'ta → '+(st.up>=0?now.v:base.v)+'ta.'],
      ['fly','magnify','Boʻgʻizga tegishli yoʻlni kengaytirish kerak. Boʻgʻiz boʻlmagan yoʻl qanchalik kengaytirilmasin, oʻzgarmaydi.'],
      ['robo','calc','Boshlanish yoʻlini kengaytirsangiz, albatta koʻproq chiqadi!']]);window.Cast.fill(F.talk);
    if(st.up>=0&&gain===best&&best>0){if(st.work)hist.okW=true;else hist.okN=true;}
    if(st.up===0&&gain===0)hist.trap=true;
    if(hist.touched){mk(0,hist.okN?'ok':'try');mk(1,hist.trap?'ok':'try');mk(2,hist.okN&&hist.okW?'ok':'try');}}
  run();
})();

show((location.hash||'#route').slice(1));
addEventListener('hashchange',function(){show(location.hash.slice(1));});
window.PRACTICE={ROUTE:ROUTE,EXAM:EXAM,PIPE:PIPE};
})();
