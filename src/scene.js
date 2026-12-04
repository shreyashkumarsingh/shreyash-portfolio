// The 3D particle universe. Falls back to a gradient-only background if WebGL is unavailable.
import * as THREE from 'three';
import { buildShapes, rand } from './shapes.js';
import { profile } from './content.js';
import { SIDE } from './pages.js';

const COLORS = [
  ['#35e0ff', '#ff4fd8'], // 0: reactor
  ['#4da3ff', '#ffd166'], // 1: isro
  ['#19d3a2', '#ffb020'], // 2: nic
  ['#8b5cff', '#ff6ec7'], // 3: focusflow
  ['#00d4ff', '#c6ff4a'], // 4: supportdesk
  ['#ff5f6d', '#ffd86b'], // 5: nexthire
  ['#6a5cff', '#4ff0ff'], // 6: skills
  ['#ff4fd8', '#ffd166'], // 7: contact
  ['#8a2be2', '#ff9f1c'], // 8: vortex
  ['#00f5d4', '#4361ee'], // 9: cyberCode
  ['#f72585', '#4cc9f0'], // 10: trefoil
  ['#38f9d7', '#43e97b'], // 11: >_ ONLINE
  ['#35e0ff', '#9b5de5'], // 12: cyber AI iris
  ['#00bbf9', '#fee440'], // 13: quantum double helix
  ['#ff4fd8', '#35e0ff'], // 14: ENTER THE GRID
  ['#72efdd', '#ff6ec7']  // 15: <BUILD/>
];

