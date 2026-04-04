/* empty css                       */import{r as h}from"./index.RH_Wq4ov.js";var v={exports:{}},l={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b;function y(){if(b)return l;b=1;var f=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function a(m,t,e){var i=null;if(e!==void 0&&(i=""+e),t.key!==void 0&&(i=""+t.key),"key"in t){e={};for(var n in t)n!=="key"&&(e[n]=t[n])}else e=t;return t=e.ref,{$$typeof:f,type:m,key:i,ref:t!==void 0?t:null,props:e}}return l.Fragment=d,l.jsx=a,l.jsxs=a,l}var S;function C(){return S||(S=1,v.exports=y()),v.exports}var c=C();const w={none:"backdrop-blur-none",sm:"backdrop-blur-sm",md:"backdrop-blur-md",lg:"backdrop-blur-lg",xl:"backdrop-blur-xl","2xl":"backdrop-blur-2xl","3xl":"backdrop-blur-3xl"},L=`
  attribute vec4 a_position;
  void main() {
    gl_Position = a_position;
  }
`,P=`
#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 iResolution;
uniform float iTime;

float cosRange(float amt, float range, float minimum) {
  return (((1.0 + cos(radians(amt))) * 0.5) * range) + minimum;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  const int zoom = 40;
  const float brightness = 0.975;
  float time = iTime * 1.25;
  vec2 uv = fragCoord.xy / iResolution.xy;
  vec2 p  = (2.0 * fragCoord.xy - iResolution.xy) / max(iResolution.x, iResolution.y);
  float ct = cosRange(time * 5.0, 3.0, 1.1);
  float xBoost = cosRange(time * 0.2, 5.0, 5.0);
  float yBoost = cosRange(time * 0.1, 10.0, 5.0);
  float fScale = cosRange(time * 15.5, 1.25, 0.5);

  for (int i = 1; i < zoom; i++) {
    float _i = float(i);
    vec2 newp = p;
    newp.x += 0.25 / _i * sin(_i * p.y + time * cos(ct) * 0.5 / 20.0 + 0.005 * _i) * fScale + xBoost;
    newp.y += 0.25 / _i * sin(_i * p.x + time * ct * 0.3 / 40.0 + 0.03 * float(i + 15)) * fScale + yBoost;
    p = newp;
  }

  vec3 col = vec3(
    0.5 * sin(3.0 * p.x) + 0.5,
    0.5 * sin(3.0 * p.y) + 0.5,
    sin(p.x + p.y)
  );
  col *= brightness;

  float vigAmt = 5.0;
  float vignette = (1. - vigAmt * (uv.y - 0.5) * (uv.y - 0.5)) * (1. - vigAmt * (uv.x - 0.5) * (uv.x - 0.5));
  float extrusion = (col.x + col.y + col.z) / 4.0;
  extrusion *= 1.5;
  extrusion *= vignette;

  fragColor = vec4(col, extrusion);
}

void main() {
  mainImage(gl_FragColor, gl_FragCoord.xy);
}
`;function B({backdropBlurAmount:f="none",className:d=""}){const a=h.useRef(null);h.useEffect(()=>{const t=a.current;if(!t)return;const e=t.getContext("webgl");if(!e)return;const i=(u,s)=>{const r=e.createShader(u);return r?(e.shaderSource(r,s),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},n=i(e.VERTEX_SHADER,L),p=i(e.FRAGMENT_SHADER,P);if(!n||!p)return;const o=e.createProgram();if(!o||(e.attachShader(o,n),e.attachShader(o,p),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)))return;e.useProgram(o);const _=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,_),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);const g=e.getAttribLocation(o,"a_position");e.enableVertexAttribArray(g),e.vertexAttribPointer(g,2,e.FLOAT,!1,0,0);const A=e.getUniformLocation(o,"iResolution"),E=e.getUniformLocation(o,"iTime");let T=Date.now();const R=()=>{const u=window.devicePixelRatio||1,s=t.clientWidth*u,r=t.clientHeight*u;t.width=s,t.height=r,e.viewport(0,0,s,r);const k=(Date.now()-T)/1e3;e.uniform2f(A,s,r),e.uniform1f(E,k),e.drawArrays(e.TRIANGLES,0,6),requestAnimationFrame(R)},x=()=>{t&&(t.style.width=`${window.innerWidth}px`,t.style.height=`${window.innerHeight}px`)};return window.addEventListener("resize",x),x(),R(),()=>window.removeEventListener("resize",x)},[]);const m=w[f]||w.sm;return c.jsxs("div",{className:`w-full container-canvas max-w-screen h-full overflow-hidden bg-black dark:bg-black ${d}`,children:[c.jsx("canvas",{ref:a,className:"absolute inset-0 w-full h-full",style:{display:"block"}}),c.jsx("div",{className:`absolute inset-0 ${m}`})]})}const N=()=>c.jsxs("div",{className:"background-effect",children:[c.jsx(B,{}),";"]});export{N as Background};
