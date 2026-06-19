import{n as e,s as t,t as n}from"./jsx-runtime-BseJUIpC.js";import{At as r,G as i,Tt as a,_ as o,i as s,jt as c,ot as l,r as u}from"./index-zjQFplhl.js";import{r as d,t as f}from"./PerspectiveCamera-BxcnIKMz.js";import{t as p}from"./shaderMaterial-pDzlLikm.js";import{t as m}from"./constants-VL15cH6_.js";import{t as h}from"./Stars-PWOCgZMq.js";import{a as g,i as _,o as v,r as y,s as b}from"./dist-BzUBKrRp.js";import{t as x}from"./gsap-D_956-p2.js";var S=t(e()),C=p({cellSize:.5,sectionSize:1,fadeDistance:100,fadeStrength:1,fadeFrom:1,cellThickness:.5,sectionThickness:1,cellColor:new o,sectionColor:new o,infiniteGrid:!1,followCamera:!1,worldCamProjPosition:new c,worldPlanePosition:new c},`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform vec3 worldPlanePosition;
    uniform float fadeDistance;
    uniform bool infiniteGrid;
    uniform bool followCamera;

    void main() {
      localPosition = position.xzy;
      if (infiniteGrid) localPosition *= 1.0 + fadeDistance;
      
      worldPosition = modelMatrix * vec4(localPosition, 1.0);
      if (followCamera) {
        worldPosition.xyz += (worldCamProjPosition - worldPlanePosition);
        localPosition = (inverse(modelMatrix) * worldPosition).xyz;
      }

      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform float cellSize;
    uniform float sectionSize;
    uniform vec3 cellColor;
    uniform vec3 sectionColor;
    uniform float fadeDistance;
    uniform float fadeStrength;
    uniform float fadeFrom;
    uniform float cellThickness;
    uniform float sectionThickness;

    float getGrid(float size, float thickness) {
      vec2 r = localPosition.xz / size;
      vec2 grid = abs(fract(r - 0.5) - 0.5) / fwidth(r);
      float line = min(grid.x, grid.y) + 1.0 - thickness;
      return 1.0 - min(line, 1.0);
    }

    void main() {
      float g1 = getGrid(cellSize, cellThickness);
      float g2 = getGrid(sectionSize, sectionThickness);

      vec3 from = worldCamProjPosition*vec3(fadeFrom);
      float dist = distance(from, worldPosition.xyz);
      float d = 1.0 - min(dist / fadeDistance, 1.0);
      vec3 color = mix(cellColor, sectionColor, min(1.0, sectionThickness * g2));

      gl_FragColor = vec4(color, (g1 + g2) * pow(d, fadeStrength));
      gl_FragColor.a = mix(0.75 * gl_FragColor.a, gl_FragColor.a, g2);
      if (gl_FragColor.a <= 0.0) discard;

      #include <tonemapping_fragment>
      #include <${m>=154?`colorspace_fragment`:`encodings_fragment`}>
    }
  `),w=S.forwardRef(({args:e,cellColor:t=`#000000`,sectionColor:n=`#2080ff`,cellSize:r=.5,sectionSize:i=1,followCamera:a=!1,infiniteGrid:o=!1,fadeDistance:f=100,fadeStrength:p=1,fadeFrom:m=1,cellThickness:h=.5,sectionThickness:g=1,side:_=1,...v},y)=>{u({GridMaterial:C});let b=S.useRef(null);S.useImperativeHandle(y,()=>b.current,[]);let x=new l,w=new c(0,1,0),T=new c(0,0,0);s(e=>{x.setFromNormalAndCoplanarPoint(w,T).applyMatrix4(b.current.matrixWorld);let t=b.current.material,n=t.uniforms.worldCamProjPosition,r=t.uniforms.worldPlanePosition;x.projectPoint(e.camera.position,n.value),r.value.set(0,0,0).applyMatrix4(b.current.matrixWorld)});let E={cellSize:r,sectionSize:i,cellColor:t,sectionColor:n,cellThickness:h,sectionThickness:g},D={fadeDistance:f,fadeStrength:p,fadeFrom:m,infiniteGrid:o,followCamera:a};return S.createElement(`mesh`,d({ref:b,frustumCulled:!1},v),S.createElement(`gridMaterial`,d({transparent:!0,"extensions-derivatives":!0,side:_},E,D)),S.createElement(`planeGeometry`,{args:e}))}),T=n(),E={uniforms:{time:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform float time;
    varying vec2 vUv;
    void main() {
      vec3 colorTop = vec3(1.0, 0.9, 0.1); // Bright yellow/orange
      vec3 colorBottom = vec3(1.0, 0.0, 0.5); // Hot pink
      vec3 color = mix(colorBottom, colorTop, vUv.y);
      float alpha = 1.0;
      
      // Retro sun horizontal cutouts
      if (vUv.y < 0.5) {
        float y = vUv.y * 2.0; // Scale 0 to 0.5 -> 0 to 1
        float linePhase = fract((y - time * 0.05) * 10.0);
        float lineThickness = smoothstep(0.0, 1.0, y) * 0.7 + 0.05;
        if (linePhase > lineThickness) {
          alpha = 0.0;
        }
      }
      
      gl_FragColor = vec4(color, alpha);
    }
  `};function D(){let e=(0,S.useRef)(null),t=(0,S.useRef)(2),n=(0,S.useRef)(0);return(0,S.useEffect)(()=>{let e=e=>{t.current=e.detail};return window.addEventListener(`synthwave-speed`,e),()=>window.removeEventListener(`synthwave-speed`,e)},[]),s((r,i)=>{e.current&&(n.current+=i*(t.current*.5),e.current.uniforms.time.value=n.current)}),(0,T.jsxs)(`mesh`,{position:[0,4,-30],children:[(0,T.jsx)(`circleGeometry`,{args:[14,64]}),(0,T.jsx)(`shaderMaterial`,{ref:e,transparent:!0,uniforms:a.clone(E.uniforms),vertexShader:E.vertexShader,fragmentShader:E.fragmentShader})]})}function O(){let e=(0,S.useRef)(null),t=(0,S.useRef)(2);return(0,S.useEffect)(()=>{let e=e=>{t.current=e.detail};return window.addEventListener(`synthwave-speed`,e),()=>window.removeEventListener(`synthwave-speed`,e)},[]),s((n,r)=>{e.current&&(e.current.position.z=(e.current.position.z+r*t.current)%2)}),(0,T.jsx)(`group`,{ref:e,children:(0,T.jsx)(w,{position:[0,-2,-15],args:[100,100],cellSize:.5,cellThickness:1,cellColor:`#ff00ff`,sectionSize:2,sectionThickness:1.5,sectionColor:`#00ffff`,fadeDistance:40,fadeStrength:1.5})})}function k(){let e=(0,S.useRef)(2);return(0,S.useEffect)(()=>{let t=t=>{e.current=t.detail};return window.addEventListener(`synthwave-speed`,t),()=>window.removeEventListener(`synthwave-speed`,t)},[]),s(t=>{let n=t.pointer.x,r=t.pointer.y;t.camera.position.x=i.lerp(t.camera.position.x,n*2,.05),t.camera.position.y=i.lerp(t.camera.position.y,2+r*1.5,.05);let a=60+(e.current-2)/13*60,o=t.camera;o.fov=i.lerp(o.fov,a,.08),o.updateProjectionMatrix(),t.camera.lookAt(0,2,-30)}),null}function A(){return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(f,{makeDefault:!0,position:[0,2,5],fov:60}),(0,T.jsx)(k,{}),(0,T.jsx)(`color`,{attach:`background`,args:[`#050014`]}),(0,T.jsx)(h,{radius:100,depth:50,count:3e3,factor:4,saturation:1,fade:!0,speed:1}),(0,T.jsx)(D,{}),(0,T.jsx)(O,{}),(0,T.jsxs)(y,{children:[(0,T.jsx)(g,{luminanceThreshold:.2,luminanceSmoothing:.9,intensity:1.8,mipmapBlur:!0}),(0,T.jsx)(v,{blendFunction:b.NORMAL,offset:new r(.001,.001)}),(0,T.jsx)(_,{eskil:!1,offset:.1,darkness:1.1})]})]})}function j(){let[e,t]=(0,S.useState)(!1);return(0,T.jsx)(`div`,{className:`relative w-screen h-screen bg-transparent overflow-hidden font-sans pointer-events-none`,children:(0,T.jsxs)(`div`,{className:`absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-16 pointer-events-none`,children:[(0,T.jsxs)(`header`,{className:`flex justify-between items-start w-full`,children:[(0,T.jsxs)(`div`,{children:[(0,T.jsx)(`h1`,{className:`text-5xl md:text-7xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#ff00ff] to-[#00ffff] drop-shadow-[0_0_20px_rgba(255,0,255,0.4)]`,children:`OUTRUN`}),(0,T.jsx)(`h2`,{className:`text-xl md:text-2xl font-light tracking-[0.6em] text-white mt-2 opacity-90`,children:`SYNTHWAVE_OS`})]}),(0,T.jsxs)(`div`,{className:`text-right flex flex-col items-end`,children:[(0,T.jsx)(`div`,{className:`text-[#00ffff] font-mono tracking-widest text-xs md:text-sm opacity-70 mb-3`,children:`SYS. STATUS: OPTIMAL`}),(0,T.jsxs)(`div`,{className:`flex gap-3`,children:[(0,T.jsx)(`div`,{className:`w-2 h-2 rounded-full bg-[#ff00ff] animate-pulse`}),(0,T.jsx)(`div`,{className:`w-2 h-2 rounded-full bg-[#00ffff] animate-pulse delay-75`}),(0,T.jsx)(`div`,{className:`w-2 h-2 rounded-full bg-white animate-pulse delay-150`})]})]})]}),(0,T.jsx)(`footer`,{className:`flex justify-center mb-4 md:mb-10 pointer-events-auto`,children:(0,T.jsxs)(`button`,{onClick:()=>{if(e)return;t(!0);let n={val:2};x.to(n,{val:15,duration:1.5,ease:`power3.in`,onUpdate:()=>window.dispatchEvent(new CustomEvent(`synthwave-speed`,{detail:n.val})),onComplete:()=>{x.to(n,{val:2,duration:3,ease:`power2.out`,onUpdate:()=>window.dispatchEvent(new CustomEvent(`synthwave-speed`,{detail:n.val})),onComplete:()=>t(!1)})}})},disabled:e,className:`
              relative overflow-hidden px-10 py-4 md:px-16 md:py-5 rounded-full
              border border-white/20 backdrop-blur-xl
              text-white font-bold tracking-[0.3em] uppercase text-sm md:text-base
              transition-all duration-500
              hover:shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:border-[#00ffff]/50
              ${e?`bg-white/10 scale-95 shadow-[0_0_60px_rgba(255,0,255,0.7)] border-[#ff00ff]/60`:`bg-black/30 hover:bg-white/10`}
            `,children:[(0,T.jsx)(`span`,{className:`relative z-10 text-shadow-sm`,children:e?`WARP SPEED ACTIVE`:`ENGAGE OVERDRIVE`}),(0,T.jsx)(`div`,{className:`absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/15 to-transparent rounded-t-full`})]})})]})})}export{A as Scene,j as default};