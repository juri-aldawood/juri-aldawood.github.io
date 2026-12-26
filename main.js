(function(){
var d=document,root=d.documentElement,js=root.classList.contains('js');
function $(s,c){return (c||d).querySelector(s)}function $$(s,c){return [].slice.call((c||d).querySelectorAll(s))}

/* language */
var F={overview:['توزيع الفرص المفتوحة حسب القطاع والمرحلة وشهر الإغلاق.','Open deals by sector, stage and closing month.'],sectors:['القيمة المفتوحة مقابل القيمة المرجّحة لكل قطاع.','Open value against weighted value for each sector.'],merchants:['كل تاجر بمرحلته وقيمته وخطوة المتابعة التالية.','Every merchant with its stage, value and next step.']},cur='overview';
var redo=function(){};
function lang(l){root.lang=l;setTimeout(function(){redo()},0);root.dir=l==='ar'?'rtl':'ltr';d.title=l==='ar'?'جوري آل داوود':'Juri Aldawood';
 $('#find').textContent=F[cur][l==='ar'?0:1];try{localStorage.setItem('lang',l)}catch(e){}lit()}
$$('[data-lang]').forEach(function(b){b.addEventListener('click',function(){var l=root.lang==='ar'?'en':'ar',a=$$('section').filter(function(s){return s.getBoundingClientRect().bottom>90})[0],o=a.getBoundingClientRect().top,h=a.offsetHeight;
 lang(l);window.scrollTo({top:a.offsetTop-o*a.offsetHeight/h,behavior:'instant'})})});

/* menu */
var bg=$('#burger');function menu(v){root.classList.toggle('open',v);bg.setAttribute('aria-expanded',v)}
bg.addEventListener('click',function(){menu(!root.classList.contains('open'))});$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('open')){menu(false);bg.focus()}});

/* vision text lights up with the scroll */
var words=[];$$('[data-lit]>span').forEach(function(s){var t=s.textContent.split(' ');s.textContent='';t.forEach(function(w,i){var x=d.createElement('i');x.textContent=w;s.appendChild(x);if(i<t.length-1)s.appendChild(d.createTextNode(' '))})});
function lit(){if(!js)return;var s=$('[data-lit]>span.'+root.lang),r=s.getBoundingClientRect(),H=innerHeight;if(r.top>H*1.2||r.bottom<-H)return;
 var w=s.children,p=(H*.88-r.top)/(r.height+H*.32)*w.length;for(var i=0;i<w.length;i++)w[i].style.opacity=Math.min(1,Math.max(.32,p-i))}

/* scroll */
var links=$$('#menu a'),secs=links.map(function(a){return $(a.getAttribute('href'))}),tick=0;
function frame(){tick=0;$('#nav').classList.toggle('on',scrollY>40);var c=-1;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.45)c=i});
 links.forEach(function(a,i){i===c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});lit();}
function ask(){if(!tick)tick=requestAnimationFrame(frame)}addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);

/* once in view */
function count(e){var n=+e.dataset.n,s=e.dataset.s||'',t0=performance.now();e.style.minWidth=e.offsetWidth+'px';(function f(t){var p=Math.min(1,(t-t0)/1100);p=1-Math.pow(1-p,3);e.textContent=Math.round(n*p)+s;if(p<1)requestAnimationFrame(f)})(t0)}
if(js&&'IntersectionObserver'in window){var en=new IntersectionObserver(function(l){l.forEach(function(x){if(!x.isIntersecting)return;en.unobserve(x.target);var e=x.target;e.classList.add('come');e.classList.remove('wait');setTimeout(function(){e.classList.remove('come');e.style.removeProperty('--d')},1700)})},{rootMargin:'0px 0px -10% 0px'});
 $$('section:not(.hero) h2,section:not(.hero) .lead:not([data-lit]),.story p,.lines4 li,.nums>div,.case>h3,.two>p,.stats>div,.view,.caps .grp').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)return;var k=e.matches('li,.stats>div,.caps .grp,.story p')?[].indexOf.call(e.parentNode.children,e)%4:0;e.style.setProperty('--d',k*.08+'s');e.classList.add('wait');en.observe(e)});
 var io=new IntersectionObserver(function(l){l.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);x.target.dataset.n?count(x.target):x.target.classList.add('seen')})},{threshold:.35});
 $$('.nums dd').forEach(function(e){io.observe(e)});}