const vertexShader = `
attribute vec4 a,b; attribute vec3 r;
uniform float t,m,sa,sb,sc,px,storm,burst,glow,fade; uniform vec2 mouse; uniform vec3 off,a1,a2,b1,b2;
varying vec3 vC; varying float vA;
mat2 rot(float x){return mat2(cos(x),-sin(x),sin(x),cos(x));}
vec3 live(vec4 q,float s){vec3 p=q.xyz;
 if(s<.5){
  if(q.w>.85){p.xz=rot(t*.9)*p.xz;p.xy=rot(t*.5)*p.xy;p*=1.+sin(t*3.5)*.08;}
  else if(q.w<.30){p.xy=rot(t*.85)*p.xy;p.yz=rot(.55)*p.yz;}
  else if(q.w<.60){p.yz=rot(-t*.65)*p.yz;p.xz=rot(.8)*p.xz;}
  else{p.xz=rot(t*.45)*p.xz;p.xy=rot(-.4)*p.xy;}
 }
 else if(s<1.5){
  vec3 ec=vec3(-.3,-.7,0.);
  if(q.w<.32){vec3 d=p-ec;d.xz=rot(t*.16)*d.xz;p=ec+d;}
  else if(q.w<.52){vec3 d=p-ec;d*=1.+sin(t*4.5+d.x*4.+d.z*4.)*.038;d.xz=rot(t*.12)*d.xz;p=ec+d;}
  else if(q.w<.72){vec3 d=p-ec;d.xz=rot(t*.52)*d.xz;p=ec+d;}
  else if(q.w<.86){
   vec3 sat=vec3(1.85,2.05,.35),gnd=vec3(-.05,.75,.25),ax=normalize(gnd-sat);
   float L=length(gnd-sat),u0=clamp(dot(p-sat,ax)/L,.08,.98);
   vec3 perp=(p-sat)-ax*(u0*L);
   float u1=.08+mod(u0-.08+t*.55,.90);
   p=mix(sat,gnd,u1)+perp*((.08+u1*.58)/(.08+u0*.58));
  }else{p.y+=sin(t*1.4)*.08;}
  p.xz=rot(sin(t*.25)*.14)*p.xz;
 }
 else if(s<2.5){
  if(q.w<.35)p.y+=sin(t*1.8+p.x*1.2)*.015;
  else if(q.w<.52)p.y+=sin(t*3.+p.x)*.04;
  else{
   float ti=clamp(floor((q.w-.54)/.12),0.,3.),cx0=-3.75+ti*2.5,cy0=1.05*sin(cx0*.62)-.45;
   float cx=mod(cx0+t*1.15+5.,10.)-5.,cy=1.05*sin(cx*.62)-.45;
   vec3 loc=p-vec3(cx0,cy0,0.);
   loc.xy=rot(-atan(1.05*.62*cos(cx*.62)))*loc.xy;
   loc*=smoothstep(5.,4.25,abs(cx));
   p=vec3(cx,cy,0.)+loc;
  }
  p.xz=rot(sin(t*.35)*.22)*p.xz;
 }
 else if(s<3.5){
  if(q.w>.94){
   float u0=clamp((p.x+1.20)/2.25,0.,1.),u1=fract(u0+t*.65);
   float baseY=.15*(1.-u0)+.10*u0,arc=clamp((p.y-baseY)/max(.12,sin(u0*3.14159)*.85),-1.2,1.4);
   p.x=-1.20+u1*2.25;
   p.y=.15*(1.-u1)+.10*u1+arc*sin(u1*3.14159)*.85;
  }else if(q.w>.42&&q.w<.58){
   vec3 d=p-vec3(2.25,.10,0.);d.xy=rot(t*.42)*d.xy;p=vec3(2.25,.10,0.)+d;
  }else if(q.w>=.58&&q.w<.78){
   p.y+=sin(t*2.4+p.y*2.)*.07;
  }else if(q.w<.42){
   vec3 d=p-vec3(-2.15,.15,0.);d*=1.+sin(t*2.4+d.y*2.5)*.025;p=vec3(-2.15,.15,0.)+d;
  }
  p.xz=rot(sin(t*.35)*.22)*p.xz;
 }
 else if(s<4.5){
  if(q.w<.25){
   float u0=clamp((p.x+4.3)/3.7,0.,.98),u1=fract(u0+t*.45);
   float ratio=(1.-u1*.88)/max(.12,1.-u0*.88);
   p.x=-4.3+u1*3.7;p.y*=ratio;p.z*=ratio;
  }else if(q.w<.50){p.y+=sin(t*2.+p.x*1.5)*.12;p.z+=cos(t*1.6+p.y)*.08;}
  else if(q.w<.75){p.y+=sin(t*1.8+floor((p.y+3.)*.5)*1.4)*.05;}
  else{p.x+=.1;p.xz=rot(t*.95)*p.xz;p.xy=rot(sin(t*.6)*.18)*p.xy;p.x-=.1;}
  p.xz=rot(sin(t*.35)*.22)*p.xz;
 }
 else if(s<5.5){
  if(q.w>.96)p.y+=sin(t*1.9)*1.52;
  else if(q.w>.91){vec3 d=p-vec3(2.60,1.62,0.);d.xz=rot(t*1.2)*d.xz;p=vec3(2.60,1.62,0.)+d;}
  else if(q.w>.55&&q.w<.75){
   float u=fract((p.x+1.05)/2.45+t*.65);
   p.x=-1.05+u*2.45;p.y=.35+sin(u*3.14159)*.95+(r.y-.5)*.12;
  }
  p.xz=rot(sin(t*.35)*.24)*p.xz;
 }
 else if(s<6.5){p.xz=rot(t*.25+(4.6-length(p.xz))*sin(t*.2)*.2)*p.xz;p.yz=rot(.62)*p.yz;}
 else if(s<7.5){p.z+=sin(p.x*1.2-t*3.)*.35;}
 else if(s<8.5){
  if(q.w>.92){p.y=sign(p.y)*(.60+mod(abs(p.y)-.60+t*2.2,2.25));}
  else{float spd=1.7/(length(p.xz)+.35);p.xz=rot(t*spd)*p.xz;}
  p.yz=rot(.42)*p.yz;p.xz=rot(sin(t*.25)*.2)*p.xz;
 }
 else if(s<9.5){
  if(q.w>.40&&q.w<.75){p.xy=rot(t*.55)*p.xy;}
  else{p.z+=sin(p.x*1.4+t*2.5)*.14;}
  p.xz=rot(sin(t*.45)*.32)*p.xz;
 }
 else if(s<10.5){
  p*=1.+sin(t*3.+q.w*6.28)*.04;
  p.xz=rot(t*.45)*p.xz;p.yz=rot(t*.25)*p.yz;
 }
 else if(s<11.5){p.z+=sin(p.x*.9+t*2.2)*.26;p.y+=sin(p.x*.6+t*1.5)*.08;}
 else if(s<12.5){
  if(q.w>.90){p.x+=sin(t*1.4)*.14;p*=1.+sin(t*3.5)*.08;}
  else if(q.w>.40){p.xy=rot(t*(q.w>.70?-.8:.45))*p.xy;}
  else{p.y*=1.+sin(t*1.6)*.06;}
  p.xz=rot(sin(t*.4)*.28)*p.xz;
 }
 else if(s<13.5){
  p.xz=rot(t*.85)*p.xz;
  p*=1.+sin(t*3.+p.y*1.5)*.03;
  p.xy=rot(-.55)*p.xy;
 }
 else{p.z+=sin(p.x*.9+t*2.2)*.26;p.y+=sin(p.x*.6+t*1.5)*.08;}
 return p;}
void main(){
 float k=clamp(m*1.5-r.x*.5,0.,1.);k=k*k*(3.-2.*k);
 vec3 p=mix(live(a,sa),live(b,sb),k);
 p+=vec3(sin(r.y*30.+t),cos(r.z*30.+t*1.3),sin(r.x*30.))*sin(k*3.14159)*2.2;
 p+=(r-.5)*burst*burst*26.;
 if(storm>0.){vec3 q=vec3((r.x-.5)*24.,(r.y-.5)*13.,(r.z-.5)*8.);q.x=mod(q.x+t*(2.+r.z*5.)+12.,24.)-12.;q.y+=sin(q.x*.5+t*2.+r.z*6.)*1.1;p=mix(p,q,storm);}
 p=p*mix(sc,1.,storm)+off*(1.-storm);
 bool dust=r.z>.94; if(dust){p=vec3((r.x-.5)*34.,mod(r.y*24.+t*.25,24.)-12.,-r.z*6.+(r.z-.94)*90.-4.);}
 vec4 mv=modelViewMatrix*vec4(p,1.);
 vec4 clip=projectionMatrix*mv; vec2 d=clip.xy/clip.w-mouse; d.x*=1.7; float f=smoothstep(.34,0.,length(d));
 mv.xy+=normalize(d+.0001)*f*1.3;
 gl_Position=projectionMatrix*mv;
 vC=mix(mix(a1,a2,clamp(a.w,0.,1.)),mix(b1,b2,clamp(b.w,0.,1.)),k)+f*.8; vA=dust?.35:.78;
 vC*=.8+.45*sin(t*3.+r.y*40.);
 gl_PointSize=px*(dust?2.:2.+r.y*r.y*r.y*5.)*(14./-mv.z)*1.25;
 vA*=fade;
 if(glow>0.){gl_PointSize*=5.;vA*=.045;}
}`;
const fragmentShader = `
varying vec3 vC; varying float vA;
void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float g=pow(1.-d,1.6);gl_FragColor=vec4(vC*(g+smoothstep(.35,0.,d)*.6),g*vA);}`;

