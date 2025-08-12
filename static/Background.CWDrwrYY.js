/* empty css                       */import{r as R}from"./index.RH_Wq4ov.js";var x={exports:{}},c={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b;function T(){if(b)return c;b=1;var f=Symbol.for("react.transitional.element"),m=Symbol.for("react.fragment");function a(d,r,e){var n=null;if(e!==void 0&&(n=""+e),r.key!==void 0&&(n=""+r.key),"key"in r){e={};for(var i in r)i!=="key"&&(e[i]=r[i])}else e=r;return r=e.ref,{$$typeof:f,type:d,key:n,ref:r!==void 0?r:null,props:e}}return c.Fragment=m,c.jsx=a,c.jsxs=a,c}var S;function y(){return S||(S=1,x.exports=T()),x.exports}var u=y();const _={none:"backdrop-blur-none",sm:"backdrop-blur-sm",md:"backdrop-blur-md",lg:"backdrop-blur-lg",xl:"backdrop-blur-xl","2xl":"backdrop-blur-2xl","3xl":"backdrop-blur-3xl"},L=`
  attribute vec4 a_position;
  void main() {
    gl_Position = a_position;
  }
`,C=`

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
`;function P({backdropBlurAmount:f="none",className:m=""}){const a=R.useRef(null);R.useEffect(()=>{const r=a.current;if(!r)return;const e=r.getContext("webgl");if(!e){console.error("WebGL not supported");return}const n=(s,l)=>{const o=e.createShader(s);return o?(e.shaderSource(o,l),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS)?o:(console.error("Shader compilation error:",e.getShaderInfoLog(o)),e.deleteShader(o),null)):null},i=n(e.VERTEX_SHADER,L),g=n(e.FRAGMENT_SHADER,C);if(!i||!g)return;const t=e.createProgram();if(!t)return;if(e.attachShader(t,i),e.attachShader(t,g),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){console.error("Program linking error:",e.getProgramInfoLog(t));return}e.useProgram(t);const A=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);const p=e.getAttribLocation(t,"a_position");e.enableVertexAttribArray(p),e.vertexAttribPointer(p,2,e.FLOAT,!1,0,0);const w=e.getUniformLocation(t,"iResolution"),k=e.getUniformLocation(t,"iTime");let E=Date.now();const v=()=>{const s=r.clientWidth,l=r.clientHeight;r.width=s,r.height=l,e.viewport(0,0,s,l);const o=(Date.now()-E)/1e3;e.uniform2f(w,s,l),e.uniform1f(k,o),e.drawArrays(e.TRIANGLES,0,6),requestAnimationFrame(v)};function h(){r&&(r.width=window.innerWidth,r.height=window.innerHeight)}window.addEventListener("resize",h),h(),v()},[]);const d=_[f]||_.sm;return u.jsxs("div",{className:`w-full container-canvas max-w-screen h-full overflow-hidden bg-black dark:bg-black ${m}`,children:[u.jsx("canvas",{ref:a,className:"absolute inset-0 w-full max-w-screen h-full overflow-hidden",style:{display:"block"}}),u.jsx("div",{className:`absolute inset-0 ${d}`})]})}const j=()=>u.jsxs("div",{className:"background-effect",children:[u.jsx(P,{}),";"]});export{j as Background};