/* dashboard */
var tabs=$$('.tabs button'),shot=$('#shot'),big=$('#big');
function pick(t){if(t.dataset.k===cur)return;cur=t.dataset.k;tabs.forEach(function(q){q.setAttribute('aria-selected',q===t);q.tabIndex=q===t?0:-1});
 shot.src='assets/'+cur+'.webp';shot.alt='Power BI dashboard, '+t.textContent+' page';$('#find').textContent=F[cur][root.lang==='ar'?0:1];
 if(js&&shot.animate)shot.animate({clipPath:['polygon(0 0,0 0,-18% 100%,-18% 100%)','polygon(0 0,118% 0,100% 100%,-18% 100%)']},{duration:650,easing:'cubic-bezier(.4,0,.2,1)'})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+3)%3];n.focus();pick(n)}})});
addEventListener('load',function(){['sectors','merchants'].forEach(function(k){new Image().src='assets/'+k+'.webp'})});
$('#screen').addEventListener('click',function(){var i=$('img',big);i.src=shot.src;i.alt=shot.alt;big.showModal()});$('button',big).addEventListener('click',function(){big.close()});

/* CV: a plain download on the live site; the preview viewer needs its own save call */
(function(){if(!window.claude||!window.claude.use)return;var a=$('[data-cv]'),dl=null,file=null;
window.claude.use('downloads').then(function(x){dl=x;if(x)return fetch(a.href).then(function(r){return r.blob()}).then(function(b){file=b})}).catch(function(){});
a.addEventListener('click',function(e){if(!dl||!file)return;e.preventDefault();dl.save({filename:'Juri_Aldawood_CV.pdf',data:file}).catch(function(){})})})();
$('#copy').addEventListener('click',function(){var c=this,x=$('#copyt'),o=x.innerHTML,m='jourialdawood7@gmail.com';if('done' in c.dataset)return;
 function ok(){c.dataset.done='';x.innerHTML='<span class="ar">تم نسخ البريد</span><span class="en">Email copied</span>';setTimeout(function(){x.innerHTML=o;delete c.dataset.done},1800)}
 try{navigator.clipboard.writeText(m).then(ok,function(){location.href='mailto:'+m})}catch(e){location.href='mailto:'+m}});

/* cover: the headline behaves like liquid under the pointer, then settles back into place */
(function(){if(!js)return;
var c=$('#water'),h1=$('#h1'),hero=$('#top'),gl=c.getContext('webgl2',{alpha:false,antialias:false});
var tc=d.createElement('canvas'),edge=0,logo,dead=false;
function text(r,q){var x=tc.getContext('2d'),el=$('.'+root.lang,h1),cs=getComputedStyle(h1);tc.width=c.width;tc.height=c.height;x.setTransform(q,0,0,q,0,0);x.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;x.fillStyle='#fff';x.textBaseline='alphabetic';var ar=root.lang==='ar';x.direction=ar?'rtl':'ltr';x.textAlign=ar?'right':'left';var asc=x.measureText('أA').fontBoundingBoxAscent,g=d.createRange();
 el.childNodes.forEach(function(n){if(n.nodeType!==3)return;var m,re=ar?/\S+/g:/\S/g;while(m=re.exec(n.data)){g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);var b=g.getBoundingClientRect();x.fillText(m[0],(ar?b.right:b.left)-r.left,b.top-r.top+asc)}});
 edge=1-(h1.getBoundingClientRect().bottom-r.top+4)/r.height;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,logo);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tc);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k[0],k[1])})}
