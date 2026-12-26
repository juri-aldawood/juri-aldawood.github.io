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
function text(r,q,flat){var x=tc.getContext('2d'),el=$('.'+root.lang,h1),cs=getComputedStyle(h1);tc.width=c.width;tc.height=c.height;x.setTransform(q,0,0,q,0,0);x.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;x.fillStyle='#fff';x.textBaseline='alphabetic';var ar=root.lang==='ar';x.direction=ar?'rtl':'ltr';x.textAlign=ar?'right':'left';var asc=x.measureText('أA').fontBoundingBoxAscent,g=d.createRange();
 el.childNodes.forEach(function(n){if(n.nodeType!==3)return;var m,re=ar?/\S+/g:/\S/g;while(m=re.exec(n.data)){g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);var b=g.getBoundingClientRect();x.fillText(m[0],(ar?b.right:b.left)-r.left,b.top-r.top+asc)}});
 edge=1-(h1.getBoundingClientRect().bottom-r.top+4)/r.height;if(flat)return;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,logo);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tc);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k[0],k[1])})}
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
function step(t){id=0;if(dead)return;var idle=(t-last)/1000;if(idle<5){calm=false;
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

/* same water without WebGL, for browsers that switch it off (Safari Lockdown Mode, old phones) */
function soft(){if(dead)return;dead=true;
var n=c.cloneNode(),b=d.createElement('canvas');b.className='sea';b.setAttribute('aria-hidden','true');c.replaceWith(b,n);c=n;
var x=c.getContext('2d'),y=b.getContext('2d');if(!x||!y){b.remove();c.remove();root.classList.remove('wet');return}
var tint=d.createElement('canvas'),ka=d.createElement('canvas'),kb=d.createElement('canvas'),S,N,M,W,H,q=1,vx,vy,dx,dy,tx,ty,has,z,img,row,kt,k0,live=false,box,last=-1e5,pt=null,vis=true,id=0,prev=0,GAP=.7,R=.0024,lv=0,PX=3,T0=0,slow=0,seen=0;
function h(p,o,t){o*=2.3;var a=p+.55*Math.sin(o*1.1+t*.13),e=o+.55*Math.cos(p*.9-t*.11);return Math.sin(a*1.3+e*2.1+t*.21)+.6*Math.sin(e*3.7-a*1.9-t*.17+1.4*Math.sin(a*1.2+t*.1))+.3*Math.sin(e*7.3+a*3.1+t*.26+1.2*Math.sin(e*2+a))}
/* the sea is drawn small, a few rows per frame, as key pictures that fade into each other */
function rows(k,to){var w=b.width,g=b.height,u=2/g,i,j,o=img.data;for(j=row;j<to&&j<g;j++){var Y=2-(j+.5)*u,f=Math.min(1,Y/2/.35),v=f*f*(3-2*f),m=j*w*4,a=h(-.5*u,Y,kt),e;for(i=0;i<w;i++){var X=(i+.5)*u;e=h(X,Y,kt);var A=-(e-a)/u*.2,B=-(h(X,Y+.012,kt)-e)/.012*.2,D=(A*-.3890+B*.6891+.6113)/Math.sqrt(A*A+B*B+1),s=D>.5?Math.pow(D,14):0,l=Math.min(1,Math.max(0,(1-e)/2.6));l=l*l*(3-2*l);o[m++]=255*(.043+v*(-.016*l+.05*s));o[m++]=255*(.102+v*(-.034*l+.12*s));o[m++]=255*(.231+v*(-.06*l+.25*s));o[m++]=255;a=e}}row=j;if(j>=g)k.getContext('2d').putImageData(img,0,0)}
function size(){var r=hero.getBoundingClientRect();if(!r.width)return;q=Math.min(devicePixelRatio||1,r.width>1700?1.25:2);var small=innerWidth<900;
 S=Math.round((small?[9,12,15]:[12,16,20])[lv]*q);PX=3;GAP=[.7,1.4,2][lv];W=c.width=Math.round(r.width*q);H=c.height=Math.round(r.height*q);N=Math.ceil(W/S)+1;M=Math.ceil(H/S)+1;
 vx=new Float32Array(N*M);vy=new Float32Array(N*M);dx=new Float32Array(N*M);dy=new Float32Array(N*M);tx=new Float32Array(N*M);ty=new Float32Array(N*M);
 text(r,q,true);tint.width=W;tint.height=H;var t=tint.getContext('2d');t.drawImage(tc,0,0);t.globalCompositeOperation='source-in';t.fillStyle='#b3d9ff';t.fillRect(0,0,W,H);
 z=h1.getBoundingClientRect();z={t:(z.top-r.top)*q-20,b:(z.bottom-r.top)*q+20};
 T0=Math.max(0,Math.floor((z.t-40*q)/S)*S);var hh=Math.min(H,Math.ceil((z.b+40*q)/S)*S)-T0;c.height=hh;c.style.top=T0/q+'px';c.style.bottom='auto';c.style.height=hh/q+'px';
 var w=(N-1)*PX,g=(M-1)*PX;[b,ka,kb].forEach(function(e){e.width=w;e.height=g});b.style.width=(N-1)*S/q+'px';b.style.height=(M-1)*S/q+'px';img=y.createImageData(w,g);
 k0=performance.now()/1000;kt=k0+20;row=0;rows(ka,1e9);kt+=GAP;row=0;rows(kb,1e9);kt+=GAP;row=0;live=false;box=null;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,hh);x.drawImage(tc,0,-T0);y.drawImage(ka,0,0);old=null}
function push(X,Y,fx,fy){var o=Math.min(1,W/H*.8);fx*=o;fy*=o;o=Math.min(1,2.1/(Math.hypot(fx,fy)||1));fx*=o*H;fy*=o*H;X*=W;Y*=H;var s=Math.sqrt(R)*H,r=s*2.6,i,j,i0=Math.max(1,Math.floor((X-r)/S)),i1=Math.min(N-2,Math.ceil((X+r)/S)),j0=Math.max(1,Math.floor((Y-r)/S)),j1=Math.min(M-2,Math.ceil((Y+r)/S));
 for(j=j0;j<=j1;j++)for(i=i0;i<=i1;i++){var a=(i*S-X)/s,e=(j*S-Y)/s,g=Math.exp(-a*a-e*e),k=i+j*N;/* a jet with its two eddies: no pressure solve needed */
  vx[k]+=g*(fx*(1-2*e*e)+fy*2*a*e)*.5;vy[k]+=g*(fy*(1-2*a*a)+fx*2*a*e)*.5}
 box=box?[Math.min(box[0],i0),Math.min(box[1],j0),Math.max(box[2],i1),Math.max(box[3],j1)]:[i0,j0,i1,j1];live=true}
function flow(dt,kv,kd){var a0=Math.max(1,box[0]-2),b0=Math.max(1,box[1]-2),a1=Math.min(N-2,box[2]+2),b1=Math.min(M-2,box[3]+2),nb=null,i,j,k,m=[0,0];
 function at(F,G,X,Y){X=X<0?0:X>N-1.001?N-1.001:X;Y=Y<0?0:Y>M-1.001?M-1.001:Y;var i=X|0,j=Y|0,f=X-i,g=Y-j,k=i+j*N,p=(1-f)*(1-g),o=f*(1-g),l=(1-f)*g,e=f*g;m[0]=F[k]*p+F[k+1]*o+F[k+N]*l+F[k+N+1]*e;m[1]=G[k]*p+G[k+1]*o+G[k+N]*l+G[k+N+1]*e}
 for(j=b0;j<=b1;j++)for(i=a0;i<=a1;i++){k=i+j*N;var u=vx[k]*dt/S,v=vy[k]*dt/S;if(u||v){at(vx,vy,i-u,j-v);tx[k]=m[0]*kv;ty[k]=m[1]*kv}else tx[k]=ty[k]=0}
 for(j=b0;j<=b1;j++)for(i=a0;i<=a1;i++){k=i+j*N;vx[k]=tx[k];vy[k]=ty[k]}
 for(j=b0;j<=b1;j++)for(i=a0;i<=a1;i++){k=i+j*N;var s=-vx[k]*dt,o=-vy[k]*dt;at(dx,dy,i+s/S,j+o/S);tx[k]=(m[0]+s)*kd;ty[k]=(m[1]+o)*kd}
 for(j=b0;j<=b1;j++)for(i=a0;i<=a1;i++){k=i+j*N;if(i>a0&&i<a1&&j>b0&&j<b1){tx[k]+=((tx[k-1]+tx[k+1]+tx[k-N]+tx[k+N])*.25-tx[k])*.35;ty[k]+=((ty[k-1]+ty[k+1]+ty[k-N]+ty[k+N])*.25-ty[k])*.35}var e=Math.abs(tx[k])+Math.abs(ty[k]);if(e<.25&&Math.abs(vx[k])+Math.abs(vy[k])<S*.3){dx[k]=dy[k]=vx[k]=vy[k]=0;continue}dx[k]=tx[k];dy[k]=ty[k];if(!nb)nb=[i,j,i,j];else{if(i<nb[0])nb[0]=i;if(i>nb[2])nb[2]=i;nb[3]=j}}
 box=nb;if(!nb)live=false}
function warp(X,src,F,G,sc,cell,w,g,al){var i,j,off=F?T0:0;for(j=Math.max(0,G[1]-1);j<=Math.min(M-2,G[3]);j++)for(i=Math.max(0,G[0]-1);i<=Math.min(N-2,G[2]);i++){var k=i+j*N,p=dx[k],o=dx[k+1],l=dx[k+N],e=dx[k+N+1],P=dy[k],O=dy[k+1],L=dy[k+N],E=dy[k+N+1];if(!(p||o||l||e||P||O||L||E))continue;
  var ox=i*cell,oy=j*cell,cx=(p+o+l+e)/4*sc,cy=(P+O+L+E)/4*sc,a=1+(o+e-p-l)/2*sc/cell,cc=(l+e-p-o)/2*sc/cell,bb=(O+E-P-L)/2*sc/cell,dd=1+(L+E-P-O)/2*sc/cell,D=a*dd-bb*cc;if(D<.15){a=dd=1;bb=cc=0;D=1}
  var mx=ox+cell/2,my=oy+cell/2;if(F&&(my+cy<z.t-cell||my+cy>z.b+cell)&&(oy+cell<z.t||oy>z.b))continue;
  X.save();X.beginPath();X.rect(ox,oy-off,cell,cell);X.clip();if(F)X.clearRect(ox,oy-off,cell,cell);
  var ia=dd/D,ib=-bb/D,ic=-cc/D,id=a/D,sx=mx+cx,sy=my+cy;X.setTransform(ia,ib,ic,id,mx-ia*sx-ic*sy,my-off-ib*sx-id*sy);
  var rr=cell*1.6+2,x0=Math.max(0,sx-rr),y0=Math.max(0,sy-rr),x1=Math.min(w,sx+rr),y1=Math.min(g,sy+rr);if(x1-x0>1&&y1-y0>1){X.drawImage(src,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);if(F){var t=(Math.hypot(cx,cy)/H-.01)/.11;t=t<0?0:t>1?1:t;t=t*t*(3-2*t)*.6;if(t>.02){X.globalAlpha=t;X.drawImage(tint,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0)}}else if(al>.01){X.globalAlpha=al;X.drawImage(kb,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0)}}
  X.restore()}}
var old=null;
function step(t){id=0;var now=t/1000,raw=now-prev,dt=Math.min(.07,Math.max(.008,raw)),f=(now-k0)/GAP;prev=now;if(raw<.3&&lv<2){seen++;if(raw>.027)slow++;if(seen>=30){if(slow>14&&!live){lv++;size();f=0}if(!live||seen>90)seen=slow=0}}
 if(row<b.height)rows(img.next||(img.next=d.createElement('canvas'),img.next.width=b.width,img.next.height=b.height,img.next),row+Math.max(2,Math.ceil(b.height/(GAP/dt)*1.3)));
 if(f>=1){if(row>=b.height){var a=ka;ka=kb;kb=img.next;var im=img;im.next=a;k0=now;f=0;kt+=GAP;row=0}else f=1}
 y.globalAlpha=1;y.drawImage(ka,0,0);y.globalAlpha=f;y.drawImage(kb,0,0);y.globalAlpha=1;
 if(live){var idle=now-last;flow(dt,Math.pow(idle>.5?.955:.985,dt*60),Math.pow(idle>.7?.955:.988,dt*60))}
 if(old){var X0=Math.max(0,old[0]-1)*S,Y0=Math.max(0,old[1]-1)*S,w=(old[2]+2)*S-X0,g=(old[3]+2)*S-Y0;w=Math.min(w,W-X0);g=Math.min(g,H-Y0);g=Math.min(g,T0+c.height-Y0);if(Y0<T0){g-=T0-Y0;Y0=T0}if(w>0&&g>0){x.clearRect(X0,Y0-T0,w,g);x.drawImage(tc,X0,Y0,w,g,X0,Y0-T0,w,g)}}
 if(live&&box){warp(y,ka,0,box,PX/S,PX,b.width,b.height,f);warp(x,tc,1,box,1,S,W,H)}old=live?box:null;
 if(vis&&!d.hidden)id=requestAnimationFrame(step)}
function go(){if(!id&&vis&&!d.hidden)id=requestAnimationFrame(step)}
function move(X,Y,ts){var r=hero.getBoundingClientRect();X=(X-r.left)/r.width;Y=(Y-r.top)/r.height;if(pt&&ts-pt[2]<140){var A=r.width/r.height,g=Math.max(8,ts-pt[2])/1000,u=(X-pt[0])*A,v=Y-pt[1],n=Math.min(5,Math.ceil(Math.hypot(u,v)/.045));for(var i=1;i<=n;i++)push(pt[0]+(X-pt[0])*i/n,pt[1]+v*i/n,u/g*.4,v/g*.4);if(n){last=performance.now()/1000;go()}}pt=[X,Y,ts]}
function begin(){var i,t,a=0,m=99;for(var k=0;k<3;k++){t=performance.now();for(i=0;i<9000;i++)a+=h(i*.01,k,1);m=Math.min(m,performance.now()-t)}lv=m>5?2:m>2.5?1:0;redo=size;size();root.classList.add('wet');
 hero.addEventListener('pointermove',function(e){if(e.pointerType!=='touch')move(e.clientX,e.clientY,e.timeStamp)},{passive:true});
 hero.addEventListener('touchmove',function(e){var t=e.touches[0];move(t.clientX,t.clientY,e.timeStamp)},{passive:true});
 var w=0,pw=innerWidth,ph=0;if(window.ResizeObserver)new ResizeObserver(function(){cancelAnimationFrame(w);w=requestAnimationFrame(function(){var r=hero.getBoundingClientRect();if(Math.abs(r.width*q-W)>1||Math.abs(r.height*q-H)>1)size()})}).observe(hero);
 new IntersectionObserver(function(l){vis=l[0].isIntersecting;go()}).observe(hero);d.addEventListener('visibilitychange',go);
 setTimeout(function(){var n=0;(function f(){if(n>=26)return;var a=n++/26;push(-.02+1.04*a,.1-.03*Math.sin(a*7),-.3,-.1*Math.cos(a*7));last=performance.now()/1000;go();requestAnimationFrame(f)})()},1100);go()}
var done=0;function once(){if(!done++)begin()}setTimeout(once,1200);
try{d.fonts.load(getComputedStyle(h1).font,h1.textContent).then(once,once)}catch(e){once()}}
})();

$$('[data-y]').forEach(function(e){e.textContent=Math.max(2026,new Date().getFullYear())});
lang(root.lang==='en'?'en':'ar');frame();
})();
