/* A small Walvio to try in the page. Everything here is made-up example data and is forgotten when the page closes. */
(function(){
var root=document.documentElement,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
function $(s,p){return(p||document).querySelector(s)}
function all(s,p){return[].slice.call((p||document).querySelectorAll(s))}
function clamp(x,a,b){return x<a?a:x>b?b:x}
function soft(x){return x*x*(3-2*x)}
function L(id,en){return'<span class="t"><span lang="id">'+id+'</span><span lang="en">'+(en===undefined?id:en)+'</span></span>'}
function rp(n){return(n<0?"\u2212":"")+"Rp"+Math.abs(Math.round(n)).toLocaleString("id-ID")}
function up(n,s){return Math.ceil(n/s)*s}

var P={
 in:"M12 5v13M6.500 12.500 12 18l5.500-5.500",bag:"M5 8h14l-1.200 11.500H6.200zM9 10V7a3 3 0 0 1 6 0v3",car:"M4 16v-3.500l2-5.500h12l2 5.500V16M4 16h16M6.500 16v2M17.500 16v2M7 12.500h10",
 cup:"M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.500h1.500a2.200 2.200 0 0 1 0 4.500H16M8.500 3.500v2M12.500 3.500v2",fork:"M7 4v5a2.500 2.500 0 0 0 5 0V4M9.500 4v16M17 4c-2 1-2.500 4-2.500 7v2H17zM17 13v7",
 bolt:"M13 3 5 14h6l-1 7 8-11h-6z",wifi:"M3 9.500a13 13 0 0 1 18 0M6.300 13a8.400 8.400 0 0 1 11.400 0M9.500 16.400a3.800 3.800 0 0 1 5 0M12 19.600v.1",drop:"M12 3.500s6.200 6.600 6.200 11a6.200 6.200 0 0 1-12.400 0c0-4.400 6.200-11 6.200-11z",
 swap:"M4 9h14l-3.500-3.500M20 15H6l3.500 3.500",phone:"M8 3h8a1.500 1.500 0 0 1 1.500 1.500v15A1.500 1.500 0 0 1 16 21H8a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 8 3zM11 18h2",plane:"m3 13 18-8-6 16-3.500-6.500z",ticket:"M4 7h16v3.500a1.800 1.800 0 0 0 0 3.500V17H4v-3a1.800 1.800 0 0 0 0-3.500zM14 7v10",
 bank:"M4 10 12 4l8 6zM6 10v7M10 10v7M14 10v7M18 10v7M4 20h16",cash:"M3.500 7h17v10h-17zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5",walletp:"M4 7.500h16v12H4zM4 7.500l11-3v3M15.500 13.500h4.500",
 home:"M4 11 12 4l8 7v9h-5.500v-5h-5v5H4z",pie:"M12 4a8 8 0 1 0 8 8h-8z",line:"m4 17 5-6 4 3.500L20 7",plus:"M12 5v14M5 12h14",gear:"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800",
 eye:"M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5",eyeoff:"M4 4l16 16M9 6.500c1-.3 2-.5 3-.5 5.500 0 9 6 9 6s-.9 1.600-2.600 3.100M6 8c-2 1.600-3 4-3 4s3.500 6 9 6c1.200 0 2.300-.3 3.300-.7",
 find:"M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M15.500 15.500 20 20",scan:"M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9h8M8 12h8M8 15h5",star:"M12 4c.6 4.600 2.900 7 8 8-5.100 1-7.400 3.400-8 8-.6-4.600-2.900-7-8-8 5.100-1 7.400-3.400 8-8z",
 back:"M19 12H5M11 6l-6 6 6 6",next:"m9 5 7 7-7 7",check:"m5 12.500 4.500 4.500L19 7.500",cal:"M5 6h14v13H5zM5 10h14M9 4v3M15 4v3",x:"M6 6l12 12M18 6 6 18",del:"M9 6h11v12H9l-5-6zM12 10l4 4M16 10l-4 4",tag:"M4 4h8l8 8-8 8-8-8zM8 8v.1",sun:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 3v1.500M12 19.500V21M3 12h1.500M19.500 12H21M5.700 5.700l1 1M17.300 17.300l1 1M5.700 18.300l1-1M17.300 6.700l1-1",donut:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5",minus:"M5 12h14"};
var C={blue:"#6bb6ef",purple:"#a08ff5",orange:"#e6a24e",pink:"#e88aa6",green:"#5fd39c",red:"#ef7f7f",teal:"#5cc4c9",brown:"#c79a72"};
function ic(n,c,k){return'<svg class="i '+(k||"")+'" viewBox="0 0 24 24" style="stroke:'+(c?C[c]||c:"currentColor")+'" aria-hidden="true"><path d="'+P[n]+'"/></svg>'}
var CAT={food:{n:["Makan & minum","Food & drink"],i:"fork",c:"orange",cap:1200000,used:640000},ride:{n:["Transportasi","Transport"],i:"car",c:"blue",cap:500000,used:310000},shop:{n:["Belanja","Shopping"],i:"bag",c:"pink",cap:700000,used:420000},bill:{n:["Tagihan","Bills"],i:"bolt",c:"purple",cap:900000,used:215000},fun:{n:["Hiburan","Fun"],i:"ticket",c:"teal",cap:300000,used:90000}};
var STORES=[{n:"Kopi Pagi",c:"food"},{n:"Minimarket",c:"shop"},{n:"Bakso Pak Min",c:"food"},{n:"Bengkel",c:"ride"}];
var SHOWS=[{n:"Festival Senja",p:["Jakarta","Jakarta"],d:["14 Mar","14 Mar"],c:"pink",t:[["Reguler","Regular",450000],["Festival","Festival",750000],["VIP","VIP",1500000]]},{n:"Malam Akustik",p:["Bandung","Bandung"],d:["28 Mar","28 Mar"],c:"purple",t:[["Tribun","Stand",300000],["Depan","Front",550000]]},{n:"Panggung Laut",p:["Bali","Bali"],d:["18 Apr","18 Apr"],c:"teal",t:[["Satu hari","One day",600000],["Dua hari","Two days",1050000]]}];
var PINS=[{x:31,y:34,k:"cup",n:"Kopi Pagi",v:6},{x:36.500,y:38,k:"fork",n:"Bakso Pak Min",v:4},{x:34,y:42.500,k:"donut",n:"Roti Hangat",v:2},{x:62,y:30,k:"bag",n:"Minimarket",v:9},{x:70,y:61,k:"fork",n:"Sate Malam",v:3},{x:66.500,y:64.500,k:"cup",n:"Teh Sore",v:2},{x:44,y:69,k:"fork",n:"Nasi Uduk Ibu",v:5}];
function fresh(){return{tab:"home",page:"",sheet:"",hide:false,light:false,range:30,open:false,seg:"food",
 wal:[{id:"b",n:["Bank","Bank"],i:"bank",c:"blue",v:3900000},{id:"e",n:["E-wallet","E-wallet"],i:"phone",c:"teal",v:600000},{id:"c",n:["Tunai","Cash"],i:"cash",c:"green",v:350000}],
 tx:[{id:1,k:"out",c:"food",s:["Kopi Pagi"],w:"e",a:22000,d:0},{id:2,k:"out",c:"shop",s:["Minimarket"],w:"c",a:68000,d:0},{id:3,k:"in",s:["Gaji","Salary"],w:"b",a:5000000,d:1},{id:4,k:"out",c:"ride",s:["Bensin","Fuel"],w:"e",a:38000,d:1}],
 bills:[{id:"l",n:["Listrik","Electricity"],i:"bolt",c:"orange",a:240000,d:2,w:["besok","tomorrow"]},{id:"i",n:["Internet","Internet"],i:"wifi",c:"purple",a:350000,d:4,w:["3 hari lagi","in 3 days"]},{id:"a",n:["Air","Water"],i:"drop",c:"blue",a:95000,d:9,w:["8 hari lagi","in 8 days"]}],
 goals:[{id:"g1",n:["HP baru","New phone"],i:"phone",c:"purple",t:6000000,s:1500000,day:50000},{id:"g2",n:["Liburan","Holiday"],i:"plane",c:"teal",t:3000000,s:1950000,day:35000}],
 used:Object.keys(CAT).reduce(function(o,k){o[k]=CAT[k].used;return o},{}),cap:Object.keys(CAT).reduce(function(o,k){o[k]=CAT[k].cap;return o},{}),income:5000000,
 form:null,show:0,tick:1,days:45,pin:0,scan:0,seq:10}}
/* Thousands of rupiah above or below the balance of today, one for each of the last 30 days. */
var HIST=[-2310,-2350,-2470,-2490,-2580,-2660,-2700,-2860,-2890,-2950,-3080,-3120,-3230,-3260,-3390,-3480,-3510,-3660,-3700,-3790,-3930,-3980,-4060,-4210,-4260,-4350,-4480,-4560,90,0];
function sum(a,f){return a.reduce(function(x,y){return x+f(y)},0)}

/* Pages are plain text made from the state, so the moving wall further down can show the same ones. */
function draw(S){
 function m(n){return S.hide?"Rp\u2022\u2022\u2022\u2022":rp(n)}
 function num(k,n,c){return'<b class="n '+(c||"")+'" data-num="'+k+'" data-v="'+Math.round(n)+'">'+m(n)+"</b>"}
 function bar(k,v,c){return'<span class="bar2"><i data-bar="'+k+'" style="--v:'+clamp(v,0,1).toFixed(4)+(c?";background:"+(C[c]||c):"")+'"></i></span>'}
 function l(a){return L(a[0],a[1])}
 function btn(d,a,h,c){return'<button type="button" class="'+(c||"")+'" data-do="'+d+'"'+(a===undefined?"":' data-a="'+a+'"')+">"+h+"</button>"}
 function chip(on,d,a,h){return btn(d,a,h,"chip2"+(on?" on":""))}
 var total=sum(S.wal,function(w){return w.v}),open=S.bills.filter(function(b){return !b.paid}),acc=0,need=0;
 open.forEach(function(b){acc+=b.a;need=Math.max(need,acc/b.d)});need=up(need,500);
 var spent=sum(Object.keys(S.used),function(k){return S.used[k]});
 function txrow(t){var c=t.k==="in"?["in","green"]:t.k==="move"?["swap","blue"]:t.k==="goal"?[t.i,t.ic]:[CAT[t.c].i,CAT[t.c].c],w=S.wal.filter(function(x){return x.id===t.w})[0];
  return'<div class="tx'+(t.id===S.fresh?" new":"")+'"><span class="dot" style="background:'+C[c[1]]+'">'+ic(c[0],"#101214")+'</span><span class="grow"><b>'+l(t.s)+"</b><small>"+(t.k==="in"?L("Pemasukan","Income"):t.k==="move"?L("Transfer","Transfer"):l(CAT[t.c].n))+'</small></span><span class="end"><b class="'+(t.k==="in"?"pos":t.k==="move"?"mov":"neg")+'">'+(t.k==="in"?"+":t.k==="move"?"":"\u2212")+m(t.a)+"</b><small>"+(w?l(w.n):"")+"</small></span></div>"}
 function goal(g){var v=g.s/g.t,done=g.s>=g.t;return'<div class="goal"><span class="ring">'+ic(g.i,g.c)+'</span><span class="grow"><span class="line"><b>'+l(g.n)+'</b><b class="'+(done?"pos":"day")+'">'+(done?L("Tercapai","Reached"):m(g.day)+L(" / hari"," / day"))+"</b></span>"+bar("g"+g.id,v,done?"green":g.c)+'<span class="line"><small>'+num("s"+g.id,g.s,"sm")+L(" dari "," of ")+m(g.t)+"</small>"+(done?"":btn("sheet","goal:"+g.id,ic("plus","green")+L("Isi","Add"),"pill"))+"</span></span></div>"}
 function head(t,x){return'<div class="top">'+btn("back",undefined,ic("back")+'<span class="hid">'+L("Kembali","Back")+"</span>","round flat")+"<h4>"+t+"</h4>"+(x||"")+"</div>"}

 function chart(){var h=HIST.slice(30-S.range),v=h.map(function(x,i){return total+x*1000}),lo=Math.min.apply(0,v),hi=Math.max.apply(0,v),d=v.map(function(y,i){return(i?"L":"M")+(i/(v.length-1)*100).toFixed(2)+" "+(36-(y-lo)/((hi-lo)||1)*32).toFixed(2)}).join("");
  return'<div class="chart" data-chart="'+v.join(",")+'"><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path class="grid" d="M0 4H100M0 20H100M0 36H100"/><path class="ln" d="'+d+'"/></svg><i class="tip" style="left:100%;top:'+((36-(v[v.length-1]-lo)/((hi-lo)||1)*32)/40*100)+'%"></i></div>'}
 var T={
 home:function(){return'<div class="top">'+btn("sheet","month",ic("cal")+L("Des 2026","Dec 2026"),"round wide")+btn("sheet","set",ic("gear")+'<span class="hid">'+L("Pengaturan","Settings")+"</span>","round")+"</div>"+
  '<div class="c"><div class="line"><small class="caps2">'+L("TOTAL SALDO","TOTAL BALANCE")+"</small>"+btn("hide",undefined,ic(S.hide?"eyeoff":"eye")+'<span class="hid">'+L("Sembunyikan saldo","Hide balance")+"</span>","bare")+'</div><div class="huge" data-total>'+num("total",total)+'</div><small data-day>'+S.wal.length+L(" dompet aktif"," active wallets")+"</small>"+(S.hide?"":chart()+'<div class="line mid">'+[7,30].map(function(r){return chip(S.range===r,"range",r,L(r+" hr",r+"D"))}).join("")+"</div>")+"</div>"+
  '<div class="c"><div class="line"><span class="grow"><small>'+L("Harus dicari per hari","Needed per day")+'</small><div class="huge blue2">'+(need?num("need",need):'<b class="n pos">'+L("Sudah aman","All covered")+"</b>")+"</div><small>"+(open.length?L("untuk "+open.length+" tagihan","for "+open.length+(open.length>1?" bills":" bill")):L("Semua tagihan lunas","Every bill is paid"))+"</small></span>"+btn("need",undefined,ic("next","",S.open?"dn up":"dn")+'<span class="hid">'+L("Rincian","Details")+"</span>","round")+'</div><div class="fold'+(S.open?" open":"")+'"><div>'+S.bills.map(function(b){return'<div class="tx"><span class="dot" style="background:'+C[b.c]+'">'+ic(b.i,"#101214")+'</span><span class="grow"><b>'+l(b.n)+"</b><small>"+m(b.a)+", "+(b.paid?L("lunas","paid"):l(b.w))+"</small></span>"+(b.paid?'<span class="ok">'+ic("check","green")+"</span>":btn("sheet","pay:"+b.id,L("Bayar","Pay"),"solid"))+"</div>"}).join("")+"</div></div></div>"+
  '<div class="c three"><div class="line"><small>'+(S.income>=spent?L("Sisa dari pemasukan","Left from income"):L("Lebih besar dari pemasukan","Over income by"))+"</small>"+num("left",Math.abs(S.income-spent),S.income>=spent?"pos":"neg")+'</div><div class="line"><small class="lab">'+L("Masuk","Income")+"</small>"+bar("inc",S.income/Math.max(S.income,spent),"green")+"<b>"+m(S.income)+'</b></div><div class="line"><small class="lab">'+L("Terpakai","Spent")+"</small>"+bar("spe",spent/Math.max(S.income,spent),"pink")+num("spent",spent)+"</div></div>"+
  '<div class="four">'+[["search","find","blue",L("Cari","Search")],["scan","scan","purple",L("Scan","Scan")],["tools","star","orange",L("Alat","Tools")],["atlas","fork","pink","Food Atlas"]].map(function(x){return btn("page",x[0],ic(x[1],x[2])+x[3],"tile")}).join("")+"</div>"+
  '<div class="c" data-goals><small>'+L("Target tabungan","Saving goals")+"</small>"+S.goals.map(goal).join("")+"</div>"+
  '<div class="c"><div class="line"><b class="ttl">'+L("Transaksi terbaru","Recent transactions")+"</b></div>"+S.tx.slice(0,4).map(txrow).join("")+"</div>"},
 wallets:function(){return'<div class="top"><h3>'+L("Dompet","Wallets")+"</h3>"+btn("sheet","move",ic("swap")+L("Transfer","Transfer"),"round wide")+'</div><div class="c"><small>'+L("Total","Total")+'</small><div class="huge">'+num("total",total)+'</div><div class="split">'+S.wal.map(function(w){return'<i style="flex:'+Math.max(w.v,1)+";background:"+C[w.c]+'"></i>'}).join("")+"</div></div>"+S.wal.map(function(w){var list=S.tx.filter(function(t){return t.w===w.id||t.to===w.id});return'<div class="c wal"><div class="line"><span class="dot big2" style="background:'+C[w.c]+'">'+ic(w.i,"#101214")+'</span><span class="grow"><b>'+l(w.n)+"</b><small>"+list.length+L(" transaksi"," transactions")+"</small></span>"+num("w"+w.id,w.v)+"</div></div>"}).join("")+'<div class="c"><b class="ttl">'+L("Tagihan dan langganan","Bills and subscriptions")+"</b>"+S.bills.map(function(b){return'<div class="line gap"><small class="grow">'+l(b.n)+"</small><b>"+m(b.a)+"</b></div>"}).join("")+"</div>"},
 budget:function(){var cap=sum(Object.keys(S.cap),function(k){return S.cap[k]});return'<div class="top"><h3>'+L("Anggaran","Budget")+'</h3></div><div class="c center"><div class="dial" style="--v:'+clamp(spent/cap,0,1).toFixed(4)+'"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50"/><circle class="v" cx="60" cy="60" r="50" pathLength="1" data-dash="bud" data-v="'+clamp(spent/cap,0,1).toFixed(4)+'" style="stroke-dasharray:'+clamp(spent/cap,0,1).toFixed(4)+' 1"/></svg><span><small>'+L("Sisa","Left")+"</small>"+num("bl",cap-spent,cap<spent?"neg":"")+"<small>"+L("dari ","of ")+m(cap)+"</small></span></div></div>"+Object.keys(CAT).map(function(k){var c=CAT[k],over=S.used[k]>S.cap[k];return'<div class="c bud"><div class="line">'+ic(c.i,c.c)+'<b class="grow">'+l(c.n)+"</b>"+btn("cap",k+":-50000",ic("minus")+'<span class="hid">'+L("Kurangi","Less")+"</span>","step")+num("c"+k,S.cap[k])+btn("cap",k+":50000",ic("plus")+'<span class="hid">'+L("Tambah","More")+"</span>","step")+"</div>"+bar("b"+k,S.used[k]/S.cap[k],over?"red":c.c)+'<div class="line"><small>'+L("Terpakai ","Used ")+m(S.used[k])+"</small><small"+(over?' class="neg"':"")+">"+L("Sisa ","Left ")+m(S.cap[k]-S.used[k])+"</small></div></div>"}).join("")},
 insights:function(){var at=0,ks=Object.keys(S.used),s=CAT[S.seg],wk=[62,38,95,54,120,78,44].map(function(v,i){return i===6?v+(S.tx.filter(function(t){return t.k==="out"&&t.id>=10}).reduce(function(x,t){return x+t.a/2000},0)):v}),mx=Math.max.apply(0,wk),dn=[["Mg","S"],["Sn","M"],["Sl","T"],["Rb","W"],["Km","T"],["Jm","F"],["Sb","S"]];
  return'<div class="top"><h3>'+L("Wawasan","Insights")+'</h3></div><div class="c center"><div class="dial pie"><svg viewBox="0 0 120 120">'+ks.map(function(k){var v=S.used[k]/spent,o='<circle class="seg'+(k===S.seg?" on":"")+'" data-do="seg" data-a="'+k+'" cx="60" cy="60" r="46" pathLength="1" style="stroke:'+C[CAT[k].c]+'" stroke-dasharray="'+Math.max(v-.012,.004).toFixed(4)+' 1" stroke-dashoffset="'+(-at).toFixed(4)+'"/>';at+=v;return o}).join("")+"</svg><span><small>"+l(s.n)+"</small>"+num("seg",S.used[S.seg])+"<small>"+Math.round(S.used[S.seg]/spent*100)+'%</small></span></div><div class="wrap2">'+ks.map(function(k){return chip(k===S.seg,"seg",k,'<i class="sw" style="background:'+C[CAT[k].c]+'"></i>'+l(CAT[k].n))}).join("")+'</div></div><div class="c"><small>'+L("Tujuh hari terakhir","Last seven days")+'</small><div class="cols">'+wk.map(function(v,i){return'<span><i data-col="w'+i+'" style="--v:'+(v/mx).toFixed(3)+'"'+(i===6?' class="now"':"")+"></i><small>"+l(dn[i])+"</small></span>"}).join("")+'</div></div><div class="c"><small>'+L("Paling banyak","Most spent on")+"</small>"+ks.slice().sort(function(a,b){return S.used[b]-S.used[a]}).slice(0,3).map(function(k){return'<div class="line gap">'+ic(CAT[k].i,CAT[k].c)+'<b class="grow">'+l(CAT[k].n)+"</b><b>"+m(S.used[k])+"</b></div>"}).join("")+"</div>"},
 search:function(){return head(L("Cari","Search"))+'<label class="field">'+ic("find")+'<input type="search" data-find autocomplete="off" aria-label="Cari / Search" placeholder="Kopi, Minimarket…"></label><div class="c" data-found>'+S.tx.map(txrow).join("")+"</div>"},
 tools:function(){return head(L("Semua alat","All tools"))+'<div class="two">'+[["concerts","ticket","red",L("Konser","Concerts")],["atlas","fork","pink","Food Atlas"],["scan","scan","purple",L("Scan struk","Receipt scan")],["search","find","blue",L("Cari","Search")]].map(function(x){return btn("page",x[0],ic(x[1],x[2])+x[3],"tile row2")}).join("")+"</div>"},
 scan:function(){var it=[["Beras 5 kg","78.000"],["Telur 1 kg","29.500"],["Kopi bubuk","18.500"]];return head(L("Scan struk","Receipt scan"))+'<div class="paper'+(S.scan===1?" run":S.scan>1?" read":"")+'"><b class="ph hit">MINIMARKET</b><small class="hit">20/12/2026  18:42</small><hr>'+it.map(function(x){return'<p class="hit"><span>'+x[0]+"</span><span>"+x[1]+"</span></p>"}).join("")+'<hr><p class="hit tot"><span>TOTAL</span><span>126.000</span></p><i class="beam"></i></div>'+(S.scan<2?btn("scan",undefined,S.scan?L("Membaca struk…","Reading the receipt…"):L("Scan struk contoh","Scan the example receipt"),"cta"):'<div class="c pop">'+[[L("Toko","Store"),"Minimarket"],[L("Tanggal","Date"),L("20 Des, 18:42","20 Dec, 18:42")],[L("Barang","Items"),"3"]].map(function(x){return'<div class="line gap"><small>'+x[0]+"</small><b>"+x[1]+"</b></div>"}).join("")+'<div class="line gap"><small>Total</small><b class="mid2">Rp126.000</b></div></div>'+btn("scansave",undefined,L("Simpan transaksi","Save transaction"),"cta"))},
 concerts:function(){var c=SHOWS[S.show],k=c.t[Math.min(S.tick,c.t.length-1)],d=up(k[2]/S.days,100);return head(L("Konser","Concerts"))+'<div class="shows">'+SHOWS.map(function(x,i){return btn("show",i,'<span class="post" style="background:'+C[x.c]+'">'+ic("ticket","#101214")+"</span><b>"+x.n+"</b><small>"+l(x.p)+", "+l(x.d)+"</small>","show"+(i===S.show?" on":""))}).join("")+'</div><div class="c"><small>'+L("Pilih tiket","Choose a ticket")+'</small><div class="wrap2">'+c.t.map(function(x,i){return chip(x===k,"ticket",i,L(x[0],x[1])+" "+rp(x[2]))}).join("")+'</div></div><div class="c"><small>'+L("Sisihkan per hari","Set aside per day")+'</small><div class="huge blue2">'+num("cday",d)+'</div><label class="days"><small>'+L('beli tiket <b data-dn>'+S.days+"</b> hari lagi",'buy the ticket in <b data-dn>'+S.days+"</b> days")+'</small><input type="range" min="7" max="90" value="'+S.days+'" data-days aria-label="Hari / Days"></label></div>'+btn("plan",undefined,L("Jadikan target tabungan","Make it a saving goal"),"cta")+'<p class="tiny">'+L("Nama konser di contoh ini karangan.","The concerts in this example are made up.")+"</p>"},
 atlas:function(){return head("Food Atlas")+'<div class="map" data-map><svg class="land" viewBox="0 0 1000 1000" aria-hidden="true">'+LAND+'</svg><div class="pins"></div><div class="zoom">'+btn("zoom","1.6",ic("plus")+'<span class="hid">'+L("Perbesar","Zoom in")+"</span>","round")+btn("zoom",".625",ic("minus")+'<span class="hid">'+L("Perkecil","Zoom out")+"</span>","round")+'</div></div><div class="c place">'+place(S)+"</div>"}
 };
 T.txrow=txrow;T.m=m;T.l=l;T.btn=btn;T.chip=chip;T.total=total;T.need=need;return T}
function place(S){var p=PINS[S.pin];return'<div class="line"><span class="grow"><b class="ttl">'+p.n+"</b><small>"+L(p.v+" kali ke sini","Visited "+p.v+" times")+'</small></span><span class="dot big2" style="background:#2f86cc">'+ic(p.k,"#fff")+"</span></div>"}

/* A town that does not exist. */
var LAND=(function(){var s='<rect width="1000" height="1000" class="g0"/><path class="gr" d="M600 80h190l40 120-90 90-150-40zM120 640l170-40 60 130-120 90-130-50z"/><path class="wa" d="M-20 520C120 470 210 560 330 520S520 380 640 420s210 160 380 120v70C860 660 760 540 640 500S470 590 340 620 110 570-20 600z"/>',i,j,x,y;
 for(i=0;i<15;i++)for(j=0;j<15;j++){x=30+i*65;y=30+j*65;if((i*7+j*11)%5===0)continue;if(y>400&&y<640)continue;if(x>590&&x<800&&y<290)continue;if(x<340&&y>600&&y<800)continue;s+='<rect class="bl" x="'+(x+9)+'" y="'+(y+9)+'" width="'+(26+(i*3+j)%3*8)+'" height="'+(24+(i+j*5)%3*9)+'" rx="3"/>'}
 for(i=0;i<16;i+=2){s+='<path class="r1" d="M'+(27+i*65)+' 0V1000M0 '+(27+i*65)+'H1000"/>'}
 return s+'<path class="r2" d="M0 250C240 230 330 320 520 300S800 330 1000 270M330 0C350 260 300 420 380 620S420 860 400 1000M720 0C700 220 780 420 740 640S700 860 730 1000M0 780C250 760 520 800 1000 730"/><path class="r3" d="M-20 880C260 700 420 640 560 470S820 160 1020 60"/>'})();
window.walvioMini=function(k,o){var S=fresh();Object.keys(o||{}).forEach(function(x){S[x]=o[x]});return draw(S)[k]()};
window.walvioLand=LAND;

var host=$("#app");if(!host)return;
var S=fresh(),view=$(".view",host),page=$(".page",host),shade=$(".shade",host),sheet=$(".sheet",host),snack=$(".snack",host),dock=$(".dock",host),finger=$(".finger",host),last={},undo=null,snackTimer=0,timers={};

/* Numbers count and bars grow from where they were. */
function settle(box){
 all("[data-num]",box).forEach(function(e){var k=e.dataset.num,v=+e.dataset.v,o=last[k];last[k]=v;if(o===undefined||o===v||S.hide||still)return;cancelAnimationFrame(timers[k]);var t0=performance.now();e.textContent=rp(o);(function step(t){var p=clamp((t-t0)/620,0,1),q=1-Math.pow(1-p,3);e.textContent=rp(o+(v-o)*q);if(p<1)timers[k]=requestAnimationFrame(step)})(t0)});
 all("[data-bar],[data-col]",box).forEach(function(e){var k=e.dataset.bar||e.dataset.col,v=e.style.getPropertyValue("--v"),o=last[k];last[k]=v;if(still)return;e.style.setProperty("--v",o===undefined?0:o);e.offsetWidth;e.style.setProperty("--v",v)});
 all("[data-dash]",box).forEach(function(e){var k=e.dataset.dash,v=e.dataset.v,o=last[k];last[k]=v;e.style.strokeDasharray=(o===undefined||still?still?v:0:o)+" 1";e.getBoundingClientRect();e.style.strokeDasharray=v+" 1"});
}
function render(from){
 var D=draw(S),y=view.scrollTop,py=page.scrollTop;host.classList.toggle("light",S.light);
 view.innerHTML=D[S.tab]();settle(view);
 if(from==="tab"){view.scrollTop=0;if(!still){view.classList.remove("go");view.offsetWidth;view.classList.add("go")}}else view.scrollTop=y;
 all("button",dock).forEach(function(b){var on=b.dataset.a===S.tab;b.classList.toggle("on",on);if(b.dataset.do==="tab")b.setAttribute("aria-pressed",on)});
 if(S.page){page.innerHTML=D[S.page]();settle(page);page.scrollTop=from==="page"?0:py;if(S.page==="atlas")atlas.start(from==="page")}
 page.classList.toggle("open",!!S.page);page.inert=!S.page;view.inert=!!S.page||!!S.sheet;dock.inert=!!S.page||!!S.sheet;
 if(S.sheet)drawSheet(D);shade.classList.toggle("open",!!S.sheet);shade.inert=!S.sheet;S.fresh=0;
}
function lacks(){var f=S.form,k=S.sheet.split(":");if(k[0]==="pay")return wal(f.w).v<S.bills.filter(function(b){return b.id===k[1]})[0].a;return(k[0]==="add"&&f.k==="out"||k[0]==="move")&&+f.a>wal(f.w).v}
function ctaText(t){return lacks()?L("Saldo dompet ini tidak cukup","Not enough in this wallet"):t}
function catHint(f){var s=STORES.filter(function(x){return x.n===f.store})[0];return f.k==="out"&&s&&s.c!==f.c&&f.kept!==f.store+f.c?s:null}
function drawSheet(D){
 var k=S.sheet.split(":"),l=D.l,h="",f=S.form;
 function title(t){return'<div class="line shead"><h4>'+t+"</h4>"+D.btn("close",undefined,ic("x")+'<span class="hid">'+L("Tutup","Close")+"</span>","round flat")+"</div>"}
 function wallets(d,on,skip){return'<div class="wrap2">'+S.wal.filter(function(w){return w.id!==skip}).map(function(w){return D.chip(w.id===on,d,w.id,ic(w.i,w.c)+l(w.n))}).join("")+"</div>"}
 if(k[0]==="add"){var bad=catHint(f);h=title(L("Transaksi baru","New transaction"))+'<div class="seg2 s2"><i style="transform:translateX('+(f.k==="in"?100:0)+'%)"></i>'+D.btn("kind","out",L("Keluar","Spent"),f.k==="out"?"on":"")+D.btn("kind","in",L("Masuk","Income"),f.k==="in"?"on":"")+'</div><div class="amount '+(f.k==="in"?"pos":"")+'">'+rp(+f.a||0)+"</div>"+
  (f.k==="out"?'<div class="wrap2 row1">'+STORES.map(function(s){return D.chip(s.n===f.store,"store",s.n,s.n)}).join("")+'</div><div class="wrap2 row1">'+Object.keys(CAT).filter(function(c){return c!=="bill"}).map(function(c){return D.chip(c===f.c,"cat",c,ic(CAT[c].i,CAT[c].c)+l(CAT[c].n))}).join("")+'</div><div class="fold'+(bad?" open":"")+'"><div><div class="hint">'+(bad?"<p>"+L(bad.n+" sepertinya "+CAT[bad.c].n[0]+". Kategorinya sudah benar?",bad.n+" looks like "+CAT[bad.c].n[1]+". Is the category right?")+"</p><span>"+D.btn("cat",bad.c,L("Ganti","Change"),"solid")+D.btn("keep",undefined,L("Biarkan","Keep"),"pill")+"</span>":"")+"</div></div></div>":"")+wallets("wal",f.w)+
  '<div class="keys">'+["1","2","3","4","5","6","7","8","9","000","0"].map(function(x){return D.btn("key",x,x)}).join("")+D.btn("key","<",ic("del")+'<span class="hid">'+L("Hapus","Delete")+"</span>")+"</div>"+D.btn("save",undefined,ctaText(L("Simpan","Save")),"cta"+(+f.a&&!lacks()?"":" off"))}
 if(k[0]==="pay"){var b=S.bills.filter(function(x){return x.id===k[1]})[0];h=title(L("Bayar ","Pay ")+l(b.n))+'<div class="amount">'+rp(b.a)+"</div><small>"+L("Dari dompet mana?","From which wallet?")+"</small>"+wallets("wal",f.w)+'<p class="tiny">'+L("Saldo hanya berkurang setelah kamu menekan Bayar.","The balance only drops after you press Pay.")+"</p>"+D.btn("paid",b.id,ctaText(L("Bayar","Pay")),"cta"+(lacks()?" off":""))}
 if(k[0]==="goal"){var g=S.goals.filter(function(x){return x.id===k[1]})[0],left=g.t-g.s;h=title(L("Tambah tabungan","Add to savings"))+'<div class="line"><span class="ring">'+ic(g.i,g.c)+'</span><span class="grow"><b>'+l(g.n)+"</b><small>"+rp(g.s)+L(" dari "," of ")+rp(g.t)+'</small></span></div><div class="amount">'+rp(+f.a||0)+'</div><div class="wrap2">'+[[1,L("Hari ini ","Today ")],[3,L("3 hari ","3 days ")],[7,L("1 minggu ","1 week ")]].map(function(q){var v=Math.min(g.day*q[0],left);return D.chip(+f.a===v,"quick",v,q[1]+rp(v))}).join("")+D.chip(+f.a===left,"quick",left,L("Lunasi ","All ")+rp(left))+'</div><p class="tiny">'+L("Cuma mencatat. Saldo dompet tidak berubah.","Only a record. Wallet balances do not change.")+"</p>"+D.btn("goalsave",g.id,L("Simpan tabungan","Save savings"),"cta"+(+f.a?"":" off"))}
 if(k[0]==="move")h=title(L("Transfer antar dompet","Transfer between wallets"))+'<div class="amount mov">'+rp(+f.a||0)+"</div><small>"+L("Dari","From")+"</small>"+wallets("wal",f.w,f.to)+"<small>"+L("Ke","To")+"</small>"+wallets("to",f.to,f.w)+'<div class="wrap2">'+[50000,100000,250000].map(function(v){return D.chip(+f.a===v,"quick",v,rp(v))}).join("")+"</div>"+D.btn("moved",undefined,ctaText(L("Simpan transfer","Save transfer")),"cta"+(+f.a&&!lacks()?"":" off"));
 if(k[0]==="set")h=title(L("Pengaturan","Settings"))+"<small>"+L("Tampilan","Appearance")+'</small><div class="seg2 s2"><i style="transform:translateX('+(S.light?100:0)+'%)"></i>'+D.btn("theme","0",L("Gelap","Dark"),S.light?"":"on")+D.btn("theme","1",L("Terang","Light"),S.light?"on":"")+"</div><small>"+L("Bahasa","Language")+'</small><div class="seg2 s2"><i style="transform:translateX('+(root.lang==="en"?100:0)+'%)"></i>'+D.btn("lang","id","Indonesia",root.lang==="en"?"":"on")+D.btn("lang","en","English",root.lang==="en"?"on":"")+"</div>"+D.btn("reset",undefined,L("Ulangi contoh dari awal","Start the example over"),"cta quiet");
 if(k[0]==="month")h=title(L("Pilih bulan","Choose a month"))+'<div class="wrap2">'+[["Okt","Oct"],["Nov","Nov"],["Des","Dec"]].map(function(x,i){return D.chip(i===2,"close",i,L(x[0]+" 2026",x[1]+" 2026"))}).join("")+'</div><p class="tiny">'+L("Contoh ini hanya berisi Desember.","This example only holds December.")+"</p>";
 sheet.innerHTML=h;
}
function say(t){clearTimeout(snackTimer);snack.innerHTML="<span>"+t+'</span><button type="button" data-do="undo">'+L("Urungkan","Undo")+"</button>";snack.classList.add("open");snack.inert=false;snackTimer=setTimeout(function(){snack.classList.remove("open");snack.inert=true},5200)}
function hush(){clearTimeout(snackTimer);snack.classList.remove("open");snack.inert=true}
function keepUndo(){undo=JSON.stringify(S)}
function wal(id){return S.wal.filter(function(w){return w.id===id})[0]}
function add(t){t.id=++S.seq;t.d=0;S.tx.unshift(t);S.fresh=t.id;if(t.k==="out"){S.used[t.c]+=t.a;wal(t.w).v-=t.a}if(t.k==="in"){S.income+=t.a;wal(t.w).v+=t.a}if(t.k==="move"){wal(t.w).v-=t.a;wal(t.to).v+=t.a}}
function toHome(sel){S.tab="home";S.page="";S.sheet="";render();var e=sel&&$(sel,view);if(e)view.scrollTo({top:e.offsetTop-view.clientHeight*.3,behavior:still?"auto":"smooth"})}
var A={
 tab:function(a){if(S.tab===a){view.scrollTo({top:0,behavior:still?"auto":"smooth"});return}S.tab=a;render("tab")},
 page:function(a){hush();S.page=a;if(a==="scan")S.scan=0;render("page")},
 back:function(){S.page="";render()},
 close:function(){S.sheet="";render()},
 sheet:function(a){var k=a.split(":")[0];S.form={k:"out",a:"",c:"ride",store:"",w:k==="move"||k==="pay"?"b":"e",to:"e"};hush();S.sheet=a;render()},
 hide:function(){S.hide=!S.hide;render()},range:function(a){S.range=+a;render()},need:function(){S.open=!S.open;var f=$(".fold",view);if(!f)return;f.classList.toggle("open",S.open);$(".dn",view).classList.toggle("up",S.open)},
 kind:function(a){S.form.k=a;S.form.w=a==="in"?"b":"e";render()},
 key:function(a){var f=S.form;f.a=a==="<"?f.a.slice(0,-1):(f.a+a).replace(/^0+/,"").slice(0,9);var e=$(".amount",sheet);e.textContent=rp(+f.a||0);if(!still){e.classList.remove("bump");e.offsetWidth;e.classList.add("bump")}var c=$(".cta",sheet);c.classList.toggle("off",!+f.a||lacks());c.innerHTML=ctaText(L("Simpan","Save"))},
 store:function(a){S.form.store=a;render()},cat:function(a){S.form.c=a;render()},keep:function(){S.form.kept=S.form.store+S.form.c;render()},wal:function(a){S.form.w=a;render()},to:function(a){S.form.to=a;render()},quick:function(a){S.form.a=a;render()},
 save:function(){var f=S.form;if(!+f.a||lacks())return;keepUndo();add(f.k==="in"?{k:"in",s:["Pemasukan","Income"],w:f.w,a:+f.a}:{k:"out",c:f.c,s:f.store?[f.store]:CAT[f.c].n,w:f.w,a:+f.a});toHome();say(L("Transaksi tersimpan","Transaction saved"))},
 paid:function(a){if(lacks())return;keepUndo();var b=S.bills.filter(function(x){return x.id===a})[0];b.paid=true;add({k:"out",c:"bill",s:b.n,w:S.form.w,a:b.a});S.sheet="";render();say(T2(b.n)+L(" lunas"," is paid"))},
 goalsave:function(a){var v=+S.form.a;if(!v)return;keepUndo();var g=S.goals.filter(function(x){return x.id===a})[0];g.s=Math.min(g.t,g.s+v);S.sheet="";render();say(rp(v)+L(" ditambahkan"," added"))},
 moved:function(){var f=S.form;if(!+f.a||f.w===f.to||lacks())return;keepUndo();add({k:"move",s:["Transfer"],w:f.w,to:f.to,a:+f.a});S.sheet="";render();say(L("Transfer tercatat","Transfer recorded"))},
 undo:function(){if(!undo)return;var tab=S.tab;S=JSON.parse(undo);S.tab=tab;S.sheet="";S.page="";undo=null;snack.classList.remove("open");snack.inert=true;render()},
 theme:function(a){S.light=a==="1";render()},lang:function(a){var b=$('.pick [data-lang="'+a+'"]');if(b)b.click();render()},
 reset:function(){hush();S=fresh();last={};render("tab")},
 cap:function(a){a=a.split(":");S.cap[a[0]]=Math.max(50000,S.cap[a[0]]+ +a[1]);render()},seg:function(a){S.seg=a;render()},
 scan:function(){if(S.scan)return;S.scan=1;$(".paper",page).classList.add("run");$(".cta",page).innerHTML=L("Membaca struk…","Reading the receipt…");setTimeout(function(){if(S.page==="scan"&&S.scan===1){S.scan=2;render()}},still?50:1900)},
 scansave:function(){keepUndo();add({k:"out",c:"shop",s:["Minimarket"],w:"b",a:126000});toHome(".tx.new");say(L("Transaksi tersimpan","Transaction saved"))},
 show:function(a){S.show=+a;S.tick=1;render()},ticket:function(a){S.tick=+a;render()},
 plan:function(){keepUndo();var c=SHOWS[S.show],k=c.t[Math.min(S.tick,c.t.length-1)];S.goals=S.goals.filter(function(g){return g.id!=="k"+S.show});S.goals.unshift({id:"k"+S.show,n:[c.n,c.n],i:"ticket",c:c.c,t:k[2],s:0,day:up(k[2]/S.days,100)});toHome("[data-goals]");say(L("Target dibuat","Goal created"))},
 zoom:function(a){atlas.by(+a)},pin:function(a){atlas.tap(a)}
};
function T2(a){return L(a[0],a[1])}
host.addEventListener("click",function(e){var b=e.target.closest("[data-do]");if(!b||!host.contains(b)){if(e.target===shade)A.close();return}var keep=b.dataset.do+"|"+(b.dataset.a||"");A[b.dataset.do](b.dataset.a);if(e.isTrusted&&e.detail===0&&!document.contains(b)){var n=all("[data-do]",host).filter(function(x){return x.dataset.do+"|"+(x.dataset.a||"")===keep&&!x.closest("[inert]")})[0]||$(".sheet [data-do],.page.open [data-do],.view [data-do]",host);if(n)n.focus({preventScroll:true})}});
host.addEventListener("keydown",function(e){if(e.key!=="Escape")return;if(S.sheet)A.close();else if(S.page)A.back()});
host.addEventListener("input",function(e){
 if(e.target.matches("[data-find]")){var q=e.target.value.trim().toLowerCase(),D=draw(S),r=S.tx.filter(function(t){return(t.s.join(" ")+" "+(t.c?CAT[t.c].n.join(" "):"")).toLowerCase().indexOf(q)>=0});$("[data-found]",page).innerHTML=r.length?r.map(D.txrow).join(""):'<p class="tiny">'+L("Tidak ada yang cocok.","Nothing matches.")+"</p>"}
 if(e.target.matches("[data-days]")){S.days=+e.target.value;var c=SHOWS[S.show],k=c.t[Math.min(S.tick,c.t.length-1)],v=up(k[2]/S.days,100),n=$('[data-num="cday"]',page);cancelAnimationFrame(timers.cday);n.textContent=rp(v);n.dataset.v=v;last.cday=v;all("[data-dn]",page).forEach(function(x){x.textContent=S.days})}
});
/* Slide a finger over the chart to read a day. */
function read(e){var c=e.target.closest&&e.target.closest("[data-chart]");if(!c||!view.contains(c))return;var v=c.dataset.chart.split(",").map(Number),b=c.getBoundingClientRect(),i=Math.round(clamp((e.clientX-b.left)/b.width,0,1)*(v.length-1)),lo=Math.min.apply(0,v),hi=Math.max.apply(0,v),p=$(".tip",c);p.style.left=i/(v.length-1)*100+"%";p.style.top=(36-(v[i]-lo)/((hi-lo)||1)*32)/40*100+"%";cancelAnimationFrame(timers.total);$("[data-total] .n",view).textContent=rp(v[i]);var d=v.length-1-i;$("[data-day]",view).innerHTML=d?L(d+" hari lalu",d+(d>1?" days ago":" day ago")):L("Hari ini","Today")}
host.addEventListener("pointermove",read);host.addEventListener("pointerdown",read);
host.addEventListener("pointerout",function(e){var c=e.target.closest&&e.target.closest("[data-chart]");if(c&&!c.contains(e.relatedTarget))render()});

/* The map: drag, zoom, and pins that join when they would touch. */
var atlas=(function(){
 var z=1,cx=50,cy=50,box,land,pins,raf=0,moved=false;
 function gap(){return box.clientWidth*.14}
 function k(q){return Math.max(box.clientWidth,box.clientHeight)/100*q}
 function groups(q){var left=PINS.map(function(p,i){return i}),g=[];while(left.length){var a=left.shift(),near=left.filter(function(b){return Math.hypot((PINS[a].x-PINS[b].x)*k(q),(PINS[a].y-PINS[b].y)*k(q))<gap()});left=left.filter(function(b){return near.indexOf(b)<0});g.push([a].concat(near))}return g}
 function mid(g){return[sum(g,function(i){return PINS[i].x})/g.length,sum(g,function(i){return PINS[i].y})/g.length]}
 function paint(){var w=box.clientWidth,h=box.clientHeight,s=k(z),half=[w/2/s,h/2/s];cx=clamp(cx,Math.min(half[0],50),Math.max(100-half[0],50));cy=clamp(cy,Math.min(half[1],50),Math.max(100-half[1],50));
  land.style.transform="translate("+(w/2-cx*s)+"px,"+(h/2-cy*s)+"px) scale("+(s*100/1000)+")";
  var g=groups(z),ids=g.map(function(x){return x.join("-")});
  all("button",pins).forEach(function(b){if(ids.indexOf(b.dataset.a)<0)b.remove()});
  g.forEach(function(x,i){var b=$('[data-a="'+ids[i]+'"]',pins),m=mid(x);if(!b){b=document.createElement("button");b.type="button";b.dataset.do="pin";b.dataset.a=ids[i];b.className=x.length>1?"many":"one";b.innerHTML=x.length>1?"<b>"+x.length+'</b><span class="hid">'+L(" tempat"," places")+"</span>":PIN(PINS[x[0]].k)+'<span class="hid">'+PINS[x[0]].n+"</span>";pins.appendChild(b)}b.classList.toggle("sel",x.length===1&&x[0]===S.pin);b.style.left=(m[0]-cx)*s+w/2+"px";b.style.top=(m[1]-cy)*s+h/2+"px"})}
 function to(nz,nx,ny,ms){nz=clamp(nz,1,7);cancelAnimationFrame(raf);var a=[z,cx,cy],t0=performance.now();if(still||!ms){z=nz;cx=nx;cy=ny;paint();return}(function step(t){var p=soft(clamp((t-t0)/ms,0,1));z=a[0]*Math.pow(nz/a[0],p);cx=a[1]+(nx-a[1])*p;cy=a[2]+(ny-a[2])*p;paint();if(p<1)raf=requestAnimationFrame(step)})(t0)}
 return{
  start:function(anew){box=$("[data-map]",page);land=$(".land",box);pins=$(".pins",box);if(anew){z=1.15;cx=50;cy=50;S.pin=3}paint();var last2=null,pts={};
   box.onpointerdown=function(e){if(e.target.closest(".zoom"))return;pts[e.pointerId]=[e.clientX,e.clientY];last2=null;moved=false;cancelAnimationFrame(raf)};
   box.onpointermove=function(e){if(!pts[e.pointerId])return;var o=pts[e.pointerId],n=[e.clientX,e.clientY],ids=Object.keys(pts);if(Math.hypot(n[0]-o[0],n[1]-o[1])<(moved?0:5))return;moved=true;if(!box.hasPointerCapture(e.pointerId))box.setPointerCapture(e.pointerId);pts[e.pointerId]=n;if(ids.length===1){cx-=(n[0]-o[0])/k(z);cy-=(n[1]-o[1])/k(z)}else{var a=pts[ids[0]],b=pts[ids[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(last2)z=clamp(z*d/last2,1,7);last2=d}paint()};
   box.onpointerup=box.onpointercancel=function(e){delete pts[e.pointerId];last2=null}},
  by:function(q){to(z*q,cx,cy,320)},
  tap:function(a){if(moved){moved=false;return}var g=a.split("-").map(Number);if(g.length===1){S.pin=g[0];$(".place",page).innerHTML=place(S);$(".place",page).classList.remove("pop");$(".place",page).offsetWidth;$(".place",page).classList.add("pop");to(z,PINS[g[0]].x,PINS[g[0]].y,360);return}var q=z,m=mid(g);while(q<7&&groups(q).some(function(x){return x.length>1&&x.indexOf(g[0])>=0}))q+=.2;to(q+.25,m[0],m[1],620)}}
})();
function PIN(k){return'<svg viewBox="0 0 40 50" aria-hidden="true"><path class="pb" d="M20 48.400C15 37 3 32 3 18.500a17 17 0 0 1 34 0C37 32 25 37 20 48.400z"/><path class="pg" transform="translate(9.500 7.500) scale(.875)" d="'+P[k]+'"/></svg>'}
window.walvioPin=PIN;window.walvioPlaces=PINS;

/* The row of features moves along by itself. A touch stops it; three seconds after the last one it goes on. */
(function(){
 var row=$(".tours"),set=all(".chip",row),pos=0,hold=false,until=0,last=0,seen=false,running=false;if(still)return;
 for(var c=0;c<2;c++)set.forEach(function(b){var n=b.cloneNode(true);n.classList.add("copy");n.tabIndex=-1;n.setAttribute("aria-hidden","true");row.appendChild(n)});
 row.classList.add("belt");
 function width(){return row.children[set.length].offsetLeft-row.children[0].offsetLeft}
 function rest(){until=performance.now()+3000}
 function step(t){
  if(!seen){running=false;return}
  var d=Math.min(t-last,50),w=width();last=t;
  if(w>0&&row.scrollWidth>row.clientWidth+4){
   // Moved by the visitor, or still gliding after a swipe.
   if(Math.abs(row.scrollLeft-pos)>2){pos=row.scrollLeft;rest()}
   if(!hold&&t>until){pos+=d*.036;if(pos>=w*1.5)pos-=w;if(pos<w*.5)pos+=w;row.scrollLeft=pos}
  }
  requestAnimationFrame(step)
 }
 row.addEventListener("touchstart",function(){hold=true},{passive:true});["touchend","touchcancel"].forEach(function(n){row.addEventListener(n,function(){hold=false;rest()},{passive:true})});
 row.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")hold=true});row.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse"){hold=false;rest()}});
 row.addEventListener("focusin",function(e){if(e.target.matches(":focus-visible"))hold=true});row.addEventListener("focusout",function(){hold=false;rest()});
 pos=row.scrollLeft=width();
 new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen&&!running){running=true;last=performance.now();requestAnimationFrame(step)}}).observe(row)
})();

