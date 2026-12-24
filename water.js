// Mountains, mist and still water, drawn by one fragment shader, and the camera that looks at them.
// Close to the water the same moon lies under every idea.
// The ideas lie on the water: project() and ground() give the same camera to the words on top.
const N = 14; // ripples alive at once
const FRAG = `precision highp float;
uniform vec2 res; uniform float t, pitch, f, night; uniform vec3 cam, sky, haze, ink, deep, pale, disc; uniform vec4 moon, rip[${N}]; uniform float amp[${N}];
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
float n1(float x){float i=floor(x),u=fract(x);u=u*u*(3.-2.*u);return mix(hash(i),hash(i+1.),u);}
float ridge(float x){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n1(x);x=x*2.03+11.7;a*=.5;}return v;}
vec3 above(vec3 d){
  float e=d.y/max(length(d.xz),1e-4),a=atan(d.x,-d.z);
  vec3 c=mix(haze,sky,smoothstep(0.,.5,e));
  float m=acos(clamp(dot(d,normalize(vec3(-min(.335,.29*res.x/res.y),.30,-.942))),-1.,1.));
  c=mix(c,disc,.30*exp(-m*7.)); c=mix(c,disc,smoothstep(.0625,.0605,m));
  for(int i=0;i<5;i++){ float k=float(i)/4.,x=a*(1.5+k*2.4)+float(i)*23.7;
    float open=mix(.42,1.,smoothstep(.05,1.0,abs(a+.12-.16*k)));
    float h=(.40-.30*k)*pow(ridge(x),1.35)*open+.012;
    float in_=smoothstep(h+.0016+.0024*(1.-k),h-.0016,e);
    vec3 r=mix(haze,ink,mix(.16,.62,k)*(.72+.28*night));
    float foot=clamp(e/h,0.,1.); foot=smoothstep(0.,.85+.25*ridge(a*3.+t*.012+float(i)),foot);
    c=mix(c,mix(haze,r,foot),in_); }
  return c; }
void main(){
  vec2 p=(gl_FragCoord.xy*2.-res)/res.y; float c=cos(pitch),s=sin(pitch);
  vec3 d=normalize(vec3(p.x,p.y*c+f*s,p.y*s-f*c)); vec3 col;
  if(d.y>=-1e-4) col=above(d);
  else { float far=-cam.y/d.y; vec2 w=cam.xz+d.xz*far; float calm=exp(-far*.012);
    vec2 g=.0045*calm*vec2(cos(w.x*.9+t*.22+sin(w.y*.5))+.6*cos(w.x*2.1-w.y*1.3-t*.31),cos(w.y*1.1-t*.19+sin(w.x*.6))+.6*cos(w.y*2.3+w.x*1.1+t*.27));
    for(int i=0;i<${N};i++){ float A=amp[i]; if(A<=0.) continue; vec2 v=w-rip[i].xy; float z=rip[i].w,r=length(v)/z,age=rip[i].z,front=age*.62;
      float env=exp(-pow((r-front*.62)/(.16+front*.30),2.))*smoothstep(front+.05,front-.10,r);
      g+=normalize(v+1e-5)*cos((r-front)*21.)*env*A*.16*exp(-age*.62)/(1.+r*1.1); }
    vec3 n=normalize(vec3(-g.x,1.,-g.y)),q=reflect(d,n); q.y=abs(q.y)+1e-3;
    float fr=.03+.97*pow(1.-max(dot(-d,n),0.),4.); float lie=clamp(-d.y,0.,1.);
    vec3 body=mix(pale,deep,mix(.18,.42,smoothstep(0.,1.4,length(p*vec2(.62,.8)))));
    col=mix(body,mix(above(q),body,.18),clamp(fr*1.15,0.,1.));
    float light=dot(g,normalize(vec2(-.6,.8))); col+=light*mix(vec3(.62,.66,.64),vec3(.42,.46,.44),night)*(.35+.65*lie);
    if(moon.w>0.){ vec2 v=p+g*vec2(2.2,1.6)-moon.xy; float m=length(v)/moon.z; col=mix(col,disc,moon.w*(mix(.62,.10,night)*smoothstep(1.012,.988,m)+mix(.16,.10,night)*exp(-max(m-1.,0.)*3.2)+night*.16*exp(-pow((m-1.)*26.,2.)))); }
    col=mix(col,haze,.55*(1.-exp(-far*.006))*(1.-smoothstep(0.,.35,lie))); }
  col+=(hash(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))-.5)/170.;
  gl_FragColor=vec4(col,1.); }`;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export const DAY = {sky: '#dbe4e0', haze: '#eef1ec', ink: '#54706d', deep: '#a9c0b9', pale: '#dfe8e3', disc: '#fdfcf6', night: 0};
