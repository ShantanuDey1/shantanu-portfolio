import{A as e,B as t,C as n,D as r,E as i,F as a,H as o,I as s,L as c,M as l,N as u,O as d,P as f,R as p,S as m,T as h,U as g,V as _,W as v,_ as y,a as b,b as x,c as S,d as C,f as w,g as T,h as E,i as ee,j as D,k as te,l as ne,m as re,n as ie,o as ae,p as O,r as oe,s as k,t as se,u as A,v as j,w as ce,x as M,y as le,z as ue}from"./three-LbQcHaFT.js";import{n as N,t as P}from"./gsap-CTQBqN-i.js";import{t as de}from"./index-BG3Zvk3Z.js";var F=`S.H.A.N.T.U.D.E.Y.Z.অ.আ.ক.খ.গ.চ.জ.ট.ড.ত.দ.ন.প.ফ.ব.ম.র.ল.শ.স.হ.ক্ষ`.split(`.`);function fe(e){let t=F.indexOf(e);return t>=0?t:0}var I=/[\u0980-\u09FF]/;function pe(e=8){let t=document.createElement(`canvas`);t.width=2048,t.height=1024;let r=t.getContext(`2d`);r.clearRect(0,0,t.width,t.height),r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=`#ffffff`,F.forEach((e,t)=>{let n=t%8,i=Math.floor(t/8),a=n*256+128,o=i*256+128+6;r.font=I.test(e)?`600 148px "Noto Sans Bengali", sans-serif`:`700 152px "Space Grotesk", sans-serif`,r.fillText(e,a,o),r.lineWidth=5,r.strokeStyle=`#ffffff`,r.strokeText(e,a,o)});let i=new k(t);return i.colorSpace=s,i.anisotropy=Math.max(4,Math.min(16,e)),i.generateMipmaps=!0,i.minFilter=ce,i.magFilter=n,i}var me=10,he=12,L=120,R=7,z=`SHANTANU`,B=3,V=[0,2,4,5,7,9],H=V.length;function ge(e,t){return t*me+e}var _e=e=>{let t=h.clamp(e,0,1);return t*t*(3-2*t)};function ve(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,0.9)`),n.addColorStop(.35,`rgba(255,255,255,0.38)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),new k(e)}function ye(e,n=8){let a=new y,o=pe(n),s=ve(),c=new se(1,.3,1,4,.09),l=new d({color:0xffffff,roughness:.4,metalness:.06,clearcoat:.55,clearcoatRoughness:.3,envMapIntensity:.45}),u=new x(c,l,L);u.instanceMatrix.setUsage(O);let f=new D(.74,.74);f.rotateX(-Math.PI/2),f.translate(0,.156,0);let m=new le(new Float32Array(L),1),g=new le(new Float32Array(L),1);g.setUsage(O),f.setAttribute(`aGlyph`,m),f.setAttribute(`aGlow`,g);let b=new p({uniforms:{uAtlas:{value:o},uLight:{value:0}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
      attribute float aGlyph;
      attribute float aGlow;
      varying vec2 vUv;
      varying float vGlyph;
      varying float vGlow;
      void main() {
        vUv = uv;
        vGlyph = aGlyph;
        vGlow = aGlow;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform float uLight;
      varying vec2 vUv;
      varying float vGlyph;
      varying float vGlow;
      float glyphAlpha(vec2 uv) {
        // Negative mip bias (13B): at grazing angles the minified atlas
        // bleeds transparent texels into glyph strokes, punching speckle
        // holes (worst on the foreground "Y"). A finer mip + alpha
        // compensation keeps strokes solid; real GPUs resolve this via
        // anisotropy, software rasterizers need the help.
        return texture2D(uAtlas, uv, -1.0).a;
      }
      void main() {
        float col = mod(vGlyph, 8.0);
        float row = floor(vGlyph / 8.0);
        vec2 cell = vec2(col, 3.0 - row);
        vec2 uv = (cell + vUv) / vec2(8.0, 4.0);
        // Sharpen (Run 15): at grazing angles the minified atlas bleeds
        // faint alpha across the whole decal quad (worst on the Y key —
        // a noise square). smoothstep kills background bleed (<0.3)
        // while stroke interiors (~1.0) stay solid.
        float a = smoothstep(0.30, 0.70, clamp(glyphAlpha(uv) * 1.65, 0.0, 1.0));
        float g = clamp(vGlow, 0.0, 1.0);
        // Cheap 4-tap halo: glowing keys bleed a soft aura, no bloom pass.
        vec2 texel = vec2(1.0 / 2048.0, 1.0 / 1024.0) * 3.0;
        float halo = (
          glyphAlpha(uv + vec2(texel.x, 0.0)) +
          glyphAlpha(uv - vec2(texel.x, 0.0)) +
          glyphAlpha(uv + vec2(0.0, texel.y)) +
          glyphAlpha(uv - vec2(0.0, texel.y))
        ) * 0.25;
        // Audit 8 (Gemini cycle 8): light legend ink softened to
        // architectural slate #5c6d66 (linear below) at reduced rest
        // alpha — legends stay sharp in open canvas while dark-ink
        // bleed-through behind frosted slabs drops.
        vec3 base = mix(vec3(0.82, 0.88, 0.85), vec3(0.108, 0.157, 0.132), uLight);
        vec3 glow = mix(vec3(0.20, 0.95, 0.68), vec3(0.02, 0.52, 0.33), uLight);
        vec3 color = mix(base, glow, g) * (1.0 + g * 0.35);
        float alpha = max(a * (mix(0.62, 0.55, uLight) + 0.38 * g), halo * g * 0.45);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(color, alpha);
      }
    `}),S=new x(f,b,L);S.instanceMatrix=u.instanceMatrix,S.renderOrder=2;let w=new r({color:3073704,transparent:!0,opacity:0,blending:2,depthWrite:!1}),T=new r({color:3073704,transparent:!0,opacity:0,blending:2,depthWrite:!1}),E=new C(.02,.02,1,6,1,!0);E.translate(0,.5,0);let ee=new C(.055,.055,1,8,1,!0);ee.translate(0,.5,0);let ne=[],ie=[];for(let e=0;e<H-1;e++){let e=new i(E,w);e.renderOrder=1,e.visible=!1,ne.push(e),a.add(e);let t=new i(ee,T);t.renderOrder=1,t.visible=!1,ie.push(t),a.add(t)}let ae=(H-1)*3,oe=new ue(.05,10,8),k=new r({transparent:!0,opacity:0,blending:2,depthWrite:!1}),j=new x(oe,k,ae);j.instanceMatrix.setUsage(O),j.renderOrder=3,j.visible=!1;{let t=new A,n=new A,r=new A;for(let i=0;i<H-1;i++){t.set(e[i]??`#2ee6a8`),n.set(e[i+1]??`#2ee6a8`);for(let e=0;e<3;e++)r.copy(t).lerp(n,(e+.5)/3),j.setColorAt(i*3+e,r)}j.instanceColor&&(j.instanceColor.needsUpdate=!0)}a.add(j);let ce=[];for(let n=0;n<H;n++){let r=new _({map:s,color:new A(e[n]??`#2ee6a8`),transparent:!0,opacity:0,blending:2,depthWrite:!1}),i=new t(r);i.renderOrder=0,i.visible=!1,ce.push(i),a.add(i)}let M=Array.from({length:H},()=>new v),N=[],P=new A,de=[1,2,3,4,5,6,7,8];for(let e=0;e<he;e++)for(let t=0;t<me;t++){let n=ge(t,e),r=(t-4.5)*1.45,i=(e-5.5)*.95,a=Math.sin(t/9*Math.PI)*.4-Math.abs(e-5.5)*.055+Math.sin(t*1.7+e*.6)*.05,o=e===R?de.indexOf(t):-1,s=e===B?V.indexOf(t):-1;N.push({basePos:new v(r,a,i),baseRot:new re(.52,Math.sin(t*.9+e)*.05,0),phase:n*.618%(Math.PI*2),col:t,row:e,heroOrder:o,projectOrder:s}),o>=0?m.setX(n,fe(z[o])):m.setX(n,(n*7+3)%F.length),g.setX(n,o>=0?.25:.04)}m.needsUpdate=!0;let I=!1,ye=0,U=new Float32Array(360),be=[`#2d8a6e`,`#2f788c`,`#b88236`,`#6c5ea1`,`#8f4a63`,`#2b7a72`];function xe(t){let n=N[t],r=e[n.projectOrder];if(!r)return;I?P.set(be[n.projectOrder]??r).multiplyScalar(.42):P.set(r).multiplyScalar(.3);let i=U[t*3]+(P.r-U[t*3])*ye,a=U[t*3+1]+(P.g-U[t*3+1])*ye,o=U[t*3+2]+(P.b-U[t*3+2])*ye;u.setColorAt(t,P.setRGB(i,a,o))}function Se(){for(let e=0;e<L;e++){let t=N[e];if(t.heroOrder>=0)P.set(I?`#9db8a8`:`#151d1f`);else if(I){let t=.86+e*13%10*.008,n=e*29%10/10;P.setRGB(t*(.97+n*.05),t,t*(1-n*.04))}else{let t=.028+e*13%10*.005,n=e*29%10/10;P.setRGB(t*(.92+n*.18),t*1.06,t*(1.16-n*.14))}U[e*3]=P.r,U[e*3+1]=P.g,U[e*3+2]=P.b,u.setColorAt(e,P),t.projectOrder>=0&&xe(e)}u.instanceColor&&(u.instanceColor.needsUpdate=!0)}Se(),a.add(u,S);let W=new te,G=new v(0,1,0),K=new v,q=new te,J=2,Ce=-1,we=-1,Y=new Float32Array(L),X=new Float32Array(H);function Te(e,t){let n=e%5.8-t*.5;return n<0?0:n<.5?Math.sin(n/.5*Math.PI):.6*Math.exp(-(n-.5)*2)}function Ee(e,t,n,r){let i=h.clamp(1-Math.abs(n-2),0,1),o=_e(h.clamp(n-1,0,1));if(Math.abs(o-ye)>.004){ye=r?o:h.damp(ye,o,5,t);for(let e=0;e<L;e++)N[e].projectOrder>=0&&xe(e);u.instanceColor&&(u.instanceColor.needsUpdate=!0)}let s=n-Math.floor(n),c=r?0:Math.sin(_e(s)*Math.PI);for(let e=0;e<H;e++){let n=_e(i*1.35-e*.07);we===e?n=Math.max(n,.55+.45*i):we>=0&&(n*=.55),X[e]=r?n:h.damp(X[e],n,4.2,t)}let l=Ce>=0?N[Ce]:null;for(let n=0;n<L;n++){let a=N[n],o=0;if(l){let e=Math.abs(a.col-l.col),t=Math.abs(a.row-l.row);e===0&&t===0?o=1:e+t===1?o=.45:e===1&&t===1&&(o=.2)}Y[n]=r?o:h.damp(Y[n],o,14,t);let s=Y[n],d=0,f=.04;a.heroOrder>=0&&(d=r?0:Te(e,a.heroOrder),f=r?.35:Math.max(.12,d));let p=0;if(a.projectOrder>=0){p=X[a.projectOrder];let t=r?.4:.55+.45*Math.sin(e*2+a.projectOrder*1.3);f=Math.max(f,i*t),we===a.projectOrder?f=1:we>=0&&(f*=.5)}s>.001&&(d=Math.max(d,s),f=Math.max(f,s));let m=r?0:Math.sin(e*.8+a.phase)*.045;if(W.position.copy(a.basePos),c>.001&&p<.5){let e=Math.hypot(a.basePos.x,a.basePos.z)||1;W.position.x+=a.basePos.x/e*c*.32,W.position.z+=a.basePos.z/e*c*.32,W.position.y+=c*.16*Math.sin(a.phase),f=Math.max(f,c*.3)}W.position.y+=m-d*.22+p*1.55,W.position.z+=p*2.7,W.rotation.set(h.lerp(a.baseRot.x,.14,p),a.baseRot.y+p*Math.sin(a.projectOrder*1.1)*.08,a.baseRot.z+(r?0:Math.sin(e*.5+a.phase)*.02));let _=(1-d*.07)*(1+p*.5);W.scale.setScalar(_),W.updateMatrix(),u.setMatrixAt(n,W.matrix),g.setX(n,f),a.projectOrder>=0&&(M[a.projectOrder].copy(W.position),M[a.projectOrder].y+=.18*_)}u.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0;let d=i*(I?.55:.8);w.opacity=d,T.opacity=d*.16,k.opacity=d,j.visible=d>.02;for(let e=0;e<ne.length;e++){let t=M[e],n=M[e+1],r=ne[e],i=ie[e];if(r.visible=d>.02,i.visible=r.visible&&J>0,!r.visible)continue;K.subVectors(n,t);let a=K.length();r.position.copy(t),r.quaternion.setFromUnitVectors(G,K.normalize()),r.scale.set(1,a,1),i.position.copy(t),i.quaternion.copy(r.quaternion),i.scale.set(1,a,1)}if(j.visible){for(let t=0;t<H-1;t++){let n=M[t],i=M[t+1];for(let a=0;a<3;a++){let o=r?(a+.5)/3:(e*.22+a/3+t*.13)%1;q.position.lerpVectors(n,i,o);let s=.7+.5*Math.sin(o*Math.PI);q.scale.setScalar(r?.8:s),q.updateMatrix(),j.setMatrixAt(t*3+a,q.matrix)}}j.instanceMatrix.needsUpdate=!0}for(let e=0;e<H;e++){let t=ce[e],n=X[e],r=we===e,a=n*(r?.85:.45)*i*(I?.45:1);if(t.visible=a>.02,!t.visible)continue;t.position.copy(M[e]),t.position.z-=.35;let o=2.4+n*1.6+(r?.7:0);t.scale.set(o,o,1),t.material.opacity=a}a.rotation.y=n*.1;let f=[2.6,1.2,0,-1.4,0],p=Math.max(0,Math.min(4,Math.floor(n))),m=Math.min(4,p+1),_=h.clamp(n-p,0,1),v=_<.5?4*_**3:1-(-2*_+2)**3/2;a.position.x=h.lerp(f[p],f[m],v),a.position.y=-.35+Math.sin(Math.min(n,4)*.7)*.15}function Z(){u.dispose(),S.dispose(),j.dispose(),c.dispose(),l.dispose(),f.dispose(),b.dispose(),E.dispose(),w.dispose(),ee.dispose(),T.dispose(),oe.dispose(),k.dispose(),ce.forEach(e=>e.material.dispose()),s.dispose(),o.dispose()}return{group:a,bodies:u,update:Ee,setHover:e=>{Ce=e},setActiveProject:e=>{we=e},setTheme:e=>{I=e,l.roughness=e?.45:.4,Se(),b.uniforms.uLight.value=+!!e;let t=e?1:2;w.blending=t,T.blending=t,k.blending=t,ce.forEach(e=>{e.material.blending=t})},setQuality:e=>{J=e,l.clearcoat=e===2?.55:0,l.envMapIntensity=e===2?.45:e===1?.28:.15,l.needsUpdate=!0},dispose:Z}}var U=-1.78,be=-120,xe=120,Se=-160,W=80,G=2,K=5,q={minor:new A(3556426),major:new A(5070694),axisX:new A(0x9c554d),axisZ:new A(3510382)},J={minor:new A(0xc3cec6),major:new A(0xa9bab0),axisX:new A(0xb07a72),axisZ:new A(6134914)};function Ce(){let e=[],t=[],n=(n,r,i,a,o)=>{e.push(n,U,r,i,U,a),t.push(o,o)};for(let e=Se;e<=W;e+=G){let t=e===0?`axisX`:Math.round(e/G)%K===0?`major`:`minor`;n(be,e,xe,e,t)}for(let e=be;e<=xe;e+=G){let t=e===0?`axisZ`:Math.round(e/G)%K===0?`major`:`minor`;n(e,Se,e,W,t)}let r=new ae;r.setAttribute(`position`,new E(e,3));let i=new Float32Array(t.length*3);r.setAttribute(`color`,new b(i,3));let a=new M({vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,fog:!0}),o=new m(r,a);o.renderOrder=-1;let s=new y;s.add(o);let c=new A,l=1,u=0,d=n=>{u=n;let o=e=>(c.copy(q[e]).lerp(J[e],n),c),s={minor:o(`minor`).clone(),major:o(`major`).clone(),axisX:o(`axisX`).clone(),axisZ:o(`axisZ`).clone()},d=new A(667192).lerp(new A(0xd8e8dc),n),f=new A;for(let n=0;n<t.length;n++){let r=e[n*3],a=e[n*3+2],o=Math.hypot(r,a+6),c=h.smoothstep(o,14,46);f.copy(s[t[n]]).lerp(d,c),i[n*3]=f.r,i[n*3+1]=f.g,i[n*3+2]=f.b}r.attributes.color.needsUpdate=!0,a.opacity=h.lerp(.8,.95,n)*l};return d(0),{group:s,setThemeMix:d,setOpacityScale:e=>{l=e,d(u)},setStation:e=>{s.position.z=e*.85,s.position.x=-e*.22},dispose:()=>{r.dispose(),a.dispose()}}}function we(){let e=new URLSearchParams(window.location.search).get(`bg`);return e===`keys`?null:e===`grid`||e===`panels`||e===`aurora`||e===`hybrid`||e===`duo`||e===`jellyduo`?e:`duo`}var Y=new A;function X(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.55,`rgba(255,255,255,0.10)`),n.addColorStop(.78,`rgba(255,255,255,0.30)`),n.addColorStop(.92,`rgba(255,255,255,0.12)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,512,256);let a=t.createLinearGradient(0,0,512,0);a.addColorStop(0,`rgba(0,0,0,1)`),a.addColorStop(.25,`rgba(0,0,0,0)`),a.addColorStop(.75,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(0,0,0,1)`),t.globalCompositeOperation=`destination-out`,t.fillStyle=a,t.fillRect(0,0,512,256);let o=new k(e),s=new i(new D(70,22),new r({map:o,transparent:!0,depthWrite:!1,blending:2,fog:!1}));return s.position.set(0,4.5,-30),{mesh:s,tex:o}}function Te(){let e=new y,{mesh:t,tex:n}=X();e.add(t);let r=new A(3073704),i=new A(0x9fd8c3),a=t.material;return a.color.copy(r),{group:e,update:(e,n,r)=>{let i=r?0:Math.sin(e*.18)*.05;a.opacity=.85+i,t.position.x=n*1.4},setThemeMix:e=>{a.color.copy(Y.copy(r).lerp(i,e))},setThemeDiscrete:e=>{a.blending=e?1:2},dispose:()=>{t.geometry.dispose(),a.dispose(),n.dispose()}}}var Ee=[{title:`Render Properties`,rows:[{label:`Samples`,kind:`slider`,fill:.62},{label:`Denoise`,kind:`check`},{label:`Resolution`,kind:`value`,value:`1920 × 1080`}],pos:[-7.5,2.6,-6],rotY:.38,scale:1,driftPhase:0},{title:`Object · Hero`,rows:[{label:`Location X`,kind:`slider`,fill:.44},{label:`Rotation Z`,kind:`slider`,fill:.71},{label:`Visible`,kind:`check`}],pos:[7.8,3.4,-8],rotY:-.34,scale:1.15,driftPhase:1.7,letters:!0},{title:`Material`,rows:[{label:`Roughness`,kind:`slider`,fill:.3},{label:`Metallic`,kind:`slider`,fill:.08},{label:`Base Color`,kind:`value`,value:`#2EE6A8`}],pos:[-9.5,-.4,-11],rotY:.5,scale:.85,driftPhase:3.1},{title:`Timeline`,rows:[{label:`Frame`,kind:`value`,value:`24`},{label:`Auto Keying`,kind:`check`},{label:`Playback`,kind:`slider`,fill:.5}],pos:[9.2,.2,-13],rotY:-.46,scale:.9,driftPhase:4.4},{title:`World`,rows:[{label:`Strength`,kind:`slider`,fill:.55},{label:`Volume`,kind:`check`}],pos:[.5,5.6,-16],rotY:.06,scale:1.3,driftPhase:5.6}];function Z(e,t){let n=document.createElement(`canvas`);n.width=512,n.height=340;let r=n.getContext(`2d`),i=t?`rgba(244,248,245,0.92)`:`rgba(18,24,22,0.92)`,a=t?`rgba(226,234,228,0.95)`:`rgba(30,40,36,0.95)`,o=t?`#1d2b24`:`#e6f2ea`,c=t?`#5d7268`:`#8fae9e`,l=t?`rgba(29,43,36,0.16)`:`rgba(230,242,234,0.14)`,u=`#2ee6a8`,d=t?`rgba(29,43,36,0.14)`:`rgba(230,242,234,0.16)`;r.beginPath(),r.roundRect(2,2,508,336,18),r.fillStyle=i,r.fill(),r.strokeStyle=l,r.lineWidth=2,r.stroke(),r.save(),r.beginPath(),r.roundRect(2,2,508,58,[18,18,0,0]),r.fillStyle=a,r.fill(),r.restore(),r.fillStyle=u,r.beginPath(),r.moveTo(26,24),r.lineTo(38,24),r.lineTo(32,34),r.closePath(),r.fill(),r.fillStyle=o,r.font=`600 24px "JetBrains Mono", monospace`,r.textBaseline=`middle`,r.fillText(e.title,52,32);let f=92;r.font=`400 21px "JetBrains Mono", monospace`;for(let t of e.rows)r.fillStyle=c,r.fillText(t.label,26,f),t.kind===`slider`?(r.fillStyle=d,r.beginPath(),r.roundRect(240,f-9,246,18,9),r.fill(),r.fillStyle=u,r.beginPath(),r.roundRect(240,f-9,246*(t.fill??.5),18,9),r.fill(),r.fillStyle=o,r.font=`400 19px "JetBrains Mono", monospace`,r.fillText((t.fill??.5).toFixed(2),434,f),r.font=`400 21px "JetBrains Mono", monospace`):t.kind===`check`?(r.strokeStyle=c,r.lineWidth=2,r.beginPath(),r.roundRect(240,f-11,22,22,5),r.stroke(),r.strokeStyle=u,r.lineWidth=3,r.beginPath(),r.moveTo(245,f),r.lineTo(250,f+6),r.lineTo(258,f-6),r.stroke()):(r.fillStyle=d,r.beginPath(),r.roundRect(240,f-13,246,26,6),r.fill(),r.fillStyle=o,r.font=`400 19px "JetBrains Mono", monospace`,r.fillText(t.value??``,250,f),r.font=`400 21px "JetBrains Mono", monospace`),f+=46,r.strokeStyle=l,r.lineWidth=1,r.beginPath(),r.moveTo(26,f-20),r.lineTo(486,f-20),r.stroke();if(e.letters){let e=52;r.font=`700 24px "Space Grotesk", sans-serif`,r.textAlign=`center`;for(let n of`SHANTANU`)r.fillStyle=t?`rgba(46,230,168,0.18)`:`rgba(46,230,168,0.14)`,r.beginPath(),r.roundRect(e,274,44,44,9),r.fill(),r.strokeStyle=`rgba(46,230,168,0.45)`,r.stroke(),r.fillStyle=t?`#0b6e4a`:`#7df0c4`,r.fillText(n,e+22,297),e+=52;r.textAlign=`left`}let p=new k(n);return p.anisotropy=4,p.colorSpace=s,p}function De(){let e=new y,t=[];for(let n of Ee){let a=Z(n,!1),o=Z(n,!0),s=new i(new D(4.4*n.scale,2.92*n.scale),new r({map:a,transparent:!0,opacity:.88,depthWrite:!1}));s.position.set(...n.pos),s.rotation.y=n.rotY,e.add(s),t.push({mesh:s,spec:n,dark:a,light:o})}return{group:e,update:(e,n,r,i)=>{let a=i<1.05?.4:1,o=i<1.05?3:0;for(let{mesh:i,spec:s}of t){let t=r?0:Math.sin(e*.22+s.driftPhase)*.16;i.position.y=s.pos[1]+t,i.position.x=s.pos[0]*a+n*(s.pos[0]>0?.35:-.35),i.position.z=s.pos[2]+o}},setThemeMix:()=>{},setThemeDiscrete:e=>{for(let{mesh:n,dark:r,light:i}of t)n.material.map=e?i:r},dispose:()=>{for(let{mesh:e,dark:n,light:r}of t)e.geometry.dispose(),e.material.dispose(),n.dispose(),r.dispose()}}}var Q=`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uLight;
  uniform float uAlpha;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.03;
    // Two drifting aurora bands, stronger toward the top of the sky.
    float band1 = fbm(vec2(uv.x * 3.0 + t, uv.y * 1.6 - t * 0.6));
    float band2 = fbm(vec2(uv.x * 5.0 - t * 0.7, uv.y * 2.4 + t * 0.4));
    float curtain = smoothstep(0.22, 0.8, band1) * 0.95 + smoothstep(0.32, 0.85, band2) * 0.6;
    float skyFade = smoothstep(0.02, 0.4, uv.y) * (1.0 - smoothstep(0.88, 1.0, uv.y) * 0.3);
    vec3 emerald = vec3(0.18, 0.90, 0.66);
    vec3 teal = vec3(0.13, 0.83, 0.93);
    vec3 violet = vec3(0.55, 0.42, 0.95);
    vec3 col = mix(emerald, teal, band2);
    col = mix(col, violet, smoothstep(0.55, 0.95, band1) * 0.55);
    // Light theme: pastel wash, lower saturation, normal blending.
    col = mix(col, col * 0.55 + vec3(0.45), uLight * 0.6);
    float alpha = curtain * skyFade * uAlpha;
    gl_FragColor = vec4(col, alpha);
  }
`,Oe=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function ke(){let e=new y,t={uTime:{value:0},uLight:{value:0},uAlpha:{value:.85}},n=new p({vertexShader:Oe,fragmentShader:Q,uniforms:t,transparent:!0,depthWrite:!1,blending:2,fog:!1}),r=new i(new D(90,40),n);return r.position.set(0,6,-32),e.add(r),{group:e,update:(e,n,i)=>{t.uTime.value=i?12:e,r.position.x=n*1.2},setThemeMix:e=>{t.uLight.value=e,t.uAlpha.value=h.lerp(.85,.5,e)},setThemeDiscrete:e=>{n.blending=e?1:2},dispose:()=>{r.geometry.dispose(),n.dispose()}}}function Ae(){let e=Te(),t=De(),n=new y;return n.add(e.group),n.add(t.group),{group:n,update:(n,r,i,a)=>{e.update(n,r,i,a),t.update(n,r,i,a)},setThemeMix:n=>{e.setThemeMix(n),t.setThemeMix(n)},setThemeDiscrete:n=>{e.setThemeDiscrete(n),t.setThemeDiscrete(n)},dispose:()=>{e.dispose(),t.dispose()}}}var je=`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uStation;
  uniform float uAspect;
  uniform float uAlpha;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }
  float fbmWarp(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = vec2(vUv.x * uAspect, vUv.y) * 2.6;
    p.x += uStation * 0.2;
    float t = uTime * 0.04;
    vec2 q = vec2(fbmWarp(p + t), fbmWarp(p + vec2(3.1, 7.4) - t));
    vec2 r = vec2(
      fbmWarp(p + 2.0 * q + vec2(8.3, 2.8) + 0.12 * t),
      fbmWarp(p + 2.0 * q + vec2(1.7, 9.2) - 0.1 * t)
    );
    float f = fbm(p + 2.2 * r);
    // Water as approved: deep navy base, blue pools, emerald depth.
    vec3 base = vec3(0.008, 0.031, 0.051);     // #03080d abyss
    vec3 deepTeal = vec3(0.024, 0.137, 0.106); // #06231b
    vec3 blue = vec3(0.055, 0.455, 0.565);     // #0e7490
    vec3 brightBlue = vec3(0.078, 0.475, 0.659); // #1479a8
    vec3 emerald = vec3(0.071, 0.502, 0.361);  // #12805c
    vec3 col = mix(base, deepTeal, smoothstep(0.2, 0.75, f));
    col = mix(col, blue, smoothstep(0.4, 0.9, length(q)) * 0.85);
    col = mix(col, brightBlue, smoothstep(0.5, 0.98, r.x) * 0.6);
    // Electric-blue pool toward the top, like the approved screenshot.
    vec3 royal = vec3(0.114, 0.306, 0.847);    // #1d4ed8
    col = mix(col, royal, smoothstep(0.55, 1.0, vUv.y) * (0.3 + 0.7 * smoothstep(0.35, 0.9, r.x)) * 0.6);
    col = mix(col, emerald, smoothstep(0.55, 0.98, r.y) * 0.22);
    // Slow ripple rings riding the pool field.
    float ripple = sin(f * 26.0 - uTime * 0.7) * 0.5 + 0.5;
    col += (ripple - 0.5) * 0.04;
    // Text-quiet zone: darken the heading band (same rule as Plane).
    float textZone = uAspect < 1.05
      ? smoothstep(0.35, 0.95, vUv.y)
      : smoothstep(0.3, 1.0, vUv.y) * (1.0 - smoothstep(0.05, 0.95, vUv.x));
    col *= 1.0 - textZone * 0.22;
    // Interleaved gradient noise dither (Gemini blend direction):
    // kills 8-bit banding in the dark teal on OLED panels.
    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    col += (ign - 0.5) * (1.5 / 255.0);
    // Film grain + gentle vignette.
    col += (hash(gl_FragCoord.xy) - 0.5) * 0.02;
    float vig = 1.0 - 0.28 * dot(vUv - 0.5, vUv - 0.5);
    col *= vig;
    gl_FragColor = vec4(col, uAlpha);
  }
`,Me=`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uStation;
  uniform float uAspect;
  uniform float uAlpha;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }
  float fbmWarp(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = vec2(vUv.x * uAspect, vUv.y) * 2.3;
    p.x += uStation * 0.22;
    float t = uTime * 0.045;
    vec2 q = vec2(fbmWarp(p + t), fbmWarp(p + vec2(5.2, 1.3) - t));
    vec2 r = vec2(
      fbmWarp(p + 2.0 * q + vec2(1.7, 9.2) + 0.15 * t),
      fbmWarp(p + 2.0 * q + vec2(8.3, 2.8) - 0.12 * t)
    );
    float f = fbm(p + 2.2 * r);
    // Plane in daylight: mint air, vivid emerald pools (its own colors,
    // lifted for a white-card theme instead of the dark card it was
    // screenshotted on).
    vec3 base = vec3(0.91, 0.968, 0.933);      // #e8f7ee mint air
    vec3 soft = vec3(0.62, 0.925, 0.788);      // #9eebc9
    vec3 emerald = vec3(0.122, 0.659, 0.478);  // #1fa87a
    vec3 bright = vec3(0.18, 0.902, 0.659);     // #2ee6a8
    vec3 col = mix(base, soft, smoothstep(0.2, 0.75, f));
    col = mix(col, emerald, smoothstep(0.45, 0.92, length(q)) * 0.55);
    col = mix(col, bright, smoothstep(0.55, 0.98, r.x) * 0.4);
    // Text-quiet zone: lighten toward the base behind headings.
    float textZone = uAspect < 1.05
      ? smoothstep(0.35, 0.95, vUv.y)
      : smoothstep(0.3, 1.0, vUv.y) * (1.0 - smoothstep(0.15, 0.85, vUv.x));
    col = mix(col, base, textZone * 0.38);
    // Interleaved gradient noise dither (Gemini blend direction):
    // kills 8-bit banding in the dark teal on OLED panels.
    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    col += (ign - 0.5) * (1.5 / 255.0);
    // Film grain.
    col += (hash(gl_FragCoord.xy) - 0.5) * 0.015;
    gl_FragColor = vec4(col, uAlpha);
  }
`;function Ne(){let e=new y,t=new D(220,110),n={uTime:{value:0},uStation:{value:0},uAspect:{value:1.6},uAlpha:{value:1}},r=new p({vertexShader:Fe,fragmentShader:je,uniforms:n,transparent:!0,depthWrite:!1,fog:!1}),a=new i(t,r);a.position.set(0,2,-55),e.add(a);let o={uTime:{value:0},uStation:{value:0},uAspect:{value:1.6},uAlpha:{value:0}},s=new p({vertexShader:Fe,fragmentShader:Me,uniforms:o,transparent:!0,depthWrite:!1,fog:!1}),c=new i(t,s);c.position.set(0,2,-55.5),e.add(c);let l=0;return{group:e,update:(e,t,r,i)=>{let s=r?14:e,u=r?0:t;n.uTime.value=s,n.uStation.value=u,n.uAspect.value=i,o.uTime.value=s,o.uStation.value=u,o.uAspect.value=i,a.visible=l<.98,c.visible=l>.02},setThemeMix:e=>{l=e,n.uAlpha.value=1-e,o.uAlpha.value=e},setThemeDiscrete:()=>{},dispose:()=>{t.dispose(),r.dispose(),s.dispose()}}}var Pe=`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uStation;
  uniform float uAspect;
  uniform float uAlpha;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }
  // Warp fields need no fine detail: 3 octaves keeps the look, cuts cost.
  float fbmWarp(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = vec2(vUv.x * uAspect, vUv.y) * 2.3;
    p.x += uStation * 0.22;
    float t = uTime * 0.045;
    vec2 q = vec2(fbmWarp(p + t), fbmWarp(p + vec2(5.2, 1.3) - t));
    vec2 r = vec2(
      fbmWarp(p + 2.0 * q + vec2(1.7, 9.2) + 0.15 * t),
      fbmWarp(p + 2.0 * q + vec2(8.3, 2.8) - 0.12 * t)
    );
    float f = fbm(p + 2.2 * r);
    vec3 deep = vec3(0.016, 0.07, 0.051);       // #04120d
    vec3 emerald = vec3(0.122, 0.659, 0.478);   // #1fa87a
    vec3 bright = vec3(0.18, 0.902, 0.659);     // #2ee6a8
    vec3 cyan = vec3(0.055, 0.455, 0.565);      // #0e7490
    vec3 col = mix(deep, emerald, smoothstep(0.22, 0.78, f));
    col = mix(col, bright, smoothstep(0.5, 0.95, length(q)) * 0.6);
    col = mix(col, cyan, smoothstep(0.35, 0.9, r.x) * 0.38);
    // Text-quiet zone: section headings sit outside the cards — top band
    // full-width on phones, upper-left on desktop. Bright pools must not
    // drift behind that copy, so darken the zone smoothly.
    float textZone = uAspect < 1.05
      ? smoothstep(0.35, 0.95, vUv.y)
      : smoothstep(0.3, 1.0, vUv.y) * (1.0 - smoothstep(0.15, 0.85, vUv.x));
    col *= 1.0 - textZone * 0.3;
    // Gentle left falloff so the desktop copy column stays calm.
    col *= smoothstep(0.0, 0.55, vUv.x) * 0.2 + 0.8;
    // Film grain + gentle vignette.
    col += (hash(gl_FragCoord.xy) - 0.5) * 0.045;
    float vig = 1.0 - 0.28 * dot(vUv - 0.5, vUv - 0.5);
    col *= vig;
    gl_FragColor = vec4(col, uAlpha);
  }
`,Fe=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function Ie(){let e=new y,t={uTime:{value:0},uStation:{value:0},uAspect:{value:1.6},uAlpha:{value:1}},n=new p({vertexShader:Fe,fragmentShader:Pe,uniforms:t,transparent:!0,depthWrite:!1,fog:!1}),r=new i(new D(220,110),n);r.position.set(0,2,-55),e.add(r);let a=new y,s=new d({color:567412,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.18,sheen:.6,sheenColor:new A(0x9ff5d8),envMapIntensity:1.5,transparent:!0,opacity:0}),c=new i(new o(1.55,.52,220,36),s);a.add(c);let l=[s],u=[],f=(e,t,n,r,o,s)=>{let c=new d({color:t,roughness:.15,metalness:0,clearcoat:1,clearcoatRoughness:.2,envMapIntensity:1.4,transparent:!0,opacity:0}),f=new i(new ue(e,48,32),c);f.position.set(n,r,o),a.add(f),l.push(c),u.push({mesh:f,baseX:n,baseY:r,phase:s})};f(.62,0xf5a623,2.6,1.7,-.6,0),f(.45,1226198,-2.4,-1.9,-1,2.1),f(.3,0xdff7ee,2.9,-1.4,-1.4,4),a.visible=!1,e.add(a);let m=0;return{group:e,update:(e,n,i,o)=>{if(t.uTime.value=i?14:e,t.uStation.value=i?0:n,t.uAspect.value=o,r.visible=m<.98,a.visible=m>.02,a.visible){let t=o<1.05,r=[{pos:[0,3.6,11.5],tgt:[0,.1,0]},{pos:[5.6,2.4,8.6],tgt:[-.8,0,0]},{pos:[-5.4,4.4,9.6],tgt:[.6,-.1,-.4]},{pos:[0,6.8,8.2],tgt:[0,-.5,0]},{pos:[0,2.1,13],tgt:[0,.2,0]}],s=h.clamp(n,0,r.length-1),l=Math.floor(s),d=Math.min(r.length-1,l+1),f=s-l,p=(e,t)=>[h.lerp(e[0],t[0],f),h.lerp(e[1],t[1],f),h.lerp(e[2],t[2],f)],m=p(r[l].pos,r[d].pos),g=p(r[l].tgt,r[d].tgt);t&&(m[2]*=1.28,m[1]+=.55);let _=t?-2.5:-2,v=(_-m[2])/(g[2]-m[2]),y=m[0]+(g[0]-m[0])*v,b=m[1]+(g[1]-m[1])*v,x=[{at:0,x:1.65,y:-3.8,sc:.9},{at:1.1,x:1.65,y:-3.8,sc:.9},{at:1.5,x:1.9,y:3.6,sc:.8},{at:3.1,x:1.85,y:3.5,sc:.8},{at:3.6,x:1.65,y:-3.8,sc:.9},{at:4,x:1.65,y:-3.8,sc:.9}],S=x[0],C=x[x.length-1];for(let e=0;e<x.length-1;e++)if(s>=x[e].at&&s<=x[e+1].at){S=x[e],C=x[e+1];break}let w=h.clamp((s-S.at)/Math.max(.001,C.at-S.at),0,1),T=t?h.lerp(S.x,C.x,w):3.3,E=t?h.lerp(S.y,C.y,w):1.9;a.position.set(y+T,b+E,_),a.scale.setScalar(t?h.lerp(S.sc,C.sc,w):.95);for(let e of u)e.mesh.position.x=e.baseX*(t?.5:1);if(!i){c.rotation.set(e*.14,e*.2,0);let t=1+Math.sin(e*1.6)*.045;c.scale.set(t,1-(t-1)*1.6,t);for(let t of u)t.mesh.position.y=t.baseY+Math.sin(e*1.05+t.phase)*.16}}},setThemeMix:e=>{m=e,t.uAlpha.value=1-e;for(let t of l)t.opacity=e},setThemeDiscrete:()=>{},dispose:()=>{r.geometry.dispose(),n.dispose(),c.geometry.dispose();for(let e of l)e.dispose();for(let e of u)e.mesh.geometry.dispose()}}}function Le(e){switch(e){case`grid`:return Te();case`panels`:return De();case`aurora`:return ke();case`hybrid`:return Ae();case`duo`:return Ne();case`jellyduo`:return Ie()}}N.registerPlugin(P);var Re=[{pos:new v(0,3.6,11.5),target:new v(0,.1,0)},{pos:new v(5.6,2.4,8.6),target:new v(-.8,0,0)},{pos:new v(-5.4,4.4,9.6),target:new v(.6,-.1,-.4)},{pos:new v(0,6.8,8.2),target:new v(0,-.5,0)},{pos:new v(0,2.1,13),target:new v(0,.2,0)}];function ze(e,t,n){let a=document.createElement(`canvas`);a.width=256,a.height=256;let o=a.getContext(`2d`),s=o.createRadialGradient(128,128,0,128,128,128);s.addColorStop(0,`rgba(${e},${n})`),s.addColorStop(.55,`rgba(${e},${n*.33})`),s.addColorStop(1,`rgba(${e},0)`),o.fillStyle=s,o.fillRect(0,0,256,256);let c=new k(a),l=new i(new S(t,48),new r({map:c,transparent:!0,depthWrite:!1,blending:2}));return l.rotation.x=-Math.PI/2,l.position.y=-1.7,l}function Be(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.4,`rgba(255,255,255,0.5)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new k(e)}function Ve(e){let t=new y;for(let n of[{count:380,size:.07,opacity:.4,rMin:9,rSpan:9},{count:220,size:.13,opacity:.22,rMin:6,rSpan:7}]){let r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let t=n.rMin+e*37%100/100*n.rSpan,i=e*137.5%360*(Math.PI/180),a=e*53%100/100*7-2.4;r[e*3]=Math.cos(i)*t,r[e*3+1]=a,r[e*3+2]=Math.sin(i)*t-3}let i=new ae;i.setAttribute(`position`,new b(r,3));let a=new f({color:0x9fd8c3,size:n.size,map:e,transparent:!0,opacity:n.opacity,depthWrite:!1,blending:2,sizeAttenuation:!0});t.add(new u(i,a))}return t}async function He(t,n={}){try{let e=document.createElement(`canvas`),t=e.getContext(`webgl2`)??e.getContext(`webgl`);if(!t)return null;t.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{return null}let r;try{r=new ee({antialias:!0,alpha:!0,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!1})}catch{return null}if(!r.getContext())return null;try{await Promise.all([document.fonts.load(`700 152px "Space Grotesk"`),document.fonts.load(`600 148px "Noto Sans Bengali"`)])}catch{}let i=window.matchMedia(`(pointer: coarse)`).matches,o=()=>i||window.innerWidth<820?1.75:2,s=new URLSearchParams(window.location.search),d=s.get(`quality`)===`high`,f=(navigator.deviceMemory??8)<=2||(navigator.hardwareConcurrency??8)<=4,p=!d&&f?1:2,m=p,_=()=>{let e=o(),t=p===2?e:p===1?Math.min(e,1.5):1;return Math.min(window.devicePixelRatio,t)};r.setPixelRatio(_()),r.toneMapping=4,r.toneMappingExposure=1.16,r.domElement.style.width=`100%`,r.domElement.style.height=`100%`,r.domElement.style.display=`block`,r.domElement.style.opacity=`0`,r.domElement.style.transition=`opacity 600ms ease`,t.appendChild(r.domElement);let y=new c;y.fog=new T(395273,15,33);let b=new oe(r),x=b.fromScene(new ie,.04);y.environment=x.texture,y.environmentIntensity=.3;let S=new e(42,1,.1,240);S.position.copy(Re[0].pos);let C=new j(0xbfd9ff,659213,.38);y.add(C);let E=new w(0xfff4e6,1.6);E.position.set(5,8,6),y.add(E);let D=new w(3073704,.95);D.position.set(-7,3.5,-6),y.add(D);let te=new w(2282478,.4);te.position.set(6,2,-7),y.add(te);let re=new l(3073704,30,36);re.position.set(-6.5,2.2,4.5),y.add(re);let ae=new l(0xffb547,12,28);ae.position.set(7,-1,3),y.add(ae);let O=ye(de.map(e=>e.accent),r.capabilities.getMaxAnisotropy());y.add(O.group);let k=ze(`46,230,168`,10,.3);y.add(k);let se=ze(`255,181,71`,7,.12);se.position.set(6.5,-1.75,1.5),y.add(se);let ce=Be(),M=Ve(ce);y.add(M);let le=Ce();y.add(le.group);let ue=we(),N=ue?Le(ue):null;N&&(O.group.visible=!1,y.add(N.group)),le.setOpacityScale(ue===`duo`||ue===`jellyduo`?.3:1);let F=()=>{},fe=()=>{},I=()=>{},pe=0,me=0,he=e=>{p=e,r.setPixelRatio(_());let n=t.clientWidth||window.innerWidth,i=t.clientHeight||window.innerHeight;r.setSize(n,i,!1),O.setQuality(e),M.visible=e>0,F()},L=window.matchMedia(`(prefers-reduced-motion: reduce)`),R=L.matches,z={fog:new A(395273),exposure:1.16,env:.3,hemiI:.38,hemiColor:new A(0xbfd9ff),hemiGround:new A(659213),keyI:1.6,rimI:.95,backI:.4,emeraldI:30,amberI:12,discOpacity:1,dustColor:new A(0x9fd8c3)},B={fog:new A(0xe4ebe7),exposure:1.02,env:.6,hemiI:.9,hemiColor:new A(0xffffff),hemiGround:new A(0xdfe8e2),keyI:2.1,rimI:.55,backI:.25,emeraldI:9,amberI:5,discOpacity:.5,dustColor:new A(6130294)},V=0,H=0,ge=!1,_e=document.documentElement.dataset.portfolioTheme===`flow`,ve=new A,U=e=>{let t=h.lerp;ve.copy(z.fog).lerp(B.fog,e),y.fog instanceof T&&y.fog.color.copy(ve),r.setClearColor(ve,1),r.toneMappingExposure=t(z.exposure,B.exposure,e),y.environmentIntensity=t(z.env,B.env,e),C.intensity=t(z.hemiI,B.hemiI,e),C.color.copy(z.hemiColor).lerp(B.hemiColor,e),C.groundColor.copy(z.hemiGround).lerp(B.hemiGround,e),E.intensity=t(z.keyI,B.keyI,e),D.intensity=t(z.rimI,B.rimI,e),te.intensity=t(z.backI,B.backI,e),re.intensity=t(z.emeraldI,B.emeraldI,e),ae.intensity=t(z.amberI,B.amberI,e);for(let n of[k,se])n.material.opacity=t(z.discOpacity,B.discOpacity,e);M.traverse(t=>{t instanceof u&&t.material.color.copy(z.dustColor).lerp(B.dustColor,e)}),le.setThemeMix(e),N?.setThemeMix(e)},be=e=>{ge=e;for(let t of[k,se])t.material.blending=e?1:2;M.traverse(t=>{t instanceof u&&(t.material.blending=e?1:2)}),O.setTheme(e),N?.setThemeDiscrete(e)},xe=(e,t=!1)=>{H=+!!e,(t||R)&&(V=H,U(V),be(e)),F()},Se=e=>{let t=e.detail;_e=t===`flow`,_e?I():fe(),xe(t===`light`)};window.addEventListener(`portfolio:theme`,Se),xe(document.documentElement.dataset.portfolioTheme===`light`,!0);let W=0,G=0,K=new g(0,0),q=new g(0,0),J=new g(-10,-10),Y={x:-1,y:-1},X=!1,Te=0,Ee=!1,Z=null,De=Array.from(document.querySelectorAll(`[data-station]`)).sort((e,t)=>Number(e.dataset.station)-Number(t.dataset.station)),Q=[],Oe=()=>{let e=window.scrollY;Q=De.map(t=>{let n=t.getBoundingClientRect();return n.top+e+n.height*.5})},ke=()=>{if(Q.length===0)return 0;let e=window.scrollY+window.innerHeight*.5;if(e<=Q[0])return 0;let t=Q.length-1;if(e>=Q[t])return t;for(let n=0;n<t;n++)if(e>=Q[n]&&e<Q[n+1]){let t=(e-Q[n])/Math.max(1,Q[n+1]-Q[n]);return n+t}return 0},Ae=[],je=()=>{W=R?Math.round(ke()):ke(),F()},Me=()=>{Oe(),je()};Ae.push(P.create({start:0,end:`max`,onUpdate:je,onRefresh:Me}));let Ne=new ResizeObserver(Me);Ne.observe(document.body),document.fonts?.ready.then(Me).catch(()=>{}),Oe(),je(),G=W,P.refresh();let Pe=e=>{q.set(e.clientX/window.innerWidth*2-1,e.clientY/window.innerHeight*2-1),J.set(q.x,-q.y),Y={x:e.clientX,y:e.clientY},X=!0},Fe=e=>{R||(e.pointerType===`touch`?Z&&Math.hypot(e.clientX-Z.x,e.clientY-Z.y)>14&&(Z=null):Pe(e))},Ie=e=>{R||(e.pointerType===`touch`?Z={x:e.clientX,y:e.clientY,t:performance.now()}:(Pe(e),Te=performance.now()+650,Ee=!0))},He=e=>{if(R||e.pointerType!==`touch`||!Z)return;let t=Math.hypot(e.clientX-Z.x,e.clientY-Z.y),n=performance.now()-Z.t;if(Z=null,!(t>14||n>400)){Pe(e),Te=performance.now()+900,Ee=!0;try{navigator.vibrate?.(8)}catch{}}},Ue=()=>{Z=null},We=()=>{J.set(-10,-10),Y={x:-1,y:-1},X=!0,O.setHover(-1)},Ge=()=>{R=L.matches,R?(q.set(0,0),J.set(-10,-10),Y={x:-1,y:-1},Ee=!1,O.setHover(-1),je(),G=W,I(),F()):fe()};L.addEventListener(`change`,Ge),window.addEventListener(`pointermove`,Fe,{passive:!0}),window.addEventListener(`pointerdown`,Ie,{passive:!0}),window.addEventListener(`pointerup`,He,{passive:!0}),window.addEventListener(`pointercancel`,Ue,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,We);let Ke=e=>{let t=e.detail;O.setActiveProject(typeof t==`number`?t:-1),F()};window.addEventListener(`portfolio:project-hover`,Ke);let qe=new a,Je=()=>{if(Y.x<0)return!0;let e=document.elementFromPoint(Y.x,Y.y);return e?!!e.closest(`.glass-slab, nav, header, a, button, footer`):!1},Ye=0,Xe=0,Ze=()=>{let e=t.clientWidth||window.innerWidth,n=t.clientHeight||window.innerHeight;Ye=e,Xe=n,r.setPixelRatio(_()),r.setSize(e,n,!1),S.aspect=e/n,S.updateProjectionMatrix(),F()},Qe=0,$e=()=>{window.clearTimeout(Qe),Qe=window.setTimeout(()=>{let e=t.clientWidth||window.innerWidth,n=t.clientHeight||window.innerHeight;e===Ye&&Math.abs(n-Xe)<90||(Ze(),P.refresh())},120)};Ze(),window.addEventListener(`resize`,$e),window.addEventListener(`orientationchange`,$e);let et=new ne,tt=0,nt=!1,$=new v,rt=new v,it=new v,at=!1,ot=!0,st=performance.now(),ct=0,lt=0,ut=0,dt=()=>{ct++;let e=performance.now(),t=e-st;t<2e3||(me=Math.round(ct/t*1e3),st=e,ct=0,d||(me<45?(lt++,ut=0,lt>=2&&p>0&&(lt=0,he(p-1))):me>57?(ut++,lt=0,ut>=3&&p<m&&(ut=0,he(p+1))):(lt=0,ut=0)))},ft=()=>{let e=Math.min(et.getDelta(),.05)||.016,t=et.elapsedTime;if(G=R?W:h.damp(G,W,2.6,e),K.x=h.damp(K.x,q.x,3.2,e),K.y=h.damp(K.y,q.y,3.2,e),V!==H){V=R?H:h.damp(V,H,8,e),Math.abs(V-H)<.002&&(V=H),U(V);let t=V>=.5;t!==ge&&be(t)}let n=Math.max(0,Math.min(Re.length-1,Math.floor(G))),i=Math.min(Re.length-1,n+1),a=h.clamp(G-n,0,1),o=a<.5?4*a**3:1-(-2*a+2)**3/2,s=R?0:Math.sin(o*Math.PI);if($.lerpVectors(Re[n].pos,Re[i].pos,o),$.y+=s*.5,$.z-=s*.45,rt.lerpVectors(Re[n].target,Re[i].target,o),$.x+=K.x*.55,$.y+=-K.y*.35,S.aspect<1.05&&($.z*=1.28,$.y+=.55),S.position.copy($),it.copy(rt),it.x+=K.x*.25,S.lookAt(it),!N&&!R&&(X||performance.now()<Te)){if(X=!1,Je())O.setHover(-1);else{qe.setFromCamera(J,S);let e=qe.intersectObject(O.bodies,!1)[0];O.setHover(e?.instanceId??-1)}}Ee&&performance.now()>=Te&&(Ee=!1,J.set(-10,-10),Y={x:-1,y:-1},O.setHover(-1)),N||(O.update(R?1.2:t,e,G,R),S.aspect<1.05&&(O.group.position.y-=1.65,O.group.position.x*=.35)),N?.update(t,G,R,S.aspect),M.rotation.y=R?0:t*.012,le.setStation(R?0:G),r.render(y,S),pe++,ot&&(ot=!1,r.domElement.style.opacity=`1`,window.dispatchEvent(new CustomEvent(`portfolio:scene-ready`)))},pt=()=>{!nt&&at&&(tt=requestAnimationFrame(pt),ft(),dt())};fe=()=>{at||nt||document.hidden||R||_e||(at=!0,et.getDelta(),st=performance.now(),ct=0,tt=requestAnimationFrame(pt))},I=()=>{at=!1,cancelAnimationFrame(tt)},F=()=>{nt||document.hidden||!R||ft()};let mt=!0,ht=()=>{document.hidden?I():mt&&(fe(),F())};document.addEventListener(`visibilitychange`,ht);let gt=new IntersectionObserver(e=>{mt=e.some(e=>e.isIntersecting),mt?(fe(),F()):I()});gt.observe(t),s.has(`qa`)&&(window.__portfolioPerf={get fps(){return me},get tier(){return p},get frames(){return pe},get drawCalls(){return r.info.render.calls},get triangles(){return r.info.render.triangles},get running(){return at},get pixelRatio(){return r.getPixelRatio()}}),he(p),R?ft():fe();let _t=()=>{if(!nt){nt=!0,I(),Ae.forEach(e=>e.kill()),Ne.disconnect(),window.clearTimeout(Qe),L.removeEventListener(`change`,Ge),window.removeEventListener(`resize`,$e),window.removeEventListener(`orientationchange`,$e),window.removeEventListener(`pointermove`,Fe),window.removeEventListener(`pointerdown`,Ie),window.removeEventListener(`pointerup`,He),window.removeEventListener(`pointercancel`,Ue),document.documentElement.removeEventListener(`pointerleave`,We),window.removeEventListener(`portfolio:project-hover`,Ke),window.removeEventListener(`portfolio:theme`,Se),document.removeEventListener(`visibilitychange`,ht),gt.disconnect(),r.domElement.removeEventListener(`webglcontextlost`,vt),O.dispose();for(let e of[k,se]){e.geometry.dispose();let t=e.material;t.map?.dispose(),t.dispose()}M.traverse(e=>{e instanceof u&&(e.geometry.dispose(),e.material.dispose())}),ce.dispose(),le.dispose(),N?.dispose(),y.environment=null,x.dispose(),b.dispose(),r.dispose(),r.forceContextLoss(),r.domElement.remove()}},vt=e=>{e.preventDefault(),_t(),n.onFail?.()};return r.domElement.addEventListener(`webglcontextlost`,vt),{dispose:_t}}export{He as mountPortfolioScene};