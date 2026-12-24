/* Seasonal look of the first screen. Picked by the visitor's own date; add ?tema=natal, baru, imlek, lebaran or mati to look at one. */
(function(){
 var root=document.documentElement,hero=document.querySelector(".hero");if(!hero)return;
 // [theme, first day, last day], checked from the top. Moon based dates follow the calendars published so far.
 var DAYS=[["natal","12-10","12-30"],["baru","12-31","12-31"],["baru","01-01","01-04"],
  ["imlek","2027-01-30","2027-02-07"],["lebaran","2027-02-08","2027-03-16"],
  ["imlek","2028-01-19","2028-01-27"],["lebaran","2028-01-28","2028-03-04"],
  ["lebaran","2029-01-16","2029-02-07"],["imlek","2029-02-08","2029-02-13"],["lebaran","2029-02-14","2029-02-21"],
  ["lebaran","2030-01-05","2030-01-28"],["imlek","2030-01-29","2030-02-03"],["lebaran","2030-02-04","2030-02-11"]];
 var LOOK={natal:"#6fc59a",baru:"#e2bd62",imlek:"#f0906f",lebaran:"#63c7ba"};
 function two(n){return(n<10?"0":"")+n}
 function pick(d){var y=d.getFullYear()+"-"+two(d.getMonth()+1)+"-"+two(d.getDate()),m=y.slice(5);for(var i=0;i<DAYS.length;i++){var r=DAYS[i],v=r[1].length>5?y:m;if(v>=r[1]&&v<=r[2])return r[0]}return ""}
 var asked=(location.search.match(/[?&]tema=(\w+)/)||[])[1],name=asked?(LOOK[asked]?asked:""):pick(new Date());
 window.walvioEvent={pick:pick,name:name};
 if(!name)return;
 var still=matchMedia("(prefers-reduced-motion:reduce)").matches;
 root.classList.add("event");root.style.setProperty("--blue",LOOK[name]);root.style.setProperty("--get",LOOK[name]);

 function f(n){return n.toFixed(1)}
 function sprig(x,y,a,n,l){var s='<g transform="translate('+x+" "+y+") rotate("+a+')" stroke="#3f9468" stroke-linecap="round" fill="none"><path d="M0 0H'+l+'" stroke-width="3"/>';for(var i=0;i<n;i++){var p=6+i*(l-10)/n,k=24-i*2.4;s+='<path d="M'+f(p)+" 0l"+f(k*.72)+" "+f(-k*.7)+"M"+f(p)+" 0l"+f(k*.72)+" "+f(k*.7)+'" stroke-width="3.4"/>'}return s+"</g>"}
 // Things that hang: a cord from (x, top) and the thing at its end.
 function hang(x,top,y,inner){return '<g class="hang" data-x="'+x+'" data-y="'+top+'"><path d="M'+x+" "+top+"V"+y+'" stroke="#e2b84f" stroke-width="1.6"/><g transform="translate('+x+" "+y+')">'+inner+"</g></g>"}
 function ball(r,c){return '<rect x="-2.500" y="-1" width="5" height="4" rx="1" fill="#e2b84f"/><circle cy="'+(r+2)+'" r="'+r+'" fill="'+c+'"/>'}
 function lantern(s){return '<g transform="scale('+s+') translate(0 21)"><ellipse rx="22" ry="17" fill="#d9553d"/><ellipse rx="11" ry="17" fill="none" stroke="#a93a27" stroke-width="1.800"/><path d="M0-17V17" stroke="#a93a27" stroke-width="1.800"/><rect x="-9" y="-21" width="18" height="5" rx="1.500" fill="#e6bd5a"/><rect x="-9" y="16" width="18" height="5" rx="1.500" fill="#e6bd5a"/><path d="M-4 21v13M0 21v17M4 21v13" stroke="#e6bd5a" stroke-width="2" stroke-linecap="round"/></g>'}
 function ketupat(s){var g="";for(var i=0;i<3;i++)for(var j=0;j<3;j++)g+='<rect x="'+(-16.5+i*11)+'" y="'+(-16.5+j*11)+'" width="11" height="11" fill="'+((i+j)%2?"#3f9e6c":"#a5cf62")+'"/>';return '<g transform="scale('+s+') translate(0 23)"><g transform="rotate(45)">'+g+'</g><path d="M0 23c-2 5-7 8-9 14M0 23c1 6-1 10 0 16M0 23c2 5 7 8 9 14" stroke="#a5cf62" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>'}
 function star(x,y,r){var p="";for(var i=0;i<10;i++){var q=i%2?r*.42:r;p+=(i?"L":"M")+f(x+q*Math.sin(i*Math.PI/5))+" "+f(y-q*Math.cos(i*Math.PI/5))}return '<path class="star" fill="#e2b84f" d="'+p+'Z"/>'}
 var ART={natal:'<g class="branch">'+sprig(172,2,158,7,104)+sprig(174,-2,122,6,82)+hang(92,30,46,ball(9,"#d0566c"))+hang(124,28,38,ball(6,"#e2b84f"))+hang(133,62,74,ball(8,"#d0566c"))+"</g>",baru:"",
  imlek:hang(72,-30,16,lantern(.72))+hang(128,-30,30,lantern(1.05)),
  lebaran:'<g class="moon"><path d="M34 14a20 20 0 1 0 16 33 17 17 0 0 1-16-33z" fill="#e2b84f"/></g>'+star(58,20,6)+star(74,48,3.5)+hang(106,-30,20,ketupat(.86))+hang(148,-30,44,ketupat(.7))};
 var HAT={natal:'<g transform="translate(588 128) rotate(24)"><path d="M-88 0C-70-92-18-128 58-120c34 4 52 34 60 72-22-22-40-26-54-20 14 22 20 44 22 68z" fill="#b8344c"/><rect x="-104" y="-14" width="208" height="46" rx="23" fill="#f1f4f8"/><circle cx="122" cy="-40" r="25" fill="#f1f4f8"/></g>',
  baru:(function(){var s="";for(var i=0;i<10;i++){var a=Math.PI*i/5;s+='<path d="M'+f(452+26*Math.cos(a))+" "+f(130+26*Math.sin(a))+"L"+f(452+72*Math.cos(a))+" "+f(130+72*Math.sin(a))+'" stroke="#e2bd62" stroke-width="15" stroke-linecap="round"/>'}return s})(),
  imlek:'<path d="M640 150V270" stroke="#e6bd5a" stroke-width="7"/><g transform="translate(640 262) scale(3)">'+lantern(1)+"</g>",
  lebaran:'<path d="M636 150V270" stroke="#e2b84f" stroke-width="7"/><g transform="translate(636 262) scale(2.800)">'+ketupat(1)+"</g>"};
 var logo=document.querySelector(".name img");
 if(logo){var w=document.createElement("span");w.className="mark";w.innerHTML='<svg viewBox="-10 -30 760 760" fill="none" aria-hidden="true"><path fill="#98a1ac" d="M51.2,171.4 L46.7,173.7 L41.9,176.7 L37.8,179.9 L34.2,183.4 L31.2,186.9 L27.9,191.6 L25.9,195.1 L23.6,200.3 L21.1,208.9 L20.3,214.1 L20.1,219.1 L20.3,224.1 L21.2,229.8 L22.3,234.2 L24.4,239.9 L148.4,519.9 L151.9,526.6 L156.9,533.3 L160.4,536.9 L163.9,539.9 L172.1,545.2 L176.1,547.1 L180.9,548.8 L189.9,550.7 L199.6,550.9 L207.9,549.7 L216.9,546.7 L223.6,543.2 L228.2,539.9 L231.7,536.9 L236.9,531.2 L242.2,523.1 L310.7,368.6 L256.9,247.2 L254.2,239.7 L196.1,370.7 L119.7,198.2 L117.4,193.7 L114.4,188.9 L109.9,183.4 L106.3,179.9 L102.2,176.7 L94.6,172.2 L89.8,170.2 L85.4,168.8 L77.1,167.3 L68.6,167.2 L60.2,168.4 Z"/><path fill="#fff" d="M608.1,113.1 L599.9,110.4 L591.6,109.2 L581.9,109.4 L572.9,111.3 L568.1,113.1 L564.1,114.9 L555.9,120.2 L552.4,123.2 L548.9,126.8 L543.9,133.6 L540.4,140.2 L443.2,368.6 L366.9,196.6 L362.4,188.9 L359.2,184.8 L355.7,181.2 L350.2,176.7 L345.4,173.7 L340.1,171.1 L333.4,168.8 L327.2,167.6 L320.1,167.1 L315.1,167.3 L309.3,168.2 L302.3,170.2 L297.6,172.2 L292.6,174.9 L286.7,179.2 L282.2,183.4 L277.7,188.9 L274.7,193.7 L272.1,199.1 L270.3,203.9 L269.2,208.3 L268.3,214.1 L268.1,219.1 L268.3,224.1 L269.2,229.8 L270.3,234.2 L272.4,239.9 L397.2,521.6 L401.7,529.2 L404.9,533.3 L408.4,536.9 L411.9,539.9 L416.6,543.2 L424.1,547.1 L428.9,548.8 L433.3,549.9 L439.1,550.8 L444.1,551.1 L452.8,550.3 L461.8,547.9 L470.3,543.9 L477.4,538.9 L483.9,532.4 L488.9,525.3 L492.1,519.1 L636.1,181.1 L637.8,176.2 L638.9,171.8 L639.8,166.1 L640.1,161.1 L639.8,156.1 L639.1,150.9 L637.8,145.9 L636.1,141.1 L632.2,133.6 L628.9,128.9 L625.9,125.4 L622.3,121.9 L618.2,118.7 L613.4,115.7 Z"/><g class="hat">'+HAT[name]+"</g></svg>";logo.parentNode.replaceChild(w,logo)}
 var box=document.createElement("div");box.className="season";box.setAttribute("aria-hidden","true");
 var pic='<svg viewBox="0 0 172 150" fill="none">'+ART[name]+"</svg>";
 box.innerHTML='<canvas></canvas><div class="side">'+pic+'</div><div class="side left">'+pic+"</div>";hero.insertBefore(box,hero.firstChild);
 // The end of the page gets the same air, and the big logo its own hat.
 var end=document.querySelector(".last"),big=document.getElementById("mark"),air=document.createElement("div");air.className="season end";air.setAttribute("aria-hidden","true");end.insertBefore(air,end.firstChild);
 var top=document.createElementNS("http://www.w3.org/2000/svg","svg");top.setAttribute("viewBox","0 0 660 660");top.setAttribute("class","crown");top.setAttribute("fill","none");top.innerHTML="<g>"+HAT[name]+"</g>";big.appendChild(top);
 if(name==="natal")[].slice.call(document.querySelectorAll(".get")).forEach(function(b){var s=document.createElement("i");s.className="drift";s.innerHTML='<svg viewBox="0 0 240 22" preserveAspectRatio="none"><path fill="#eef3f7" d="M6 20C4 13 12 9 22 11 30 3 46 4 54 9 66 2 84 3 94 8 108 1 128 2 138 8 150 2 168 3 178 9 190 4 206 5 214 11 226 9 236 13 234 20 206 14 190 21 168 17 150 14 136 20 114 17 92 14 74 21 54 17 36 14 20 16 6 20Z"/></svg>';b.appendChild(s);b.addEventListener("pointerdown",function(){b.classList.add("shake");setTimeout(function(){b.classList.remove("shake")},900)})});
 var hangs=[].slice.call(box.querySelectorAll(".hang,.branch")).map(function(e,i){var b=e.classList.contains("branch");return{e:e,x:b?172:+e.dataset.x,y:b?0:+e.dataset.y,a:still?0:(b?-9:(i%2?16:-20)),v:0,k:b?.02:.012+.003*(i%3),d:b?.93:.984,w:b?.12:1,t:i*1.7}});
 function place(h){h.e.setAttribute("transform","rotate("+h.a.toFixed(2)+" "+h.x+" "+h.y+")")}
 hangs.forEach(place);

 // Small things in the air.
 var c=box.querySelector("canvas"),g=c.getContext("2d",{willReadFrequently:true}),W=0,H=0,P=[],B=[],T=6.2832,rnd=function(a,b){return a+Math.random()*(b-a)};
 function size(){var r=c.parentNode.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)}
 function flake(top){return{x:rnd(0,W),y:top?-8:rnd(0,H),r:rnd(1,3.1),s:rnd(.25,.95),p:rnd(0,T),q:rnd(.006,.02)}}
 function petal(top){return{x:rnd(0,W),y:top?-10:rnd(0,H),r:rnd(3,5.5),s:rnd(.3,.75),p:rnd(0,T),q:rnd(.01,.026),c:Math.random()<.6?"#d9707c":"#e6bd5a"}}
 function glint(){return{x:rnd(0,W),y:rnd(64,H*.88),r:rnd(1.4,3.6),p:rnd(0,T),q:rnd(.012,.035)}}
 function fill(){var n=Math.round(Math.min(90,Math.max(26,W*H/(name==="lebaran"?15000:6800))));P=[];if(name==="baru")return;for(var i=0;i<n;i++)P.push(name==="natal"?flake():name==="imlek"&&i<n*.45?petal():name==="lebaran"?glint():null);P=P.filter(Boolean)}
 function burst(x,y,n,cols,power,round){for(var i=0;i<n;i++){var a=T*i/n+rnd(-.08,.08),v=power*rnd(.72,1.05);B.push({x:x,y:y,ox:x,oy:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,f:rnd(.011,.019),c:cols[i%cols.length],round:round})}}
 var FIRE=[["#e2bd62","#f3dfa4"],["#9bd0f8","#e8f3fc"],["#e07a8c","#f6c6cf"],["#6fc59a","#cdeedd"]],next=0,rockets=[];
 function rocket(x,y){rockets.push({x:x+rnd(-20,20),y:H*.8,ty:y,tx:x,l:0})}
 function quad(x,y,r,a){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.ellipse(0,0,r,r*.58,0,0,T);g.fill();g.restore()}
 function twinkle(x,y,r){g.beginPath();g.moveTo(x,y-r*2);g.quadraticCurveTo(x,y,x+r*2,y);g.quadraticCurveTo(x,y,x,y+r*2);g.quadraticCurveTo(x,y,x-r*2,y);g.quadraticCurveTo(x,y,x,y-r*2);g.fill()}
 var last=scrollY,wind=0,time=0;
 function paint(){
  g.clearRect(0,0,W,H);
  if(name==="natal"){g.fillStyle="#dfe6ec";P.forEach(function(p,i){p.p+=p.q;p.y+=p.s-wind*.12*p.r;p.x+=Math.sin(p.p)*.35+wind*.02;if(p.y>H+6)P[i]=flake(1);else if(p.y<-12)p.y=H;g.globalAlpha=.28+.2*p.r;g.beginPath();g.arc(p.x,p.y,p.r,0,T);g.fill()})}
  else if(name==="imlek")P.forEach(function(p,i){p.p+=p.q;p.y+=p.s-wind*.1;p.x+=Math.sin(p.p*1.3)*.7;if(p.y>H+8)P[i]=petal(1);else if(p.y<-14)p.y=H;g.globalAlpha=.62;g.fillStyle=p.c;quad(p.x,p.y,p.r*(.55+.45*Math.abs(Math.cos(p.p))),p.p)});
  else if(name==="lebaran"){g.fillStyle="#e2b84f";P.forEach(function(p){p.p+=p.q;var k=.5+.5*Math.sin(p.p);g.globalAlpha=.08+.7*k*k;twinkle(p.x,p.y,p.r*(.7+.5*k))})}
  rockets=rockets.filter(function(r){r.l=Math.min(1,r.l+.022);var e=1-Math.pow(1-r.l,2.2),y=r.y+(r.ty-r.y)*e,x=r.x+(r.tx-r.x)*e,b=Math.max(0,r.l-.09),eb=1-Math.pow(1-b,2.2);g.globalAlpha=.85*(1-r.l*.6);g.strokeStyle="#f3dfa4";g.lineWidth=2;g.lineCap="round";g.beginPath();g.moveTo(r.x+(r.tx-r.x)*eb,r.y+(r.ty-r.y)*eb);g.lineTo(x,y);g.stroke();if(r.l<1)return true;var s=FIRE[Math.floor(rnd(0,FIRE.length))];burst(x,y,Math.round(rnd(20,30)),[s[0]],rnd(3.1,4.4));burst(x,y,11,[s[1]],1.7);return false});
  g.lineCap="round";B=B.filter(function(p){p.vx*=.965;p.vy=p.vy*.965+.022;var ax=p.x-p.vx*3.4,ay=p.y-p.vy*3.4;p.x+=p.vx;p.y+=p.vy;p.l-=p.f;if(p.l<=0)return false;g.globalAlpha=Math.min(1,p.l*1.6);if(p.round){g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.round*(.5+.5*p.l),0,T);g.fill()}else{g.strokeStyle=p.c;g.lineWidth=2.4*p.l+.4;g.beginPath();g.moveTo(ax,ay);g.lineTo(p.x,p.y);g.stroke()}return true});
  g.globalAlpha=1;
  // The air thins out at the lower edge. Done in the picture: a mask on top of it made some phones show broken stripes.
  var z=g.createLinearGradient(0,H-190,0,H);z.addColorStop(0,"rgba(0,0,0,0)");z.addColorStop(1,"#000");g.globalCompositeOperation="destination-out";g.fillStyle=z;g.fillRect(0,H-190,W,190);g.globalCompositeOperation="source-over";
 }
 var on=false,seen=true,inHero=true,inEnd=false,past=0;
 // One canvas serves both ends of the page.
 function move(){seen=inHero||inEnd;var to=inEnd&&!inHero?air:box;if(c.parentNode!==to){to.insertBefore(c,to.firstChild);B=[];rockets=[];size();fill()}go()}
 function frame(now){
  if(!seen||document.hidden){on=false;return}
  requestAnimationFrame(frame);if(now-past<13)return;past=now;time++;
  var y=scrollY,push=Math.max(-26,Math.min(26,y-last));last=y;wind+=(push-wind)*.16;
  hangs.forEach(function(h){h.v+=(-h.a*h.k)+wind*.016*h.w*(h.x%2?1:-1)+Math.sin(time*.013+h.t)*.012*h.w;h.v*=h.d;h.a+=h.v;place(h)});
  if(name==="baru"&&time>=next){rocket(rnd(W*.12,W*.88),rnd(96,Math.max(120,Math.min(H*.34,250))));next=time+rnd(48,120)}
  paint();
 }
 function go(){if(!on&&!still&&seen&&!document.hidden){on=true;last=scrollY;requestAnimationFrame(frame)}}
 size();fill();
 if(still){if(name==="baru"){[[.2,130,2.9],[.8,112,3.6]].forEach(function(q,j){burst(W*q[0],q[1],22,FIRE[j],q[2])});for(var i=0;i<16;i++)paint()}else paint();return}
 // A tap answers with something of the season, and pushes what hangs nearby.
 [hero,end].forEach(function(area){area.addEventListener("pointerdown",function(e){var r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(name==="baru")rocket(x,y);else if(name==="natal")burst(x,y,14,["#eef3f7"],2.3,2.6);else if(name==="imlek")burst(x,y,16,["#e6bd5a","#d9553d"],2.9,2.8);else burst(x,y,14,["#e2b84f","#63c7ba"],2.5,2.3);
  hangs.forEach(function(h){var q=h.e.getBoundingClientRect(),dx=q.left+q.width/2-e.clientX,dy=q.top+q.height/2-e.clientY,d=Math.sqrt(dx*dx+dy*dy);if(d<170)h.v+=(dx<0?1:-1)*(1-d/170)*3.4*(h.w<1?.3:1)})})});
 addEventListener("resize",function(){var w=W;size();if(Math.abs(W-w)>40)fill()});
 document.addEventListener("visibilitychange",function(){if(!document.hidden)size();go()});addEventListener("pageshow",function(){size();go()});
 if("IntersectionObserver" in window){new IntersectionObserver(function(x){inHero=x[x.length-1].isIntersecting;move()}).observe(hero);new IntersectionObserver(function(x){inEnd=x[x.length-1].isIntersecting;move()}).observe(end);
  new IntersectionObserver(function(x,o){if(x[x.length-1].isIntersecting){big.classList.add("on");o.disconnect()}},{threshold:.9}).observe(end.querySelector("h2"))}else big.classList.add("on");
 go();
})();