export function createScene(canvas, backdrop) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrowNow = () => innerWidth < 800;
  const colors = COLORS.map(pair => pair.map(c => new THREE.Color(c)));
  const tmp = new THREE.Color();
  let from = 0, to = 0, m = 1, T = 0;

  function paintBackdrop() {
    backdrop.style.setProperty('--c1', '#' + tmp.lerpColors(colors[from][0], colors[to][0], m).getHexString());
    backdrop.style.setProperty('--c2', '#' + tmp.lerpColors(colors[from][1], colors[to][1], m).getHexString());
    backdrop.style.setProperty('--x', (50 + Math.sin(T * 0.23 + to * 1.7) * 28) + '%');
    backdrop.style.setProperty('--y', (45 + Math.cos(T * 0.31 + to) * 22) + '%');
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  } catch (e) {
    canvas.remove();
    document.documentElement.classList.add('no3d');
    return { frame(dt, s) { T += dt; from = to = s.want; m = 1; paintBackdrop(); } };
  }

  const N = narrowNow() || (navigator.hardwareConcurrency || 8) <= 4 ? 18000 : 38000;
  let ratio = Math.min(devicePixelRatio, 1.5);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  cam.position.z = 14;
  let narrow = narrowNow();
  let shapes = buildShapes(N, narrow, profile);

  const geo = new THREE.BufferGeometry();
  const A = new THREE.BufferAttribute(new Float32Array(shapes[0]), 4);
  const B = new THREE.BufferAttribute(new Float32Array(shapes[0]), 4);
  const rnd = new Float32Array(N * 3);
  for (let i = 0; i < N * 3; i++) rnd[i] = rand();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  geo.setAttribute('a', A); geo.setAttribute('b', B);
  geo.setAttribute('r', new THREE.BufferAttribute(rnd, 3));

  const v = value => ({ value });
  const U = { t: v(0), m: v(1), sa: v(0), sb: v(0), sc: v(1), px: v(1), storm: v(0), burst: v(reduce ? 0 : 1), glow: v(0), fade: v(1),
    mouse: v(new THREE.Vector2(99, 99)), off: v(new THREE.Vector3()),
    a1: v(new THREE.Color()), a2: v(new THREE.Color()), b1: v(new THREE.Color()), b2: v(new THREE.Color()) };
  const material = new THREE.ShaderMaterial({ uniforms: U, vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const halo = material.clone();
  halo.uniforms = { ...U, glow: v(1) };
  const points = new THREE.Points(geo, material), haloPoints = new THREE.Points(geo, halo);
  points.frustumCulled = haloPoints.frustumCulled = false;
  scene.add(points, haloPoints);

  function setPair(a, b) {
    from = a; to = b;
    A.array.set(shapes[a]); B.array.set(shapes[b]); A.needsUpdate = B.needsUpdate = true;
    U.sa.value = a; U.sb.value = b;
    U.a1.value.copy(colors[a][0]); U.a2.value.copy(colors[a][1]);
    U.b1.value.copy(colors[b][0]); U.b2.value.copy(colors[b][1]);
  }
  setPair(0, 0);

  function resize() {
    renderer.setPixelRatio(ratio);
    renderer.setSize(innerWidth, innerHeight, false);
    cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    // Small screens pack the same shapes into fewer pixels, so draw finer, dimmer points.
    const small = narrowNow();
    U.px.value = ratio * Math.max(innerHeight, 500) / 800 * (small ? 0.72 : 1);
    U.fade.value = small ? 0.85 : 1;
    haloPoints.visible = !small && level === 0;
    if (narrow !== narrowNow()) { narrow = narrowNow(); shapes = buildShapes(N, narrow, profile); setPair(from, to); }
  }
  let level = 0;
  addEventListener('resize', resize);
  resize();

  const mouse = new THREE.Vector2(99, 99);
  addEventListener('pointermove', e => mouse.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2));
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') mouse.set(99, 99); });
  document.documentElement.addEventListener('pointerleave', () => mouse.set(99, 99));
  addEventListener('pointerdown', e => {
    if (!reduce && !e.target.closest('button,a,summary,details,dialog,#result,#hud')) U.burst.value = Math.max(U.burst.value, 0.42);
  });

  const off = new THREE.Vector3();
  let scale = 1, slowFrames = 0;

  // Drop quality in two steps if the device cannot keep up.
  function adapt(real) {
    if (level > 1 || document.hidden) return;
    slowFrames = real > 0.034 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames < 60) return;
    slowFrames = 0; level++;
    if (level === 1) { ratio = 1; resize(); }
    else geo.setDrawRange(0, Math.floor(N * 0.55));
  }

  return {
    // s = { want: shape index, open: story open, storm: game running, scrolled: px }
    frame(dt, s, real = dt) {
      adapt(real);
      T += reduce ? dt * 0.15 : dt;
      if (m >= 1 && s.want !== to) { setPair(to, s.want); m = 0; }
      m = Math.min(1, m + dt / (reduce ? 0.25 : s.want !== to ? 0.22 : s.open ? 1.3 : 0.9));
      paintBackdrop();
      U.m.value = m; U.t.value = T; U.burst.value = Math.max(0, U.burst.value - dt * 0.55);

      const half = Math.tan(cam.fov * Math.PI / 360) * 14 * cam.aspect;
      let tx = 0, ty = 0, ts;
      if (narrow) {
        ty = s.open ? 2.4 + s.scrolled / innerHeight * 11.6 : 1.4;
        ts = Math.min(1, half / 4.4) * (s.open ? 0.8 : 1);
      } else if (s.open) {
        tx = SIDE[s.want] * half * 0.44;
        ts = Math.min(1, half / (s.want === 7 ? 8 : 10.5));
        if (s.want === 7) ty = 0.6;
      } else {
        const text = to === 7 || to === 11 || to >= 14;
        const hero3D = to === 0 || (to >= 8 && to <= 10) || to === 12 || to === 13;
        ty = text ? 1.1 : hero3D ? 1.35 : 1.5;
        ts = Math.min(1, half / 8) * (text ? 0.9 : hero3D ? 0.72 : 0.62);
      }
      // Short landscape screens: keep the shape clear of the menu.
      if (!narrow && innerHeight < 600 && !s.open) { ty += 0.7; ts *= 0.8; }
      const k = Math.min(1, dt * 4);
      off.x += (tx - off.x) * k; off.y += (ty - off.y) * k; scale += (ts - scale) * k;
      U.off.value.copy(off); U.sc.value = scale;
      U.mouse.value.lerp(mouse, mouse.x > 9 ? 1 : 0.35);
      const sway = reduce ? 0 : 1, on = mouse.x < 9 ? 1 : 0;
      cam.position.x = sway * (Math.sin(T * 0.17) * 0.5 + on * mouse.x * 0.7);
      cam.position.y = sway * (Math.cos(T * 0.13) * 0.3 + on * mouse.y * 0.45);
      cam.lookAt(0, 0, 0);
      U.storm.value += ((s.storm ? 1 : 0) - U.storm.value) * Math.min(1, dt * 3);
      renderer.render(scene, cam);
    }
  };
}
