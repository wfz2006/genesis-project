import{n as e,s as t,t as n}from"./jsx-runtime-BseJUIpC.js";import{At as r,Ct as i,D as a,E as o,J as s,L as c,M as l,Mt as u,Pt as d,Q as f,Rt as p,St as m,Y as h,_ as g,_t as _,a as v,at as y,ct as b,f as x,gt as S,h as C,i as ee,jt as w,kt as te,o as T,ot as ne,p as E,q as D,r as re,t as ie,tt as O,w as ae,wt as k}from"./index-zjQFplhl.js";import{r as A,t as j}from"./PerspectiveCamera-BxcnIKMz.js";import{t as M}from"./use-gesture-react.esm-ramlGK1N.js";import{n as N,t as P}from"./Environment-D0OZgzcQ.js";import{t as F}from"./constants-VL15cH6_.js";import{t as I}from"./Sparkles-B-ayrSUE.js";import{a as L,n as R,r as z}from"./dist-BzUBKrRp.js";var B=t(e()),V=new w,H=new r,U=new w,W=new w,G=new w,K=new ne,q=B.forwardRef(({autoTransform:e=!0,matrix:t,axisLock:n,dragLimits:r,onHover:i,onDragStart:a,onDrag:o,onDragEnd:s,children:c,dragConfig:l,...u},d)=>{let f=T(e=>e.controls),{camera:p,size:m,raycaster:h,invalidate:g}=T(),_=B.useRef(null),v=M({onHover:({hovering:e})=>i&&i(e??!1),onDragStart:({event:e})=>{f&&(f.enabled=!1);let{point:t}=e;_.current.matrix.decompose(V,new b,new w),U.copy(t),W.copy(U).sub(V),a&&a(V),g()},onDrag:({xy:[t,i],intentional:a})=>{if(!a)return;let s=(t-m.left)/m.width*2-1,c=-((i-m.top)/m.height)*2+1;if(H.set(s,c),h.setFromCamera(H,p),!n)p.getWorldDirection(G).negate();else switch(n){case`x`:G.set(1,0,0);break;case`y`:G.set(0,1,0);break;case`z`:G.set(0,0,1);break}K.setFromNormalAndCoplanarPoint(G,U),h.ray.intersectPlane(K,U);let l=_.current.matrix.clone(),u=_.current.matrixWorld.clone(),d=new w(U.x-W.x,U.y-W.y,U.z-W.z);if(r&&(d.x=r[0]?Math.max(Math.min(d.x,r[0][1]),r[0][0]):d.x,d.y=r[1]?Math.max(Math.min(d.y,r[1][1]),r[1][0]):d.y,d.z=r[2]?Math.max(Math.min(d.z,r[2][1]),r[2][0]):d.z),e){_.current.matrix.setPosition(d);let e=_.current.matrix.clone().multiply(l.invert()),t=_.current.matrix.clone().multiply(u.invert());o&&o(_.current.matrix,e,_.current.matrixWorld,t)}else{let e=new D().copy(_.current.matrix);e.setPosition(d);let t=e.clone().multiply(l.invert()),n=e.clone().multiply(u.invert());o&&o(e,t,_.current.matrixWorld,n)}g()},onDragEnd:()=>{f&&(f.enabled=!0),s&&s(),g()}},{drag:{filterTaps:!0,threshold:1,...typeof l==`object`?l:{}}});return B.useImperativeHandle(d,()=>_.current,[]),B.useLayoutEffect(()=>{t&&(_.current.matrix=t)},[t]),B.createElement(`group`,A({ref:_},v(),{matrix:t,matrixAutoUpdate:!1},u),c)}),J=e=>e===Object(e)&&!Array.isArray(e)&&typeof e!=`function`;function Y(e,t){let n=T(e=>e.gl),r=v(i,J(e)?Object.values(e):e);return(0,B.useLayoutEffect)(()=>{t?.(r)},[t]),(0,B.useEffect)(()=>{if(`initTexture`in n){let e=[];Array.isArray(r)?e=r:r instanceof m?e=[r]:J(r)&&(e=Object.values(r)),e.forEach(e=>{e instanceof m&&n.initTexture(e)})}},[n,r]),(0,B.useMemo)(()=>{if(J(e)){let t={},n=0;for(let i in e)t[i]=r[n++];return t}else return r},[e,r])}Y.preload=e=>v.preload(i,e),Y.clear=e=>v.clear(i,e);var oe=(e,t)=>{e.updateRanges[0]=t},se=class extends _{constructor(e=new r){super({uniforms:{inputBuffer:new k(null),depthBuffer:new k(null),resolution:new k(new r),texelSize:new k(new r),halfTexelSize:new k(new r),kernel:new k(0),scale:new k(1),cameraNear:new k(0),cameraFar:new k(1),minDepthThreshold:new k(0),maxDepthThreshold:new k(1),depthScale:new k(0),depthToBlurRatioBias:new k(.25)},fragmentShader:`#include <common>
        #include <dithering_pars_fragment>      
        uniform sampler2D inputBuffer;
        uniform sampler2D depthBuffer;
        uniform float cameraNear;
        uniform float cameraFar;
        uniform float minDepthThreshold;
        uniform float maxDepthThreshold;
        uniform float depthScale;
        uniform float depthToBlurRatioBias;
        varying vec2 vUv;
        varying vec2 vUv0;
        varying vec2 vUv1;
        varying vec2 vUv2;
        varying vec2 vUv3;

        void main() {
          float depthFactor = 0.0;
          
          #ifdef USE_DEPTH
            vec4 depth = texture2D(depthBuffer, vUv);
            depthFactor = smoothstep(minDepthThreshold, maxDepthThreshold, 1.0-(depth.r * depth.a));
            depthFactor *= depthScale;
            depthFactor = max(0.0, min(1.0, depthFactor + 0.25));
          #endif
          
          vec4 sum = texture2D(inputBuffer, mix(vUv0, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv1, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv2, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv3, vUv, depthFactor));
          gl_FragColor = sum * 0.25 ;

          #include <dithering_fragment>
          #include <tonemapping_fragment>
          #include <${F>=154?`colorspace_fragment`:`encodings_fragment`}>
        }`,vertexShader:`uniform vec2 texelSize;
        uniform vec2 halfTexelSize;
        uniform float kernel;
        uniform float scale;
        varying vec2 vUv;
        varying vec2 vUv0;
        varying vec2 vUv1;
        varying vec2 vUv2;
        varying vec2 vUv3;

        void main() {
          vec2 uv = position.xy * 0.5 + 0.5;
          vUv = uv;

          vec2 dUv = (texelSize * vec2(kernel) + halfTexelSize) * scale;
          vUv0 = vec2(uv.x - dUv.x, uv.y + dUv.y);
          vUv1 = vec2(uv.x + dUv.x, uv.y + dUv.y);
          vUv2 = vec2(uv.x + dUv.x, uv.y - dUv.y);
          vUv3 = vec2(uv.x - dUv.x, uv.y - dUv.y);

          gl_Position = vec4(position.xy, 1.0, 1.0);
        }`,blending:0,depthWrite:!1,depthTest:!1}),this.toneMapped=!1,this.setTexelSize(e.x,e.y),this.kernel=new Float32Array([0,1,2,2,3])}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t),this.uniforms.halfTexelSize.value.set(e,t).multiplyScalar(.5)}setResolution(e){this.uniforms.resolution.value.copy(e)}},ce=class{constructor({gl:e,resolution:t,width:n=500,height:i=500,minDepthThreshold:a=0,maxDepthThreshold:o=1,depthScale:u=0,depthToBlurRatioBias:f=.25}){this.renderToScreen=!1,this.renderTargetA=new d(t,t,{minFilter:c,magFilter:c,stencilBuffer:!1,depthBuffer:!1,type:l}),this.renderTargetB=this.renderTargetA.clone(),this.convolutionMaterial=new se,this.convolutionMaterial.setTexelSize(1/n,1/i),this.convolutionMaterial.setResolution(new r(n,i)),this.scene=new S,this.camera=new C,this.convolutionMaterial.uniforms.minDepthThreshold.value=a,this.convolutionMaterial.uniforms.maxDepthThreshold.value=o,this.convolutionMaterial.uniforms.depthScale.value=u,this.convolutionMaterial.uniforms.depthToBlurRatioBias.value=f,this.convolutionMaterial.defines.USE_DEPTH=u>0;let p=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),m=new Float32Array([0,0,2,0,0,2]),h=new E;h.setAttribute(`position`,new x(p,3)),h.setAttribute(`uv`,new x(m,2)),this.screen=new s(h,this.convolutionMaterial),this.screen.frustumCulled=!1,this.scene.add(this.screen)}render(e,t,n){let r=this.scene,i=this.camera,a=this.renderTargetA,o=this.renderTargetB,s=this.convolutionMaterial,c=s.uniforms;c.depthBuffer.value=t.depthTexture;let l=s.kernel,u=t,d,f,p;for(f=0,p=l.length-1;f<p;++f)d=f&1?o:a,c.kernel.value=l[f],c.inputBuffer.value=u.texture,e.setRenderTarget(d),e.render(r,i),u=d;c.kernel.value=l[f],c.inputBuffer.value=u.texture,e.setRenderTarget(this.renderToScreen?null:n),e.render(r,i)}},le=class extends O{constructor(e={}){super(e),this._tDepth={value:null},this._distortionMap={value:null},this._tDiffuse={value:null},this._tDiffuseBlur={value:null},this._textureMatrix={value:null},this._hasBlur={value:!1},this._mirror={value:0},this._mixBlur={value:0},this._blurStrength={value:.5},this._minDepthThreshold={value:.9},this._maxDepthThreshold={value:1},this._depthScale={value:0},this._depthToBlurRatioBias={value:.25},this._distortion={value:1},this._mixContrast={value:1},this.setValues(e)}onBeforeCompile(e){var t;(t=e.defines)!=null&&t.USE_UV||(e.defines.USE_UV=``),e.uniforms.hasBlur=this._hasBlur,e.uniforms.tDiffuse=this._tDiffuse,e.uniforms.tDepth=this._tDepth,e.uniforms.distortionMap=this._distortionMap,e.uniforms.tDiffuseBlur=this._tDiffuseBlur,e.uniforms.textureMatrix=this._textureMatrix,e.uniforms.mirror=this._mirror,e.uniforms.mixBlur=this._mixBlur,e.uniforms.mixStrength=this._blurStrength,e.uniforms.minDepthThreshold=this._minDepthThreshold,e.uniforms.maxDepthThreshold=this._maxDepthThreshold,e.uniforms.depthScale=this._depthScale,e.uniforms.depthToBlurRatioBias=this._depthToBlurRatioBias,e.uniforms.distortion=this._distortion,e.uniforms.mixContrast=this._mixContrast,e.vertexShader=`
        uniform mat4 textureMatrix;
        varying vec4 my_vUv;
      ${e.vertexShader}`,e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
        my_vUv = textureMatrix * vec4( position, 1.0 );
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );`),e.fragmentShader=`
        uniform sampler2D tDiffuse;
        uniform sampler2D tDiffuseBlur;
        uniform sampler2D tDepth;
        uniform sampler2D distortionMap;
        uniform float distortion;
        uniform float cameraNear;
			  uniform float cameraFar;
        uniform bool hasBlur;
        uniform float mixBlur;
        uniform float mirror;
        uniform float mixStrength;
        uniform float minDepthThreshold;
        uniform float maxDepthThreshold;
        uniform float mixContrast;
        uniform float depthScale;
        uniform float depthToBlurRatioBias;
        varying vec4 my_vUv;
        ${e.fragmentShader}`,e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>

      float distortionFactor = 0.0;
      #ifdef USE_DISTORTION
        distortionFactor = texture2D(distortionMap, vUv).r * distortion;
      #endif

      vec4 new_vUv = my_vUv;
      new_vUv.x += distortionFactor;
      new_vUv.y += distortionFactor;

      vec4 base = texture2DProj(tDiffuse, new_vUv);
      vec4 blur = texture2DProj(tDiffuseBlur, new_vUv);

      vec4 merge = base;

      #ifdef USE_NORMALMAP
        vec2 normal_uv = vec2(0.0);
        vec4 normalColor = texture2D(normalMap, vUv * normalScale);
        vec3 my_normal = normalize( vec3( normalColor.r * 2.0 - 1.0, normalColor.b,  normalColor.g * 2.0 - 1.0 ) );
        vec3 coord = new_vUv.xyz / new_vUv.w;
        normal_uv = coord.xy + coord.z * my_normal.xz * 0.05;
        vec4 base_normal = texture2D(tDiffuse, normal_uv);
        vec4 blur_normal = texture2D(tDiffuseBlur, normal_uv);
        merge = base_normal;
        blur = blur_normal;
      #endif

      float depthFactor = 0.0001;
      float blurFactor = 0.0;

      #ifdef USE_DEPTH
        vec4 depth = texture2DProj(tDepth, new_vUv);
        depthFactor = smoothstep(minDepthThreshold, maxDepthThreshold, 1.0-(depth.r * depth.a));
        depthFactor *= depthScale;
        depthFactor = max(0.0001, min(1.0, depthFactor));

        #ifdef USE_BLUR
          blur = blur * min(1.0, depthFactor + depthToBlurRatioBias);
          merge = merge * min(1.0, depthFactor + 0.5);
        #else
          merge = merge * depthFactor;
        #endif

      #endif

      float reflectorRoughnessFactor = roughness;
      #ifdef USE_ROUGHNESSMAP
        vec4 reflectorTexelRoughness = texture2D( roughnessMap, vUv );
        reflectorRoughnessFactor *= reflectorTexelRoughness.g;
      #endif

      #ifdef USE_BLUR
        blurFactor = min(1.0, mixBlur * reflectorRoughnessFactor);
        merge = mix(merge, blur, blurFactor);
      #endif

      vec4 newMerge = vec4(0.0, 0.0, 0.0, 1.0);
      newMerge.r = (merge.r - 0.5) * mixContrast + 0.5;
      newMerge.g = (merge.g - 0.5) * mixContrast + 0.5;
      newMerge.b = (merge.b - 0.5) * mixContrast + 0.5;

      diffuseColor.rgb = diffuseColor.rgb * ((1.0 - min(1.0, mirror)) + newMerge.rgb * mixStrength);
      `)}get tDiffuse(){return this._tDiffuse.value}set tDiffuse(e){this._tDiffuse.value=e}get tDepth(){return this._tDepth.value}set tDepth(e){this._tDepth.value=e}get distortionMap(){return this._distortionMap.value}set distortionMap(e){this._distortionMap.value=e}get tDiffuseBlur(){return this._tDiffuseBlur.value}set tDiffuseBlur(e){this._tDiffuseBlur.value=e}get textureMatrix(){return this._textureMatrix.value}set textureMatrix(e){this._textureMatrix.value=e}get hasBlur(){return this._hasBlur.value}set hasBlur(e){this._hasBlur.value=e}get mirror(){return this._mirror.value}set mirror(e){this._mirror.value=e}get mixBlur(){return this._mixBlur.value}set mixBlur(e){this._mixBlur.value=e}get mixStrength(){return this._blurStrength.value}set mixStrength(e){this._blurStrength.value=e}get minDepthThreshold(){return this._minDepthThreshold.value}set minDepthThreshold(e){this._minDepthThreshold.value=e}get maxDepthThreshold(){return this._maxDepthThreshold.value}set maxDepthThreshold(e){this._maxDepthThreshold.value=e}get depthScale(){return this._depthScale.value}set depthScale(e){this._depthScale.value=e}get depthToBlurRatioBias(){return this._depthToBlurRatioBias.value}set depthToBlurRatioBias(e){this._depthToBlurRatioBias.value=e}get distortion(){return this._distortion.value}set distortion(e){this._distortion.value=e}get mixContrast(){return this._mixContrast.value}set mixContrast(e){this._mixContrast.value=e}},ue=B.forwardRef(({mixBlur:e=0,mixStrength:t=1,resolution:n=256,blur:r=[0,0],minDepthThreshold:i=.9,maxDepthThreshold:a=1,depthScale:s=0,depthToBlurRatioBias:f=.25,mirror:p=0,distortion:m=1,mixContrast:h=1,distortionMap:g,reflectorOffset:_=0,...v},b)=>{re({MeshReflectorMaterialImpl:le});let x=T(({gl:e})=>e),S=T(({camera:e})=>e),C=T(({scene:e})=>e);r=Array.isArray(r)?r:[r,r];let E=r[0]+r[1]>0,ie=r[0],O=r[1],k=B.useRef(null);B.useImperativeHandle(b,()=>k.current,[]);let[j]=B.useState(()=>new ne),[M]=B.useState(()=>new w),[N]=B.useState(()=>new w),[P]=B.useState(()=>new w),[F]=B.useState(()=>new D),[I]=B.useState(()=>new w(0,0,-1)),[L]=B.useState(()=>new u),[R]=B.useState(()=>new w),[z]=B.useState(()=>new w),[V]=B.useState(()=>new u),[H]=B.useState(()=>new D),[U]=B.useState(()=>new y),W=B.useCallback(()=>{var e;let t=k.current.parent||((e=k.current)==null||(e=e.__r3f.parent)==null?void 0:e.object);if(!t||(N.setFromMatrixPosition(t.matrixWorld),P.setFromMatrixPosition(S.matrixWorld),F.extractRotation(t.matrixWorld),M.set(0,0,1),M.applyMatrix4(F),N.addScaledVector(M,_),R.subVectors(N,P),R.dot(M)>0))return;R.reflect(M).negate(),R.add(N),F.extractRotation(S.matrixWorld),I.set(0,0,-1),I.applyMatrix4(F),I.add(P),z.subVectors(N,I),z.reflect(M).negate(),z.add(N),U.position.copy(R),U.up.set(0,1,0),U.up.applyMatrix4(F),U.up.reflect(M),U.lookAt(z),U.far=S.far,U.updateMatrixWorld(),U.projectionMatrix.copy(S.projectionMatrix),H.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),H.multiply(U.projectionMatrix),H.multiply(U.matrixWorldInverse),H.multiply(t.matrixWorld),j.setFromNormalAndCoplanarPoint(M,N),j.applyMatrix4(U.matrixWorldInverse),L.set(j.normal.x,j.normal.y,j.normal.z,j.constant);let n=U.projectionMatrix;V.x=(Math.sign(L.x)+n.elements[8])/n.elements[0],V.y=(Math.sign(L.y)+n.elements[9])/n.elements[5],V.z=-1,V.w=(1+n.elements[10])/n.elements[14],L.multiplyScalar(2/L.dot(V)),n.elements[2]=L.x,n.elements[6]=L.y,n.elements[10]=L.z+1,n.elements[14]=L.w},[S,_]),[G,K,q,J]=B.useMemo(()=>{let r={minFilter:c,magFilter:c,type:l},u=new d(n,n,r);u.depthBuffer=!0,u.depthTexture=new o(n,n),u.depthTexture.format=ae,u.depthTexture.type=te;let _=new d(n,n,r);return[u,_,new ce({gl:x,resolution:n,width:ie,height:O,minDepthThreshold:i,maxDepthThreshold:a,depthScale:s,depthToBlurRatioBias:f}),{mirror:p,textureMatrix:H,mixBlur:e,tDiffuse:u.texture,tDepth:u.depthTexture,tDiffuseBlur:_.texture,hasBlur:E,mixStrength:t,minDepthThreshold:i,maxDepthThreshold:a,depthScale:s,depthToBlurRatioBias:f,distortion:m,distortionMap:g,mixContrast:h,"defines-USE_BLUR":E?``:void 0,"defines-USE_DEPTH":s>0?``:void 0,"defines-USE_DISTORTION":g?``:void 0}]},[x,ie,O,H,n,p,E,e,t,i,a,s,f,m,g,h]);return ee(()=>{var e;let t=k.current.parent||((e=k.current)==null||(e=e.__r3f.parent)==null?void 0:e.object);if(!t)return;t.visible=!1;let n=x.xr.enabled,r=x.shadowMap.autoUpdate;W(),x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(G),x.state.buffers.depth.setMask(!0),x.autoClear||x.clear(),x.render(C,U),E&&q.render(x,G,K),x.xr.enabled=n,x.shadowMap.autoUpdate=r,t.visible=!0,x.setRenderTarget(null)}),B.createElement(`meshReflectorMaterialImpl`,A({attach:`material`,key:`key`+J[`defines-USE_BLUR`]+J[`defines-USE_DEPTH`]+J[`defines-USE_DISTORTION`],ref:k},J,v))}),de=`https://rawcdn.githack.com/pmndrs/drei-assets/9225a9f1fbd449d9411125c2f419b843d0308c9f/cloud.png`,fe=new D,X=new w,Z=new b,pe=new w,me=new b,Q=new w,he=B.createContext(null),ge=B.forwardRef(({children:e,material:t=f,texture:n=de,range:r,limit:i=200,frustumCulled:o,...s},c)=>{re({CloudMaterial:B.useMemo(()=>class extends t{constructor(){super();let e=parseInt(`181`.replace(/\D+/g,``))>=154?`opaque_fragment`:`output_fragment`;this.onBeforeCompile=t=>{t.vertexShader=`attribute float cloudOpacity;
               varying float vOpacity;
              `+t.vertexShader.replace(`#include <fog_vertex>`,`#include <fog_vertex>
                 vOpacity = cloudOpacity;
                `),t.fragmentShader=`varying float vOpacity;
              `+t.fragmentShader.replace(`#include <${e}>`,`#include <${e}>
                 gl_FragColor = vec4(outgoingLight, diffuseColor.a * vOpacity);
                `)}}},[t])});let l=B.useRef(null),u=B.useRef([]),d=B.useMemo(()=>new Float32Array(Array.from({length:i},()=>1)),[i]),p=B.useMemo(()=>new Float32Array(Array.from({length:i},()=>[1,1,1]).flat()),[i]),m=Y(n),h=0,g=0,_,v=new b,y=new w(0,0,1),x=new w;ee((e,t)=>{for(h=e.clock.elapsedTime,fe.copy(l.current.matrixWorld).invert(),e.camera.matrixWorld.decompose(pe,me,Q),g=0;g<u.current.length;g++)_=u.current[g],_.ref.current.matrixWorld.decompose(X,Z,Q),X.add(x.copy(_.position).applyQuaternion(Z).multiply(Q)),Z.copy(me).multiply(v.setFromAxisAngle(y,_.rotation+=t*_.rotationFactor)),Q.multiplyScalar(_.volume+(1+Math.sin(h*_.density*_.speed))/2*_.growth),_.matrix.compose(X,Z,Q).premultiply(fe),_.dist=X.distanceTo(pe);for(u.current.sort((e,t)=>t.dist-e.dist),g=0;g<u.current.length;g++)_=u.current[g],d[g]=_.opacity*(_.dist<_.fade-1?_.dist/_.fade:1),l.current.setMatrixAt(g,_.matrix),l.current.setColorAt(g,_.color);l.current.geometry.attributes.cloudOpacity.needsUpdate=!0,l.current.instanceMatrix.needsUpdate=!0,l.current.instanceColor&&(l.current.instanceColor.needsUpdate=!0)}),B.useLayoutEffect(()=>{let e=Math.min(i,r===void 0?i:r,u.current.length);l.current.count=e,oe(l.current.instanceMatrix,{start:0,count:e*16}),l.current.instanceColor&&oe(l.current.instanceColor,{start:0,count:e*3}),oe(l.current.geometry.attributes.cloudOpacity,{start:0,count:e})});let S=[m.image.width??1,m.image.height??1],C=Math.max(S[0],S[1]);return S=[S[0]/C,S[1]/C],B.createElement(`group`,A({ref:c},s),B.createElement(he.Provider,{value:u},e,B.createElement(`instancedMesh`,{matrixAutoUpdate:!1,ref:l,args:[null,null,i],frustumCulled:o},B.createElement(`instancedBufferAttribute`,{usage:a,attach:`instanceColor`,args:[p,3]}),B.createElement(`planeGeometry`,{args:[...S]},B.createElement(`instancedBufferAttribute`,{usage:a,attach:`attributes-cloudOpacity`,args:[d,1]})),B.createElement(`cloudMaterial`,{key:t.name,map:m,transparent:!0,depthWrite:!1}))))}),_e=B.forwardRef(({opacity:e=1,speed:t=0,bounds:n=[5,1,1],segments:r=20,color:i=`#ffffff`,fade:a=10,volume:o=6,smallestVolume:s=.25,distribute:c=null,growth:l=4,concentrate:u=`inside`,seed:d=Math.random(),...f},p)=>{function m(){let e=Math.sin(d++)*1e4;return e-Math.floor(e)}let h=B.useContext(he),_=B.useRef(null),v=B.useId(),y=B.useMemo(()=>[...Array(r)].map((e,t)=>({segments:r,bounds:new w(1,1,1),position:new w,uuid:v,index:t,ref:_,dist:0,matrix:new D,color:new g,rotation:Math.PI/r*t})),[r,v]);return B.useLayoutEffect(()=>{y.forEach((d,f)=>{ie(d,{volume:o,color:i,speed:t,growth:l,opacity:e,fade:a,bounds:n,density:Math.max(.5,m()),rotationFactor:Math.max(.2,.5*m())*t});let p=c?.(d,f);(p||r>1)&&d.position.copy(d.bounds).multiply(p?.point??{x:m()*2-1,y:m()*2-1,z:m()*2-1});let h=Math.abs(d.position.x),g=Math.abs(d.position.y),_=Math.abs(d.position.z),v=Math.max(h,g,_);d.length=1,h===v&&(d.length-=h/d.bounds.x),g===v&&(d.length-=g/d.bounds.y),_===v&&(d.length-=_/d.bounds.z),d.volume=(p?.volume===void 0?Math.max(Math.max(0,s),u===`random`?m():u===`inside`?d.length:1-d.length):p.volume)*o})},[u,n,a,i,e,l,o,d,r,t]),B.useLayoutEffect(()=>{let e=y;return h.current=[...h.current,...e],()=>{h.current=h.current.filter(e=>e.uuid!==v)}},[y]),B.useImperativeHandle(p,()=>_.current,[]),B.createElement(`group`,A({ref:_},f))}),ve=B.forwardRef((e,t)=>B.useContext(he)?B.createElement(_e,A({ref:t},e)):B.createElement(ge,null,B.createElement(_e,A({ref:t},e)))),$=n();function ye(){return(0,$.jsxs)(`group`,{position:[0,-2,0],children:[(0,$.jsx)(N,{speed:1.5,rotationIntensity:.5,floatIntensity:2,children:(0,$.jsx)(q,{children:(0,$.jsxs)(`mesh`,{position:[0,0,0],children:[(0,$.jsx)(`cylinderGeometry`,{args:[4,3,.5,32]}),(0,$.jsx)(ue,{blur:[300,100],resolution:1024,mixBlur:1,mixStrength:80,roughness:.1,depthScale:1.2,minDepthThreshold:.4,maxDepthThreshold:1.4,color:`#2a2a3a`,metalness:.5,mirror:1})]})})}),(0,$.jsx)(N,{speed:2,rotationIntensity:1,floatIntensity:1.5,children:(0,$.jsx)(q,{children:(0,$.jsxs)(`mesh`,{position:[5,2,-3],children:[(0,$.jsx)(`sphereGeometry`,{args:[1,64,64]}),(0,$.jsx)(`meshPhysicalMaterial`,{color:`#ffb6c1`,transmission:1,roughness:0,thickness:2,envMapIntensity:2})]})})}),(0,$.jsx)(N,{speed:1.2,rotationIntensity:2,floatIntensity:1,children:(0,$.jsx)(q,{children:(0,$.jsxs)(`mesh`,{position:[-4,3,2],children:[(0,$.jsx)(`icosahedronGeometry`,{args:[.8,0]}),(0,$.jsx)(`meshStandardMaterial`,{color:`#87ceeb`,roughness:.2,metalness:.8})]})})})]})}function be(){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(j,{makeDefault:!0,position:[0,5,12],fov:60,onUpdate:e=>e.lookAt(0,0,0)}),(0,$.jsx)(`color`,{attach:`background`,args:[`#c2d1e6`]}),(0,$.jsx)(`ambientLight`,{intensity:.5,color:`#ffd1dc`}),(0,$.jsx)(`directionalLight`,{position:[10,10,5],intensity:1,color:`#ffebcd`}),(0,$.jsx)(`directionalLight`,{position:[-10,10,-5],intensity:.8,color:`#add8e6`}),(0,$.jsx)(P,{preset:`city`}),(0,$.jsx)(ye,{}),(0,$.jsxs)(ge,{material:h,children:[(0,$.jsx)(ve,{segments:20,bounds:[10,2,2],volume:10,color:`#ffb6c1`,position:[0,-5,-5],opacity:.5}),(0,$.jsx)(ve,{segments:20,bounds:[10,2,2],volume:10,color:`#add8e6`,position:[5,-3,-8],opacity:.5}),(0,$.jsx)(ve,{segments:20,bounds:[10,2,2],volume:10,color:`#e6e6fa`,position:[-5,-4,-6],opacity:.5})]}),(0,$.jsx)(I,{count:300,scale:20,size:5,speed:.1,color:`#ffffff`,opacity:.5}),(0,$.jsxs)(z,{children:[(0,$.jsx)(R,{focusDistance:0,focalLength:.05,bokehScale:3,height:480}),(0,$.jsx)(L,{luminanceThreshold:.5,luminanceSmoothing:.9,intensity:1.5})]})]})}function xe(){return(0,$.jsxs)(`div`,{className:`relative w-screen h-screen bg-transparent overflow-hidden text-[#2a2a3a] font-serif pointer-events-none`,children:[(0,$.jsx)(`div`,{className:`absolute inset-0 bg-gradient-to-b from-[#e6c2d1]/30 via-transparent to-[#c2d1e6]/50 z-0`}),(0,$.jsx)(`div`,{className:`absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none`,children:(0,$.jsxs)(p.div,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{duration:2,ease:`easeOut`},className:`text-center`,children:[(0,$.jsx)(`h1`,{className:`text-7xl md:text-[9rem] font-light italic tracking-widest text-[#2a2a3a]/80 drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] mix-blend-overlay`,children:`Surreal`}),(0,$.jsx)(`p`,{className:`mt-8 text-2xl tracking-[0.5em] uppercase text-white/90 drop-shadow-md`,children:`Defy Gravity`})]})})]})}export{be as Scene,xe as default};