/* The receipt, the town and the wall of screens. Everything follows the scroll position and is still when nothing moves. */
(function(){
var still=matchMedia("(prefers-reduced-motion:reduce)").matches,$=function(s,p){return(p||document).querySelector(s)},all=function(s,p){return[].slice.call((p||document).querySelectorAll(s))};
function clamp(x){return x<0?0:x>1?1:x}function part(x,a,b){return clamp((x-a)/(b-a))}function soft(x){return x*x*(3-2*x)}
function back(x){return x===0||x===1?x:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)}
function rp(n){return"Rp"+Math.round(n).toLocaleString("id-ID")}

// The wall shows the pages of the example app, drawn by the same code.
var lean=$(".lean");
if(lean&&window.walvioMini){
 var cols=[[["insights"],["home",{light:1}],["scan",{scan:2}],["budget"]],[["home"],["concerts"],["wallets",{light:1}],["insights",{seg:"shop"}]],[["wallets"],["budget",{light:1}],["home",{open:1}],["concerts",{show:1}]],[["scan",{scan:2,light:1}],["home"],["insights",{light:1,seg:"ride"}],["wallets"]],[["budget"],["concerts",{show:2,light:1}],["home",{range:7}],["insights"]]];
 lean.innerHTML=cols.map(function(c){return"<div>"+c.map(function(m){return'<div class="mini'+(m[1]&&m[1].light?" light":"")+'"><div>'+walvioMini(m[0],m[1])+"</div></div>"}).join("")+"</div>"}).join("");
}
var land=$(".land2");if(land)land.innerHTML=window.walvioLand||"";
var fallen=$(".fallen"),spots=[],groups=[[0,1,2],[3],[4,5],[6]];
if(fallen&&window.walvioPin){
 groups.forEach(function(g,gi){var mx=0,my=0;g.forEach(function(i){mx+=walvioPlaces[i].x/g.length;my+=walvioPlaces[i].y/g.length});g.forEach(function(i){var e=document.createElement("div");e.innerHTML=walvioPin(walvioPlaces[i].k);fallen.appendChild(e);spots.push({e:e,x:walvioPlaces[i].x,y:walvioPlaces[i].y,mx:mx,my:my,many:g.length>1,at:spots.length})});
  if(g.length>1){var b=document.createElement("div");b.innerHTML='<b class="bubble">'+g.length+"</b>";fallen.appendChild(b);spots.push({e:b,x:mx,y:my,mx:mx,my:my,bubble:1})}});
}
var slipBox=$(".slip"),town=$(".town"),wall=$(".wall"),slip=$("#slip"),beam=$("#slip u"),lines=all("#slip [data-l]"),made=$("#made"),rows=all("#made>div"),tot=$("#madetotal"),ground=$(".ground"),leans=lean?[].slice.call(lean.children):[];
function progress(box,vh){var r=box.getBoundingClientRect();return{q:clamp(-r.top/(r.height-vh)),inn:clamp((vh-r.top)/vh),seen:r.top<vh*1.1&&r.bottom>-vh*.1,r:r}}
function town1(q,inn){
 var w=innerWidth,h=town.firstElementChild.clientHeight,g=ground.offsetWidth,a=(1-soft(part(q+inn*.12,.05,.5)))*58*Math.PI/180,s=1.62-.62*soft(part(q,.1,.86)),P=1300,narrow=w<700?.62:1,cy=h*.6;
 ground.style.transform="perspective("+P+"px) rotateX("+(a*180/Math.PI).toFixed(2)+"deg) scale("+s.toFixed(4)+")";
 var join=soft(part(q,.66,.84));
 spots.forEach(function(p){
  var t=p.many&&!p.bubble?join:0,x=(p.x+(p.mx-p.x)*t-50)/100*g*s*narrow,y=((p.y+(p.my-p.y)*t-50)/20*.17+.1)*h*s,z=y*Math.sin(a),f=P/(P-z),sx=w/2+x*f,sy=cy+y*Math.cos(a)*f,o=1,k=f;
  if(p.bubble){k=back(part(q,.8,.88));o=k>0?1:0}
  else{var d=part(q,.2+p.at*.045,.34+p.at*.045),fall=1-Math.pow(1-d,3);sy-=(1-fall)*h*.75;o=part(d,0,.12);k*=.6+.4*back(d);if(p.many)k*=1-part(q,.8,.85)}
  p.e.style.opacity=o;p.e.style.transform="translate("+sx.toFixed(1)+"px,"+sy.toFixed(1)+"px) scale("+k.toFixed(3)+")"
 })
}
function slip1(q,inn){
 var a=soft(part(q+inn*.2,.1,.38)),b=part(q,.24,.56),c=soft(part(q,.6,.76)),h=slip.offsetHeight;
 slip.style.transform="perspective(1200px) translateY("+((1-a)*62-c*5)+"%) rotateX("+((1-a)*52-c*14)+"deg) scale("+(1-c*.1)+")";slip.style.opacity=1-c*.8;
 beam.style.transform="translateY("+(b*h)+"px)";beam.style.opacity=b>0&&b<1?1:0;
 lines.forEach(function(l){l.style.setProperty("--h",clamp((b*h-l.offsetTop)/(h*.06)).toFixed(3))});
 made.style.opacity=part(q,.6,.68);made.style.transform="translateY("+((1-back(part(q,.6,.78)))*46)+"%)";made.style.visibility=q>.59?"visible":"hidden";
 rows.forEach(function(r,i){var k=soft(part(q,.66+i*.035,.75+i*.035));r.style.opacity=k;r.style.transform="translateY("+(1-k)*14+"px)"});
 tot.textContent=rp(126000*soft(part(q,.72,.86)))
}
function wall1(r,vh){var x=clamp((vh-r.top)/(vh+r.height));leans.forEach(function(c,i){c.style.transform="translateY("+((i%2?-1:1)*(x-.5)*46-(i%2?4:12)).toFixed(2)+"%)"})}
function draw(){
 var vh=innerHeight,p;
 if(slipBox){p=progress(slipBox,vh);if(p.seen&&!still)slip1(p.q,p.inn)}
 if(town){p=progress(town,vh);if(p.seen)still?town1(1,1):town1(p.q,p.inn)}
 if(wall&&lean){p=progress(wall,vh);if(p.seen)still?0:wall1(p.r,vh)}
}
var busy=false;function wake(){if(!busy){busy=true;requestAnimationFrame(function(){busy=false;draw()})}}
addEventListener("scroll",wake,{passive:true});addEventListener("resize",wake);addEventListener("load",wake);draw();
})();
