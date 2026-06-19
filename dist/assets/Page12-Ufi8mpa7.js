import{n as e,s as t,t as n}from"./jsx-runtime-BseJUIpC.js";import{At as r,G as i,Rt as a,_ as o,_t as s,i as c,jt as l,o as u,q as d,t as f,y as p}from"./index-zjQFplhl.js";import{r as m,t as h}from"./PerspectiveCamera-BxcnIKMz.js";import{n as g,t as _}from"./Environment-D0OZgzcQ.js";import{t as v}from"./Text-kOassyv7.js";import{t as y}from"./constants-VL15cH6_.js";import{t as b}from"./MeshTransmissionMaterial-CwNTGPBc.js";import{a as x,r as S,t as C}from"./dist-BzUBKrRp.js";import{t as w}from"./gsap-D_956-p2.js";var T=class extends s{constructor(){super({uniforms:{depth:{value:null},opacity:{value:1},attenuation:{value:2.5},anglePower:{value:12},spotPosition:{value:new l(0,0,0)},lightColor:{value:new o(`white`)},cameraNear:{value:0},cameraFar:{value:1},resolution:{value:new r(0,0)}},transparent:!0,depthWrite:!1,vertexShader:`
        varying vec3 vNormal;
        varying float vViewZ;
        varying float vIntensity;
        uniform vec3 spotPosition;
        uniform float attenuation;

        #include <common>
        #include <logdepthbuf_pars_vertex>

        void main() {
          // compute intensity
          vNormal = normalize(normalMatrix * normal);
          vec4 worldPosition = modelMatrix * vec4(position, 1);
          vec4 viewPosition = viewMatrix * worldPosition;
          vViewZ = viewPosition.z;

          vIntensity = 1.0 - saturate(distance(worldPosition.xyz, spotPosition) / attenuation);

          gl_Position = projectionMatrix * viewPosition;

          #include <logdepthbuf_vertex>
        }
      `,fragmentShader:`
        varying vec3 vNormal;
        varying float vViewZ;
        varying float vIntensity;

        uniform vec3 lightColor;
        uniform float anglePower;
        uniform sampler2D depth;
        uniform vec2 resolution;
        uniform float cameraNear;
        uniform float cameraFar;
        uniform float opacity;

        #include <packing>
        #include <logdepthbuf_pars_fragment>

        float readDepth(sampler2D depthSampler, vec2 uv) {
          float fragCoordZ = texture(depthSampler, uv).r;

          // https://github.com/mrdoob/three.js/issues/23072
          #ifdef USE_LOGDEPTHBUF
            float viewZ = 1.0 - exp2(fragCoordZ * log(cameraFar + 1.0) / log(2.0));
          #else
            float viewZ = perspectiveDepthToViewZ(fragCoordZ, cameraNear, cameraFar);
          #endif

          return viewZ;
        }

        void main() {
          #include <logdepthbuf_fragment>

          vec3 normal = vec3(vNormal.x, vNormal.y, abs(vNormal.z));
          float angleIntensity = pow(dot(normal, vec3(0, 0, 1)), anglePower);
          float intensity = vIntensity * angleIntensity;

          // fades when z is close to sampled depth, meaning the cone is intersecting existing geometry
          bool isSoft = resolution[0] > 0.0 && resolution[1] > 0.0;
          if (isSoft) {
            vec2 uv = gl_FragCoord.xy / resolution;
            intensity *= smoothstep(0.0, 1.0, vViewZ - readDepth(depth, uv));
          }

          gl_FragColor = vec4(lightColor, intensity * opacity);

          #include <tonemapping_fragment>
          #include <${y>=154?`colorspace_fragment`:`encodings_fragment`}>
        }
      `})}},E=t(e());function D({opacity:e=1,radiusTop:t,radiusBottom:n,depthBuffer:r,color:i=`white`,distance:a=5,angle:o=.15,attenuation:s=5,anglePower:f=5}){let m=E.useRef(null),h=u(e=>e.size),g=u(e=>e.camera),_=u(e=>e.viewport.dpr),[v]=E.useState(()=>new T),[y]=E.useState(()=>new l);t=t===void 0?.1:t,n=n===void 0?o*7:n,c(()=>{v.uniforms.spotPosition.value.copy(m.current.getWorldPosition(y)),m.current.lookAt(m.current.parent.target.getWorldPosition(y))});let b=E.useMemo(()=>{let e=new p(t,n,a,128,64,!0);return e.applyMatrix4(new d().makeTranslation(0,-a/2,0)),e.applyMatrix4(new d().makeRotationX(-Math.PI/2)),e},[a,t,n]);return E.createElement(E.Fragment,null,E.createElement(`mesh`,{ref:m,geometry:b,raycast:()=>null},E.createElement(`primitive`,{object:v,attach:`material`,"uniforms-opacity-value":e,"uniforms-lightColor-value":i,"uniforms-attenuation-value":s,"uniforms-anglePower-value":f,"uniforms-depth-value":r,"uniforms-cameraNear-value":g.near,"uniforms-cameraFar-value":g.far,"uniforms-resolution-value":r?[h.width*_,h.height*_]:[0,0]})))}var O=E.forwardRef(({opacity:e=1,radiusTop:t,radiusBottom:n,depthBuffer:r,color:i=`white`,distance:a=5,angle:o=.15,attenuation:s=5,anglePower:c=5,volumetric:l=!0,debug:u=!1,children:d,...f},p)=>{let h=E.useRef(null);return E.useImperativeHandle(p,()=>h.current,[]),E.createElement(`group`,null,u&&h.current&&E.createElement(`spotLightHelper`,{args:[h.current]}),E.createElement(`spotLight`,m({ref:h,angle:o,color:i,distance:a,castShadow:!0},f),l&&E.createElement(D,{debug:u,opacity:e,radiusTop:t,radiusBottom:n,depthBuffer:r,color:i,distance:a,angle:o,attenuation:s,anglePower:c})),d&&E.cloneElement(d,{spotlightRef:h,debug:u}))}),k=E.forwardRef(({light:e,args:t,map:n,toneMapped:r=!1,color:i=`white`,form:a=`rect`,intensity:o=1,scale:s=1,target:c=[0,0,0],children:u,...d},p)=>{let h=E.useRef(null);return E.useImperativeHandle(p,()=>h.current,[]),E.useLayoutEffect(()=>{!u&&!d.material&&(f(h.current.material,{color:i}),h.current.material.color.multiplyScalar(o))},[i,o,u,d.material]),E.useLayoutEffect(()=>{d.rotation||h.current.quaternion.identity(),c&&!d.rotation&&(typeof c==`boolean`?h.current.lookAt(0,0,0):h.current.lookAt(Array.isArray(c)?new l(...c):c))},[c,d.rotation]),s=Array.isArray(s)&&s.length===2?[s[0],s[1],1]:s,E.createElement(`mesh`,m({ref:h,scale:s},d),a===`circle`?E.createElement(`ringGeometry`,{args:t||[0,.5,64]}):a===`ring`?E.createElement(`ringGeometry`,{args:t||[.25,.5,64]}):a===`rect`||a===`plane`?E.createElement(`planeGeometry`,{args:t||[1,1]}):a===`box`?E.createElement(`boxGeometry`,{args:t||[1,1,1]}):E.createElement(a,{args:t}),u||E.createElement(`meshBasicMaterial`,{toneMapped:r,map:n,side:2}),e&&E.createElement(`pointLight`,m({castShadow:!0},e)))}),A=n(),j=[{color:`#05d9e8`,text:`01. PORTAL`,pos:[-12,4,-10],rot:[0,Math.PI/6,0],delay:0},{color:`#f472b6`,text:`02. LIQUID`,pos:[-6,6,-15],rot:[0,Math.PI/12,0],delay:.2},{color:`#ffffff`,text:`03. COSMOS`,pos:[0,8,-20],rot:[0,0,0],delay:.4},{color:`#ff2a6d`,text:`04. BRUTAL`,pos:[6,6,-15],rot:[0,-Math.PI/12,0],delay:.6},{color:`#d97706`,text:`05. ZEN`,pos:[12,4,-10],rot:[0,-Math.PI/6,0],delay:.8}];function M({color:e,text:t,position:n,rotation:r,delay:i}){let a=(0,E.useRef)(null);return(0,E.useEffect)(()=>{a.current&&w.fromTo(a.current.position,{y:-20},{y:n[1],duration:4,ease:`power3.out`,delay:i+1})},[n,i]),(0,A.jsx)(`group`,{ref:a,position:n,rotation:r,children:(0,A.jsxs)(g,{speed:2,rotationIntensity:.1,floatIntensity:.5,children:[(0,A.jsxs)(`mesh`,{position:[0,0,-.5],children:[(0,A.jsx)(`boxGeometry`,{args:[1.8,8.8,.5]}),(0,A.jsx)(`meshBasicMaterial`,{color:e,transparent:!0,opacity:.5})]}),(0,A.jsxs)(`mesh`,{castShadow:!0,receiveShadow:!0,children:[(0,A.jsx)(`boxGeometry`,{args:[2,9,1]}),(0,A.jsx)(b,{backside:!0,thickness:2,roughness:.1,transmission:1,ior:1.2,chromaticAberration:.1,color:`#ffffff`})]}),(0,A.jsx)(v,{position:[0,0,.6],fontSize:.3,color:`#ffffff`,anchorX:`center`,children:t}),(0,A.jsx)(O,{position:[0,-5,0],angle:.2,penumbra:1,intensity:5,color:e,castShadow:!0,distance:50})]})})}function N(){return(0,A.jsxs)(`mesh`,{rotation:[-Math.PI/2,0,0],position:[0,-.1,0],receiveShadow:!0,children:[(0,A.jsx)(`planeGeometry`,{args:[100,100]}),(0,A.jsx)(`meshStandardMaterial`,{color:`#050505`,metalness:.8,roughness:.1})]})}function P(){let e=(0,E.useRef)(null),t=(0,E.useMemo)(()=>new l(0,5,25),[]),n=(0,E.useMemo)(()=>new l(0,1,10),[]);return c((r,a)=>{e.current&&(n.lerp(t,a*.2),e.current.position.copy(n),e.current.rotation.x=i.lerp(e.current.rotation.x,-.1,a*.2))}),(0,A.jsx)(h,{ref:e,makeDefault:!0,fov:45,position:[0,1,10]})}function F(){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(P,{}),(0,A.jsx)(`color`,{attach:`background`,args:[`#020202`]}),(0,A.jsx)(`fog`,{attach:`fog`,args:[`#020202`,10,50]}),(0,A.jsx)(`ambientLight`,{intensity:.1}),(0,A.jsx)(_,{resolution:256,children:(0,A.jsxs)(`group`,{rotation:[-Math.PI/2,0,0],children:[(0,A.jsx)(k,{intensity:4,form:`ring`,color:`white`,rotation:[Math.PI/2,0,0],position:[0,5,-9],scale:[10,10,1]}),(0,A.jsx)(k,{intensity:2,form:`rect`,color:`cyan`,rotation:[0,Math.PI/2,0],position:[-10,5,0],scale:[20,10,1]}),(0,A.jsx)(k,{intensity:2,form:`rect`,color:`magenta`,rotation:[0,-Math.PI/2,0],position:[10,5,0],scale:[20,10,1]})]})}),(0,A.jsx)(N,{}),j.map((e,t)=>(0,A.jsx)(M,{color:e.color,text:e.text,position:e.pos,rotation:e.rot,delay:e.delay},t)),(0,A.jsxs)(S,{children:[(0,A.jsx)(x,{luminanceThreshold:.2,luminanceSmoothing:.9,intensity:2.5}),(0,A.jsx)(C,{opacity:.04})]})]})}function I(){return(0,A.jsx)(`div`,{className:`relative w-screen h-screen bg-transparent overflow-hidden text-white font-sans pointer-events-none`,children:(0,A.jsxs)(`div`,{className:`absolute inset-0 z-10 flex flex-col items-center justify-between p-12`,children:[(0,A.jsxs)(`header`,{className:`w-full flex justify-between items-start opacity-50`,children:[(0,A.jsx)(`div`,{className:`text-xs tracking-[0.5em] uppercase`,children:`Genesis System`}),(0,A.jsx)(`div`,{className:`text-xs tracking-[0.5em] uppercase`,children:`End of Line`})]}),(0,A.jsx)(`footer`,{className:`w-full text-center`,children:(0,A.jsxs)(a.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:2,delay:6},children:[(0,A.jsx)(`h1`,{className:`text-4xl md:text-6xl font-light tracking-[0.5em] uppercase`,children:`Ascension`}),(0,A.jsx)(`p`,{className:`mt-6 text-sm tracking-widest text-white/50`,children:`The journey is the destination.`})]})})]})})}export{F as Scene,I as default};