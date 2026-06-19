import{n as e,s as t}from"./jsx-runtime-BseJUIpC.js";import{At as n,G as r,Mt as i,_ as a,_t as o,i as s,jt as c,o as l,r as u}from"./index-zjQFplhl.js";import{r as d}from"./PerspectiveCamera-BxcnIKMz.js";import{t as f}from"./constants-VL15cH6_.js";var p=t(e()),m=class extends o{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${f>=154?`colorspace_fragment`:`encodings_fragment`}>
        }
      `})}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(e){this.uniforms.pixelRatio.value=e}},h=e=>e&&e.constructor===Float32Array,g=e=>[e.r,e.g,e.b],_=e=>e instanceof n||e instanceof c||e instanceof i,v=e=>Array.isArray(e)?e:_(e)?e.toArray():[e,e,e];function y(e,t,n){return p.useMemo(()=>{if(t!==void 0){if(h(t))return t;if(t instanceof a){let n=Array.from({length:e*3},()=>g(t)).flat();return Float32Array.from(n)}else if(_(t)||Array.isArray(t)){let n=Array.from({length:e*3},()=>v(t)).flat();return Float32Array.from(n)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},n)},[t])}var b=p.forwardRef(({noise:e=1,count:t=100,speed:n=1,opacity:i=1,scale:o=1,size:c,color:f,children:g,..._},b)=>{p.useMemo(()=>u({SparklesImplMaterial:m}),[]);let x=p.useRef(null),S=l(e=>e.viewport.dpr),C=v(o),w=p.useMemo(()=>Float32Array.from(Array.from({length:t},()=>C.map(r.randFloatSpread)).flat()),[t,...C]),T=y(t,c,Math.random),E=y(t,i),D=y(t,n),O=y(t*3,e),k=y(f===void 0?t*3:t,h(f)?f:new a(f),()=>1);return s(e=>{x.current&&x.current.material&&(x.current.material.time=e.clock.elapsedTime)}),p.useImperativeHandle(b,()=>x.current,[]),p.createElement(`points`,d({key:`particle-${t}-${JSON.stringify(o)}`},_,{ref:x}),p.createElement(`bufferGeometry`,null,p.createElement(`bufferAttribute`,{attach:`attributes-position`,args:[w,3]}),p.createElement(`bufferAttribute`,{attach:`attributes-size`,args:[T,1]}),p.createElement(`bufferAttribute`,{attach:`attributes-opacity`,args:[E,1]}),p.createElement(`bufferAttribute`,{attach:`attributes-speed`,args:[D,1]}),p.createElement(`bufferAttribute`,{attach:`attributes-color`,args:[k,3]}),p.createElement(`bufferAttribute`,{attach:`attributes-noise`,args:[O,3]})),g||p.createElement(`sparklesImplMaterial`,{transparent:!0,pixelRatio:S,depthWrite:!1}))});export{b as t};