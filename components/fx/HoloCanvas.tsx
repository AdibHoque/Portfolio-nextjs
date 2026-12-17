"use client";

import {useEffect, useRef, useState} from "react";

// A live holographic field: domain-warped noise mapped to a foil palette,
// with thin bright folds where the field crosses itself. The pointer bends
// the field and lights it. Rendered at half resolution (it's soft anyway),
// paused when off screen, and drawn as a single still frame for visitors who
// prefer less motion. Without WebGL the CSS gradient underneath shows.
const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);
}
float fbm(vec2 p){
  float v=0.,a=.5;
  mat2 m=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<5;i++){v+=a*noise(p);p=m*p;a*=.5;}
  return v;
}
vec3 foil(float t){
  // The aurora stops in a loop: iris, sky, cyan, mint, lime, back to iris.
  t=fract(t)*5.;
  vec3 c=mix(vec3(.55,.58,1.),vec3(.35,.66,1.),smoothstep(0.,1.,t));
  c=mix(c,vec3(.31,.88,.94),smoothstep(1.,2.,t));
  c=mix(c,vec3(.37,.95,.75),smoothstep(2.,3.,t));
  c=mix(c,vec3(.85,.96,.42),smoothstep(3.,4.,t));
  return mix(c,vec3(.55,.58,1.),smoothstep(4.,5.,t));
}
void main(){
  vec2 uv=gl_FragCoord.xy/u_res;
  vec2 p=(gl_FragCoord.xy-.5*u_res)/u_res.y;
  vec2 m=(u_mouse-.5)*vec2(u_res.x/u_res.y,1.);
  float t=u_time*.045;
  float d=length(p-m);
  vec2 q=vec2(fbm(p*1.1+vec2(0.,t)),fbm(p*1.1+vec2(5.2,1.3)-t));
  q+=.22*exp(-d*d*5.)*normalize(p-m+.0001);
  vec2 r=vec2(fbm(p*1.5+3.2*q+vec2(1.7,9.2)+.6*t),fbm(p*1.5+3.2*q+vec2(8.3,2.8)-.4*t));
  float f=fbm(p*1.2+3.*r);
  float folds=pow(1.-abs(fract(f*3.2+t*.8)-.5)*2.,8.);
  vec3 col=foil(f*1.3+r.y*.9+t*.6);
  float body=smoothstep(.42,.95,f);
  vec3 c=vec3(.02,.027,.055);
  c+=col*(body*.62+folds*.42);
  c+=col*exp(-d*d*2.5)*.16;
  float vig=smoothstep(1.35,.15,length((uv-vec2(.68,.62))*vec2(1.25,1.)));
  c*=mix(.18,1.,vig);
  gl_FragColor=vec4(c,1.);
}`;

export default function HoloCanvas({className = ""}: {className?: string}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {antialias: false, depth: false, alpha: false});
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // One triangle that covers the screen.
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = {x: 0.72, y: 0.6, tx: 0.72, ty: 0.6};

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.5;
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();

    let raf = 0;
    let visible = true;
    const t0 = performance.now();
    const draw = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform1f(uTime, reduce ? 40 : 40 + (now - t0) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame((now) => {
      loop(now);
      setLive(true);
    });

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (e.clientY - rect.top) / rect.height;
    };
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !was && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(performance.now());
    });
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      aria-hidden
      className={className}
      style={{
        background:
          "radial-gradient(55% 60% at 72% 38%, rgba(90,169,255,0.35), transparent 70%), radial-gradient(40% 45% at 88% 75%, rgba(79,224,240,0.22), transparent 70%), radial-gradient(35% 40% at 55% 20%, rgba(139,147,255,0.25), transparent 70%), var(--void)",
      }}
    >
      <canvas
        ref={ref}
        className={`h-full w-full transition-opacity duration-[1500ms] ${live ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