export const NIGHT = {sky: '#0e1a20', haze: '#24373b', ink: '#0a1417', deep: '#0d1a1e', pale: '#1a2b2f', disc: '#e9e6d6', night: 1};

export class Water {
  constructor(canvas) {
    this.cv = canvas; this.cam = [0, 1.6, 0]; this.pitch = .08; this.f = 1.5; this.drops = []; this.moon = [0, 0, 1, 0]; this.gl = canvas.getContext('webgl', {antialias: false, alpha: false, powerPreference: 'low-power'}); if (!this.gl) return;
    const gl = this.gl, sh = (k, src) => { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; }, P = gl.createProgram();
    try { gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(P); } catch (e) { console.error(e); this.gl = null; return; } // without it the page keeps its plain ground
    gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    this.u = Object.fromEntries(['res', 't', 'pitch', 'f', 'night', 'cam', 'sky', 'haze', 'ink', 'deep', 'pale', 'disc', 'moon', 'rip', 'amp'].map(k => [k, gl.getUniformLocation(P, k)]));
  }
  tint(p) { if (this.gl) { for (const k of ['sky', 'haze', 'ink', 'deep', 'pale', 'disc']) this.gl.uniform3fv(this.u[k], rgb(p[k])); this.gl.uniform1f(this.u.night, p.night); } }
  size(w, h) { this.w = w; this.h = h; const k = Math.min(devicePixelRatio || 1, Math.sqrt(1.5e6 / (w * h))); this.cv.width = Math.round(w * k); this.cv.height = Math.round(h * k); this.gl?.viewport(0, 0, this.cv.width, this.cv.height); }
  drop(at, loud, now, wait = 0) { this.drops = this.drops.filter(d => now - d.t < 9); if (this.drops.length >= N) this.drops.shift(); this.drops.push({at, loud, t: now + wait, z: Math.max(1, Math.hypot(at[0] - this.cam[0], this.cam[1], at[1] - this.cam[2]) / 9)}); }
  draw(now) { const gl = this.gl; if (!gl) return; const R = new Float32Array(N * 4), A = new Float32Array(N); this.drops.forEach((d, i) => { const age = now - d.t; if (age > 0 && age < 9) { R.set([d.at[0], d.at[1], age, d.z], i * 4); A[i] = d.loud; } });
    gl.uniform2f(this.u.res, this.cv.width, this.cv.height); gl.uniform1f(this.u.t, now); gl.uniform1f(this.u.pitch, this.pitch); gl.uniform1f(this.u.f, this.f); gl.uniform3fv(this.u.cam, this.cam); gl.uniform4fv(this.u.moon, this.moon); gl.uniform4fv(this.u.rip, R); gl.uniform1fv(this.u.amp, A); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  project([x, z], cam = this.cam, pitch = this.pitch) { const c = Math.cos(pitch), s = Math.sin(pitch), vx = x - cam[0], vy = -cam[1], vz = z - cam[2], q = vy * s - vz * c; if (q < .05) return null; return [this.w / 2 + vx * this.f / q * this.h / 2, this.h / 2 - (vy * c + vz * s) * this.f / q * this.h / 2, q]; }
  ground(px, py, cam = this.cam, pitch = this.pitch) { const X = (px * 2 - this.w) / this.h, Y = (this.h - py * 2) / this.h, c = Math.cos(pitch), s = Math.sin(pitch), dy = Y * c + this.f * s, dz = Y * s - this.f * c; if (dy > -.02) return null; const k = -cam[1] / dy; return [cam[0] + X * k, cam[2] + dz * k]; }
}