/* The guided tour presses the same buttons a visitor would. */
var TOUR={
 add:[["reset"],["[data-do=sheet][data-a=add]"],["[data-do=key][data-a='2']"],["[data-do=key][data-a='5']"],["[data-do=key][data-a='000']"],["[data-do=store][data-a='Kopi Pagi']"],[".hint .solid",1100],[".sheet .cta",700],["wait",1500]],
 pay:[["home"],["[data-do=need]"],["[data-do=sheet][data-a='pay:l']",700],[".sheet .cta",900],["wait",900],["[data-do=sheet][data-a='pay:i']"],[".sheet .cta",900],["wait",1300]],
 goal:[["home"],["[data-do=sheet][data-a='goal:g1']",500],[".sheet [data-do=quick]:nth-child(3)",700],[".sheet .cta",700],["wait",1500]],
 scan:[["home"],["[data-do=page][data-a=scan]",500],[".page [data-do=scan]",700],["wait",2300],[".page [data-do=scansave]",700],["wait",1500]],
 atlas:[["home"],["[data-do=page][data-a=atlas]",500],[".pins .many",900],["wait",700],[".pins .one:not(.sel)",500],["wait",1100],["[data-do=back]"]],
 concert:[["home"],["[data-do=page][data-a=tools]",500],["[data-do=page][data-a=concerts]",600],["[data-do=show][data-a='0']",600],["[data-do=ticket][data-a='1']",600],["[data-do=plan]",1000],["wait",1700]],
 look:[["home"],["[data-do=sheet][data-a=set]",400],["[data-do=theme][data-a='1']",700],["[data-do=close]",900],["[data-do=tab][data-a=insights]",600],["[data-do=seg][data-a=shop].chip2",700],["[data-do=tab][data-a=budget]",900],["wait",1100],["[data-do=tab][data-a=wallets]",400],["wait",900],["dark"]]
},ORDER=["add","pay","goal","scan","atlas","concert","look"],runId=0,arm=0,auto=false,playing="",picks=all("[data-tour]"),toggle=$("#tourbtn");
function mark(k){playing=k;picks.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.tour===k)});if(k){var b=$('[data-tour="'+k+'"]');if(b){var p=b.parentNode;if(!p.classList.contains("belt")&&p.scrollWidth>p.clientWidth)p.scrollTo({left:b.offsetLeft-(p.clientWidth-b.offsetWidth)/2,behavior:"smooth"})}}toggle.classList.toggle("run",!!k)}
function stop(){clearTimeout(arm);runId++;finger.classList.remove("on","press");if(playing)mark("")}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function find(sel){return all(sel,host).filter(function(e){return !e.closest("[inert]")&&e.getClientRects().length})[0]}
async function tap(sel,me){
 var e=find(sel);if(!e)return;var box=e.closest(".view,.page,.sheet"),r=e.getBoundingClientRect(),b=box&&box.getBoundingClientRect();
 if(b&&(r.top<b.top+b.height*.08||r.bottom>b.top+b.height*.8)){box.scrollTo({top:box.scrollTop+r.top-b.top-b.height*.42,behavior:"smooth"});await wait(520);if(me!==runId)return}
 e=find(sel);if(!e)return;r=e.getBoundingClientRect();var h=host.getBoundingClientRect(),f=h.width/host.offsetWidth;finger.style.transform="translate("+((r.left+r.width/2-h.left)/f)+"px,"+((r.top+r.height/2-h.top)/f)+"px)";finger.classList.add("on");await wait(520);if(me!==runId)return;finger.classList.add("press");await wait(150);if(me!==runId)return;e=find(sel);if(e)e.click();finger.classList.remove("press")
}
async function play(list){var me=++runId;for(var i=0;i<list.length;i++){mark(list[i]);var s=TOUR[list[i]];for(var j=0;j<s.length;j++){if(me!==runId)return;var a=s[j];if(a[1]&&a[0]!=="wait")await wait(a[1]*.5);if(me!==runId)return;if(a[0]==="reset")A.reset();else if(a[0]==="home"){S.page="";S.sheet="";if(S.tab!=="home"){S.tab="home";render("tab")}else render()}else if(a[0]==="dark"){S.light=false;S.tab="home";render("tab")}else if(a[0]==="wait")await wait(a[1]);else await tap(a[0],me);await wait(330)}}if(me===runId)stop()}
var OPEN={add:function(){A.sheet("add")},pay:function(){toHome();if(!S.open)A.need()},goal:function(){toHome("[data-goals]")},scan:function(){S.sheet="";A.page("scan")},atlas:function(){S.sheet="";A.page("atlas")},concert:function(){S.sheet="";A.page("concerts")},look:function(){S.page="";A.sheet("set")}};
picks.forEach(function(b){b.addEventListener("click",function(){var k=b.dataset.tour,h=host.getBoundingClientRect();auto=false;if(h.top>innerHeight*.45||h.bottom<innerHeight*.5)host.scrollIntoView({behavior:still?"auto":"smooth",block:"center"});if(still){stop();OPEN[k]();return}if(k!=="add"&&!S.goals.some(function(g){return g.id==="g1"}))A.reset();if(k==="pay"&&S.bills.some(function(x){return x.paid})||k==="goal"&&S.goals.some(function(g){return g.id==="g1"&&g.s>=g.t}))A.reset();if(k==="pay"&&S.open)A.need();play([k])})});
toggle.addEventListener("click",function(){auto=false;if(playing)stop();else play(ORDER)});
["pointerdown","keydown","wheel"].forEach(function(n){host.addEventListener(n,function(e){if(e.isTrusted&&n!=="wheel"){auto=false;clearTimeout(arm);if(playing)stop()}},{passive:true})});
var debug=/[?&]debug\b/.test(location.search);auto=!still&&!debug;
render("tab");addEventListener("resize",function(){if(S.page==="atlas")atlas.start(false)});
if("IntersectionObserver"in window)new IntersectionObserver(function(e){var on=e[0].intersectionRatio>.55;if(on&&auto&&!playing){auto=false;arm=setTimeout(function(){if(!playing&&host.getBoundingClientRect().top<innerHeight)play(ORDER)},900)}else if(e[0].intersectionRatio<.08&&playing)stop()},{threshold:[0,.08,.56,.8]}).observe(host);
if(debug)window.walvioApp={S:function(){return S},A:A,play:play,stop:stop,TOUR:TOUR};
})();