if(!gl||!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')))return soft();
try{
var H='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform vec2 px;uniform float asp,dt;';
function prog(f){var p=gl.createProgram();[[gl.VERTEX_SHADER,'#version 300 es\nin vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,H+f]].forEach(function(k){var x=gl.createShader(k[0]);gl.shaderSource(x,k[1]);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)});gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);var U={};return{p:p,u:function(n){return n in U?U[n]:U[n]=gl.getUniformLocation(p,n)}}}
var N='vec4 L=texture(V,u-vec2(px.x,0.)),R=texture(V,u+vec2(px.x,0.)),B=texture(V,u-vec2(0.,px.y)),T=texture(V,u+vec2(0.,px.y));';
var P={
 splat:prog('uniform sampler2D V;uniform vec2 at,f;uniform float r;void main(){vec2 d=u-at;d.x*=asp;o=texture(V,u)+vec4(f*exp(-dot(d,d)/r),0.,0.);}'),
 curl:prog('uniform sampler2D V;void main(){'+N+'o=vec4((R.y-L.y-T.x+B.x)*.5,0.,0.,1.);}'),
 vort:prog('uniform sampler2D V,W;void main(){'+N+'float c=texture(V,u).x;vec2 f=.5*vec2(abs(T.x)-abs(B.x),abs(R.x)-abs(L.x));f/=length(f)+1e-4;f*=c*vec2(1.,-1.)*14.;o=vec4(clamp(texture(W,u).xy+f*dt,-8.,8.),0.,1.);}'),
 div:prog('uniform sampler2D V;void main(){'+N+'o=vec4(.5*(R.x-L.x+T.y-B.y),0.,0.,1.);}'),
 pres:prog('uniform sampler2D V,W;void main(){'+N+'o=vec4((L.x+R.x+B.x+T.x-texture(W,u).x)*.25,0.,0.,1.);}'),
 grad:prog('uniform sampler2D V,W;void main(){'+N+'o=vec4(texture(W,u).xy-vec2(R.x-L.x,T.x-B.x)*.5,0.,1.);}'),
 adv:prog('uniform sampler2D V;uniform float k;void main(){vec2 v=texture(V,u).xy;o=vec4(texture(V,u-v*dt/vec2(asp,1.)).xy*k,0.,1.);}'),
 map:prog('uniform sampler2D V,W;uniform float k;void main(){vec2 s=-texture(V,u).xy*dt/vec2(asp,1.);o=vec4((texture(W,u+s).xy+s)*k,0.,1.);}'),
 show:prog('uniform sampler2D V,W;uniform float t,edge;float h(vec2 p){p.y*=2.3;p+=.55*vec2(sin(p.y*1.1+t*.13),cos(p.x*.9-t*.11));return sin(p.x*1.3+p.y*2.1+t*.21)+.6*sin(p.y*3.7-p.x*1.9-t*.17+1.4*sin(p.x*1.2+t*.1))+.3*sin(p.y*7.3+p.x*3.1+t*.26+1.2*sin(p.y*2.+p.x));}void main(){vec2 d=texture(V,u).xy,q=u+d;vec2 p=vec2(q.x*asp,q.y)*2.;float e=.012,z=h(p);vec2 g=vec2(h(p+vec2(e,0.))-z,h(p+vec2(0.,e))-z)/e;float s=pow(max(0.,dot(normalize(vec3(-g*.2,1.)),normalize(vec3(-.35,.62,.55)))),14.);vec3 b=vec3(.043,.102,.231);float v=smoothstep(0.,.35,u.y);vec3 c=b+v*(vec3(-.016,-.034,-.06)*smoothstep(1.,-1.6,z)+vec3(.05,.12,.25)*s);float a=texture(W,q).a*smoothstep(edge-.05,edge,u.y);float m=smoothstep(.01,.12,length(d*vec2(asp,1.)));c=mix(c,mix(vec3(1.),vec3(.70,.85,1.),m*.6),a);o=vec4(c,1.);}')};
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
function buf(w,h){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(function(x){gl.texParameteri(gl.TEXTURE_2D,x[0],x[1])});var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clear(gl.COLOR_BUFFER_BIT);return{t:t,f:f,w:w,h:h}}
function pair(w,h){return[buf(w,h),buf(w,h)]}
var vel,pre,dis,cu,dv,asp=1,DT=1/60,last=-1e5,id=0,vis=true,pt=null,calm=true;
function pass(q,out,V,W,set){gl.useProgram(q.p);gl.bindFramebuffer(gl.FRAMEBUFFER,out?out.f:null);gl.viewport(0,0,out?out.w:c.width,out?out.h:c.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,V.t);gl.uniform1i(q.u('V'),0);if(W){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,W.t||W);gl.uniform1i(q.u('W'),1)}
 gl.uniform2f(q.u('px'),1/V.w,1/V.h);gl.uniform1f(q.u('asp'),asp);gl.uniform1f(q.u('dt'),DT);if(set)set(q);gl.drawArrays(gl.TRIANGLES,0,3)}
function size(){var r=hero.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,r.width>1700?1.5:2);if(!r.width)return;c.width=Math.round(r.width*q);c.height=Math.round(r.height*q);asp=r.width/r.height;text(r,q);
 [].concat(vel||[],pre||[],dis||[],cu||[],dv||[]).forEach(function(b){gl.deleteTexture(b.t);gl.deleteFramebuffer(b.f)});gl.activeTexture(gl.TEXTURE0);
 var small=innerWidth<900,s=small?128:144,w=Math.round(s*Math.max(asp,.5)),e=small?320:432;vel=pair(w,s);pre=pair(w,s);cu=buf(w,s);dv=buf(w,s);dis=pair(Math.round(e*Math.max(asp,.5)),e);draw()}
function draw(){pass(P.show,null,dis[0],logo,function(q){gl.uniform1f(q.u('t'),performance.now()/1000+20);gl.uniform1f(q.u('edge'),edge)})}
function push(x,y,fx,fy){var z=Math.min(1,asp*.8);fx*=z;fy*=z;var m=Math.min(1,2.1/(Math.hypot(fx,fy)||1));pass(P.splat,vel[1],vel[0],null,function(q){gl.uniform2f(q.u('at'),x,y);gl.uniform2f(q.u('f'),fx*m,fy*m);gl.uniform1f(q.u('r'),.0024)});vel.reverse()}
var pf=0,nf=0,sf=0;
function step(t){id=0;if(dead)return;var fd=t-pf;pf=t;if(fd>0&&fd<300){nf++;sf+=fd;if(nf===50){if(sf/nf>38)return soft();nf=sf=0}}var idle=(t-last)/1000;if(idle<5){calm=false;
 pass(P.curl,cu,vel[0]);pass(P.vort,vel[1],cu,vel[0]);vel.reverse();pass(P.div,dv,vel[0]);for(var i=0;i<14;i++){pass(P.pres,pre[1],pre[0],dv);pre.reverse()}pass(P.grad,vel[1],pre[0],vel[0]);vel.reverse();
 pass(P.adv,vel[1],vel[0],null,function(q){gl.uniform1f(q.u('k'),idle>.5?.955:.985)});vel.reverse();
 pass(P.map,dis[1],vel[0],dis[0],function(q){gl.uniform1f(q.u('k'),idle>.7?.955:.988)});dis.reverse()}
 else if(!calm){calm=true;[vel,pre,dis].forEach(function(b){b.forEach(function(z){gl.bindFramebuffer(gl.FRAMEBUFFER,z.f);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)})})}
 draw();if(vis&&!d.hidden)id=requestAnimationFrame(step)}
function wake(){last=performance.now();if(!id)id=requestAnimationFrame(step)}
function move(cx,cy,ts){var r=hero.getBoundingClientRect(),x=(cx-r.left)/r.width,y=1-(cy-r.top)/r.height;if(pt&&ts-pt[2]<140){var g=Math.max(8,ts-pt[2])/1000,dx=(x-pt[0])*asp,dy=y-pt[1],n=Math.min(8,Math.ceil(Math.hypot(dx,dy)/.03));for(var i=1;i<=n;i++)push(pt[0]+(x-pt[0])*i/n,pt[1]+dy*i/n,dx/g*.4,dy/g*.4);if(n)wake()}pt=[x,y,ts]}
function start(){logo=gl.createTexture();redo=size;size();root.classList.add('wet');
 hero.addEventListener('pointermove',function(e){if(e.pointerType!=='touch')move(e.clientX,e.clientY,e.timeStamp)},{passive:true});
 hero.addEventListener('touchmove',function(e){var t=e.touches[0];move(t.clientX,t.clientY,e.timeStamp)},{passive:true});
 var w=0;new ResizeObserver(function(){cancelAnimationFrame(w);w=requestAnimationFrame(size)}).observe(hero);
 new IntersectionObserver(function(l){vis=l[0].isIntersecting;if(vis&&!id)id=requestAnimationFrame(step)}).observe(hero);
 setTimeout(function(){var n=0;(function f(){if(n>=26)return;var a=n++/26;push(-.02+1.04*a,.9+.03*Math.sin(a*7),-.3,.1*Math.cos(a*7));wake();requestAnimationFrame(f)})()},1100);id=requestAnimationFrame(step);d.addEventListener('visibilitychange',function(){if(!d.hidden&&vis&&!id)id=requestAnimationFrame(step)})}
c.addEventListener('webglcontextlost',function(){if(!dead)soft()});
var began=false;function open1(){if(began||dead)return;began=true;try{start();var o=new Uint8Array(4);gl.bindFramebuffer(gl.FRAMEBUFFER,null);draw();gl.readPixels(c.width>>1,c.height>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,o);if(gl.isContextLost()||o[0]+o[1]+o[2]===0)soft()}catch(e){soft()}}
setTimeout(open1,2500);d.fonts.load(getComputedStyle(h1).font,h1.textContent).then(open1,open1)}catch(e){soft()}

/* the same water as ready-made pictures: the browser only fades them, so it is smooth on any device */
function soft(){if(dead)return;dead=true;root.classList.remove('wet');redo=function(){};
var b=d.createElement('div'),n=0,i,m;b.className='sea';b.setAttribute('aria-hidden','true');
for(i=0;i<28;i++){m=new Image();m.decoding='sync';m.alt='';m.className=i%2?'o':'e';m.style.animationDelay=(i-1)*1.5-42+'s';m.onload=m.onerror=function(){if(++n===28)b.classList.add('on')};m.src='assets/sea/w'+(i+1)+'.jpg';b.appendChild(m)}
c.replaceWith(b);
/* the words float: each one is moved by the browser, not redrawn */
var ws=[];$$('.ar,.en',h1).forEach(function(l){[].slice.call(l.childNodes).forEach(function(t){if(t.nodeType!==3)return;var f=d.createDocumentFragment();t.data.split(/(\s+)/).forEach(function(k){if(!k)return;if(/^\s+$/.test(k)){f.appendChild(d.createTextNode(k));return}var e=d.createElement('span');e.className='wd';e.textContent=k;e.style.animationDelay=.9+ws.length%8*.11+'s';f.appendChild(e);ws.push(e)});l.replaceChild(f,t)})});
var pt=null,busy=false,tm=0;
function move(X,Y,ts){if(!pt||ts-pt[2]>140){pt=[X,Y,ts];return}if(busy)return;busy=true;var vx=X-pt[0],vy=Y-pt[1],k=Math.min(1,30/(Math.hypot(vx,vy)||1));pt=[X,Y,ts];vx*=k;vy*=k;
 requestAnimationFrame(function(){busy=false;var a=ws.map(function(e){return e.offsetParent?e.getBoundingClientRect():null}),R=innerWidth<900?110:210;ws.forEach(function(e,i){var r=a[i];if(!r)return;var g=Math.hypot(Math.max(0,Math.abs(X-(r.left+r.right)/2)-r.width/2),Math.max(0,Math.abs(Y-(r.top+r.bottom)/2)-r.height/2)),f=Math.max(0,1-g/R);f*=f;if(f<.02)return;e.style.transform='translate3d('+(vx*f*.5).toFixed(1)+'px,'+(vy*f*.5).toFixed(1)+'px,0) skew('+(-vx*f*.24).toFixed(1)+'deg,'+(vy*f*.08).toFixed(1)+'deg)'});
 clearTimeout(tm);tm=setTimeout(function(){ws.forEach(function(e){e.style.transform=''})},130)})}
hero.addEventListener('pointermove',function(e){if(e.pointerType!=='touch')move(e.clientX,e.clientY,e.timeStamp)},{passive:true});
hero.addEventListener('touchmove',function(e){var t=e.touches[0];move(t.clientX,t.clientY,e.timeStamp)},{passive:true})}
})();

$$('[data-y]').forEach(function(e){e.textContent=Math.max(2026,new Date().getFullYear())});
lang(root.lang==='en'?'en':'ar');frame();
})();
