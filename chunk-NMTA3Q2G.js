import{A as df,B as Ys,C as Vr,D as Wa,E as Zs,F as lc,G as Xa,H as uf,I as qa,J as Ya,K as Za,L as pf,M as cc,N as mf,O as yf,a as za,b as pi,c as nf,g as Or,h as sf,i as Br,j as rf,l as Va,m as oc,n as Ha,p as dt,r as af,s as zr,t as of,u as Ga,v as lf,w as qs,x as cf,y as hf,z as ff}from"./chunk-AHRPRE3D.js";import{a as gf,b as xf,e as vf}from"./chunk-FOPS327C.js";import{c as qn}from"./chunk-BEXINLOZ.js";import{b as Mn}from"./chunk-SQE76S5B.js";var et=Mn(za(),1);var vp={gardener:["rose","daisy","sunflower","lavender","tulip","flower"],fisher:["pond","brook"],reader:["oak","sapling","sakura","pine","maple","dreamtree","goldtree","palm"],walker:[]},yp={gardener:[-.56,.31,.26,"water","flies"],fisher:[.22,.28,.48,"fish","fish"],reader:[-.06,-.22,-.13,"read","sleep"],walker:[.48,-.35,0,"walk","walk"]},Hr=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Ka=(n,e,t)=>({x:n.x+Math.sin(e)*t,z:n.z+Math.cos(e)*t}),Ja=n=>n.radius??(dt[n.kind].shape==="path"?0:dt[n.kind].r);function _p(n,e,t,i,s){let{role:r}=n,[a,o,l,c,h]=yp[r],f=e.scale*4.57,u={x:a*f,z:o*f},m=i?{gardener:1.91,fisher:1.56,reader:1.35,walker:1}[r]:Math.min(1.1,e.scale*1.27),x=r==="fisher"?1.28*m:r==="reader"?1.78*m:.81*m,w=t.filter(E=>E.kind&&vp[r].includes(dt[E.kind].shape)).sort((E,b)=>Hr(E,u)-Hr(b,u)),p=r==="fisher"?"pond":r==="gardener"?"daisy":null,d,v=1/0,_=i&&n.index<3?[[-4.04,2.27,.22],[1.07,1.58,.29],[-.42,-1.98,-.13]][n.index]:null;function y(E,b,g,M,R=!1){if(M>=v)return;let k={x:E,z:b,radius:.49*m},L=R&&p?{id:-1-n.index,kind:p,site:n.site,turn:0,...Ka(k,g,x)}:null,F=M+Hr(k,u)*.23;for(let H of L?[k,L]:[k]){let V=Ja(H);if(Math.hypot(H.x,H.z)+V>f)return;for(let G of t){let Z=Ja(G);if(!Z)continue;let ye=V+Z;if(Math.abs(H.x-G.x)>ye||Math.abs(H.z-G.z)>ye)continue;let J=ye-Hr(H,G);if(J>0&&(F+=J*(H===L?70:22)),F>=v)return}}F<v&&(v=F,d={...k,yaw:g,extra:L})}_&&y(..._,-1e3);for(let E of w.slice(0,6))for(let b=0;b<16;b++){let g=(b%2?1:-1)*Math.ceil(b/2)*Math.PI/8,M=l+g,R=Ka(E,M,r==="reader"?x:-x);y(R.x,R.z,r==="reader"?l:M,Math.abs(g)*.49)}let S=p&&!w.length;for(let E=0;E<2&&!(E===1&&(!S||v<4));E++){let b=S&&E===0,g=w.length||E?3:0;y(u.x,u.z,l,g,b);for(let M=0;M<78;M++){let R=Math.sqrt(M/78)*(f-.5*m),k=M*2.399963;y(R*Math.sin(k),R*Math.cos(k),l,g,b)}}let T=d,C={person:n,x:T.x+e.x,z:T.z+e.z,y:.05,yaw:T.yaw,scale:m,action:s?h:c,extra:T.extra};if(r==="walker"){let E=0;for(let b=0;b<8;b++){let g=2.56+b*Math.PI/4;for(let M=.22;M<=2.52;M+=.22){let R=Ka(T,g,M);if(Math.hypot(R.x,R.z)+T.radius>f||t.some(k=>Ja(k)>0&&Hr(k,R)<T.radius+Ja(k)))break;M>E&&(E=M,C.yaw=g)}}E>.35?C.path={length:E,reverse:s}:C.action="idle"}return T.extra&&t.push(T.extra),t.push({...T,radius:.65*m}),C}function bp(n,e,t,i){let s=e[t],r=Math.hypot(s.x,s.z),a=4.59*e[0].scale,o=r-4.49*s.scale-a;return{person:n,x:s.x*a/r,z:s.z*a/r,y:.105,scale:1.13,yaw:Math.atan2(s.x,s.z),action:"walk",path:{length:o,reverse:i||n.site===0,bridge:!0}}}function $a(n,e,t){if(n.resting)return[];let i=[],s=e.map((a,o)=>n.items.filter(l=>l.site===o)),r=new Set;for(let a of Or(n)){if(!a.active||n.focus>=0&&n.focus!==a.site)continue;let o=t==="night";if(a.role==="walker"&&n.sides&&n.focus<0){let l=a.site||[2,1,3,4,5,6,7,8].find(c=>e[c]&&!r.has(c));if(l&&!r.has(l)){r.add(l),i.push(bp(a,e,l,o));continue}}i.push(_p(a,e[a.site],s[a.site],n.portrait&&n.focus<0&&a.site===0,o))}return i}function xs(n,e){let{x:t,y:i,z:s,scale:r,yaw:a,action:o,path:l}=n;if(!l)return{x:t,y:i,z:s,scale:r,yaw:a,action:o};let{length:c,reverse:h,bridge:f}=l,u=(e*.91/Math.max(1.4,c)+(f?.555:.15)+(h?1:0))%2,m=.5-.446*Math.cos(u*Math.PI),x=f?Math.min(3.2,.26*c)*m*(1-m):0,w=.5-.5*Math.tanh(Math.sin(u*Math.PI)*7);return{...Ka(n,a,m*c),y:i+x,yaw:a+Math.PI*w,scale:r,action:o}}function Gr(n,e,t,i){return n.portrait&&n.focus<0&&n.sides&&(!e||e==="filiz")&&(!t||Math.abs(t.x)<6)?i>.75?{x:1.29,z:-3.34,span:Math.max(9.4,16.4*i),elevation:.411}:{x:.08,z:-.73,span:Math.max(9.4,13.1*i),elevation:.411}:t?{x:t.x,z:t.z,span:Math.max(5.6,5.6*i)*t.scale,elevation:.37}:null}var Wi=Math.PI*2,Qt=[-1,1],Gi=["#bfdc53","#6ba530","#286031"],Jt=["#ffe597","#f9b33d","#b75813"],ja=["#ffc278","#bb5a2b","#6b2b21"],qi=["#79e4cc","#23877c","#16445a"],wf=[null,["#baf5ff","#4ea6e3","#20518d"],["#ffd0b5","#ee789a","#953668"],["#fff097","#eeb738","#bc511c"]],Qa=[null,ja,["#dbffff","#72bbe6","#3c59a0"],["#ffe6f2","#f493bd","#9f4074"],Jt,qi,["#ff9a66","#dd503b","#852543"],["#ff924f","#c23829","#551d32"],["#aeafff","#6863c3","#2f2378"],["#fffce4","#ffc949","#b46623"]],hc=["#fff2c1","#ffc58b","#d97844"],dn=["#fffff3","#fff0cc","#d4a679"],ei=["#cc7837","#803d21","#4b2116"],Mp=["#a3572d","#612713","#301b18"],Wr=["#ffd292","#d67d3b","#8a4221"],wp=["#90c0d5","#4a829f","#294d71"],vs="#30191b";function Sp(n,e,t,i,s){if(!Array.isArray(s))return s;let r=n.createRadialGradient(e-i*.28,t-i*.45,0,e,t,Math.max(.001,i));return r.addColorStop(0,s[0]),r.addColorStop(.68,s[1]),r.addColorStop(1,s[2]),r}function Ee(n,e,t,i,s,r,a=0){n.fillStyle=Sp(n,e,t,Math.max(i,s),r),n.beginPath(),n.ellipse(e,t,i,s,a,0,Wi),n.fill()}function Ge(n,e,t,...i){n.beginPath(),n.moveTo(i[0],i[1]);for(let s=2;s<i.length;s+=2)n.lineTo(i[s],i[s+1]);n.strokeStyle=e,n.lineWidth=t,n.stroke()}function Xi(n,e,t,i,s,r,a,o){n.beginPath(),n.arc(i,s,r,a,o),n.strokeStyle=e,n.lineWidth=t,n.stroke()}function Xr(n,e,t,i,s="#ffab31"){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,"#fff7b8b0"),r.addColorStop(.25,s+"80"),r.addColorStop(1,s+"00"),n.fillStyle=r,n.fillRect(e-i,t-i,i*2,i*2)}function fc(n,e,t){n.save(),n.translate(e,t),Xr(n,0,0,61),Xi(n,"#794017",3,0,-11,9,Math.PI,Wi),Ee(n,0,0,11,15,"#7d3c1b"),Ee(n,0,-1,9,12,["#ffffff","#fff995","#ff8f17"]),Ge(n,Wr[0],2,-8,-8,7,7),Ge(n,Wr[0],2,8,-8,-7,7),Ee(n,0,-12,10,4,Jt),Ee(n,0,12,11,4,ei),Xr(n,0,0,21),n.restore()}function Tp(n,e,t,i){let s=e.world,r=e.role==="fisher",a=e.role==="gardener",o=wf[e.outfit]||(s?Qa[s]:i),l=!s&&r||s===5,c=l?56:s===6?48:42;if(n.save(),n.rotate(-.075),Ee(n,0,-4,c,10,o[2]),Ee(n,0,-7,c,10,o),Ee(n,0,-17,c*.78,21,o),l||s===4||s===2){for(let h=0;h<3;h++)Ge(n,"#fffec755",1.4,-31,-24+h*4,0,-23+h*4,31,-24+h*4);if(Ge(n,s===4?"#fbe3a2":"#c33e27",6,-36,-12,2,-10,36,-12),l)for(let h=-8;h<=8;h++)Ge(n,"#ffdb7277",2.5,6*h,2-.085*h*h,6*h-2,4-.085*h*h);else s===4&&(Ee(n,-5,-20,39,10,dn,.4),Ee(n,9,-22,31,11,dn,-.38),Ee(n,2,-14,6,8,qi))}else if(s===6)for(let[h,f,u]of[[-15,-26,5],[7,-28,7],[26,-18,5],[-30,-14,3],[0,-13,4]])Ee(n,h,f,u,u*.8,dn);else if(!s&&e.role==="reader"||s===1){for(let h=-2;h<=2;h++)Ge(n,"#78301580",2,h*11,-29,h*12+4,-18);for(let h=-2;h<=2;h++)Ge(n,"#ffbf8055",2,h*11,-29,h*12-4,-18);Ee(n,0,-39,5,7,ei,-.3)}else if(!s&&(a||e.role==="walker")){for(let h of Qt)Ee(n,19*h,-18,27,13,o,.62*h),Ge(n,"#fff1a267",1.6,0,-33,h*19,-21,h*36,-4);Ee(n,1,-16,16,20,o),Ge(n,"#fff1a27a",1.8,0,-34,4,-15,2,1)}else{for(let h=-1;h<=1;h++)Ge(n,"#fff6bd55",1.8,0,-36,h*16,-24,h*24,-13);Ee(n,0,-8,c,6,o)}if(n.rotate(.04*Math.sin(t*2.3)),s===3){for(let h=0;h<5;h++){let f=Wi*h/5;Ee(n,20+12*Math.cos(f),-23+12*Math.sin(f),11,6,["#fff9fd","#ffd6e4","#f687ac"],f)}Ee(n,20,-23,6,6,Jt)}else if(s===8)Ee(n,13,-27,11,12,Jt),Ee(n,17,-31,10,11,o[1]);else if(s===9){Ge(n,"#ffde68",5,-22,-27,-29,-42,-12,-35,0,-49,14,-35,27,-42,23,-27);for(let h of Qt)for(let f=0;f<3;f++)Ee(n,(32+f*4)*h,-17-f*6,12,5,dn,-h*.52);Ee(n,0,-30,5,6,qi)}else if(s===7)Ee(n,3,-34,12,16,ja,.38),Ee(n,3,-31,7,12,Jt,-.27);else if(s!==4&&s!==2){let h=a?14:9,f=s===1?Jt:Gi;Ge(n,f[2],3,0,-34,-1,-44),Ee(n,h*.82,-48,h,h*.5,f,-.52),Ee(n,-h*.79,-45,h*.78,h*.39,f,.52),s===5&&Ee(n,-3,-48,h,h*.4,f,-1.6)}n.restore()}function Ep(n,e,t,i,s,r,a,o){let l=e.role==="gardener"||e.role==="reader",c=e.role==="walker"?ei:Mp,h=i==="sleep";if(n.save(),n.translate(0,-93),n.rotate(h?-.32:i==="water"||i==="read"?.12:.04*Math.sin(t*1.8)),Ee(n,-3,-2,39,39,c),!o&&l)for(let f=0;f<6;f++)Ee(n,-26+f*9.5,22,14,15,c,f*.56);if(e.role==="gardener"&&(Ee(n,-34,11,15,19,ei,-.4),Ee(n,-27,20,17,15,c,.6)),a){if(!o)for(let f=0;f<4;f++)Ee(n,-23+f*14,6,15,24,c,.1)}else{let f=r*8;Ee(n,f,3,34,33,hc),Ee(n,f-32,9,6,8,hc);for(let u of Qt){Ee(n,f*1.4+u*16,16,6,3.8,"#ff89688c");let m=f*1.6+u*12;h||(t+.37+e.index*.62)%4.7<.14?Xi(n,vs,2.6,m,3,4.5,.24,2.9):(Ee(n,m,6,3.9,5.7,vs),o||(Ee(n,m-1,3.7,1.45,1.8,"white"),Ee(n,m+1,9.2,1.5,.7,"#ffbe6a")))}Xi(n,"#79321b",2.3,f*1.75,15,4,.16,3),Ee(n,f-12,-18,25,10,c,-.41),Ee(n,f+20,-18,14,9,c,.64),l&&Ee(n,f-32,-7,10,19,c,.36),o||(Xi(n,"#f7af794d",1.7,f-28,-15,14,3.3,4.5),Ge(n,"#f7af794d",1.6,f-29,-15,f-18,-17,f-10,-23))}n.translate(0,-18),Tp(n,e,t,s),n.restore()}function _f(n,e,t,i,s,r){if(e==="walk")if(i)fc(n,33,-29);else{Xi(n,ei[1],4,31,-40,16,Math.PI,Wi);for(let a=0;a<4;a++)Ee(n,20+a*7,-43-a%2*4,6,7,a%2?Jt:Qa[6]);Ge(n,Wr[2],21,23,-31,40,-31);for(let a=0;a<4;a++)Ge(n,a%2?"#e68a30":"#ffbc51",4,13+a,-38+a*4,51-a,-38+a*4)}if(e==="water"){n.save(),n.translate(28,-39),n.rotate(.33+.12*Math.sin(t*2)),Ge(n,"#5199a2",9,9,1,34,-14),Ee(n,35,-15,4,8,qi,-.42),Xi(n,"#91d7dd",5,-2,-9,10,Math.PI,Wi),Ee(n,0,4,20,13,["#c4f6ff","#51bfd4","#247d9a"]),Ee(n,0,-5,19,5,["#dfffff","#80d5df","#278b9d"]),Ee(n,1,4,6,3,dn,-.5),n.restore();for(let a=0;a<10;a++){let o=(t*1.8+a*.37)%1;Ee(n,68+22*o,-41+Math.sin(t*2)*4+o*o*44+a%3*2,1.6,2.4,"#c6fdff",-.65)}}if(e==="flies"){let a=33+7*Math.sin(t*1.7),o=-72+7*Math.cos(t*1.2);Xr(n,a,o,52,"#ffe422"),Ee(n,a,o,3.7,4,"#fffcb8");for(let l of Qt)Ee(n,a+l*4,o-4,4,1.7,"white",-l*(.6+.3*Math.sin(27*t)))}if(e==="fish"){let a=135*s,o=73*r+Math.sin(t*3)*2,l=Math.max(54,105*s),c=-98+Math.sin(t*1.42)*3;n.beginPath(),n.moveTo(13,-39),n.quadraticCurveTo((l+40)/2,-109,l,c),n.lineWidth=3.7,n.strokeStyle=ei[2],n.stroke(),Ge(n,"#ffefd9e0",1.1,l,c,a,o);let h=t*.85%1;n.strokeStyle="rgba(226,255,255,"+(1-h)+")",n.lineWidth=2,n.beginPath(),n.ellipse(a,o,4+18*h,3+8*h,0,0,Wi),n.stroke(),Ee(n,a,o-3,4,5,"#ff4830"),Ge(n,"#fff5cc",2.5,a-3,o-2,a+3,o-2),i&&fc(n,-41,-21)}if(e==="read"||e==="sleep"){n.save(),n.translate(5,e==="read"?-45:-30),n.rotate(e==="read"?-.06:.13);let a=e==="read"?21:14;for(let o of Qt)Ge(n,dn[1],a,0,0,o*23,-8),Ge(n,"#9e311b",a,0,3,o*23,-5),Ge(n,"#f7b852",2,o*8,2,o*16,-1);Ge(n,"#cc5b25",3,0,14,0,-7),n.restore()}}function Ap(n,e){if(!e){for(let t of Qt)Ge(n,"#894720",6,t*38,0,t*38,-61);for(let t=0;t<3;t++)Ge(n,t%2?"#a75c27":"#ca7c36",9,-49,-56+t*11,49,-56+t*11)}for(let t of Qt)Ge(n,"#8f4419",8,t*41,-20,t*41,3),e&&(Ge(n,"#8a4526",11,t*43,-44,t*43,-24),Ge(n,"#d98039",7,t*43-1,-44,t*43-1,-24),Ee(n,t*43,-44,6,3,"#ffce80"));Ge(n,"#89421d",10,-48,-9,48,-9);for(let t=0;t<3;t++)Ge(n,t%2?"#ca762b":"#e89949",8,-48,-30+t*9,48,-30+t*9);for(let t of Qt)Ee(n,t*44,-13,2,2,"#592f1c")}function Sf(n,e,t,i,s,r,a,o,l){let c=t.yaw-a,h=Math.sin(c),f=Math.cos(c),u=t.action,m=["fish","read","sleep"].includes(u),x=u==="walk",w=u!=="sleep",p={gardener:Gi,fisher:Jt,reader:ja,walker:qi}[e.role],d=wf[e.outfit]||Qa[e.world]||p,v=e.outfit||e.world?d:e.role==="fisher"?wp:p,_=r*t.scale,y=_<22;n.save(),n.translate(i,s),n.scale((h<0?-1:1)*_*.01,_*.01),n.lineCap=n.lineJoin="round",Ee(n,2,2,m?52:32,m?14:11,"#432d2352");let S=f<-.55;S&&_f(n,u,o,l,Math.abs(h),f),m&&Ap(n,u==="fish");let T=x?Math.sin(6*o):0,C=x?-Math.abs(T)*4:w?1.1*Math.sin(2*o):0;for(let E of Qt){let b=m?E*11+10:E*10+E*T*7,g=m?-7+Math.sin(o*2)*E:-6-Math.max(0,T*E)*10;Ge(n,v[2],15,10*E,-26,b,g-6),Ge(n,v[1],12,10*E-1,-26,b-2,g-6),Ee(n,b+2,g+3,10,5,"#4b291d"),Ee(n,b+2,g,10,7,ei,-.15),y||Ge(n,"#ffdc9a",4,b-5,g-7,b+5,g-7)}n.translate(0,C-(m?4:0)),Ee(n,0,-43,25,28,dn),Ee(n,0,-32,24,18,v);for(let E of Qt)Ge(n,d[1],6,11*E,-58,9*E,-37),Ee(n,10*E,-43,2.6,2.6,Jt);e.role==="walker"&&(Ee(n,-20,-44,15,22,ei),Ge(n,"#ffc757",4,-29,-41,-26,-40)),e.world===2&&Ge(n,"#e73336",10,-20,-58,17,-58,19,-34),Ep(n,e,o,u,p,Math.abs(h),S,y),S||_f(n,u,o,l,Math.abs(h),f);for(let E of Qt){let b=E*25,g=-37;switch(u){case"walk":b=E*30+(E<0?T*8:0),g=E<0?-31+T*8:-48;break;case"read":b=E*24+6,g=-45;break;case"sleep":b=E*23,g=-30;break;case"fish":b=17+E*6,g=-45-E*5;break;case"flies":b=18+E*6,g=-51+E*3;break;case"water":b=17+E*9,g=-52+E*3;break}S&&(b=E*22,g=-34);let M=E*20,R=-53,k=E*25,L=Math.max(-38,g+2);Ge(n,"#b1794d",13,M,R,k,L,b,g),Ge(n,"#ffe9bd",11,M,R,k,L-2,b,g-1),Ee(n,b,g,6.8,7,hc)}n.restore()}function Tf(n,e,t,i,s,r,a){if(n.save(),n.translate(t,i),n.scale(s/100,s/100),n.lineJoin=n.lineCap="round",e==="oak"){let o="#74381f";for(let c of Qt)Ge(n,o,26,c*43,8,c*7,-24,0,-112,36*c,-148,c*92,-168),Ge(n,"#bd672b",16,c*43,4,c*7,-26,0,-115,36*c,-150,c*92,-171);Ge(n,"#df8738",9,-15,4,-6,-51,-12,-110,-41,-169),Ge(n,"#ffe79577",4,-15,-32,-18,-90,-55,-163);let l=["#f9ff68","#92c829","#4c7b18"];for(let c=0;c<3;c++){let h=108-38*c;for(let f=0;f<9-c*2;f++){let u=Wi*f/(9-c*2)+c*2,m=h*Math.cos(u),x=.47*h*Math.sin(u)-191-c*41+Math.sin(f*6.99)*15;Ee(n,m,x,51,46,c===0?Gi:l);for(let w=0;w<5;w++)Ee(n,m+Math.cos(u+w*1.35)*33,x+Math.sin(u+w*1.35)*26,22,18,c===0?Gi:l,u+w);for(let w=0;w<7;w++)Ee(n,m+Math.cos(u+w*2.7)*32,x+Math.sin(u+w*2.7)*23-7,7,3,w%2?"#fcffc547":"#fff85778",u+w)}}}else if(e==="cottage"){Math.sin(r)>0&&n.scale(-1,1),Ge(n,"#95532e",149,-62,-77,44,-77),Ge(n,"#e4ad72",144,-56,-81,46,-81),Ge(n,"#fff0c0",137,-42,-83,42,-83),Ge(n,"#f9d792",113,36,-84,36,-173),Ge(n,"#bc6632",31,-70,-172,-70,-256),Ge(n,"#eb9c56",13,-76,-171,-76,-256),Ge(n,"#fdd680",14,-88,-255,-51,-255);for(let o=7;o>=0;o--){let l=-124+o*12,c=-152-o*12;for(let h of Qt){let f=37+h*(93-o*12);Ge(n,"#813719",23,l,c,f,c+14),Ge(n,"#e45226",18,l,c-5,f,c+9),Ge(n,"#ff9250",6,l,c-11,f,c+1)}}Ge(n,"#6d361d",21,-52,-139,37,-236,125,-138),Ge(n,"#ef7137",13,-55,-145,37,-241,125,-144),Ge(n,"#ffd36b",4,-55,-149,37,-244,125,-148),Ge(n,"#a05029",72,31,-37,31,-63),Ge(n,"#62321c",62,31,-34,31,-61);for(let o=-2;o<3;o++)Ge(n,o%2?"#b35c21":"#c97129",9,31+10*o,-9,31+10*o,-83+3*o*o);Ee(n,49,-43,6,6,Jt),Ge(n,"#ffe4b0",16,-11,-3,74,-3);for(let[o,l]of[[-78,-80],[36,-154],[85,-84]])Ge(n,"#8d4828",42,o,l-9,o,l+13),Ge(n,a?"#ffcd3b":"#8fcfe2",32,o,l-10,o,l+13),Ge(n,"#854727",4,o,l-26,o,l+28),Ge(n,"#854727",4,o-18,l-2,o+18,l-2),Ge(n,"#66311e",9,o-22,l+27,o+22,l+27),a&&Xr(n,o,l,62);for(let o=0;o<8;o++){let l=-120+o*13;Ee(n,l,-20,20,18,Gi),Ee(n,l+3,-28,6,5,o%3?dn:Qa[6])}}else if(e==="lantern")Ge(n,"#71351a",14,0,-2,0,-120),Ge(n,"#ce7833",5,-3,-2,-3,-120),Ge(n,"#61331c",14,-19,-109,19,-109),n.translate(0,-133),n.scale(1.68,1.68),a?fc(n,0,0):(Ge(n,"#623820",22,0,-5,0,7),Ge(n,"#ffecaf",17,0,-5,0,7),Ge(n,"#6f3919",2,0,-8,0,10)),Ge(n,"#75421e",8,-14,-9,0,-20,14,-9,-14,-9),Ee(n,0,-22,4,4,Jt);else if(e==="pond"){Ee(n,0,0,110,56,["#9dfffc","#33c5d8","#19738b"]);for(let o=0;o<19;o++){let l=o*Wi/19;Ee(n,108*Math.cos(l),50*Math.sin(l)-6,21,13,["#ffefcf",o%3?"#d8b79c":"#9da6aa","#836555"],Math.sin(l+2)*.32)}for(let o of Qt)Ee(n,76*o,-11,14,6,Gi)}n.restore()}function dc(n,e,t,i,s,r,a){n.save(),n.translate(e,t),n.scale(i/100,i/100);let o=Math.cos(s),l=-Math.sin(s)*55;if(a===null){Ee(n,0,3,81,42,"#633c2660"),Ee(n,0,-3,77,37,ei),n.beginPath(),n.moveTo(-75,0),n.lineTo(-50,-161),n.lineTo(50,-161),n.lineTo(75,0),n.quadraticCurveTo(0,62,-75,0);let c=n.createLinearGradient(-75,0,75,0);c.addColorStop(0,"#fcddaa"),c.addColorStop(.3,"#fff5da"),c.addColorStop(1,"#c59a7d"),n.fillStyle=c,n.fill();for(let f=0;f<4;f++)Ee(n,0,-155-17*f,79-f*16,29-f*3,ja),Ee(n,0,-158-17*f,78-f*16,24-f*3,["#ffc77e","#f2762e","#a42a20"]);Ee(n,0,-227,9,11,Jt);let h=r?Jt:qi;for(let f=0;f<4;f++){let u=s+f*Math.PI/2;if(Math.cos(u)<.26)continue;let m=-Math.sin(u)*54,x=-106+Math.cos(u)*26;Ee(n,m,x,16*Math.cos(u),21,ei),Ee(n,m,x,12*Math.cos(u),17,h),Ge(n,"#854111",3,m-11*Math.cos(u),x,m+11*Math.cos(u),x),Ge(n,"#854111",3,m,x-14,m,x+14)}o>.35&&(Ge(n,"#762d13",36*o,l,-23,l,19*o),Ee(n,l,-24,18*o,12,Wr),Ee(n,l+6,1,4,4,Jt));for(let f=0;f<12;f++){let u=.08+f*.13;Ee(n,72*Math.cos(u),33*Math.sin(u)-8,7,13,Gi,.3)}}else if(o>-.24){n.translate(l,-170+26*o),n.scale(Math.max(.23,o),.85),n.rotate(.6-.68*a);for(let c=0;c<4;c++){n.rotate(Math.PI*.5),Ge(n,"#7f441d",7,0,0,0,-126),n.fillStyle=Wr[0],n.beginPath(),n.moveTo(-9,-27),n.lineTo(-18,-126),n.lineTo(18,-126),n.lineTo(9,-27),n.closePath(),n.fill(),n.strokeStyle="#954618",n.lineWidth=5,n.stroke();for(let h=1;h<5;h++)Ge(n,"#a75421",3,-9-h*1.8,-27-h*19,9+h*1.8,-27-h*19)}Ee(n,0,0,17,17,ei),Ee(n,0,0,10,10,Jt)}n.restore()}function bf(n,e,t,i,s,r){n.save(),n.translate(e,t);let a=Math.sin(i*15);Ee(n,-2,0,19,13,["#e9f7ff","#8dc5ed","#4269a8"]),Ee(n,4,3,12,9,dn),Ee(n,11,-7,12,11,qi),Ee(n,22,-5,6,3,Jt,.11),s?Xi(n,vs,1.9,14,-8,3,.15,3):Ee(n,15,-8,2.2,2.2,vs),Ee(n,-9,-4-(r?a*8:0),13,5,qi,r?a*.8:-.39),n.restore()}function Cp(n,e,t,i,s){n.save(),n.translate(e,t);let r=s?0:Math.max(0,Math.sin(3*i))**2;Ee(n,-3,0,35,10,"#401e1160"),n.translate(0,-r*22),Ee(n,-28,-23,9,9,dn),Ee(n,-9,-19,24,18,dn),Ee(n,-20,-6,12,7,dn,-r*.57),Ee(n,15,-6,10,6,dn,-r*.2);let a=s?-18:-32;for(let o=0;o<2;o++){let l=s?1.4:.29+o*.53;Ee(n,12-12*o,a-19,7,17,dn,-l),Ee(n,12-12*o,a-19,3,13,"#ffadc2",-l)}Ee(n,14,a,19,17,dn);for(let o of Qt)s?Xi(n,vs,2,20+o*6,a,3,.2,2.9):Ee(n,20+o*6,a,2,3,vs);Ee(n,20,a+4,2.5,2,"#d1746a"),n.restore()}function Mf(n,e,t){let i=t+e*.7,s=54*Math.cos(i),r=22*Math.sin(i);n.save(),n.translate(s,r),n.rotate(Math.atan2(22*Math.cos(i),-54*Math.sin(i))),Ee(n,-16,0,7,6,Jt,Math.sin(e*7)),Ee(n,0,0,13,6,["#fff5a3","#ff981c","#c24317"]),Ge(n,"#fff4b2",4,-3,-4,-3,4),Ee(n,10,1,1.6,1.6,vs),n.restore()}function Rp(n,e,t){let{x:i,y:s,drop:r,w:a,topX:o,topY:l,night:c}=t;n.save(),n.translate(i,s),n.scale(a,a);let h=(o-i)/a,f=(l-s)/a;if(h||f){Ge(n,c?"#3472a4":"#20becd",.94,h,f,0,0);for(let m of Qt)for(let x=1;x<=4;x++){let w=x/4;Ee(n,h*(1-w)+m*.58,f*(1-w)-.1,.19,.15,c?["#948bb8","#66566b","#24234c"]:["#ffefcf","#c8aa97","#836555"],.3*m)}for(let m=0;m<9;m++){let x=(m*.15+e*.6)%1,w=h*x+.32*Math.sin(m*2.64);Ge(n,"#f6fffb85",.045,w,f*x,w+h*.14,f*x+f*.14)}}let u=n.createLinearGradient(0,0,0,r/a);u.addColorStop(0,c?"#74cfed":"#b6fff8"),u.addColorStop(.32,c?"#2a88ca":"#36bbdf"),u.addColorStop(1,"#77deff00"),n.fillStyle=u,n.fillRect(-.5,0,1,r/a),Ee(n,0,0,.5,.14,c?"#86ddf0":"#c9ffff");for(let m=0;m<8;m++){let x=(m-3.5)*.123,w=(e*1.16+m*.39)%1;n.globalAlpha=(1-w)*.8,Ge(n,"#e5ffff",.042,x,w**1.3*r/a,x+.02,w**1.3*r/a+.7),Ge(n,"#e5ffff44",.06,x,-.1,x+.02,r/a*.78),Ee(n,x,-.15*Math.sin(e*4+m)**2,.072,.058,"#ffffff")}n.restore()}function Ef(n,e,t,i,s){let r=[],a=[],o=[],l=[],c=[],h=null;for(let u of n)r.length<2&&["oak","sapling","sakura","maple","goldtree","apple"].includes(u.shape)&&r.push(u),a.length<3&&["flower","daisy","rose","lavender","tulip"].includes(u.shape)&&a.push(u),o.length<3&&u.shape==="cottage"&&o.push(u),l.length<2&&["pond","fish"].includes(u.shape)&&l.push(u),u.liveMill&&c.push(u),u.p===s&&(h=u);let f=e.slice(0,3);return!f.length&&!c.length&&(t<10||!(r.length||a.length||o.length||l.length||h))?null:(u,m)=>{u.save(),u.lineCap="round";for(let w of f)Rp(u,m,w);for(let w of c)dc(u,w.x,w.y,t,w.angle,i,m);let x=t/100;if(t>=10){for(let w of l){u.save(),u.translate(w.x,w.y-5*x),u.scale(x*w.scale,x*w.scale),Mf(u,m,0),Mf(u,m*.85,Math.PI);for(let p=0;p<4;p++){let d=(Math.sin(p*5.1)+Math.cos(p+m))*18;Ge(u,"#ffffffa3",1.7,-43+p*23,d,-26+p*23,d)}u.restore()}for(let w of o){u.save(),u.translate(w.x,w.y-2.4*t*w.scale),u.scale(x*w.scale,x*w.scale);for(let p=0;p<4;p++){let d=(m*.36+p*.25)%1;Ee(u,(Math.sin(w.angle)>0?70:-70)+d*34+7*Math.sin(d*6),-d*108,9+d*18,12+d*12,"rgba(255,254,255,"+(1-d)*.53+")")}u.restore()}for(let[w,p]of r.entries()){u.save(),u.translate(p.x,p.y-1.67*t*p.scale),u.scale(x,x);let d=m+w*3.3,v=i?0:Math.max(0,Math.sin(d*.56))**2;bf(u,38+v*138,-2-118*v,d,i,v>.01),w||bf(u,-23,7,d+1,i,!1);for(let _=0;_<3;_++){let y=(d*.43+_*.33)%1;Ee(u,52+23*_+y*47+14*Math.sin(7*y),-55+192*y,8,3.8,Gi,6*y+_)}u.restore()}for(let[w,p]of a.entries()){u.save(),u.translate(p.x,p.y),u.scale(x,x);let d=m*1.84+w*4,v=39*Math.cos(d),_=-48+14*Math.sin(d*2);if(i)Xr(u,v,_,20,"#ffea36"),Ee(u,v,_,2.5,2.7,"#fffd9b");else for(let y of Qt)Ee(u,v+5*y,_,4+Math.cos(m*16)*2,10,Jt,.47*y);u.restore()}if(h||a.length){let w=h||a[0];u.save(),u.translate(w.x,w.y);let p=h&&Math.cos(w.angle)<0?-1:1;u.scale(p*x,x),Cp(u,(h?0:67)+(i?0:Math.sin(.63*m)*21),h?0:12,m,i),u.restore()}}u.restore()}}var Af={day:["#80cdf6","#a1e6ff","#8eddf2","#b6eff9"],dawn:["#a6b7ed","#ffdfce","#ffc6a4","#ffe6c6"],sunset:["#776fc5","#f098a8","#ffbd7e","#fedca1"],night:["#001033","#0c2f7a","#2546a5","#4c56ae"]},Cf=["","#fac381","#c3d9fb","#ffadd8","#ffd88d","#36e7d6","#9877ea","#ff7654","#4e65c7","#ffedab"];function Rf(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var qr=(n,e,t)=>n+t*(e-n),Yr=n=>n<=0?0:n>=1?1:n*n*(3-n*2),uc=new Map;function Ip(n){let e=n==="dawn"?"sunset":n;if(uc.has(e))return uc.get(e);let t=Rf(138),i=Float32Array.from({length:4096},()=>t()-.5);function s(f,u){let m=Math.floor(f),x=Math.floor(u),w=m+64*x&4095,p=Yr(f-m),d=Yr(u-x);return qr(qr(i[w],i[w+1&4095],p),qr(i[w+64&4095],i[w+65&4095],p),d)}let r=document.createElement("canvas");r.width=256,r.height=144;let a=r.getContext("2d"),o=a.createImageData(r.width,r.height),l=[[129,91,91,21],[154,86,43,29],[92,77,42,37],[115,69,39,41],[137,66,29,28],[56,86,27,25],[76,87,33,26],[179,82,27,23],[202,90,27,14],[114,94,29,19],[148,87,19,18]],[c,h]=n==="night"?[[35,62,136],[173,173,254]]:n==="day"?[[155,182,222],[255,254,249]]:[[137,122,182],[255,234,204]];for(let f=0;f<r.height;f++)for(let u=0;u<r.width;u++){let m=12*s(u/21,f/20)+6*s(u/9,f/10)+2*s(u/4,f/4),x=u+m,w=f+7*s(f/10,u/7)+.55*m,p=0,d=.55;for(let y=0;y<l.length;y++){let S=l[y],T=(x-S[0])/S[2],C=(w-S[1])/S[3],E=T*T+C*C;if(E>2.4)continue;let b=Yr(1.21-.81*E);p+=(1-p)*(.12*Yr(1-E*.42)+b*.9);let g=.56-.54*C-.22*T+m*.028;d=qr(d,g,b*.88)}let v=Yr(d+(78-f)/94),_=(f*r.width+u)*4;for(let y=0;y<3;y++)o.data[_+y]=qr(c[y],h[y],v);o.data[_+3]=255*p*(.56+.44*v)}return a.putImageData(o,0,0),uc.set(e,r),r}function eo(n,e,t,i,s,r){let a=n.createRadialGradient(e,t,0,e,t,i);a.addColorStop(0,s),a.addColorStop(.4,s+"70"),a.addColorStop(1,s+"00"),n.globalAlpha=r,n.fillStyle=a,n.fillRect(e-i,t-i,i*2,i*2),n.globalAlpha=1}function Pp(n,e,t,i){let s=Rf(1479),r=e*(e<t?.404:.52),a=t*(e<t?.18:.128),o=i*.055,l=Math.min(750,Math.round(280*e*t/(i*i)));n.fillStyle="#fff";for(let h=0;h<l;h++){let f=e*s(),u=t*s();if((r-f)**2+(a-u)**2<o*o*1.16)continue;let m=i*(78e-5+.0012*s()**3);if(n.globalAlpha=(.42+.58*s())*(1-u/t*.72),n.beginPath(),n.arc(f,u,m,0,2*Math.PI),n.fill(),m>i*.00181){n.save(),n.translate(f,u),n.scale(m,m),eo(n,0,0,11,"#afc9ff",.32*(1-u/t)),n.fillStyle="#fff",n.globalAlpha=1-u/t,n.beginPath();for(let x=0;x<4;x++)n.lineTo(0,-5),n.lineTo(.6,-.6),n.rotate(Math.PI/2);n.fill(),n.restore()}}eo(n,r,a,o*4.8,"#abc3ff",.3),n.save(),n.translate(r,a),n.rotate(.73),n.scale(o,o);let c=Math.acos(.17);n.beginPath(),n.arc(0,0,1,c-Math.PI,Math.PI-c),n.arc(-.34,0,1,c,-c,!0),n.fillStyle="#fffef4",n.shadowColor="#e8efff",n.shadowBlur=o*.37,n.fill(),n.restore()}function kp(n,e,t,i,s){let r=-.08*i,a=t*.048;eo(n,r,a,i*.8,"#fff2d5",.91),eo(n,r,a,i*.35,"#fffbea",.95),n.save(),n.translate(r,a),n.globalCompositeOperation="screen";for(let[o,l]of[[.38,.045],[.56,.085],[.7,.027],[.94,.12],[1.18,.03]]){n.save(),n.rotate(o);let c=n.createLinearGradient(0,0,.66*i,0);c.addColorStop(0,"#fff4ce"),c.addColorStop(1,"#fff4ce00"),n.fillStyle=c,n.globalAlpha=.065;for(let h=1;h<=6;h++)n.beginPath(),n.moveTo(0,0),n.lineTo(.79*i,-l*i*h*.17),n.lineTo(.79*i,l*i*h*.17),n.fill();n.restore()}if(n.restore(),s!=="sunset")for(let[o,l,c,h]of[[.738,.225,.045,-.2],[.797,.244,.038,.06]])n.save(),n.translate(e*o,t*l),n.rotate(h),n.scale(c*i,c*i),n.fillStyle="#fffef4",n.beginPath(),n.moveTo(-.54,.05),n.quadraticCurveTo(-.27,-.12,0,.05),n.quadraticCurveTo(.23,-.14,.54,.03),n.quadraticCurveTo(.2,-.01,.05,.16),n.lineTo(-.07,.16),n.quadraticCurveTo(-.22,0,-.54,.05),n.fill(),n.restore()}function to(n,e,t=0){let i=n.getContext("2d"),{width:s,height:r}=n;if(!s||!r)return;i.save();let a=Math.min(s,r),o=i.createLinearGradient(0,0,0,r);(Af[e]||Af.day).forEach((u,m)=>o.addColorStop([0,.47,.78,1][m],u)),i.fillStyle=o,i.fillRect(0,0,s,r);let c=e==="night";Cf[t]&&(i.globalAlpha=c?.13:.32,i.fillStyle=Cf[t],i.fillRect(0,0,s,r),i.globalAlpha=1),c?Pp(i,s,r,a):kp(i,s,r,a,e);let h=Ip(e);function f(u,m,x,w,p=1,d=1){i.save(),i.globalAlpha=w;let v=a*x;i.translate(u*s,m*r),i.scale(p,d),i.drawImage(h,-v*.5,-v*.282,v,v*.563),i.restore()}c||(f(.025,.206,.61,.28,-1,.62),f(0,.18,.52,.97),f(1,.18,.42,.54,-1)),f(.943,.316,.45,.45,-1,.62),f(1.015,.31,.52,.66,-1),f(-.06,.52,.43,.48),f(.922,.766,.67,.4,1,.6),f(1.02,.73,.68,.95,-1),f(.103,.853,.59,.31,-1,.6),f(-.03,.815,.73,.92),f(1,.865,.49,.44),f(.01,1.014,.82,.84,-1),f(1,1.015,.76,.87),i.restore()}var Lp="./garden-land.webp",Dp="./garden-props.webp",Zr=Math.PI*2,Np={pond:1.68,cottage:1.22,oak:1.25},Up=new Set(["lantern","cottage","lodge","mill","clock","castle","palace","gate","goldtree"]);function If(n,e){let t=new Image;return t.onload=e,t.src=n,t}function ys(n,e,t,i,s,r){n.fillStyle=r,n.beginPath(),n.ellipse(e,t,i,s,0,0,Zr),n.fill()}function Fp(n,e,t,i,s,r){let a=Math.hypot(t.site.x-e.site.x,t.site.z-e.site.z),o=e.site.scale*4.59,l=a-t.site.scale*4.49-o,c=Math.sqrt(1-s*s),h=(t.x-e.x)/(a*i),f=(t.y-e.y)/(a*i),u=Math.min(34,Math.max(5,Math.round(l*2.65))),m=Math.min(3.2,.26*l),x=(p,d,v=0)=>[(o+l*p)*h-d*f/s,(o+l*p)*f+d*h*s-c*(v+.075+m*p*(1-p))];function w(p,d,v){n.beginPath(),n.moveTo(...v[0]);for(let _=1;_<v.length;_++)n.lineTo(...v[_]);n.strokeStyle=p,n.lineWidth=d,n.stroke()}n.save(),n.translate(e.x,e.y),n.scale(i,i),n.lineCap="round";for(let p=0;p<u;p++){let d=p/u,v=(p+1)/u;n.beginPath(),n.moveTo(...x(d,-.59)),n.lineTo(...x(d,.59)),n.lineTo(...x(v,.59)),n.lineTo(...x(v,-.59)),n.closePath(),n.fillStyle=p%2?"#f7b66a":"#ed9f4a",n.fill(),n.lineWidth=.031,n.strokeStyle="#965124",n.stroke()}for(let p of[-.6,.6]){let d=[];for(let v=0;v<=6;v++){let _=v/6;if(d.push(x(_,p,.44)),v%2)continue;let y=x(_,p,.52);w("#965326",.17,[x(_,p,-.08),y]),w("#ffce8a",.105,[x(_,p,.05),y]),ys(n,...y,.095,.064,r?"#ffbf48":"#fff1ae")}w("#8e5025",.113,d),w("#ffc576",.07,d)}n.restore()}function Pf(n,e,t){let i=n.getContext("2d",{alpha:!0}),s=document.createElement("canvas"),r=s.getContext("2d",{alpha:!0}),a=matchMedia("(prefers-reduced-motion: reduce)"),o=!0,l=[],c=[],h=null,f=null,u=[],m,x,w,p=()=>a.matches?0:performance.now()/1e3;function d(){o=!0,Re()}let v,_,y,S,T,C,E=0,b=0,g=1,M=0,R=[],k=-1,L=null,F=!0,H=[],V=!1,G="",Z=1,ye=0,J=0,ie=1,oe=0,z=.558,ue=!1,Y=If(Lp,d),$=If(Dp,d),de;function Re(){clearTimeout(x),!M&&!V&&!ue&&!document.hidden&&(M=requestAnimationFrame(()=>{M=0,!ue&&!document.hidden&&ne()}))}function Ne(){if(V||!v)return;let he=n.getBoundingClientRect();if(E=he.width,b=he.height,!E||!b)return;g=Math.min(2,devicePixelRatio||1,Math.sqrt(99e4/E/b));let xe=Math.round(E*g),P=Math.round(b*g);(n.width!==xe||n.height!==P)&&(s.width=n.width=xe,s.height=n.height=P);let A=C[Math.max(0,k)].theme,B=[xe,P,A,_].join("-");B!==G&&(e.width=xe,e.height=P,to(e,_,A),G=B),D(),Re()}function Ue(he,xe){return ye+(he*ie-xe*oe)*Z}function Je(he,xe){return J+(he*oe+xe*ie)*Z*z}function D(){if(!T||!E||!b)return;o=!0,ie=Math.cos(T.angle),oe=Math.sin(T.angle),z=v.sides>0&&k<0?.695:.558;let he=h&&l.find(Q=>Q.person.id===h),xe=y!=="edit"&&Gr(v,h,he?xs(he,p()):null,E/b);w=xe&&he,xe&&(z=xe.elevation),R=C.map((Q,U)=>({site:Q,i:U,u:Q.x*ie-Q.z*oe,v:(Q.x*oe+Q.z*ie)*z})).filter(Q=>k<0||Q.i===k);let P=1/0,A=-1/0,B=1/0,O=-1/0;for(let{site:Q,u:U,v:se}of R){let le=Q.scale;P=Math.min(P,U-5.8*le),A=Math.max(A,U+5.8*le),B=Math.min(B,se-Math.max(5.5*le*z,2.1*le*z+4)),O=Math.max(O,se+(3.4*z+2.55)*le)}if(xe){let Q=xe.x*ie-xe.z*oe,U=(xe.x*oe+xe.z*ie)*z-.34*Math.sqrt(1-z*z);P=Q-xe.span/2,A=Q+xe.span/2,O=B=U,Z=E*T.zoom/xe.span}else Z=Math.min(E/(A-P),b/(O-B))*T.zoom*(y==="photo"?.92:1);ye=E/2-Z*(P+A)/2,J=b/2-Z*(B+O)/2;for(let Q of R)Q.x=ye+Q.u*Z,Q.y=J+Q.v*Z;R.sort((Q,U)=>Q.v-U.v)}function ne(){if(V||!v||!E||!b)return;let he=p();if(w&&!o){let A=Gr(v,h,xs(w,he),E/b);A&&Math.hypot(Ue(A.x,A.z)-E/2,Je(A.x,A.z)-.34*Z*Math.sqrt(1-z*z)-b/2)>.85&&D()}o&&pe(),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n.width,n.height),i.drawImage(s,0,0),i.setTransform(g,0,0,g,0,0),m&&m(i,he),u.length=0;let xe=Math.sqrt(1-z*z),P=!1;for(let A of l){let B=xs(A,he),O=Ue(B.x,B.z),Q=Je(B.x,B.z)-B.y*Z*xe,U=Z*B.scale*1.7;O<-U||O>E+U||Q<-U*.36||Q>b+U*1.5||u.push({person:A.person,pose:B,x:O,y:Q,h:U})}u.sort((A,B)=>A.y-B.y);for(let{person:A,pose:B,x:O,y:Q,h:U}of u)if(Sf(i,A,B,O,Q,Z,T.angle,he+A.index*.37,_==="night"),f&&h===A.id&&y==="watch"&&O>0&&O<E&&Q>0&&Q<b+U){let se=Math.max(47,Math.min(E-47,O)),le=Math.max(31,Q-U-5);f.style.transform="translate("+Math.round(se)+"px,"+Math.round(le)+"px) translate(-50%,-100%)",P=!0}f&&(f.style.visibility=P?"visible":"hidden"),clearTimeout(x),!a.matches&&!ue&&!document.hidden&&y!=="edit"&&(m||u.length)&&(x=setTimeout(Re,Z<14?115:67))}function pe(){o=!1,H=[];let he=[],xe=new Set,P=0;r.setTransform(g,0,0,g,0,0),r.clearRect(0,0,E,b);let A=_==="night";for(let U of R){let{site:se,i:le,x:Ae,y:Fe}=U,_e=Z*se.scale/35,Se=_e*(z/.558);if(Y.naturalWidth?r.drawImage(Y,se.theme%5*400,Math.floor(se.theme/5)*360,400,360,Ae-200*_e,Fe-134*Se,400*_e,360*Se):(ys(r,Ae,Fe+Z*se.scale,5*Z*se.scale,5*Z*z*se.scale,"#cfb798"),ys(r,Ae,Fe,5*Z*se.scale,5*Z*z*se.scale,"#9ed64b")),le===5){let Ze=Fe+Z*se.scale*z*4.8;he.push({x:Ae,y:Ze,drop:Z*4,w:Z*.7,topX:Ae,topY:Ze,night:A})}}if(k<0&&v.sides){let U=R.find(se=>!se.i);for(let se of R)se.i&&Fp(r,U,se,Z,z,A)}t.hidden=!0;let B=[],O=0,Q=null;for(let U of c){if(k>=0&&k!==U.site||L?.id===U.id)continue;let se=C[U.site],le=Ue(se.x+U.x,se.z+U.z),Ae=Je(se.x+U.x,se.z+U.z),Fe=dt[U.kind].r*Z*5;if(le<-Fe||Ae<-Fe||le>E+Fe||Ae>b+Fe)continue;let _e=dt[U.kind].shape,Se=U.turn*Zr/8+T.angle,Ze=U.kind==="mill"&&y!=="edit"&&P++<3;!Q&&U.kind==="rabbit"&&y!=="edit"&&Z>=10&&(Q=U);let Xe=v.portrait&&!U.site&&y!=="edit"&&U.id>0&&Np[U.kind]||1;if(B.push({p:U,x:le,y:Ae,shape:_e,angle:Se,liveMill:Ze,scale:Xe}),Xe>1&&U.kind==="pond"&&U.z>se.scale*2.5&&Math.cos(T.angle)>.5){let ke=Ue(U.x-1.42,se.scale*5.19),ce=Je(U.x-1.42,se.scale*5.19);he.push({x:ke,y:ce,topX:le-Z*.29,topY:Ae+Z*.38,w:Z*.81,drop:Z*4,night:A})}if(_e==="brook"&&U.site!==5&&!xe.has(U.site)){let ke=U.z*Math.cos(U.turn*Zr/8)-U.x*Math.sin(U.turn*Zr/8),ce=se.scale*5,N=Math.hypot(U.x,U.z);if(Math.cos(Se)>.08&&ke>.3*ce&&N>Math.max(ce*.5,ce-4.5)){let Me=Math.sqrt(Math.max(0,(5.3*se.scale)**2-N*N+ke*ke))-ke,Le=-Math.sin(Se)*Z,Oe=Math.cos(Se)*Z*z,ve=Math.min(.89,Me);he.push({x:le+Le*Me,y:Ae+Oe*Me,topX:le+Le*ve,topY:Ae+Oe*ve,drop:Z*4,w:Z*.78,night:A}),xe.add(U.site)}}}if(B.sort((U,se)=>U.y-se.y),L){let U=C[L.site];B.push({p:L,x:Ue(U.x+L.x,U.z+L.z),y:Je(U.x+L.x,U.z+L.z)})}for(let{p:U,x:se,y:le,angle:Ae,liveMill:Fe,scale:_e=1}of B){let Se=dt[U.kind].r*Z*_e,Ze=L?U===L:U.id===S;ys(r,se+Se*.1,le+Se*.05,Se*1.1,Se*z,"#34421138"),Ze&&(ys(r,se,le,Se*1.25,Se*z*1.25,F?"#c2ff8ecc":"#ff5949dd"),t.dataset.invalid=String(!F),t.textContent=F?"\u2713":"\xD7",t.hidden=!1,t.style.transform="translate("+Math.round(se+Se-11)+"px,"+Math.round(le-Se-11)+"px)");let Xe=gf[U.kind],ke=Xe?.length??8,ce=(Math.round((U.turn/8+T.angle/Zr)*ke)%ke+ke)%ke,N=Xe?null:(de??(de=vf())).get(dt[U.kind],ce,B.length),Me=N?.size??128,[Le,Oe,ve,ee,Ve]=N?.rect??Xe[ce],$e=Z*_e/Ve;U.id>=0&&H.push({p:U,x:se,y:le,r:Math.max(7,Math.min(Se*1.3,60)),above:ee*$e}),U!==Q&&(Fe?dc(r,se,le,Z,Ae,A,null):Z>=22&&y!=="edit"&&(["oak","lantern","pond"].includes(U.kind)||U.kind==="cottage"&&Math.cos(Ae)>.65)&&O++<12?Tf(r,U.kind,se,le,Z*_e,Ae,A):N||$.naturalWidth?r.drawImage(N?.canvas??$,Le,Oe,Me,Me,se-ve*$e,le-ee*$e,Me*$e,Me*$e):ys(r,se,le-Se*.45,Se*.75,Se*.75,"#659b47"))}if(m=y!=="edit"&&(B.length||he.length)?Ef(B,he,Z,A,Q):null,_!=="day"&&(r.save(),r.globalCompositeOperation="source-atop",r.fillStyle=A?"#091f6590":_==="sunset"?"#fa82492e":"#ffbf8030",r.fillRect(0,0,E,b),r.restore(),A))for(let U of H){if(!Up.has(dt[U.p.kind].shape))continue;let se=U.y-Z*(U.p.kind==="lantern"?1.33:.72),le=r.createRadialGradient(U.x,se,0,U.x,se,Z);le.addColorStop(0,"#fff9a7"),le.addColorStop(.28,"#ffbd4877"),le.addColorStop(1,"#ffab2f00"),ys(r,U.x,se,Z,Z,le)}}function j(he,xe){let P=n.getBoundingClientRect();return[he-P.left,xe-P.top]}function fe(he,xe){let[P,A]=j(he,xe),B=(P-ye)/Z,O=(A-J)/(z*Z),Q=B*ie+O*oe,U=O*ie-B*oe;return k<0?Ya(Q,U,v):{site:k,x:Math.round((Q-C[k].x)*10)/10,z:Math.round((U-C[k].z)*10)/10}}function Pe(he,xe){let[P,A]=j(he,xe);for(let B=H.length-1;B>=0;B--){let O=H[B];if(Math.abs(P-O.x)<O.r&&A>O.y-O.above*.9&&A<O.y+O.r*z)return O.p}}async function me(he,xe){await Promise.all([$.decode(),Y.decode()]),ne();let P=document.createElement("canvas");P.width=he,P.height=xe;let A=P.getContext("2d");A.drawImage(e,0,0,he,xe),A.drawImage(n,0,0,he,xe);let B=Math.min(he,xe);return A.fillStyle="#fff",A.textAlign="center",A.shadowColor="#123456bb",A.shadowBlur=8,v.stamp&&(A.font="700 "+Math.round(.048*B)+"px Nunito,sans-serif",A.fillText(v.name,he/2,xe-B*(v.brand?.102:.055),he*.9)),v.brand&&(A.font="700 "+Math.round(.028*B)+"px Nunito,sans-serif",A.fillText("ADACIK",he/2,xe-B*.045)),new Promise((O,Q)=>P.toBlob(U=>U?O(U):Q(Error("export")),"image/png"))}let ge=new ResizeObserver(Ne);return ge.observe(n),document.addEventListener("visibilitychange",Re),a.addEventListener?.("change",Re),{update(he,xe,P,A,B=null,O=null){f&&f!==O&&(f.style.visibility="hidden"),f=O,h=B;let Q=!v||he.items!==v.items||he.residents!==v.residents||he.resting!==v.resting||he.portrait!==v.portrait||he.sizes!==v.sizes||he.themes!==v.themes||he.theme!==v.theme||he.sides!==v.sides||he.focus!==k||_!==xe||y!==P;if(v=he,Q){C=qs(he),l=P==="edit"?[]:$a(v,C,xe);let U=l.flatMap(se=>se.extra?[se.extra]:[]);c=U.length?v.items.concat(U):v.items}T=he.view,_=xe,y=P,S=A,k=he.focus,L=null,F=!0,Ne()},residentAt(he,xe){if(y!=="watch")return null;let[P,A]=j(he,xe);for(let B=u.length-1;B>=0;B--){let O=u[B];if(Math.abs(O.x-P)<=Math.max(11,O.h*.32)&&A>=O.y-Math.max(18,O.h)&&A<=O.y+5)return O.person.id}return null},hit:(he,xe)=>Pe(he,xe)?.id,hitInfo:(he,xe)=>Pe(he,xe)?.kind,siteAt(he,xe){let P=Pe(he,xe);if(P)return P.site;let A=fe(he,xe);return Math.hypot(A.x,A.z)<C[A.site].scale*5.4?A.site:-1},ground:fe,capture:me,setView(he){T=he,D(),Re()},preview(he,xe){L=he,F=xe,d()},cancelGhost(){L=null,F=!0,d()},pause(he){ue=he,clearTimeout(x),he||Re()},pop(){matchMedia("(prefers-reduced-motion: reduce)").matches||n.animate?.([{opacity:.9},{opacity:1}],{duration:130})},dispose(){V=!0,clearTimeout(x),f&&(f.style.visibility="hidden"),cancelAnimationFrame(M),ge.disconnect(),de?.dispose(),Y.onload=$.onload=null,document.removeEventListener("visibilitychange",Re),a.removeEventListener?.("change",Re),s.width=s.height=n.width=n.height=e.width=e.height=1}}}var hd=0,Jc=1,fd=2;var Aa=1,dd=2,yi=3,Pi=0,xn=1,En=2,Di=0,Ts=1,Ni=2,Kc=3,$c=4,ud=5,es=100,pd=101,md=102,gd=103,xd=104,vd=200,yd=201,_d=202,bd=203,Eo=204,Ao=205,Md=206,wd=207,Sd=208,Td=209,Ed=210,Ad=211,Cd=212,Rd=213,Id=214,Zo=0,Jo=1,Ko=2,Es=3,$o=4,jo=5,Qo=6,el=7,Ca=0,Pd=1,kd=2,Ui=0,Ld=1,Dd=2,Nd=3,Ud=4,Fd=5,Od=6,Bd=7,Oc="attached",zd="detached",jc=300,Ls=301,Ds=302,tl=303,nl=304,Ra=306,hr=1e3,Qi=1001,Co=1002,Sn=1003,Vd=1004;var Ia=1005;var en=1006,il=1007;var _i=1008;var li=1009,Qc=1010,eh=1011,br=1012,sl=1013,ss=1014,Jn=1015,Mr=1016,rl=1017,al=1018,wr=1020,th=35902,nh=35899,ih=1021,sh=1022,zn=1023,fr=1026,Sr=1027,ol=1028,ll=1029,rh=1030,cl=1031;var hl=1033,Pa=33776,ka=33777,La=33778,Da=33779,fl=35840,dl=35841,ul=35842,pl=35843,ml=36196,gl=37492,xl=37496,vl=37808,yl=37809,_l=37810,bl=37811,Ml=37812,wl=37813,Sl=37814,Tl=37815,El=37816,Al=37817,Cl=37818,Rl=37819,Il=37820,Pl=37821,kl=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,Fl=36285,Ol=36286;var ia=2300,Ro=2301,To=2302,Bc=2400,zc=2401,Vc=2402;var Hd=3200,Gd=3201;var Bl=0,Wd=1,Fi="",Nn="srgb",As="srgb-linear",sa="linear",Et="srgb";var Ss=7680;var Hc=519,Xd=512,qd=513,Yd=514,ah=515,Zd=516,Jd=517,Kd=518,$d=519,Gc=35044,zl=35048;var oh="300 es",ri=2e3,ra=2001;var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,ta=Math.PI/180,dr=180/Math.PI;function Ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function lh(n,e){return(n%e+e)%e}function Op(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Bp(n,e,t){return n!==e?(t-n)/(e-n):0}function na(n,e,t){return(1-t)*n+t*e}function zp(n,e,t,i){return na(n,e,1-Math.exp(-t*i))}function Vp(n,e=1){return e-Math.abs(lh(n,e*2)-e)}function Hp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Gp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xp(n,e){return n+Math.random()*(e-n)}function qp(n){return n*(.5-Math.random())}function Yp(n){n!==void 0&&(kf=n);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zp(n){return n*ta}function Jp(n){return n*dr}function Kp(n){return(n&n-1)===0&&n!==0}function $p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),m=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*x,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*x,o*c);break;case"ZYZ":n.set(l*x,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ch={DEG2RAD:ta,RAD2DEG:dr,generateUUID:Ns,clamp:vt,euclideanModulo:lh,mapLinear:Op,inverseLerp:Bp,lerp:na,damp:zp,pingpong:Vp,smoothstep:Hp,smootherstep:Gp,randInt:Wp,randFloat:Xp,randFloatSpread:qp,seededRandom:Yp,degToRad:Zp,radToDeg:Jp,isPowerOfTwo:Kp,ceilPowerOfTwo:$p,floorPowerOfTwo:jp,setQuaternionFromProperEuler:Qp,normalize:un,denormalize:lr},gt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],m=r[a+1],x=r[a+2],w=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=m,e[t+2]=x,e[t+3]=w;return}if(f!==w||l!==u||c!==m||h!==x){let p=1-o,d=l*u+c*m+h*x+f*w,v=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let S=Math.sqrt(_),T=Math.atan2(S,d*v);p=Math.sin(p*T)/S,o=Math.sin(o*T)/S}let y=o*v;if(l=l*p+u*y,c=c*p+m*y,h=h*p+x*y,f=f*p+w*y,p===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+h*f+l*m-c*u,e[t+1]=l*x+h*u+c*f-o*m,e[t+2]=c*x+h*m+o*u-l*f,e[t+3]=h*x-o*f-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"YZX":this._x=u*h*f+c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f-u*m*x;break;case"XZY":this._x=u*h*f-c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f+u*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new q,Lf=new mn,ft=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],m=i[5],x=i[8],w=s[0],p=s[3],d=s[6],v=s[1],_=s[4],y=s[7],S=s[2],T=s[5],C=s[8];return r[0]=a*w+o*v+l*S,r[3]=a*p+o*_+l*T,r[6]=a*d+o*y+l*C,r[1]=c*w+h*v+f*S,r[4]=c*p+h*_+f*T,r[7]=c*d+h*y+f*C,r[2]=u*w+m*v+x*S,r[5]=u*p+m*_+x*T,r[8]=u*d+m*y+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,x=t*f+i*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return e[0]=f*w,e[1]=(s*c-h*i)*w,e[2]=(o*i-s*a)*w,e[3]=u*w,e[4]=(h*t-s*l)*w,e[5]=(s*r-o*t)*w,e[6]=m*w,e[7]=(i*l-c*t)*w,e[8]=(a*t-i*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mc.makeScale(e,t)),this}rotate(e){return this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mc=new ft;function hh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jd(){let n=aa("canvas");return n.style.display="block",n}var Df={};function ur(n){n in Df||(Df[n]=!0,console.warn(n))}function Qd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Nf=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let n={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[As]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var _t=e0();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Js,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Js===void 0&&(Js=aa("canvas")),Js.width=e.width,Js.height=e.height;let s=Js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t0=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gc(s[a].image)):r.push(gc(s[a]))}else r=gc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Io.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n0=0,xc=new q,gn=class n extends ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=en,a=_i,o=zn,l=li,c=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ns(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=jc;gn.DEFAULT_ANISOTROPY=1;var It=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],x=l[9],w=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-w)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+w)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(m+1)/2,S=(d+1)/2,T=(h+u)/4,C=(f+w)/4,E=(x+p)/4;return _>y&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=C/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=E/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-x)*(p-x)+(f-w)*(f-w)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(f-w)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new gn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Po{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),io.subVectors(this.max,Jr),Ks.subVectors(e.a,Jr),$s.subVectors(e.b,Jr),js.subVectors(e.c,Jr),Yi.subVectors($s,Ks),Zi.subVectors(js,$s),_s.subVectors(Ks,js);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-_s.z,_s.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,_s.z,0,-_s.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-_s.y,_s.x,0];return!vc(t,Ks,$s,js,io)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,Ks,$s,js,io))?!1:(so.crossVectors(Yi,Zi),t=[so.x,so.y,so.z],vc(t,Ks,$s,js,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new q,new q,new q,new q,new q,new q,new q,new q],ti=new q,no=new Un,Ks=new q,$s=new q,js=new q,Yi=new q,Zi=new q,_s=new q,Jr=new q,io=new q,so=new q,bs=new q;function vc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bs.fromArray(n,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var i0=new Un,Kr=new q,yc=new q,Fn=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):i0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(yc)),this.expandByPoint(Kr.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ei=new q,_c=new q,ro=new q,Ji=new q,bc=new q,ao=new q,Mc=new q,Cs=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_c.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(_c);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=Ji.dot(this.direction),l=-Ji.dot(ro),c=Ji.lengthSq(),h=Math.abs(1-a*a),f,u,m,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let w=1/h;f*=w,u*=w,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_c).addScaledVector(ro,u),m}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,s,r){bc.subVectors(t,e),ao.subVectors(i,e),Mc.crossVectors(bc,ao);let a=this.direction.dot(Mc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ji.subVectors(this.origin,e);let l=o*this.direction.dot(ao.crossVectors(Ji,ao));if(l<0)return null;let c=o*this.direction.dot(bc.cross(Ji));if(c<0||l+c>a)return null;let h=-o*Ji.dot(Mc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,s,r,a,o,l,c,h,f,u,m,x,w,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,m,x,w,p)}set(e,t,i,s,r,a,o,l,c,h,f,u,m,x,w,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=x,d[11]=w,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),a=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*f,x=o*h,w=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+x*c,t[5]=u-w*c,t[9]=-o*l,t[2]=w-u*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,m=l*f,x=c*h,w=c*f;t[0]=u+w*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-x,t[6]=w+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,m=l*f,x=c*h,w=c*f;t[0]=u-w*o,t[4]=-a*f,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*h,t[9]=w-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,m=a*f,x=o*h,w=o*f;t[0]=l*h,t[4]=x*c-m,t[8]=u*c+w,t[1]=l*f,t[5]=w*c+u,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,m=a*c,x=o*l,w=o*c;t[0]=l*h,t[4]=w-u*f,t[8]=x*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*f+x,t[10]=u-w*f}else if(e.order==="XZY"){let u=a*l,m=a*c,x=o*l,w=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+w,t[5]=a*h,t[9]=m*f-x,t[2]=x*f-m,t[6]=o*h,t[10]=w*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,i){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ki.crossVectors(i,Ln),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ki.crossVectors(i,Ln)),Ki.normalize(),oo.crossVectors(Ln,Ki),s[0]=Ki.x,s[4]=oo.x,s[8]=Ln.x,s[1]=Ki.y,s[5]=oo.y,s[9]=Ln.y,s[2]=Ki.z,s[6]=oo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],m=i[13],x=i[2],w=i[6],p=i[10],d=i[14],v=i[3],_=i[7],y=i[11],S=i[15],T=s[0],C=s[4],E=s[8],b=s[12],g=s[1],M=s[5],R=s[9],k=s[13],L=s[2],F=s[6],H=s[10],V=s[14],G=s[3],Z=s[7],ye=s[11],J=s[15];return r[0]=a*T+o*g+l*L+c*G,r[4]=a*C+o*M+l*F+c*Z,r[8]=a*E+o*R+l*H+c*ye,r[12]=a*b+o*k+l*V+c*J,r[1]=h*T+f*g+u*L+m*G,r[5]=h*C+f*M+u*F+m*Z,r[9]=h*E+f*R+u*H+m*ye,r[13]=h*b+f*k+u*V+m*J,r[2]=x*T+w*g+p*L+d*G,r[6]=x*C+w*M+p*F+d*Z,r[10]=x*E+w*R+p*H+d*ye,r[14]=x*b+w*k+p*V+d*J,r[3]=v*T+_*g+y*L+S*G,r[7]=v*C+_*M+y*F+S*Z,r[11]=v*E+_*R+y*H+S*ye,r[15]=v*b+_*k+y*V+S*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],m=e[14],x=e[3],w=e[7],p=e[11],d=e[15];return x*(+r*l*f-s*c*f-r*o*u+i*c*u+s*o*m-i*l*m)+w*(+t*l*m-t*c*u+r*a*u-s*a*m+s*c*h-r*l*h)+p*(+t*c*f-t*o*m-r*a*f+i*a*m+r*o*h-i*c*h)+d*(-s*o*h-t*l*f+t*o*u+s*a*f-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],m=e[11],x=e[12],w=e[13],p=e[14],d=e[15],v=f*p*c-w*u*c+w*l*m-o*p*m-f*l*d+o*u*d,_=x*u*c-h*p*c-x*l*m+a*p*m+h*l*d-a*u*d,y=h*w*c-x*f*c+x*o*m-a*w*m-h*o*d+a*f*d,S=x*f*l-h*w*l-x*o*u+a*w*u+h*o*p-a*f*p,T=t*v+i*_+s*y+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=v*C,e[1]=(w*u*r-f*p*r-w*s*m+i*p*m+f*s*d-i*u*d)*C,e[2]=(o*p*r-w*l*r+w*s*c-i*p*c-o*s*d+i*l*d)*C,e[3]=(f*l*r-o*u*r-f*s*c+i*u*c+o*s*m-i*l*m)*C,e[4]=_*C,e[5]=(h*p*r-x*u*r+x*s*m-t*p*m-h*s*d+t*u*d)*C,e[6]=(x*l*r-a*p*r-x*s*c+t*p*c+a*s*d-t*l*d)*C,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*m+t*l*m)*C,e[8]=y*C,e[9]=(x*f*r-h*w*r-x*i*m+t*w*m+h*i*d-t*f*d)*C,e[10]=(a*w*r-x*o*r+x*i*c-t*w*c-a*i*d+t*o*d)*C,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*m-t*o*m)*C,e[12]=S*C,e[13]=(h*w*s-x*f*s+x*i*u-t*w*u-h*i*p+t*f*p)*C,e[14]=(x*o*s-a*w*s-x*i*l+t*w*l+a*i*p-t*o*p)*C,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*u+t*o*u)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,x=r*f,w=a*h,p=a*f,d=o*f,v=l*c,_=l*h,y=l*f,S=i.x,T=i.y,C=i.z;return s[0]=(1-(w+d))*S,s[1]=(m+y)*S,s[2]=(x-_)*S,s[3]=0,s[4]=(m-y)*T,s[5]=(1-(u+d))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(x+_)*C,s[9]=(p-v)*C,s[10]=(1-(u+w))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),a=Qs.set(s[4],s[5],s[6]).length(),o=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let c=1/r,h=1/a,f=1/o;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,t.setFromRotationMatrix(ni),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),m=(i+s)/(i-s),x,w;if(l)x=r/(a-r),w=a*r/(a-r);else if(o===ri)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===ra)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),m=-(i+s)/(i-s),x,w;if(l)x=1/(a-r),w=a/(a-r);else if(o===ri)x=-2/(a-r),w=-(a+r)/(a-r);else if(o===ra)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Qs=new q,ni=new ht,s0=new q(0,0,0),r0=new q(1,1,1),Ki=new q,oo=new q,Ln=new q,Ff=new ht,Of=new mn,tn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Of.setFromEuler(this),this.setFromQuaternion(Of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a0=0,Bf=new q,er=new mn,Ai=new ht,lo=new q,$r=new q,o0=new q,l0=new mn,zf=new q(1,0,0),Vf=new q(0,1,0),Hf=new q(0,0,1),Gf={type:"added"},c0={type:"removed"},tr={type:"childadded",child:null},wc={type:"childremoved",child:null},Vt=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new tn,i=new mn,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new ft}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return Bf.copy(e).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lo.copy(e):lo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt($r,lo,this.up):Ai.lookAt(lo,$r,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ai),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gf),tr.child=e,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gf),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new q(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new q,Ci=new q,Sc=new q,Ri=new q,nr=new q,ir=new q,Wf=new q,Tc=new q,Ec=new q,Ac=new q,Cc=new It,Rc=new It,Ic=new It,si=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ii.subVectors(s,t),Ci.subVectors(i,t),Sc.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ci),l=ii.dot(Sc),c=Ci.dot(Ci),h=Ci.dot(Sc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-m-x,x,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Cc.setScalar(0),Rc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,i),Ic.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(e,t,i,s){return ii.subVectors(i,t),Ci.subVectors(e,t),ii.cross(Ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ii.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,i),ir.subVectors(r,i),Tc.subVectors(e,i);let l=nr.dot(Tc),c=ir.dot(Tc);if(l<=0&&c<=0)return t.copy(i);Ec.subVectors(e,s);let h=nr.dot(Ec),f=ir.dot(Ec);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(nr,a);Ac.subVectors(e,r);let m=nr.dot(Ac),x=ir.dot(Ac);if(x>=0&&m<=x)return t.copy(r);let w=m*c-l*x;if(w<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(ir,o);let p=h*x-m*f;if(p<=0&&f-h>=0&&m-x>=0)return Wf.subVectors(r,s),o=(f-h)/(f-h+(m-x)),t.copy(s).addScaledVector(Wf,o);let d=1/(p+w+u);return a=w*d,o=u*d,t.copy(i).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},co={h:0,s:0,l:0};function Pc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=lh(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Pc(a,r,e+1/3),this.g=Pc(a,r,e),this.b=Pc(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let i=eu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return _t.workingToColorSpace(ln.copy(this),e),Math.round(vt(ln.r*255,0,255))*65536+Math.round(vt(ln.g*255,0,255))*256+Math.round(vt(ln.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Nn){_t.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(co);let i=na($i.h,co.h,t),s=na($i.s,co.s,t),r=na($i.l,co.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Qe;Qe.NAMES=eu;var h0=0,gi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Ts,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=Ao,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Eo&&(i.blendSrc=this.blendSrc),this.blendDst!==Ao&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},On=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new q,ho=new gt,f0=0,pn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gc&&(e.usage=this.usage),e}};var gr=class extends pn{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var la=class extends pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ca=class extends pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends pn{constructor(e,t,i){super(new Float32Array(e),t,i)}},d0=0,Yn=new ht,kc=new Vt,sr=new q,Dn=new Un,jr=new Un,Kt=new q,Ct=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?ca:la)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ft().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Dn.min,jr.min),Dn.expandByPoint(Kt),Kt.addVectors(Dn.max,jr.max),Dn.expandByPoint(Kt)):(Dn.expandByPoint(jr.min),Dn.expandByPoint(jr.max))}Dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(e,c),Kt.add(sr)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new q,l[E]=new q;let c=new q,h=new q,f=new q,u=new gt,m=new gt,x=new gt,w=new q,p=new q;function d(E,b,g){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,g),u.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),x.fromBufferAttribute(r,g),h.sub(c),f.sub(c),m.sub(u),x.sub(u);let M=1/(m.x*x.y-x.x*m.y);isFinite(M)&&(w.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(M),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(M),o[E].add(w),o[b].add(w),o[g].add(w),l[E].add(p),l[b].add(p),l[g].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,b=v.length;E<b;++E){let g=v[E],M=g.start,R=g.count;for(let k=M,L=M+R;k<L;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new q,y=new q,S=new q,T=new q;function C(E){S.fromBufferAttribute(s,E),T.copy(S);let b=o[E];_.copy(b),_.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(T,b);let M=y.dot(l[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,M)}for(let E=0,b=v.length;E<b;++E){let g=v[E],M=g.start,R=g.count;for(let k=M,L=M+R;k<L;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,f=new q;if(e)for(let u=0,m=e.count;u<m;u+=3){let x=e.getX(u+0),w=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,x=0;for(let w=0,p=l.length;w<p;w++){o.isInterleavedBufferAttribute?m=l[w]*o.data.stride+o.offset:m=l[w]*h;for(let d=0;d<h;d++)u[x++]=c[m++]}return new pn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=e(u,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xf=new ht,Ms=new Cs,fo=new Fn,qf=new q,uo=new q,po=new q,mo=new q,Lc=new q,go=new q,Yf=new q,xo=new q,Pt=class extends Vt{constructor(e=new Ct,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Lc.fromBufferAttribute(f,e),a?go.addScaledVector(Lc,h):go.addScaledVector(Lc.sub(t),h))}t.add(go)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(fo.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(fo,qf)===null||Ms.origin.distanceToSquared(qf)>(e.far-e.near)**2))&&(Xf.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Xf),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,w=u.length;x<w;x++){let p=u[x],d=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,S=_;y<S;y+=3){let T=o.getX(y),C=o.getX(y+1),E=o.getX(y+2);s=vo(this,d,e,i,c,h,f,T,C,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),w=Math.min(o.count,m.start+m.count);for(let p=x,d=w;p<d;p+=3){let v=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);s=vo(this,a,e,i,c,h,f,v,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,w=u.length;x<w;x++){let p=u[x],d=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,S=_;y<S;y+=3){let T=y,C=y+1,E=y+2;s=vo(this,d,e,i,c,h,f,T,C,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),w=Math.min(l.count,m.start+m.count);for(let p=x,d=w;p<d;p+=3){let v=p,_=p+1,y=p+2;s=vo(this,a,e,i,c,h,f,v,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function u0(n,e,t,i,s,r,a,o){let l;if(e.side===xn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Pi,o),l===null)return null;xo.copy(o),xo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:n}}function vo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,uo),n.getVertexPosition(l,po),n.getVertexPosition(c,mo);let h=u0(n,e,t,i,uo,po,mo,Yf);if(h){let f=new q;si.getBarycoord(Yf,uo,po,mo,f),s&&(h.uv=si.getInterpolatedAttribute(s,o,l,c,f,new gt)),r&&(h.uv1=si.getInterpolatedAttribute(r,o,l,c,f,new gt)),a&&(h.normal=si.getInterpolatedAttribute(a,o,l,c,f,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new q,materialIndex:0};si.getNormal(uo,po,mo,u.normal),h.face=u,h.barycoord=f}return h}var xi=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function x(w,p,d,v,_,y,S,T,C,E,b){let g=y/C,M=S/E,R=y/2,k=S/2,L=T/2,F=C+1,H=E+1,V=0,G=0,Z=new q;for(let ye=0;ye<H;ye++){let J=ye*M-k;for(let ie=0;ie<F;ie++){let oe=ie*g-R;Z[w]=oe*v,Z[p]=J*_,Z[d]=L,c.push(Z.x,Z.y,Z.z),Z[w]=0,Z[p]=0,Z[d]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(ie/C),f.push(1-ye/E),V+=1}}for(let ye=0;ye<E;ye++)for(let J=0;J<C;J++){let ie=u+J+F*ye,oe=u+J+F*(ye+1),z=u+(J+1)+F*(ye+1),ue=u+(J+1)+F*ye;l.push(ie,oe,ue),l.push(oe,z,ue),G+=6}o.addGroup(m,G,b),m+=G,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=Us(n[t]);for(let s in i)e[s]=i[s]}return e}function p0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var tu={clone:Us,merge:cn},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ha=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new q,Zf=new gt,Jf=new gt,wn=class extends ha{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Zf,Jf),t.subVectors(Jf,Zf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ta*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rr=-90,ar=1,Lo=class extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(rr,ar,e,t);s.layers=this.layers,this.add(s);let r=new wn(rr,ar,e,t);r.layers=this.layers,this.add(r);let a=new wn(rr,ar,e,t);a.layers=this.layers,this.add(a);let o=new wn(rr,ar,e,t);o.layers=this.layers,this.add(o);let l=new wn(rr,ar,e,t);l.layers=this.layers,this.add(l);let c=new wn(rr,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=w,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},fa=class extends gn{constructor(e=[],t=Ls,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Do=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xi(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Di});r.uniforms.tEquirect.value=t;let a=new Pt(s,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=en),new Lo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Tt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let w of e.hand.values()){let p=t.getJointPose(w,i),d=this._getHandJoint(c,w);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var da=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Kf=new q,$f=new It,jf=new It,v0=new q,Qf=new ht,yo=new q,Dc=new Fn,ed=new ht,Nc=new Cs,ua=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oc,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yo),this.boundingSphere.expandByPoint(yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dc.copy(this.boundingSphere),Dc.applyMatrix4(s),e.ray.intersectsSphere(Dc)!==!1&&(ed.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(ed),!(this.boundingBox!==null&&Nc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;$f.fromBufferAttribute(s.attributes.skinIndex,e),jf.fromBufferAttribute(s.attributes.skinWeight,e),Kf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=jf.getComponent(r);if(a!==0){let o=$f.getComponent(r);Qf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(v0.copy(Kf).applyMatrix4(Qf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},vr=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},oi=class extends gn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Sn,h=Sn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},td=new ht,y0=new ht,pa=class n{constructor(e=[],t=[]){this.uuid=Ns(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ht;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:y0;td.multiplyMatrices(o,t[r]),td.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new oi(t,e,e,zn,Jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new vr),this.bones.push(a),this.boneInverses.push(new ht().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},ma=class extends pn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new ht,nd=new ht,_o=[],id=new Un,_0=new ht,Qr=new Pt,ea=new Fn,Li=class extends Pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),id.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),ea.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),nd.multiplyMatrices(i,or),Qr.matrixWorld=nd,Qr.raycast(e,_o);for(let a=0,o=_o.length;a<o;a++){let l=_o[a];l.instanceId=r,l.object=this,t.push(l)}_o.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(s*this.count),s,this.count,ol,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uc=new q,b0=new q,M0=new ft,Zn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uc.subVectors(i,t).cross(b0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Uc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||M0.getNormalMatrix(e),s=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new Fn,w0=new gt(.5,.5),bo=new q,yr=class{constructor(e=new Zn,t=new Zn,i=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ri,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],x=r[8],w=r[9],p=r[10],d=r[11],v=r[12],_=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,m-h,d-x,S-v).normalize(),s[1].setComponents(c+a,m+h,d+x,S+v).normalize(),s[2].setComponents(c+o,m+f,d+w,S+_).normalize(),s[3].setComponents(c-o,m-f,d-w,S-_).normalize(),i)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,m-u,d-p,S-y).normalize();else if(s[4].setComponents(c-l,m-u,d-p,S-y).normalize(),t===ri)s[5].setComponents(c+l,m+u,d+p,S+y).normalize();else if(t===ra)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=w0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _r=class extends gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sd=new ht,Wc=new Cs,Mo=new Fn,wo=new q,ga=class extends Vt{constructor(e=new Ct,t=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;sd.copy(s).invert(),Wc.copy(e.ray).applyMatrix4(sd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=u,w=m;x<w;x++){let p=c.getX(x);wo.fromBufferAttribute(f,p),rd(wo,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=u,w=m;x<w;x++)wo.fromBufferAttribute(f,x),rd(wo,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rd(n,e,t,i,s,r,a){let o=Wc.distanceSqToPoint(n);if(o<t){let l=new q;Wc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends gn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},va=class extends gn{constructor(e,t,i=ss,s,r,a,o=Sn,l=Sn,c,h=fr,f=1){if(h!==fr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ya=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ts=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],x=0,w=[],p=i/2,d=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(m,2));function v(){let y=new q,S=new q,T=0,C=(t-e)/i;for(let E=0;E<=r;E++){let b=[],g=E/r,M=g*(t-e)+e;for(let R=0;R<=s;R++){let k=R/s,L=k*l+o,F=Math.sin(L),H=Math.cos(L);S.x=M*F,S.y=-g*i+p,S.z=M*H,f.push(S.x,S.y,S.z),y.set(F,C,H).normalize(),u.push(y.x,y.y,y.z),m.push(k,1-g),b.push(x++)}w.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let g=w[b][E],M=w[b+1][E],R=w[b+1][E+1],k=w[b][E+1];(e>0||b!==0)&&(h.push(g,M,k),T+=3),(t>0||b!==r-1)&&(h.push(M,R,k),T+=3)}c.addGroup(d,T,0),d+=T}function _(y){let S=x,T=new gt,C=new q,E=0,b=y===!0?e:t,g=y===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,p*g,0),u.push(0,g,0),m.push(.5,.5),x++;let M=x;for(let R=0;R<=s;R++){let L=R/s*l+o,F=Math.cos(L),H=Math.sin(L);C.x=b*H,C.y=p*g,C.z=b*F,f.push(C.x,C.y,C.z),u.push(0,g,0),T.x=F*.5+.5,T.y=H*.5*g+.5,m.push(T.x,T.y),x++}for(let R=0;R<s;R++){let k=S+R,L=M+R;y===!0?h.push(L,L+1,k):h.push(L+1,L,k),E+=3}c.addGroup(d,E,y===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var No=class n extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new q,y=new q,S=new q;for(let T=0;T<t.length;T+=3)m(t[T+0],_),m(t[T+1],y),m(t[T+2],S),l(_,y,S,v)}function l(v,_,y,S){let T=S+1,C=[];for(let E=0;E<=T;E++){C[E]=[];let b=v.clone().lerp(y,E/T),g=_.clone().lerp(y,E/T),M=T-E;for(let R=0;R<=M;R++)R===0&&E===T?C[E][R]=b:C[E][R]=b.clone().lerp(g,R/M)}for(let E=0;E<T;E++)for(let b=0;b<2*(T-E)-1;b++){let g=Math.floor(b/2);b%2===0?(u(C[E][g+1]),u(C[E+1][g]),u(C[E][g])):(u(C[E][g+1]),u(C[E+1][g+1]),u(C[E+1][g]))}}function c(v){let _=new q;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new q;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=p(v)/2/Math.PI+.5,S=d(v)/Math.PI+.5;a.push(y,1-S)}x(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],S=a[v+4],T=Math.max(_,y,S),C=Math.min(_,y,S);T>.9&&C<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function x(){let v=new q,_=new q,y=new q,S=new q,T=new gt,C=new gt,E=new gt;for(let b=0,g=0;b<r.length;b+=9,g+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),T.set(a[g+0],a[g+1]),C.set(a[g+2],a[g+3]),E.set(a[g+4],a[g+5]),S.copy(v).add(_).add(y).divideScalar(3);let M=p(S);w(T,g+0,v,M),w(C,g+2,_,M),w(E,g+4,y,M)}}function w(v,_,y,S){S<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var _a=class n extends No{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var vi=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,m=[],x=[],w=[],p=[];for(let d=0;d<h;d++){let v=d*u-a;for(let _=0;_<c;_++){let y=_*f-r;x.push(y,-v,0),w.push(0,0,1),p.push(_/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let _=v+c*d,y=v+c*(d+1),S=v+1+c*(d+1),T=v+1+c*d;m.push(_,y,T),m.push(y,S,T)}this.setIndex(m),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(w,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Rs=class n extends Ct{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,m=new q,x=new gt;for(let w=0;w<=s;w++){for(let p=0;p<=i;p++){let d=r+p/i*a;m.x=f*Math.cos(d),m.y=f*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,h.push(x.x,x.y)}f+=u}for(let w=0;w<s;w++){let p=w*(i+1);for(let d=0;d<i;d++){let v=d+p,_=v,y=v+i+1,S=v+i+2,T=v+1;o.push(_,y,T),o.push(y,S,T)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Tn=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new q,u=new q,m=[],x=[],w=[],p=[];for(let d=0;d<=i;d++){let v=[],_=d/i,y=0;d===0&&a===0?y=.5/t:d===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let T=S/t;f.x=-e*Math.cos(s+T*r)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(s+T*r)*Math.sin(a+_*o),x.push(f.x,f.y,f.z),u.copy(f).normalize(),w.push(u.x,u.y,u.z),p.push(T+y,1-_),v.push(c++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let _=h[d][v+1],y=h[d][v],S=h[d+1][v],T=h[d+1][v+1];(d!==0||a>0)&&m.push(_,y,T),(d!==i-1||l<Math.PI)&&m.push(y,S,T)}this.setIndex(m),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(w,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new q,f=new q,u=new q;for(let m=0;m<=i;m++)for(let x=0;x<=s;x++){let w=x/s*r,p=m/i*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(w),f.y=(e+t*Math.cos(p))*Math.sin(w),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),h.x=e*Math.cos(w),h.y=e*Math.sin(w),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(x/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let x=1;x<=s;x++){let w=(s+1)*m+x-1,p=(s+1)*(m-1)+x-1,d=(s+1)*(m-1)+x,v=(s+1)*m+x;a.push(w,p,v),a.push(p,d,v)}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ba=class extends gi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qe(16777215),this.specular=new Qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nn=class extends gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uo=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function So(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function S0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oo=class extends Ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zc:r=e,o=2*t-i;break;case Vc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:a=e,l=2*i-t;break;case Vc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(i-t)/(s-t),w=x*x,p=w*x,d=-u*p+2*u*w-u*x,v=(1+u)*p+(-1.5-2*u)*w+(-.5+u)*x+1,_=(-1-m)*p+(1.5+m)*w+.5*x,y=m*p-m*w;for(let S=0;S!==o;++S)r[S]=d*a[h+S]+v*a[c+S]+_*a[l+S]+y*a[f+S];return r}},Bo=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},zo=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&S0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===To,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,m=f+i;for(let x=0;x!==i;++x){let w=t[f+x];if(w!==t[u+x]||w!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let m=0;m!==i;++m)t[u+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Ro;var ns=class extends Bn{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ia;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Vo.prototype.ValueTypeName="color";var Ho=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Ho.prototype.ValueTypeName="number";var Go=class extends Ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Bn{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ia;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nu=new Xo,qo=class{constructor(e){this.manager=e!==void 0?e:nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sa=class extends wa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fc=new ht,ad=new q,od=new q,Xc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ks=class extends ha{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends Xc{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yo=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var dh="\\[\\]\\.:\\/",T0=new RegExp("["+dh+"]","g"),uh="[^"+dh+"]",E0="[^"+dh.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",uh),C0=/(WCOD+)?/.source.replace("WCOD",E0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),P0=new RegExp("^"+A0+C0+R0+I0+"$"),k0=["material","materials","bones","map"],Yc=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){let t=P0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Yc;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vy=new Float32Array(1);var ld=new ht,Ea=class{constructor(e,t,i=0,s=1/0){this.ray=new Cs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(e,t=!0,i=[]){return Zc(e,this,i,t),i.sort(cd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Zc(e[s],this,i,t);return i.sort(cd),i}};function cd(n,e){return n.distance-e.distance}function Zc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Zc(r[a],e,t,!0)}}function ph(n,e,t,i){let s=L0(i);switch(t){case ih:return n*e;case ol:return n*e/s.components*s.byteLength;case ll:return n*e/s.components*s.byteLength;case rh:return n*e*2/s.components*s.byteLength;case cl:return n*e*2/s.components*s.byteLength;case sh:return n*e*3/s.components*s.byteLength;case zn:return n*e*4/s.components*s.byteLength;case hl:return n*e*4/s.components*s.byteLength;case Pa:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case La:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:case pl:return Math.max(n,16)*Math.max(e,8)/4;case fl:case ul:return Math.max(n,8)*Math.max(e,8)/2;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kl:case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nl:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Fl:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L0(n){switch(n){case li:case Qc:return{byteLength:1,components:1};case br:case eh:case Mr:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case ss:case sl:case Jn:return{byteLength:4,components:1};case th:case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Eu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function N0(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<f.length;m++){let x=f[u],w=f[m];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++u,f[u]=w)}f.length=u+1;for(let m=0,x=f.length;m<x;m++){let w=f[m];n.bufferSubData(c,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,J0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,K0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,om=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Cm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_g=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ig=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,e1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,n1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,i1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,a1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,h1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,u1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:U0,alphahash_pars_fragment:F0,alphamap_fragment:O0,alphamap_pars_fragment:B0,alphatest_fragment:z0,alphatest_pars_fragment:V0,aomap_fragment:H0,aomap_pars_fragment:G0,batching_pars_vertex:W0,batching_vertex:X0,begin_vertex:q0,beginnormal_vertex:Y0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:K0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:em,color_fragment:tm,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,cube_uv_reflection_fragment:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:um,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Cm,envmap_vertex:vm,fog_vertex:ym,fog_pars_vertex:_m,fog_fragment:bm,fog_pars_fragment:Mm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Sm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Rm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:km,lights_physical_fragment:Lm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Nm,lights_fragment_maps:Um,lights_fragment_end:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Vm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:Jm,morphnormal_vertex:Km,morphtarget_pars_vertex:$m,morphtarget_vertex:jm,normal_fragment_begin:Qm,normal_fragment_maps:eg,normal_pars_fragment:tg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:fg,project_vertex:dg,dithering_fragment:ug,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:vg,shadowmap_vertex:yg,shadowmask_pars_fragment:_g,skinbase_vertex:bg,skinning_pars_vertex:Mg,skinning_vertex:wg,skinnormal_vertex:Sg,specularmap_fragment:Tg,specularmap_pars_fragment:Eg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Cg,transmission_fragment:Rg,transmission_pars_fragment:Ig,uv_pars_fragment:Pg,uv_pars_vertex:kg,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:zg,depth_vert:Vg,depth_frag:Hg,distanceRGBA_vert:Gg,distanceRGBA_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:Zg,meshbasic_vert:Jg,meshbasic_frag:Kg,meshlambert_vert:$g,meshlambert_frag:jg,meshmatcap_vert:Qg,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:a1,meshtoon_vert:o1,meshtoon_frag:l1,points_vert:c1,points_frag:h1,shadow_vert:f1,shadow_frag:d1,sprite_vert:u1,sprite_frag:p1},qe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},bi={basic:{uniforms:cn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:cn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:cn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:cn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:cn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:cn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:cn([qe.points,qe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:cn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:cn([qe.common,qe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:cn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:cn([qe.sprite,qe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:cn([qe.common,qe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:cn([qe.lights,qe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};bi.physical={uniforms:cn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Vl={r:0,b:0,g:0},Fs=new tn,m1=new ht;function g1(n,e,t,i,s,r,a){let o=new Qe(0),l=r===!0?0:1,c,h,f=null,u=0,m=null;function x(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function w(_){let y=!1,S=x(_);S===null?d(o,l):S&&S.isColor&&(d(S,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,y){let S=x(y);S&&(S.isCubeTexture||S.mapping===Ra)?(h===void 0&&(h=new Pt(new xi(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Us(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fs.copy(y.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Fs)),h.material.toneMapped=_t.getTransfer(S.colorSpace)!==Et,(f!==S||u!==S.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,u=S.version,m=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Pt(new vi(2,2),new ai({name:"BackgroundMaterial",uniforms:Us(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_t.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,u=S.version,m=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,y){_.getRGB(Vl,fh(n)),i.buffers.color.setClear(Vl.r,Vl.g,Vl.b,y,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(o,l)},render:w,addToRenderList:p,dispose:v}}function x1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(g,M,R,k,L){let F=!1,H=f(k,R,M);r!==H&&(r=H,c(r.object)),F=m(g,k,R,L),F&&x(g,k,R,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(g,M,R,k),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function h(g){return n.deleteVertexArray(g)}function f(g,M,R){let k=R.wireframe===!0,L=i[g.id];L===void 0&&(L={},i[g.id]=L);let F=L[M.id];F===void 0&&(F={},L[M.id]=F);let H=F[k];return H===void 0&&(H=u(l()),F[k]=H),H}function u(g){let M=[],R=[],k=[];for(let L=0;L<t;L++)M[L]=0,R[L]=0,k[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:R,attributeDivisors:k,object:g,attributes:{},index:null}}function m(g,M,R,k){let L=r.attributes,F=M.attributes,H=0,V=R.getAttributes();for(let G in V)if(V[G].location>=0){let ye=L[G],J=F[G];if(J===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&(J=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&(J=g.instanceColor)),ye===void 0||ye.attribute!==J||J&&ye.data!==J.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function x(g,M,R,k){let L={},F=M.attributes,H=0,V=R.getAttributes();for(let G in V)if(V[G].location>=0){let ye=F[G];ye===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&(ye=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&(ye=g.instanceColor));let J={};J.attribute=ye,ye&&ye.data&&(J.data=ye.data),L[G]=J,H++}r.attributes=L,r.attributesNum=H,r.index=k}function w(){let g=r.newAttributes;for(let M=0,R=g.length;M<R;M++)g[M]=0}function p(g){d(g,0)}function d(g,M){let R=r.newAttributes,k=r.enabledAttributes,L=r.attributeDivisors;R[g]=1,k[g]===0&&(n.enableVertexAttribArray(g),k[g]=1),L[g]!==M&&(n.vertexAttribDivisor(g,M),L[g]=M)}function v(){let g=r.newAttributes,M=r.enabledAttributes;for(let R=0,k=M.length;R<k;R++)M[R]!==g[R]&&(n.disableVertexAttribArray(R),M[R]=0)}function _(g,M,R,k,L,F,H){H===!0?n.vertexAttribIPointer(g,M,R,L,F):n.vertexAttribPointer(g,M,R,k,L,F)}function y(g,M,R,k){w();let L=k.attributes,F=R.getAttributes(),H=M.defaultAttributeValues;for(let V in F){let G=F[V];if(G.location>=0){let Z=L[V];if(Z===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(Z=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(Z=g.instanceColor)),Z!==void 0){let ye=Z.normalized,J=Z.itemSize,ie=e.get(Z);if(ie===void 0)continue;let oe=ie.buffer,z=ie.type,ue=ie.bytesPerElement,Y=z===n.INT||z===n.UNSIGNED_INT||Z.gpuType===sl;if(Z.isInterleavedBufferAttribute){let $=Z.data,de=$.stride,Re=Z.offset;if($.isInstancedInterleavedBuffer){for(let Ne=0;Ne<G.locationSize;Ne++)d(G.location+Ne,$.meshPerAttribute);g.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ne=0;Ne<G.locationSize;Ne++)p(G.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Ne=0;Ne<G.locationSize;Ne++)_(G.location+Ne,J/G.locationSize,z,ye,de*ue,(Re+J/G.locationSize*Ne)*ue,Y)}else{if(Z.isInstancedBufferAttribute){for(let $=0;$<G.locationSize;$++)d(G.location+$,Z.meshPerAttribute);g.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let $=0;$<G.locationSize;$++)p(G.location+$);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let $=0;$<G.locationSize;$++)_(G.location+$,J/G.locationSize,z,ye,J*ue,J/G.locationSize*$*ue,Y)}}else if(H!==void 0){let ye=H[V];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(G.location,ye);break;case 3:n.vertexAttrib3fv(G.location,ye);break;case 4:n.vertexAttrib4fv(G.location,ye);break;default:n.vertexAttrib1fv(G.location,ye)}}}}v()}function S(){E();for(let g in i){let M=i[g];for(let R in M){let k=M[R];for(let L in k)h(k[L].object),delete k[L];delete M[R]}delete i[g]}}function T(g){if(i[g.id]===void 0)return;let M=i[g.id];for(let R in M){let k=M[R];for(let L in k)h(k[L].object),delete k[L];delete M[R]}delete i[g.id]}function C(g){for(let M in i){let R=i[M];if(R[g.id]===void 0)continue;let k=R[g.id];for(let L in k)h(k[L].object),delete k[L];delete R[g.id]}}function E(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:w,enableAttribute:p,disableUnusedAttributes:v}}function v1(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x];t.update(m,i,1)}function l(c,h,f,u){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)a(c[x],h[x],u[x]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let x=0;for(let w=0;w<f;w++)x+=h[w]*u[w];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function y1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==zn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let E=C===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==li&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Jn&&!E)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=x>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function _1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Zn,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let x=f.clippingPlanes,w=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,_=v*4,y=d.clippingState||null;l.value=y,y=h(x,u,_,m);for(let S=0;S!==_;++S)y[S]=t[S];d.clippingState=y,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,m,x){let w=f!==null?f.length:0,p=null;if(w!==0){if(p=l.value,x!==!0||p===null){let d=m+w*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let _=0,y=m;_!==w;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,p}}function b1(n){let e=new WeakMap;function t(a,o){return o===tl?a.mapping=Ls:o===nl&&(a.mapping=Ds),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===tl||o===nl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Do(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Er=4,iu=[.125,.215,.35,.446,.526,.582],zs=20,mh=new ks,su=new Qe,gh=null,xh=0,vh=0,yh=!1,Bs=(1+Math.sqrt(5))/2,Tr=1/Bs,ru=[new q(-Bs,Tr,0),new q(Bs,Tr,0),new q(-Tr,0,Bs),new q(Tr,0,Bs),new q(0,Bs,-Tr),new q(0,Bs,Tr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],M1=new q,Wl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=M1}=r;gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gh,xh,vh),this._renderer.xr.enabled=yh,e.scissorTest=!1,Hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:Mr,format:zn,colorSpace:As,depthBuffer:!1},s=au(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w1(r)),this._blurMaterial=S1(r,e,t)}return s}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,mh)}_sceneToCubeUV(e,t,i,s,r){let l=new wn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(su),f.toneMapping=Ui,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let w=new On({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),p=new Pt(new xi,w),d=!1,v=e.background;v?v.isColor&&(w.color.copy(v),e.background=null,d=!0):(w.color.copy(su),d=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let S=this._cubeSize;Hl(s,y*S,_>2?S:0,S,S),f.setRenderTarget(s),d&&f.render(p,l),f.render(e,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=m,f.autoClear=u,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ls||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Hl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,mh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ru[(s-r-1)%ru.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Pt(this._lodPlanes[s],c),u=c.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*zs-1),w=r/x,p=isFinite(r)?1+Math.floor(h*w):zs;p>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zs}`);let d=[],v=0;for(let C=0;C<zs;++C){let E=C/w,b=Math.exp(-E*E/2);d.push(b),C===0?v+=b:C<p&&(v+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/v;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=x,u.mipInt.value=_-i;let y=this._sizeLods[s],S=3*y*(s>_-Er?s-_+Er:0),T=4*(this._cubeSize-y);Hl(t,S,T,3*y,2*y),l.setRenderTarget(t),l.render(f,mh)}};function w1(n){let e=[],t=[],i=[],s=n,r=n-Er+1+iu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Er?l=iu[a-n+Er-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,w=3,p=2,d=1,v=new Float32Array(w*x*m),_=new Float32Array(p*x*m),y=new Float32Array(d*x*m);for(let T=0;T<m;T++){let C=T%3*2/3-1,E=T>2?0:-1,b=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];v.set(b,w*x*T),_.set(u,p*x*T);let g=[T,T,T,T,T,T];y.set(g,d*x*T)}let S=new Ct;S.setAttribute("position",new pn(v,w)),S.setAttribute("uv",new pn(_,p)),S.setAttribute("faceIndex",new pn(y,d)),e.push(S),s>Er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function au(n,e,t){let i=new mi(n,e,t);return i.texture.mapping=Ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function S1(n,e,t){let i=new Float32Array(zs),s=new q(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function ou(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function lu(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Rh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function T1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===tl||l===nl,h=l===Ls||l===Ds;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Wl(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Wl(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function E1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ur("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function A1(n,e,t,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);m&&(e.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)e.update(u[m],n.ARRAY_BUFFER)}function c(f){let u=[],m=f.index,x=f.attributes.position,w=0;if(m!==null){let v=m.array;w=m.version;for(let _=0,y=v.length;_<y;_+=3){let S=v[_+0],T=v[_+1],C=v[_+2];u.push(S,T,T,C,C,S)}}else if(x!==void 0){let v=x.array;w=x.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let S=_+0,T=_+1,C=_+2;u.push(S,T,T,C,C,S)}}else return;let p=new(hh(u)?ca:la)(u,1);p.version=w;let d=r.get(f);d&&e.remove(d),r.set(f,p)}function h(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function C1(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){n.drawElements(i,m,r,u*a),t.update(m,i,1)}function c(u,m,x){x!==0&&(n.drawElementsInstanced(i,m,r,u*a,x),t.update(m,i,x))}function h(u,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,x);let p=0;for(let d=0;d<x;d++)p+=m[d];t.update(p,i,1)}function f(u,m,x,w){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)c(u[d]/a,m[d],w[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,w,0,x);let d=0;for(let v=0;v<x;v++)d+=m[v]*w[v];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function R1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function I1(n,e,t){let i=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;m===!0&&(_=1),x===!0&&(_=2),w===!0&&(_=3);let y=o.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*S*4*f),C=new oa(T,y,S,f);C.type=Jn,C.needsUpdate=!0;let E=_*4;for(let g=0;g<f;g++){let M=p[g],R=d[g],k=v[g],L=y*S*4*g;for(let F=0;F<M.count;F++){let H=F*E;m===!0&&(s.fromBufferAttribute(M,F),T[L+H+0]=s.x,T[L+H+1]=s.y,T[L+H+2]=s.z,T[L+H+3]=0),x===!0&&(s.fromBufferAttribute(R,F),T[L+H+4]=s.x,T[L+H+5]=s.y,T[L+H+6]=s.z,T[L+H+7]=0),w===!0&&(s.fromBufferAttribute(k,F),T[L+H+8]=s.x,T[L+H+9]=s.y,T[L+H+10]=s.z,T[L+H+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new gt(y,S)},i.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let w=0;w<c.length;w++)m+=c[w];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function P1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Au=new gn,cu=new va(1,1),Cu=new oa,Ru=new ko,Iu=new fa,hu=[],fu=[],du=new Float32Array(16),uu=new Float32Array(9),pu=new Float32Array(4);function Cr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=hu[s];if(r===void 0&&(r=new Float32Array(s),hu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ql(n,e){let t=fu[e];t===void 0&&(t=new Int32Array(e),fu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function k1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function N1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function U1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;pu.set(i),n.uniformMatrix2fv(this.addr,!1,pu),Yt(t,i)}}function F1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;uu.set(i),n.uniformMatrix3fv(this.addr,!1,uu),Yt(t,i)}}function O1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;du.set(i),n.uniformMatrix4fv(this.addr,!1,du),Yt(t,i)}}function B1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function H1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function G1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Y1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cu.compareFunction=ah,r=cu):r=Au,t.setTexture2D(e||r,s)}function Z1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ru,s)}function J1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Iu,s)}function K1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cu,s)}function $1(n){switch(n){case 5126:return k1;case 35664:return L1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return z1;case 35668:case 35672:return V1;case 35669:case 35673:return H1;case 5125:return G1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return K1}}function j1(n,e){n.uniform1fv(this.addr,e)}function Q1(n,e){let t=Cr(e,this.size,2);n.uniform2fv(this.addr,t)}function ex(n,e){let t=Cr(e,this.size,3);n.uniform3fv(this.addr,t)}function tx(n,e){let t=Cr(e,this.size,4);n.uniform4fv(this.addr,t)}function nx(n,e){let t=Cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ix(n,e){let t=Cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sx(n,e){let t=Cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rx(n,e){n.uniform1iv(this.addr,e)}function ax(n,e){n.uniform2iv(this.addr,e)}function ox(n,e){n.uniform3iv(this.addr,e)}function lx(n,e){n.uniform4iv(this.addr,e)}function cx(n,e){n.uniform1uiv(this.addr,e)}function hx(n,e){n.uniform2uiv(this.addr,e)}function fx(n,e){n.uniform3uiv(this.addr,e)}function dx(n,e){n.uniform4uiv(this.addr,e)}function ux(n,e,t){let i=this.cache,s=e.length,r=ql(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Au,r[a])}function px(n,e,t){let i=this.cache,s=e.length,r=ql(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ru,r[a])}function mx(n,e,t){let i=this.cache,s=e.length,r=ql(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Iu,r[a])}function gx(n,e,t){let i=this.cache,s=e.length,r=ql(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cu,r[a])}function xx(n){switch(n){case 5126:return j1;case 35664:return Q1;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}},Mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xx(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},_h=/(\w+)(\])?(\[|\.)?/g;function mu(n,e){n.seq.push(e),n.map[e.id]=e}function vx(n,e,t){let i=n.name,s=i.length;for(_h.lastIndex=0;;){let r=_h.exec(i),a=_h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mu(t,c===void 0?new bh(o,n,e):new Mh(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new wh(o),mu(t,f)),t=f}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);vx(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function gu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var yx=37297,_x=0;function bx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var xu=new ft;function Mx(n){_t._getMatrix(xu,_t.workingColorSpace,n);let e=`mat3( ${xu.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bx(n.getShaderSource(e),o)}else return r}function wx(n,e){let t=Mx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sx(n,e){let t;switch(e){case Ld:t="Linear";break;case Dd:t="Reinhard";break;case Nd:t="Cineon";break;case Ud:t="ACESFilmic";break;case Od:t="AgX";break;case Bd:t="Neutral";break;case Fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gl=new q;function Tx(){_t.getLuminanceCoefficients(Gl);let n=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function Ax(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Na(n){return n!==""}function yu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _u(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(n){return n.replace(Rx,Px)}var Ix=new Map;function Px(n,e){let t=pt[e];if(t===void 0){let i=Ix.get(e);if(i!==void 0)t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sh(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(n){return n.replace(kx,Lx)}function Lx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Dx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Aa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===dd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function Nx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ls:case Ds:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ux(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function Fx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ca:e="ENVMAP_BLENDING_MULTIPLY";break;case Pd:e="ENVMAP_BLENDING_MIX";break;case kd:e="ENVMAP_BLENDING_ADD";break}return e}function Ox(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Bx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Dx(t),c=Nx(t),h=Ux(t),f=Fx(t),u=Ox(t),m=Ex(t),x=Ax(r),w=s.createProgram(),p,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Na).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Na).join(`
`),d.length>0&&(d+=`
`)):(p=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),d=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,wx("linearToOutputTexel",t.outputColorSpace),Tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=Sh(a),a=yu(a,t),a=_u(a,t),o=Sh(o),o=yu(o,t),o=_u(o,t),a=bu(a),o=bu(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=v+p+a,y=v+d+o,S=gu(s,s.VERTEX_SHADER,_),T=gu(s,s.FRAGMENT_SHADER,y);s.attachShader(w,S),s.attachShader(w,T),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function C(M){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(w)||"",k=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(T)||"",F=R.trim(),H=k.trim(),V=L.trim(),G=!0,Z=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,w,S,T);else{let ye=vu(s,S,"vertex"),J=vu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+ye+`
`+J)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||V==="")&&(Z=!1);Z&&(M.diagnostics={runnable:G,programLog:F,vertexShader:{log:H,prefix:p},fragmentShader:{log:V,prefix:d}})}s.deleteShader(S),s.deleteShader(T),E=new Ar(s,w),b=Cx(s,w)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(w,yx)),g},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_x++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=S,this.fragmentShader=T,this}var zx=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Eh(e),t.set(e,i)),i}},Eh=class{constructor(e){this.id=zx++,this.code=e,this.usedTimes=0}};function Vx(n,e,t,i,s,r,a){let o=new mr,l=new Th,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,g,M,R,k){let L=R.fog,F=k.geometry,H=b.isMeshStandardMaterial?R.environment:null,V=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),G=V&&V.mapping===Ra?V.image.height:null,Z=x[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ye=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,J=ye!==void 0?ye.length:0,ie=0;F.morphAttributes.position!==void 0&&(ie=1),F.morphAttributes.normal!==void 0&&(ie=2),F.morphAttributes.color!==void 0&&(ie=3);let oe,z,ue,Y;if(Z){let ut=bi[Z];oe=ut.vertexShader,z=ut.fragmentShader}else oe=b.vertexShader,z=b.fragmentShader,l.update(b),ue=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);let $=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Re=k.isInstancedMesh===!0,Ne=k.isBatchedMesh===!0,Ue=!!b.map,Je=!!b.matcap,D=!!V,ne=!!b.aoMap,pe=!!b.lightMap,j=!!b.bumpMap,fe=!!b.normalMap,Pe=!!b.displacementMap,me=!!b.emissiveMap,ge=!!b.metalnessMap,he=!!b.roughnessMap,xe=b.anisotropy>0,P=b.clearcoat>0,A=b.dispersion>0,B=b.iridescence>0,O=b.sheen>0,Q=b.transmission>0,U=xe&&!!b.anisotropyMap,se=P&&!!b.clearcoatMap,le=P&&!!b.clearcoatNormalMap,Ae=P&&!!b.clearcoatRoughnessMap,Fe=B&&!!b.iridescenceMap,_e=B&&!!b.iridescenceThicknessMap,Se=O&&!!b.sheenColorMap,Ze=O&&!!b.sheenRoughnessMap,Xe=!!b.specularMap,ke=!!b.specularColorMap,ce=!!b.specularIntensityMap,N=Q&&!!b.transmissionMap,Me=Q&&!!b.thicknessMap,Le=!!b.gradientMap,Oe=!!b.alphaMap,ve=b.alphaTest>0,ee=!!b.alphaHash,Ve=!!b.extensions,$e=Ui;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&($e=n.toneMapping);let yt={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:oe,fragmentShader:z,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Ne,batchingColor:Ne&&k._colorsTexture!==null,instancing:Re,instancingColor:Re&&k.instanceColor!==null,instancingMorph:Re&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:As,alphaToCoverage:!!b.alphaToCoverage,map:Ue,matcap:Je,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:G,aoMap:ne,lightMap:pe,bumpMap:j,normalMap:fe,displacementMap:u&&Pe,emissiveMap:me,normalMapObjectSpace:fe&&b.normalMapType===Wd,normalMapTangentSpace:fe&&b.normalMapType===Bl,metalnessMap:ge,roughnessMap:he,anisotropy:xe,anisotropyMap:U,clearcoat:P,clearcoatMap:se,clearcoatNormalMap:le,clearcoatRoughnessMap:Ae,dispersion:A,iridescence:B,iridescenceMap:Fe,iridescenceThicknessMap:_e,sheen:O,sheenColorMap:Se,sheenRoughnessMap:Ze,specularMap:Xe,specularColorMap:ke,specularIntensityMap:ce,transmission:Q,transmissionMap:N,thicknessMap:Me,gradientMap:Le,opaque:b.transparent===!1&&b.blending===Ts&&b.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ve,alphaHash:ee,combine:b.combine,mapUv:Ue&&w(b.map.channel),aoMapUv:ne&&w(b.aoMap.channel),lightMapUv:pe&&w(b.lightMap.channel),bumpMapUv:j&&w(b.bumpMap.channel),normalMapUv:fe&&w(b.normalMap.channel),displacementMapUv:Pe&&w(b.displacementMap.channel),emissiveMapUv:me&&w(b.emissiveMap.channel),metalnessMapUv:ge&&w(b.metalnessMap.channel),roughnessMapUv:he&&w(b.roughnessMap.channel),anisotropyMapUv:U&&w(b.anisotropyMap.channel),clearcoatMapUv:se&&w(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&w(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&w(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&w(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&w(b.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&w(b.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&w(b.sheenRoughnessMap.channel),specularMapUv:Xe&&w(b.specularMap.channel),specularColorMapUv:ke&&w(b.specularColorMap.channel),specularIntensityMapUv:ce&&w(b.specularIntensityMap.channel),transmissionMapUv:N&&w(b.transmissionMap.channel),thicknessMapUv:Me&&w(b.thicknessMap.channel),alphaMapUv:Oe&&w(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(fe||xe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(Ue||Oe),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:k.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ie,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Ue&&b.map.isVideoTexture===!0&&_t.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:me&&b.emissiveMap.isVideoTexture===!0&&_t.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===En,flipSided:b.side===xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function d(b){let g=[];if(b.shaderID?g.push(b.shaderID):(g.push(b.customVertexShaderID),g.push(b.customFragmentShaderID)),b.defines!==void 0)for(let M in b.defines)g.push(M),g.push(b.defines[M]);return b.isRawShaderMaterial===!1&&(v(g,b),_(g,b),g.push(n.outputColorSpace)),g.push(b.customProgramCacheKey),g.join()}function v(b,g){b.push(g.precision),b.push(g.outputColorSpace),b.push(g.envMapMode),b.push(g.envMapCubeUVHeight),b.push(g.mapUv),b.push(g.alphaMapUv),b.push(g.lightMapUv),b.push(g.aoMapUv),b.push(g.bumpMapUv),b.push(g.normalMapUv),b.push(g.displacementMapUv),b.push(g.emissiveMapUv),b.push(g.metalnessMapUv),b.push(g.roughnessMapUv),b.push(g.anisotropyMapUv),b.push(g.clearcoatMapUv),b.push(g.clearcoatNormalMapUv),b.push(g.clearcoatRoughnessMapUv),b.push(g.iridescenceMapUv),b.push(g.iridescenceThicknessMapUv),b.push(g.sheenColorMapUv),b.push(g.sheenRoughnessMapUv),b.push(g.specularMapUv),b.push(g.specularColorMapUv),b.push(g.specularIntensityMapUv),b.push(g.transmissionMapUv),b.push(g.thicknessMapUv),b.push(g.combine),b.push(g.fogExp2),b.push(g.sizeAttenuation),b.push(g.morphTargetsCount),b.push(g.morphAttributeCount),b.push(g.numDirLights),b.push(g.numPointLights),b.push(g.numSpotLights),b.push(g.numSpotLightMaps),b.push(g.numHemiLights),b.push(g.numRectAreaLights),b.push(g.numDirLightShadows),b.push(g.numPointLightShadows),b.push(g.numSpotLightShadows),b.push(g.numSpotLightShadowsWithMaps),b.push(g.numLightProbes),b.push(g.shadowMapType),b.push(g.toneMapping),b.push(g.numClippingPlanes),b.push(g.numClipIntersection),b.push(g.depthPacking)}function _(b,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let g=x[b.type],M;if(g){let R=bi[g];M=tu.clone(R.uniforms)}else M=b.uniforms;return M}function S(b,g){let M;for(let R=0,k=h.length;R<k;R++){let L=h[R];if(L.cacheKey===g){M=L,++M.usedTimes;break}}return M===void 0&&(M=new Bx(n,g,b,r),h.push(M)),M}function T(b){if(--b.usedTimes===0){let g=h.indexOf(b);h[g]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:E}}function Hx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Gx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Su(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,u,m,x,w,p){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:x,renderOrder:f.renderOrder,z:w,group:p},n[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=w,d.group=p),e++,d}function o(f,u,m,x,w,p){let d=a(f,u,m,x,w,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(f,u,m,x,w,p){let d=a(f,u,m,x,w,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(f,u){t.length>1&&t.sort(f||Gx),i.length>1&&i.sort(u||wu),s.length>1&&s.sort(u||wu)}function h(){for(let f=e,u=n.length;f<u;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Wx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Su,n.set(i,[a])):s>=r.length?(a=new Su,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Xx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Qe};break;case"SpotLight":t={position:new q,direction:new q,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function qx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Yx=0;function Zx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jx(n){let e=new Xx,t=qx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,r=new ht,a=new ht;function o(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,x=0,w=0,p=0,d=0,v=0,_=0,y=0,S=0,T=0,C=0;c.sort(Zx);for(let b=0,g=c.length;b<g;b++){let M=c[b],R=M.color,k=M.intensity,L=M.distance,F=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=R.r*k,f+=R.g*k,u+=R.b*k;else if(M.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(M.sh.coefficients[H],k);C++}else if(M.isDirectionalLight){let H=e.get(M);if(H.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let V=M.shadow,G=t.get(M);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=M.shadow.matrix,v++}i.directional[m]=H,m++}else if(M.isSpotLight){let H=e.get(M);H.position.setFromMatrixPosition(M.matrixWorld),H.color.copy(R).multiplyScalar(k),H.distance=L,H.coneCos=Math.cos(M.angle),H.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),H.decay=M.decay,i.spot[w]=H;let V=M.shadow;if(M.map&&(i.spotLightMap[S]=M.map,S++,V.updateMatrices(M),M.castShadow&&T++),i.spotLightMatrix[w]=V.matrix,M.castShadow){let G=t.get(M);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,i.spotShadow[w]=G,i.spotShadowMap[w]=F,y++}w++}else if(M.isRectAreaLight){let H=e.get(M);H.color.copy(R).multiplyScalar(k),H.halfWidth.set(M.width*.5,0,0),H.halfHeight.set(0,M.height*.5,0),i.rectArea[p]=H,p++}else if(M.isPointLight){let H=e.get(M);if(H.color.copy(M.color).multiplyScalar(M.intensity),H.distance=M.distance,H.decay=M.decay,M.castShadow){let V=M.shadow,G=t.get(M);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,i.pointShadow[x]=G,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=M.shadow.matrix,_++}i.point[x]=H,x++}else if(M.isHemisphereLight){let H=e.get(M);H.skyColor.copy(M.color).multiplyScalar(k),H.groundColor.copy(M.groundColor).multiplyScalar(k),i.hemi[d]=H,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==m||E.pointLength!==x||E.spotLength!==w||E.rectAreaLength!==p||E.hemiLength!==d||E.numDirectionalShadows!==v||E.numPointShadows!==_||E.numSpotShadows!==y||E.numSpotMaps!==S||E.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=w,i.rectArea.length=p,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,E.directionalLength=m,E.pointLength=x,E.spotLength=w,E.rectAreaLength=p,E.hemiLength=d,E.numDirectionalShadows=v,E.numPointShadows=_,E.numSpotShadows=y,E.numSpotMaps=S,E.numLightProbes=C,i.version=Yx++)}function l(c,h){let f=0,u=0,m=0,x=0,w=0,p=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let _=c[d];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(_.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let y=i.hemi[w];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),w++}}}return{setup:o,setupView:l,state:i}}function Tu(n){let e=new Jx(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Tu(n),e.set(s,[o])):r>=a.length?(o=new Tu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Qx(n,e,t){let i=new yr,s=new gt,r=new gt,a=new It,o=new Uo({depthPacking:Gd}),l=new Fo,c={},h=t.maxTextureSize,f={[Pi]:xn,[xn]:Pi,[En]:En},u=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:$x,fragmentShader:jx}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ct;x.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Pt(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let d=this.type;this.render=function(T,C,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),g=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Di),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let k=d!==yi&&this.type===yi,L=d===yi&&this.type!==yi;for(let F=0,H=T.length;F<H;F++){let V=T[F],G=V.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();if(s.multiply(Z),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y)),G.map===null||k===!0||L===!0){let J=this.type!==yi?{minFilter:Sn,magFilter:Sn}:{};G.map!==null&&G.map.dispose(),G.map=new mi(s.x,s.y,J),G.map.texture.name=V.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ye=G.getViewportCount();for(let J=0;J<ye;J++){let ie=G.getViewport(J);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),R.viewport(a),G.updateMatrices(V,J),i=G.getFrustum(),y(C,E,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===yi&&v(G,E),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(b,g,M)};function v(T,C){let E=e.update(w);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new mi(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,E,u,w,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,E,m,w,null)}function _(T,C,E,b){let g=null,M=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(M!==void 0)g=M;else if(g=E.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let R=g.uuid,k=C.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let F=L[k];F===void 0&&(F=g.clone(),L[k]=F,C.addEventListener("dispose",S)),g=F}if(g.visible=C.visible,g.wireframe=C.wireframe,b===yi?g.side=C.shadowSide!==null?C.shadowSide:C.side:g.side=C.shadowSide!==null?C.shadowSide:f[C.side],g.alphaMap=C.alphaMap,g.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,g.map=C.map,g.clipShadows=C.clipShadows,g.clippingPlanes=C.clippingPlanes,g.clipIntersection=C.clipIntersection,g.displacementMap=C.displacementMap,g.displacementScale=C.displacementScale,g.displacementBias=C.displacementBias,g.wireframeLinewidth=C.wireframeLinewidth,g.linewidth=C.linewidth,E.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let R=n.properties.get(g);R.light=E}return g}function y(T,C,E,b,g){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&g===yi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let k=e.update(T),L=T.material;if(Array.isArray(L)){let F=k.groups;for(let H=0,V=F.length;H<V;H++){let G=F[H],Z=L[G.materialIndex];if(Z&&Z.visible){let ye=_(T,Z,b,g);T.onBeforeShadow(n,T,C,E,k,ye,G),n.renderBufferDirect(E,null,k,ye,T,G),T.onAfterShadow(n,T,C,E,k,ye,G)}}}else if(L.visible){let F=_(T,L,b,g);T.onBeforeShadow(n,T,C,E,k,F,null),n.renderBufferDirect(E,null,k,F,T,null),T.onAfterShadow(n,T,C,E,k,F,null)}}let R=T.children;for(let k=0,L=R.length;k<L;k++)y(R[k],C,E,b,g)}function S(T){T.target.removeEventListener("dispose",S);for(let E in c){let b=c[E],g=T.target.uuid;g in b&&(b[g].dispose(),delete b[g])}}}var ev={[Zo]:Jo,[Ko]:Qo,[$o]:el,[Es]:jo,[Jo]:Zo,[Qo]:Ko,[el]:$o,[jo]:Es};function tv(n,e){function t(){let N=!1,Me=new It,Le=null,Oe=new It(0,0,0,0);return{setMask:function(ve){Le!==ve&&!N&&(n.colorMask(ve,ve,ve,ve),Le=ve)},setLocked:function(ve){N=ve},setClear:function(ve,ee,Ve,$e,yt){yt===!0&&(ve*=$e,ee*=$e,Ve*=$e),Me.set(ve,ee,Ve,$e),Oe.equals(Me)===!1&&(n.clearColor(ve,ee,Ve,$e),Oe.copy(Me))},reset:function(){N=!1,Le=null,Oe.set(-1,0,0,0)}}}function i(){let N=!1,Me=!1,Le=null,Oe=null,ve=null;return{setReversed:function(ee){if(Me!==ee){let Ve=e.get("EXT_clip_control");ee?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Me=ee;let $e=ve;ve=null,this.setClear($e)}},getReversed:function(){return Me},setTest:function(ee){ee?$(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(ee){Le!==ee&&!N&&(n.depthMask(ee),Le=ee)},setFunc:function(ee){if(Me&&(ee=ev[ee]),Oe!==ee){switch(ee){case Zo:n.depthFunc(n.NEVER);break;case Jo:n.depthFunc(n.ALWAYS);break;case Ko:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case $o:n.depthFunc(n.EQUAL);break;case jo:n.depthFunc(n.GEQUAL);break;case Qo:n.depthFunc(n.GREATER);break;case el:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=ee}},setLocked:function(ee){N=ee},setClear:function(ee){ve!==ee&&(Me&&(ee=1-ee),n.clearDepth(ee),ve=ee)},reset:function(){N=!1,Le=null,Oe=null,ve=null,Me=!1}}}function s(){let N=!1,Me=null,Le=null,Oe=null,ve=null,ee=null,Ve=null,$e=null,yt=null;return{setTest:function(ut){N||(ut?$(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(ut){Me!==ut&&!N&&(n.stencilMask(ut),Me=ut)},setFunc:function(ut,jt,Zt){(Le!==ut||Oe!==jt||ve!==Zt)&&(n.stencilFunc(ut,jt,Zt),Le=ut,Oe=jt,ve=Zt)},setOp:function(ut,jt,Zt){(ee!==ut||Ve!==jt||$e!==Zt)&&(n.stencilOp(ut,jt,Zt),ee=ut,Ve=jt,$e=Zt)},setLocked:function(ut){N=ut},setClear:function(ut){yt!==ut&&(n.clearStencil(ut),yt=ut)},reset:function(){N=!1,Me=null,Le=null,Oe=null,ve=null,ee=null,Ve=null,$e=null,yt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,m=[],x=null,w=!1,p=null,d=null,v=null,_=null,y=null,S=null,T=null,C=new Qe(0,0,0),E=0,b=!1,g=null,M=null,R=null,k=null,L=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=V>=2);let Z=null,ye={},J=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),oe=new It().fromArray(J),z=new It().fromArray(ie);function ue(N,Me,Le,Oe){let ve=new Uint8Array(4),ee=n.createTexture();n.bindTexture(N,ee),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<Le;Ve++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(Me+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ee}let Y={};Y[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(Es),j(!1),fe(Jc),$(n.CULL_FACE),ne(Di);function $(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function de(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Re(N,Me){return f[N]!==Me?(n.bindFramebuffer(N,Me),f[N]=Me,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Me),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ne(N,Me){let Le=m,Oe=!1;if(N){Le=u.get(Me),Le===void 0&&(Le=[],u.set(Me,Le));let ve=N.textures;if(Le.length!==ve.length||Le[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ve=ve.length;ee<Ve;ee++)Le[ee]=n.COLOR_ATTACHMENT0+ee;Le.length=ve.length,Oe=!0}}else Le[0]!==n.BACK&&(Le[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(Le)}function Ue(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Je={[es]:n.FUNC_ADD,[pd]:n.FUNC_SUBTRACT,[md]:n.FUNC_REVERSE_SUBTRACT};Je[gd]=n.MIN,Je[xd]=n.MAX;let D={[vd]:n.ZERO,[yd]:n.ONE,[_d]:n.SRC_COLOR,[Eo]:n.SRC_ALPHA,[Ed]:n.SRC_ALPHA_SATURATE,[Sd]:n.DST_COLOR,[Md]:n.DST_ALPHA,[bd]:n.ONE_MINUS_SRC_COLOR,[Ao]:n.ONE_MINUS_SRC_ALPHA,[Td]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[Ad]:n.CONSTANT_COLOR,[Cd]:n.ONE_MINUS_CONSTANT_COLOR,[Rd]:n.CONSTANT_ALPHA,[Id]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(N,Me,Le,Oe,ve,ee,Ve,$e,yt,ut){if(N===Di){w===!0&&(de(n.BLEND),w=!1);return}if(w===!1&&($(n.BLEND),w=!0),N!==ud){if(N!==p||ut!==b){if((d!==es||y!==es)&&(n.blendEquation(n.FUNC_ADD),d=es,y=es),ut)switch(N){case Ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ni:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $c:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ni:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,_=null,S=null,T=null,C.set(0,0,0),E=0,p=N,b=ut}return}ve=ve||Me,ee=ee||Le,Ve=Ve||Oe,(Me!==d||ve!==y)&&(n.blendEquationSeparate(Je[Me],Je[ve]),d=Me,y=ve),(Le!==v||Oe!==_||ee!==S||Ve!==T)&&(n.blendFuncSeparate(D[Le],D[Oe],D[ee],D[Ve]),v=Le,_=Oe,S=ee,T=Ve),($e.equals(C)===!1||yt!==E)&&(n.blendColor($e.r,$e.g,$e.b,yt),C.copy($e),E=yt),p=N,b=!1}function pe(N,Me){N.side===En?de(n.CULL_FACE):$(n.CULL_FACE);let Le=N.side===xn;Me&&(Le=!Le),j(Le),N.blending===Ts&&N.transparent===!1?ne(Di):ne(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Oe=N.stencilWrite;o.setTest(Oe),Oe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),me(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(N){g!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),g=N)}function fe(N){N!==hd?($(n.CULL_FACE),N!==M&&(N===Jc?n.cullFace(n.BACK):N===fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),M=N}function Pe(N){N!==R&&(H&&n.lineWidth(N),R=N)}function me(N,Me,Le){N?($(n.POLYGON_OFFSET_FILL),(k!==Me||L!==Le)&&(n.polygonOffset(Me,Le),k=Me,L=Le)):de(n.POLYGON_OFFSET_FILL)}function ge(N){N?$(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function he(N){N===void 0&&(N=n.TEXTURE0+F-1),Z!==N&&(n.activeTexture(N),Z=N)}function xe(N,Me,Le){Le===void 0&&(Z===null?Le=n.TEXTURE0+F-1:Le=Z);let Oe=ye[Le];Oe===void 0&&(Oe={type:void 0,texture:void 0},ye[Le]=Oe),(Oe.type!==N||Oe.texture!==Me)&&(Z!==Le&&(n.activeTexture(Le),Z=Le),n.bindTexture(N,Me||Y[N]),Oe.type=N,Oe.texture=Me)}function P(){let N=ye[Z];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function U(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(N){oe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),oe.copy(N))}function Ze(N){z.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),z.copy(N))}function Xe(N,Me){let Le=c.get(Me);Le===void 0&&(Le=new WeakMap,c.set(Me,Le));let Oe=Le.get(N);Oe===void 0&&(Oe=n.getUniformBlockIndex(Me,N.name),Le.set(N,Oe))}function ke(N,Me){let Oe=c.get(Me).get(N);l.get(Me)!==Oe&&(n.uniformBlockBinding(Me,Oe,N.__bindingPointIndex),l.set(Me,Oe))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,ye={},f={},u=new WeakMap,m=[],x=null,w=!1,p=null,d=null,v=null,_=null,y=null,S=null,T=null,C=new Qe(0,0,0),E=0,b=!1,g=null,M=null,R=null,k=null,L=null,oe.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:de,bindFramebuffer:Re,drawBuffers:Ne,useProgram:Ue,setBlending:ne,setMaterial:pe,setFlipSided:j,setCullFace:fe,setLineWidth:Pe,setPolygonOffset:me,setScissorTest:ge,activeTexture:he,bindTexture:xe,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:B,texImage2D:Fe,texImage3D:_e,updateUBOMapping:Xe,uniformBlockBinding:ke,texStorage2D:le,texStorage3D:Ae,texSubImage2D:O,texSubImage3D:Q,compressedTexSubImage2D:U,compressedTexSubImage3D:se,scissor:Se,viewport:Ze,reset:ce}}function nv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,A){return m?new OffscreenCanvas(P,A):aa("canvas")}function w(P,A,B){let O=1,Q=xe(P);if((Q.width>B||Q.height>B)&&(O=B/Math.max(Q.width,Q.height)),O<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let U=Math.floor(O*Q.width),se=Math.floor(O*Q.height);f===void 0&&(f=x(U,se));let le=A?x(U,se):f;return le.width=U,le.height=se,le.getContext("2d").drawImage(P,0,0,U,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+U+"x"+se+")."),le}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,A,B,O,Q=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let U=A;if(A===n.RED&&(B===n.FLOAT&&(U=n.R32F),B===n.HALF_FLOAT&&(U=n.R16F),B===n.UNSIGNED_BYTE&&(U=n.R8)),A===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(U=n.R8UI),B===n.UNSIGNED_SHORT&&(U=n.R16UI),B===n.UNSIGNED_INT&&(U=n.R32UI),B===n.BYTE&&(U=n.R8I),B===n.SHORT&&(U=n.R16I),B===n.INT&&(U=n.R32I)),A===n.RG&&(B===n.FLOAT&&(U=n.RG32F),B===n.HALF_FLOAT&&(U=n.RG16F),B===n.UNSIGNED_BYTE&&(U=n.RG8)),A===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(U=n.RG8UI),B===n.UNSIGNED_SHORT&&(U=n.RG16UI),B===n.UNSIGNED_INT&&(U=n.RG32UI),B===n.BYTE&&(U=n.RG8I),B===n.SHORT&&(U=n.RG16I),B===n.INT&&(U=n.RG32I)),A===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(U=n.RGB8UI),B===n.UNSIGNED_SHORT&&(U=n.RGB16UI),B===n.UNSIGNED_INT&&(U=n.RGB32UI),B===n.BYTE&&(U=n.RGB8I),B===n.SHORT&&(U=n.RGB16I),B===n.INT&&(U=n.RGB32I)),A===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(U=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(U=n.RGBA16UI),B===n.UNSIGNED_INT&&(U=n.RGBA32UI),B===n.BYTE&&(U=n.RGBA8I),B===n.SHORT&&(U=n.RGBA16I),B===n.INT&&(U=n.RGBA32I)),A===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(U=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(U=n.R11F_G11F_B10F)),A===n.RGBA){let se=Q?sa:_t.getTransfer(O);B===n.FLOAT&&(U=n.RGBA32F),B===n.HALF_FLOAT&&(U=n.RGBA16F),B===n.UNSIGNED_BYTE&&(U=se===Et?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function y(P,A){let B;return P?A===null||A===ss||A===wr?B=n.DEPTH24_STENCIL8:A===Jn?B=n.DEPTH32F_STENCIL8:A===br&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ss||A===wr?B=n.DEPTH_COMPONENT24:A===Jn?B=n.DEPTH_COMPONENT32F:A===br&&(B=n.DEPTH_COMPONENT16),B}function S(P,A){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==en?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=P.target;A.removeEventListener("dispose",T),E(A),A.isVideoTexture&&h.delete(A)}function C(P){let A=P.target;A.removeEventListener("dispose",C),g(A)}function E(P){let A=i.get(P);if(A.__webglInit===void 0)return;let B=P.source,O=u.get(B);if(O){let Q=O[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(P),Object.keys(O).length===0&&u.delete(B)}i.remove(P)}function b(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let B=P.source,O=u.get(B);delete O[A.__cacheKey],a.memory.textures--}function g(P){let A=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(A.__webglFramebuffer[O]))for(let Q=0;Q<A.__webglFramebuffer[O].length;Q++)n.deleteFramebuffer(A.__webglFramebuffer[O][Q]);else n.deleteFramebuffer(A.__webglFramebuffer[O]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[O])}else{if(Array.isArray(A.__webglFramebuffer))for(let O=0;O<A.__webglFramebuffer.length;O++)n.deleteFramebuffer(A.__webglFramebuffer[O]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let O=0;O<A.__webglColorRenderbuffer.length;O++)A.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[O]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let B=P.textures;for(let O=0,Q=B.length;O<Q;O++){let U=i.get(B[O]);U.__webglTexture&&(n.deleteTexture(U.__webglTexture),a.memory.textures--),i.remove(B[O])}i.remove(P)}let M=0;function R(){M=0}function k(){let P=M;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),M+=1,P}function L(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function F(P,A){let B=i.get(P);if(P.isVideoTexture&&ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let O=P.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,P,A);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+A)}function H(P,A){let B=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Y(B,P,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+A)}function V(P,A){let B=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Y(B,P,A);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+A)}function G(P,A){let B=i.get(P);if(P.version>0&&B.__version!==P.version){$(B,P,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+A)}let Z={[hr]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Co]:n.MIRRORED_REPEAT},ye={[Sn]:n.NEAREST,[Vd]:n.NEAREST_MIPMAP_NEAREST,[Ia]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[il]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},J={[Xd]:n.NEVER,[$d]:n.ALWAYS,[qd]:n.LESS,[ah]:n.LEQUAL,[Yd]:n.EQUAL,[Kd]:n.GEQUAL,[Zd]:n.GREATER,[Jd]:n.NOTEQUAL};function ie(P,A){if(A.type===Jn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===en||A.magFilter===il||A.magFilter===Ia||A.magFilter===_i||A.minFilter===en||A.minFilter===il||A.minFilter===Ia||A.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Z[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Z[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Z[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ye[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ye[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Sn||A.minFilter!==Ia&&A.minFilter!==_i||A.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function oe(P,A){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",T));let O=A.source,Q=u.get(O);Q===void 0&&(Q={},u.set(O,Q));let U=L(A);if(U!==P.__cacheKey){Q[U]===void 0&&(Q[U]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[U].usedTimes++;let se=Q[P.__cacheKey];se!==void 0&&(Q[P.__cacheKey].usedTimes--,se.usedTimes===0&&b(A)),P.__cacheKey=U,P.__webglTexture=Q[U].texture}return B}function z(P,A,B){return Math.floor(Math.floor(P/B)/A)}function ue(P,A,B,O){let U=P.updateRanges;if(U.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,B,O,A.data);else{U.sort((_e,Se)=>_e.start-Se.start);let se=0;for(let _e=1;_e<U.length;_e++){let Se=U[se],Ze=U[_e],Xe=Se.start+Se.count,ke=z(Ze.start,A.width,4),ce=z(Se.start,A.width,4);Ze.start<=Xe+1&&ke===ce&&z(Ze.start+Ze.count-1,A.width,4)===ke?Se.count=Math.max(Se.count,Ze.start+Ze.count-Se.start):(++se,U[se]=Ze)}U.length=se+1;let le=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let _e=0,Se=U.length;_e<Se;_e++){let Ze=U[_e],Xe=Math.floor(Ze.start/4),ke=Math.ceil(Ze.count/4),ce=Xe%A.width,N=Math.floor(Xe/A.width),Me=ke,Le=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,ce,N,Me,Le,B,O,A.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function Y(P,A,B){let O=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(O=n.TEXTURE_3D);let Q=oe(P,A),U=A.source;t.bindTexture(O,P.__webglTexture,n.TEXTURE0+B);let se=i.get(U);if(U.version!==se.__version||Q===!0){t.activeTexture(n.TEXTURE0+B);let le=_t.getPrimaries(_t.workingColorSpace),Ae=A.colorSpace===Fi?null:_t.getPrimaries(A.colorSpace),Fe=A.colorSpace===Fi||le===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let _e=w(A.image,!1,s.maxTextureSize);_e=he(A,_e);let Se=r.convert(A.format,A.colorSpace),Ze=r.convert(A.type),Xe=_(A.internalFormat,Se,Ze,A.colorSpace,A.isVideoTexture);ie(O,A);let ke,ce=A.mipmaps,N=A.isVideoTexture!==!0,Me=se.__version===void 0||Q===!0,Le=U.dataReady,Oe=S(A,_e);if(A.isDepthTexture)Xe=y(A.format===Sr,A.type),Me&&(N?t.texStorage2D(n.TEXTURE_2D,1,Xe,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,Xe,_e.width,_e.height,0,Se,Ze,null));else if(A.isDataTexture)if(ce.length>0){N&&Me&&t.texStorage2D(n.TEXTURE_2D,Oe,Xe,ce[0].width,ce[0].height);for(let ve=0,ee=ce.length;ve<ee;ve++)ke=ce[ve],N?Le&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ke.width,ke.height,Se,Ze,ke.data):t.texImage2D(n.TEXTURE_2D,ve,Xe,ke.width,ke.height,0,Se,Ze,ke.data);A.generateMipmaps=!1}else N?(Me&&t.texStorage2D(n.TEXTURE_2D,Oe,Xe,_e.width,_e.height),Le&&ue(A,_e,Se,Ze)):t.texImage2D(n.TEXTURE_2D,0,Xe,_e.width,_e.height,0,Se,Ze,_e.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){N&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,Xe,ce[0].width,ce[0].height,_e.depth);for(let ve=0,ee=ce.length;ve<ee;ve++)if(ke=ce[ve],A.format!==zn)if(Se!==null)if(N){if(Le)if(A.layerUpdates.size>0){let Ve=ph(ke.width,ke.height,A.format,A.type);for(let $e of A.layerUpdates){let yt=ke.data.subarray($e*Ve/ke.data.BYTES_PER_ELEMENT,($e+1)*Ve/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,$e,ke.width,ke.height,1,Se,yt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ke.width,ke.height,_e.depth,Se,ke.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,Xe,ke.width,ke.height,_e.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ke.width,ke.height,_e.depth,Se,Ze,ke.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,Xe,ke.width,ke.height,_e.depth,0,Se,Ze,ke.data)}else{N&&Me&&t.texStorage2D(n.TEXTURE_2D,Oe,Xe,ce[0].width,ce[0].height);for(let ve=0,ee=ce.length;ve<ee;ve++)ke=ce[ve],A.format!==zn?Se!==null?N?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,ke.width,ke.height,Se,ke.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,Xe,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?Le&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ke.width,ke.height,Se,Ze,ke.data):t.texImage2D(n.TEXTURE_2D,ve,Xe,ke.width,ke.height,0,Se,Ze,ke.data)}else if(A.isDataArrayTexture)if(N){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,Xe,_e.width,_e.height,_e.depth),Le)if(A.layerUpdates.size>0){let ve=ph(_e.width,_e.height,A.format,A.type);for(let ee of A.layerUpdates){let Ve=_e.data.subarray(ee*ve/_e.data.BYTES_PER_ELEMENT,(ee+1)*ve/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,_e.width,_e.height,1,Se,Ze,Ve)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Se,Ze,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Xe,_e.width,_e.height,_e.depth,0,Se,Ze,_e.data);else if(A.isData3DTexture)N?(Me&&t.texStorage3D(n.TEXTURE_3D,Oe,Xe,_e.width,_e.height,_e.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Se,Ze,_e.data)):t.texImage3D(n.TEXTURE_3D,0,Xe,_e.width,_e.height,_e.depth,0,Se,Ze,_e.data);else if(A.isFramebufferTexture){if(Me)if(N)t.texStorage2D(n.TEXTURE_2D,Oe,Xe,_e.width,_e.height);else{let ve=_e.width,ee=_e.height;for(let Ve=0;Ve<Oe;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,Xe,ve,ee,0,Se,Ze,null),ve>>=1,ee>>=1}}else if(ce.length>0){if(N&&Me){let ve=xe(ce[0]);t.texStorage2D(n.TEXTURE_2D,Oe,Xe,ve.width,ve.height)}for(let ve=0,ee=ce.length;ve<ee;ve++)ke=ce[ve],N?Le&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Se,Ze,ke):t.texImage2D(n.TEXTURE_2D,ve,Xe,Se,Ze,ke);A.generateMipmaps=!1}else if(N){if(Me){let ve=xe(_e);t.texStorage2D(n.TEXTURE_2D,Oe,Xe,ve.width,ve.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Ze,_e)}else t.texImage2D(n.TEXTURE_2D,0,Xe,Se,Ze,_e);p(A)&&d(O),se.__version=U.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function $(P,A,B){if(A.image.length!==6)return;let O=oe(P,A),Q=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+B);let U=i.get(Q);if(Q.version!==U.__version||O===!0){t.activeTexture(n.TEXTURE0+B);let se=_t.getPrimaries(_t.workingColorSpace),le=A.colorSpace===Fi?null:_t.getPrimaries(A.colorSpace),Ae=A.colorSpace===Fi||se===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Fe=A.isCompressedTexture||A.image[0].isCompressedTexture,_e=A.image[0]&&A.image[0].isDataTexture,Se=[];for(let ee=0;ee<6;ee++)!Fe&&!_e?Se[ee]=w(A.image[ee],!0,s.maxCubemapSize):Se[ee]=_e?A.image[ee].image:A.image[ee],Se[ee]=he(A,Se[ee]);let Ze=Se[0],Xe=r.convert(A.format,A.colorSpace),ke=r.convert(A.type),ce=_(A.internalFormat,Xe,ke,A.colorSpace),N=A.isVideoTexture!==!0,Me=U.__version===void 0||O===!0,Le=Q.dataReady,Oe=S(A,Ze);ie(n.TEXTURE_CUBE_MAP,A);let ve;if(Fe){N&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,ce,Ze.width,Ze.height);for(let ee=0;ee<6;ee++){ve=Se[ee].mipmaps;for(let Ve=0;Ve<ve.length;Ve++){let $e=ve[Ve];A.format!==zn?Xe!==null?N?Le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ve,0,0,$e.width,$e.height,Xe,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ve,ce,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ve,0,0,$e.width,$e.height,Xe,ke,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ve,ce,$e.width,$e.height,0,Xe,ke,$e.data)}}}else{if(ve=A.mipmaps,N&&Me){ve.length>0&&Oe++;let ee=xe(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,ce,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(_e){N?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Se[ee].width,Se[ee].height,Xe,ke,Se[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ce,Se[ee].width,Se[ee].height,0,Xe,ke,Se[ee].data);for(let Ve=0;Ve<ve.length;Ve++){let yt=ve[Ve].image[ee].image;N?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ve+1,0,0,yt.width,yt.height,Xe,ke,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ve+1,ce,yt.width,yt.height,0,Xe,ke,yt.data)}}else{N?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Xe,ke,Se[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ce,Xe,ke,Se[ee]);for(let Ve=0;Ve<ve.length;Ve++){let $e=ve[Ve];N?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ve+1,0,0,Xe,ke,$e.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ve+1,ce,Xe,ke,$e.image[ee])}}}p(A)&&d(n.TEXTURE_CUBE_MAP),U.__version=Q.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function de(P,A,B,O,Q,U){let se=r.convert(B.format,B.colorSpace),le=r.convert(B.type),Ae=_(B.internalFormat,se,le,B.colorSpace),Fe=i.get(A),_e=i.get(B);if(_e.__renderTarget=A,!Fe.__hasExternalTextures){let Se=Math.max(1,A.width>>U),Ze=Math.max(1,A.height>>U);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,U,Ae,Se,Ze,A.depth,0,se,le,null):t.texImage2D(Q,U,Ae,Se,Ze,0,se,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),me(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,Q,_e.__webglTexture,0,Pe(A)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,Q,_e.__webglTexture,U),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(P,A,B){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let O=A.depthTexture,Q=O&&O.isDepthTexture?O.type:null,U=y(A.stencilBuffer,Q),se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=Pe(A);me(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,U,A.width,A.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,U,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,U,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,P)}else{let O=A.textures;for(let Q=0;Q<O.length;Q++){let U=O[Q],se=r.convert(U.format,U.colorSpace),le=r.convert(U.type),Ae=_(U.internalFormat,se,le,U.colorSpace),Fe=Pe(A);B&&me(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,Ae,A.width,A.height):me(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,Ae,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(A.depthTexture);O.__renderTarget=A,(!O.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let Q=O.__webglTexture,U=Pe(A);if(A.depthTexture.format===fr)me(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(A.depthTexture.format===Sr)me(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ue(P){let A=i.get(P),B=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let O=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),O){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,O.removeEventListener("dispose",Q)};O.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=O}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let O=P.texture.mipmaps;O&&O.length>0?Ne(A.__webglFramebuffer[0],P):Ne(A.__webglFramebuffer,P)}else if(B){A.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[O]),A.__webglDepthbuffer[O]===void 0)A.__webglDepthbuffer[O]=n.createRenderbuffer(),Re(A.__webglDepthbuffer[O],P,!1);else{let Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=A.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,U)}}else{let O=P.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Re(A.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,U)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(P,A,B){let O=i.get(P);A!==void 0&&de(O.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ue(P)}function D(P){let A=P.texture,B=i.get(P),O=i.get(A);P.addEventListener("dispose",C);let Q=P.textures,U=P.isWebGLCubeRenderTarget===!0,se=Q.length>1;if(se||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=A.version,a.memory.textures++),U){B.__webglFramebuffer=[];for(let le=0;le<6;le++)if(A.mipmaps&&A.mipmaps.length>0){B.__webglFramebuffer[le]=[];for(let Ae=0;Ae<A.mipmaps.length;Ae++)B.__webglFramebuffer[le][Ae]=n.createFramebuffer()}else B.__webglFramebuffer[le]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){B.__webglFramebuffer=[];for(let le=0;le<A.mipmaps.length;le++)B.__webglFramebuffer[le]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(se)for(let le=0,Ae=Q.length;le<Ae;le++){let Fe=i.get(Q[le]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&me(P)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let Ae=Q[le];B.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[le]);let Fe=r.convert(Ae.format,Ae.colorSpace),_e=r.convert(Ae.type),Se=_(Ae.internalFormat,Fe,_e,Ae.colorSpace,P.isXRRenderTarget===!0),Ze=Pe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Se,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,B.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),ie(n.TEXTURE_CUBE_MAP,A);for(let le=0;le<6;le++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ae=0;Ae<A.mipmaps.length;Ae++)de(B.__webglFramebuffer[le][Ae],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae);else de(B.__webglFramebuffer[le],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);p(A)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let le=0,Ae=Q.length;le<Ae;le++){let Fe=Q[le],_e=i.get(Fe),Se=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,_e.__webglTexture),ie(Se,Fe),de(B.__webglFramebuffer,P,Fe,n.COLOR_ATTACHMENT0+le,Se,0),p(Fe)&&d(Se)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,O.__webglTexture),ie(le,A),A.mipmaps&&A.mipmaps.length>0)for(let Ae=0;Ae<A.mipmaps.length;Ae++)de(B.__webglFramebuffer[Ae],P,A,n.COLOR_ATTACHMENT0,le,Ae);else de(B.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,le,0);p(A)&&d(le),t.unbindTexture()}P.depthBuffer&&Ue(P)}function ne(P){let A=P.textures;for(let B=0,O=A.length;B<O;B++){let Q=A[B];if(p(Q)){let U=v(P),se=i.get(Q).__webglTexture;t.bindTexture(U,se),d(U),t.unbindTexture()}}}let pe=[],j=[];function fe(P){if(P.samples>0){if(me(P)===!1){let A=P.textures,B=P.width,O=P.height,Q=n.COLOR_BUFFER_BIT,U=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(P),le=A.length>1;if(le)for(let Fe=0;Fe<A.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);let Ae=P.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let Fe=0;Fe<A.length;Fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[Fe]);let _e=i.get(A[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,B,O,0,0,B,O,Q,n.NEAREST),l===!0&&(pe.length=0,j.length=0,pe.push(n.COLOR_ATTACHMENT0+Fe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(pe.push(U),j.push(U),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Fe=0;Fe<A.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,se.__webglColorRenderbuffer[Fe]);let _e=i.get(A[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Pe(P){return Math.min(s.maxSamples,P.samples)}function me(P){let A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ge(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function he(P,A){let B=P.colorSpace,O=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==As&&B!==Fi&&(_t.getTransfer(B)===Et?(O!==zn||Q!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),A}function xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=R,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=V,this.setTextureCube=G,this.rebindTextures=Je,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=de,this.useMultisampledRTT=me}function iv(n,e){function t(i,s=Fi){let r,a=_t.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qc)return n.BYTE;if(i===eh)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===sl)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Mr)return n.HALF_FLOAT;if(i===ih)return n.ALPHA;if(i===sh)return n.RGB;if(i===zn)return n.RGBA;if(i===fr)return n.DEPTH_COMPONENT;if(i===Sr)return n.DEPTH_STENCIL;if(i===ol)return n.RED;if(i===ll)return n.RED_INTEGER;if(i===rh)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===hl)return n.RGBA_INTEGER;if(i===Pa||i===ka||i===La||i===Da)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===dl||i===ul||i===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===gl||i===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ml||i===gl)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vl||i===yl||i===_l||i===bl||i===Ml||i===wl||i===Sl||i===Tl||i===El||i===Al||i===Cl||i===Rl||i===Il||i===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Il)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kl||i===Ll||i===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kl)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nl||i===Ul||i===Fl||i===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ai({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends ki{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,x=null,w=typeof XRWebGLBinding<"u",p=new Ah,d={},v=t.getContextAttributes(),_=null,y=null,S=[],T=[],C=new gt,E=null,b=new wn;b.viewport=new It;let g=new wn;g.viewport=new It;let M=[b,g],R=new Yo,k=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=S[Y];return $===void 0&&($=new xr,S[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=S[Y];return $===void 0&&($=new xr,S[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=S[Y];return $===void 0&&($=new xr,S[Y]=$),$.getHandSpace()};function F(Y){let $=T.indexOf(Y.inputSource);if($===-1)return;let de=S[$];de!==void 0&&(de.update(Y.inputSource,Y.frame,c||a),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<S.length;Y++){let $=T[Y];$!==null&&(T[Y]=null,S[Y].disconnect($))}k=null,L=null,p.reset();for(let Y in d)delete d[Y];e.setRenderTarget(_),m=null,u=null,f=null,s=null,y=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Re=null,Ne=null;v.depth&&(Ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?Sr:fr,Re=v.stencil?wr:ss);let Ue={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new mi(u.textureWidth,u.textureHeight,{format:zn,type:li,depthTexture:new va(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new mi(m.framebufferWidth,m.framebufferHeight,{format:zn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(Y){for(let $=0;$<Y.removed.length;$++){let de=Y.removed[$],Re=T.indexOf(de);Re>=0&&(T[Re]=null,S[Re].disconnect(de))}for(let $=0;$<Y.added.length;$++){let de=Y.added[$],Re=T.indexOf(de);if(Re===-1){for(let Ue=0;Ue<S.length;Ue++)if(Ue>=T.length){T.push(de),Re=Ue;break}else if(T[Ue]===null){T[Ue]=de,Re=Ue;break}if(Re===-1)break}let Ne=S[Re];Ne&&Ne.connect(de)}}let G=new q,Z=new q;function ye(Y,$,de){G.setFromMatrixPosition($.matrixWorld),Z.setFromMatrixPosition(de.matrixWorld);let Re=G.distanceTo(Z),Ne=$.projectionMatrix.elements,Ue=de.projectionMatrix.elements,Je=Ne[14]/(Ne[10]-1),D=Ne[14]/(Ne[10]+1),ne=(Ne[9]+1)/Ne[5],pe=(Ne[9]-1)/Ne[5],j=(Ne[8]-1)/Ne[0],fe=(Ue[8]+1)/Ue[0],Pe=Je*j,me=Je*fe,ge=Re/(-j+fe),he=ge*-j;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(he),Y.translateZ(ge),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ne[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let xe=Je+ge,P=D+ge,A=Pe-he,B=me+(Re-he),O=ne*D/P*xe,Q=pe*D/P*xe;Y.projectionMatrix.makePerspective(A,B,O,Q,xe,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,de=Y.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(de=p.depthFar)),R.near=g.near=b.near=$,R.far=g.far=b.far=de,(k!==R.near||L!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),k=R.near,L=R.far),R.layers.mask=Y.layers.mask|6,b.layers.mask=R.layers.mask&3,g.layers.mask=R.layers.mask&5;let Re=Y.parent,Ne=R.cameras;J(R,Re);for(let Ue=0;Ue<Ne.length;Ue++)J(Ne[Ue],Re);Ne.length===2?ye(R,b,g):R.projectionMatrix.copy(b.projectionMatrix),ie(Y,R,Re)};function ie(Y,$,de){de===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=dr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(Y){return d[Y]};let oe=null;function z(Y,$){if(h=$.getViewerPose(c||a),x=$,h!==null){let de=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Re=!1;de.length!==R.cameras.length&&(R.cameras.length=0,Re=!0);for(let D=0;D<de.length;D++){let ne=de[D],pe=null;if(m!==null)pe=m.getViewport(ne);else{let fe=f.getViewSubImage(u,ne);pe=fe.viewport,D===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let j=M[D];j===void 0&&(j=new wn,j.layers.enable(D),j.viewport=new It,M[D]=j),j.matrix.fromArray(ne.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ne.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(pe.x,pe.y,pe.width,pe.height),D===0&&(R.matrix.copy(j.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Re===!0&&R.cameras.push(j)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){f=i.getBinding();let D=f.getDepthInformation(de[0]);D&&D.isValid&&D.texture&&p.init(D,s.renderState)}if(Ne&&Ne.includes("camera-access")&&w){e.state.unbindTexture(),f=i.getBinding();for(let D=0;D<de.length;D++){let ne=de[D].camera;if(ne){let pe=d[ne];pe||(pe=new ya,d[ne]=pe);let j=f.getCameraImage(ne);pe.sourceTexture=j}}}}for(let de=0;de<S.length;de++){let Re=T[de],Ne=S[de];Re!==null&&Ne!==void 0&&Ne.update(Re,$,c||a)}oe&&oe(Y,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),x=null}let ue=new Eu;ue.setAnimationLoop(z),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}},Os=new tn,av=new ht;function ov(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,fh(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,y)):d.isMeshMatcapMaterial?(r(p,d),x(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),w(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,v,_):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===xn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===xn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=e.get(d),_=v.envMap,y=v.envMapRotation;_&&(p.envMap.value=_,Os.copy(y),Os.x*=-1,Os.y*=-1,Os.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),p.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Os)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,v,_){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=_*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function w(p,d){let v=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lv(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(x(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",p));let S=_.program;i.updateUBOMapping(v,S);let T=e.render.frame;r[v.id]!==T&&(u(v),r[v.id]=T)}function h(v){let _=f();v.__bindingPointIndex=_;let y=n.createBuffer(),S=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let _=s[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,C=y.length;T<C;T++){let E=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,g=E.length;b<g;b++){let M=E[b];if(m(M,T,b,S)===!0){let R=M.__offset,k=Array.isArray(M.value)?M.value:[M.value],L=0;for(let F=0;F<k.length;F++){let H=k[F],V=w(H);typeof H=="number"||typeof H=="boolean"?(M.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,R+L,M.__data)):H.isMatrix3?(M.__data[0]=H.elements[0],M.__data[1]=H.elements[1],M.__data[2]=H.elements[2],M.__data[3]=0,M.__data[4]=H.elements[3],M.__data[5]=H.elements[4],M.__data[6]=H.elements[5],M.__data[7]=0,M.__data[8]=H.elements[6],M.__data[9]=H.elements[7],M.__data[10]=H.elements[8],M.__data[11]=0):(H.toArray(M.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,_,y,S){let T=v.value,C=_+"_"+y;if(S[C]===void 0)return typeof T=="number"||typeof T=="boolean"?S[C]=T:S[C]=T.clone(),!0;{let E=S[C];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return S[C]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function x(v){let _=v.uniforms,y=0,S=16;for(let C=0,E=_.length;C<E;C++){let b=Array.isArray(_[C])?_[C]:[_[C]];for(let g=0,M=b.length;g<M;g++){let R=b[g],k=Array.isArray(R.value)?R.value:[R.value];for(let L=0,F=k.length;L<F;L++){let H=k[L],V=w(H),G=y%S,Z=G%V.boundary,ye=G+Z;y+=Z,ye!==0&&S-ye<V.storage&&(y+=S-ye),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=V.storage}}}let T=y%S;return T>0&&(y+=S-T),v.__size=y,v.__cache={},this}function w(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Xl=class{constructor(e={}){let{canvas:t=jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=new Uint32Array(4),w=new Int32Array(4),p=null,d=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Nn;let T=0,C=0,E=null,b=-1,g=null,M=new It,R=new It,k=null,L=new Qe(0),F=0,H=t.width,V=t.height,G=1,Z=null,ye=null,J=new It(0,0,H,V),ie=new It(0,0,H,V),oe=!1,z=new yr,ue=!1,Y=!1,$=new ht,de=new q,Re=new It,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function Je(){return E===null?G:1}let D=i;function ne(I,K){return t.getContext(I,K)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),D===null){let K="webgl2";if(D=ne(K,I),D===null)throw ne(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let pe,j,fe,Pe,me,ge,he,xe,P,A,B,O,Q,U,se,le,Ae,Fe,_e,Se,Ze,Xe,ke,ce;function N(){pe=new E1(D),pe.init(),Xe=new iv(D,pe),j=new y1(D,pe,e,Xe),fe=new tv(D,pe),j.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),Pe=new R1(D),me=new Hx,ge=new nv(D,pe,fe,me,j,Xe,Pe),he=new b1(y),xe=new T1(y),P=new N0(D),ke=new x1(D,P),A=new A1(D,P,Pe,ke),B=new P1(D,A,P,Pe),_e=new I1(D,j,ge),le=new _1(me),O=new Vx(y,he,xe,pe,j,ke,le),Q=new ov(y,me),U=new Wx,se=new Kx(pe),Fe=new g1(y,he,xe,fe,B,m,l),Ae=new Qx(y,B,j),ce=new lv(D,Pe,j,fe),Se=new v1(D,pe,Pe),Ze=new C1(D,pe,Pe),Pe.programs=O.programs,y.capabilities=j,y.extensions=pe,y.properties=me,y.renderLists=U,y.shadowMap=Ae,y.state=fe,y.info=Pe}N();let Me=new Ch(y,D);this.xr=Me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=pe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=pe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(I){I!==void 0&&(G=I,this.setSize(H,V,!1))},this.getSize=function(I){return I.set(H,V)},this.setSize=function(I,K,re=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,V=K,t.width=Math.floor(I*G),t.height=Math.floor(K*G),re===!0&&(t.style.width=I+"px",t.style.height=K+"px"),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(H*G,V*G).floor()},this.setDrawingBufferSize=function(I,K,re){H=I,V=K,G=re,t.width=Math.floor(I*re),t.height=Math.floor(K*re),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(M)},this.getViewport=function(I){return I.copy(J)},this.setViewport=function(I,K,re,te){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,K,re,te),fe.viewport(M.copy(J).multiplyScalar(G).round())},this.getScissor=function(I){return I.copy(ie)},this.setScissor=function(I,K,re,te){I.isVector4?ie.set(I.x,I.y,I.z,I.w):ie.set(I,K,re,te),fe.scissor(R.copy(ie).multiplyScalar(G).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(I){fe.setScissorTest(oe=I)},this.setOpaqueSort=function(I){Z=I},this.setTransparentSort=function(I){ye=I},this.getClearColor=function(I){return I.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,re=!0){let te=0;if(I){let X=!1;if(E!==null){let Ie=E.texture.format;X=Ie===hl||Ie===cl||Ie===ll}if(X){let Ie=E.texture.type,We=Ie===li||Ie===ss||Ie===br||Ie===wr||Ie===rl||Ie===al,Ke=Fe.getClearColor(),Ye=Fe.getClearAlpha(),tt=Ke.r,at=Ke.g,W=Ke.b;We?(x[0]=tt,x[1]=at,x[2]=W,x[3]=Ye,D.clearBufferuiv(D.COLOR,0,x)):(w[0]=tt,w[1]=at,w[2]=W,w[3]=Ye,D.clearBufferiv(D.COLOR,0,w))}else te|=D.COLOR_BUFFER_BIT}K&&(te|=D.DEPTH_BUFFER_BIT),re&&(te|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Fe.dispose(),U.dispose(),se.dispose(),me.dispose(),he.dispose(),xe.dispose(),B.dispose(),ke.dispose(),ce.dispose(),O.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Zt),Me.removeEventListener("sessionend",yn),_n.stop()};function Le(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let I=Pe.autoReset,K=Ae.enabled,re=Ae.autoUpdate,te=Ae.needsUpdate,X=Ae.type;N(),Pe.autoReset=I,Ae.enabled=K,Ae.autoUpdate=re,Ae.needsUpdate=te,Ae.type=X}function ve(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ee(I){let K=I.target;K.removeEventListener("dispose",ee),Ve(K)}function Ve(I){$e(I),me.remove(I)}function $e(I){let K=me.get(I).programs;K!==void 0&&(K.forEach(function(re){O.releaseProgram(re)}),I.isShaderMaterial&&O.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,re,te,X,Ie){K===null&&(K=Ne);let We=X.isMesh&&X.matrixWorld.determinant()<0,Ke=st(I,K,re,te,X);fe.setMaterial(te,We);let Ye=re.index,tt=1;if(te.wireframe===!0){if(Ye=A.getWireframeAttribute(re),Ye===void 0)return;tt=2}let at=re.drawRange,W=re.attributes.position,we=at.start*tt,je=(at.start+at.count)*tt;Ie!==null&&(we=Math.max(we,Ie.start*tt),je=Math.min(je,(Ie.start+Ie.count)*tt)),Ye!==null?(we=Math.max(we,0),je=Math.min(je,Ye.count)):W!=null&&(we=Math.max(we,0),je=Math.min(je,W.count));let ot=je-we;if(ot<0||ot===1/0)return;ke.setup(X,te,Ke,re,Ye);let mt,Mt=Se;if(Ye!==null&&(mt=P.get(Ye),Mt=Ze,Mt.setIndex(mt)),X.isMesh)te.wireframe===!0?(fe.setLineWidth(te.wireframeLinewidth*Je()),Mt.setMode(D.LINES)):Mt.setMode(D.TRIANGLES);else if(X.isLine){let rt=te.linewidth;rt===void 0&&(rt=1),fe.setLineWidth(rt*Je()),X.isLineSegments?Mt.setMode(D.LINES):X.isLineLoop?Mt.setMode(D.LINE_LOOP):Mt.setMode(D.LINE_STRIP)}else X.isPoints?Mt.setMode(D.POINTS):X.isSprite&&Mt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let rt=X._multiDrawStarts,Ft=X._multiDrawCounts,bt=X._multiDrawCount,Pn=Ye?P.get(Ye).bytesPerElement:1,Xs=me.get(te).currentProgram.getUniforms();for(let kn=0;kn<bt;kn++)Xs.setValue(D,"_gl_DrawID",kn),Mt.render(rt[kn]/Pn,Ft[kn])}else if(X.isInstancedMesh)Mt.renderInstances(we,ot,X.count);else if(re.isInstancedBufferGeometry){let rt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ft=Math.min(re.instanceCount,rt);Mt.renderInstances(we,ot,Ft)}else Mt.render(we,ot)};function yt(I,K,re){I.transparent===!0&&I.side===En&&I.forceSinglePass===!1?(I.side=xn,I.needsUpdate=!0,Be(I,K,re),I.side=Pi,I.needsUpdate=!0,Be(I,K,re),I.side=En):Be(I,K,re)}this.compile=function(I,K,re=null){re===null&&(re=I),d=se.get(re),d.init(K),_.push(d),re.traverseVisible(function(X){X.isLight&&X.layers.test(K.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),I!==re&&I.traverseVisible(function(X){X.isLight&&X.layers.test(K.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let te=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ie=X.material;if(Ie)if(Array.isArray(Ie))for(let We=0;We<Ie.length;We++){let Ke=Ie[We];yt(Ke,re,X),te.add(Ke)}else yt(Ie,re,X),te.add(Ie)}),d=_.pop(),te},this.compileAsync=function(I,K,re=null){let te=this.compile(I,K,re);return new Promise(X=>{function Ie(){if(te.forEach(function(We){me.get(We).currentProgram.isReady()&&te.delete(We)}),te.size===0){X(I);return}setTimeout(Ie,10)}pe.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let ut=null;function jt(I){ut&&ut(I)}function Zt(){_n.stop()}function yn(){_n.start()}let _n=new Eu;_n.setAnimationLoop(jt),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(I){ut=I,Me.setAnimationLoop(I),I===null?_n.stop():_n.start()},Me.addEventListener("sessionstart",Zt),Me.addEventListener("sessionend",yn),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(K),K=Me.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,K,E),d=se.get(I,_.length),d.init(K),_.push(d),$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z.setFromProjectionMatrix($,ri,K.reversedDepth),Y=this.localClippingEnabled,ue=le.init(this.clippingPlanes,Y),p=U.get(I,v.length),p.init(),v.push(p),Me.enabled===!0&&Me.isPresenting===!0){let Ie=y.xr.getDepthSensingMesh();Ie!==null&&Hi(Ie,K,-1/0,y.sortObjects)}Hi(I,K,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(Z,ye),Ue=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Ue&&Fe.addToRenderList(p,I),this.info.render.frame++,ue===!0&&le.beginShadows();let re=d.state.shadowsArray;Ae.render(re,I,K),ue===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=p.opaque,X=p.transmissive;if(d.setupLights(),K.isArrayCamera){let Ie=K.cameras;if(X.length>0)for(let We=0,Ke=Ie.length;We<Ke;We++){let Ye=Ie[We];be(te,X,I,Ye)}Ue&&Fe.render(I);for(let We=0,Ke=Ie.length;We<Ke;We++){let Ye=Ie[We];Ut(p,I,Ye,Ye.viewport)}}else X.length>0&&be(te,X,I,K),Ue&&Fe.render(I),Ut(p,I,K);E!==null&&C===0&&(ge.updateMultisampleRenderTarget(E),ge.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(y,I,K),ke.resetDefaultState(),b=-1,g=null,_.pop(),_.length>0?(d=_[_.length-1],ue===!0&&le.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Hi(I,K,re,te){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)re=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||z.intersectsSprite(I)){te&&Re.setFromMatrixPosition(I.matrixWorld).applyMatrix4($);let We=B.update(I),Ke=I.material;Ke.visible&&p.push(I,We,Ke,re,Re.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||z.intersectsObject(I))){let We=B.update(I),Ke=I.material;if(te&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Re.copy(I.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Re.copy(We.boundingSphere.center)),Re.applyMatrix4(I.matrixWorld).applyMatrix4($)),Array.isArray(Ke)){let Ye=We.groups;for(let tt=0,at=Ye.length;tt<at;tt++){let W=Ye[tt],we=Ke[W.materialIndex];we&&we.visible&&p.push(I,We,we,re,Re.z,W)}}else Ke.visible&&p.push(I,We,Ke,re,Re.z,null)}}let Ie=I.children;for(let We=0,Ke=Ie.length;We<Ke;We++)Hi(Ie[We],K,re,te)}function Ut(I,K,re,te){let X=I.opaque,Ie=I.transmissive,We=I.transparent;d.setupLightsView(re),ue===!0&&le.setGlobalState(y.clippingPlanes,re),te&&fe.viewport(M.copy(te)),X.length>0&&Te(X,K,re),Ie.length>0&&Te(Ie,K,re),We.length>0&&Te(We,K,re),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function be(I,K,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[te.id]===void 0&&(d.state.transmissionRenderTarget[te.id]=new mi(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Mr:li,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let Ie=d.state.transmissionRenderTarget[te.id],We=te.viewport||M;Ie.setSize(We.z*y.transmissionResolutionScale,We.w*y.transmissionResolutionScale);let Ke=y.getRenderTarget(),Ye=y.getActiveCubeFace(),tt=y.getActiveMipmapLevel();y.setRenderTarget(Ie),y.getClearColor(L),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Ue&&Fe.render(re);let at=y.toneMapping;y.toneMapping=Ui;let W=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),d.setupLightsView(te),ue===!0&&le.setGlobalState(y.clippingPlanes,te),Te(I,re,te),ge.updateMultisampleRenderTarget(Ie),ge.updateRenderTargetMipmap(Ie),pe.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let je=0,ot=K.length;je<ot;je++){let mt=K[je],Mt=mt.object,rt=mt.geometry,Ft=mt.material,bt=mt.group;if(Ft.side===En&&Mt.layers.test(te.layers)){let Pn=Ft.side;Ft.side=xn,Ft.needsUpdate=!0,He(Mt,re,te,rt,Ft,bt),Ft.side=Pn,Ft.needsUpdate=!0,we=!0}}we===!0&&(ge.updateMultisampleRenderTarget(Ie),ge.updateRenderTargetMipmap(Ie))}y.setRenderTarget(Ke,Ye,tt),y.setClearColor(L,F),W!==void 0&&(te.viewport=W),y.toneMapping=at}function Te(I,K,re){let te=K.isScene===!0?K.overrideMaterial:null;for(let X=0,Ie=I.length;X<Ie;X++){let We=I[X],Ke=We.object,Ye=We.geometry,tt=We.group,at=We.material;at.allowOverride===!0&&te!==null&&(at=te),Ke.layers.test(re.layers)&&He(Ke,K,re,Ye,at,tt)}}function He(I,K,re,te,X,Ie){I.onBeforeRender(y,K,re,te,X,Ie),I.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(y,K,re,te,I,Ie),X.transparent===!0&&X.side===En&&X.forceSinglePass===!1?(X.side=xn,X.needsUpdate=!0,y.renderBufferDirect(re,K,te,X,I,Ie),X.side=Pi,X.needsUpdate=!0,y.renderBufferDirect(re,K,te,X,I,Ie),X.side=En):y.renderBufferDirect(re,K,te,X,I,Ie),I.onAfterRender(y,K,re,te,X,Ie)}function Be(I,K,re){K.isScene!==!0&&(K=Ne);let te=me.get(I),X=d.state.lights,Ie=d.state.shadowsArray,We=X.state.version,Ke=O.getParameters(I,X.state,Ie,K,re),Ye=O.getProgramCacheKey(Ke),tt=te.programs;te.environment=I.isMeshStandardMaterial?K.environment:null,te.fog=K.fog,te.envMap=(I.isMeshStandardMaterial?xe:he).get(I.envMap||te.environment),te.envMapRotation=te.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,tt===void 0&&(I.addEventListener("dispose",ee),tt=new Map,te.programs=tt);let at=tt.get(Ye);if(at!==void 0){if(te.currentProgram===at&&te.lightsStateVersion===We)return lt(I,Ke),at}else Ke.uniforms=O.getUniforms(I),I.onBeforeCompile(Ke,y),at=O.acquireProgram(Ke,Ye),tt.set(Ye,at),te.uniforms=Ke.uniforms;let W=te.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(W.clippingPlanes=le.uniform),lt(I,Ke),te.needsLights=xt(I),te.lightsStateVersion=We,te.needsLights&&(W.ambientLightColor.value=X.state.ambient,W.lightProbe.value=X.state.probe,W.directionalLights.value=X.state.directional,W.directionalLightShadows.value=X.state.directionalShadow,W.spotLights.value=X.state.spot,W.spotLightShadows.value=X.state.spotShadow,W.rectAreaLights.value=X.state.rectArea,W.ltc_1.value=X.state.rectAreaLTC1,W.ltc_2.value=X.state.rectAreaLTC2,W.pointLights.value=X.state.point,W.pointLightShadows.value=X.state.pointShadow,W.hemisphereLights.value=X.state.hemi,W.directionalShadowMap.value=X.state.directionalShadowMap,W.directionalShadowMatrix.value=X.state.directionalShadowMatrix,W.spotShadowMap.value=X.state.spotShadowMap,W.spotLightMatrix.value=X.state.spotLightMatrix,W.spotLightMap.value=X.state.spotLightMap,W.pointShadowMap.value=X.state.pointShadowMap,W.pointShadowMatrix.value=X.state.pointShadowMatrix),te.currentProgram=at,te.uniformsList=null,at}function it(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Ar.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function lt(I,K){let re=me.get(I);re.outputColorSpace=K.outputColorSpace,re.batching=K.batching,re.batchingColor=K.batchingColor,re.instancing=K.instancing,re.instancingColor=K.instancingColor,re.instancingMorph=K.instancingMorph,re.skinning=K.skinning,re.morphTargets=K.morphTargets,re.morphNormals=K.morphNormals,re.morphColors=K.morphColors,re.morphTargetsCount=K.morphTargetsCount,re.numClippingPlanes=K.numClippingPlanes,re.numIntersection=K.numClipIntersection,re.vertexAlphas=K.vertexAlphas,re.vertexTangents=K.vertexTangents,re.toneMapping=K.toneMapping}function st(I,K,re,te,X){K.isScene!==!0&&(K=Ne),ge.resetTextureUnits();let Ie=K.fog,We=te.isMeshStandardMaterial?K.environment:null,Ke=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:As,Ye=(te.isMeshStandardMaterial?xe:he).get(te.envMap||We),tt=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,at=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),W=!!re.morphAttributes.position,we=!!re.morphAttributes.normal,je=!!re.morphAttributes.color,ot=Ui;te.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ot=y.toneMapping);let mt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Mt=mt!==void 0?mt.length:0,rt=me.get(te),Ft=d.state.lights;if(ue===!0&&(Y===!0||I!==g)){let fn=I===g&&te.id===b;le.setState(te,I,fn)}let bt=!1;te.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==Ft.state.version||rt.outputColorSpace!==Ke||X.isBatchedMesh&&rt.batching===!1||!X.isBatchedMesh&&rt.batching===!0||X.isBatchedMesh&&rt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&rt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&rt.instancing===!1||!X.isInstancedMesh&&rt.instancing===!0||X.isSkinnedMesh&&rt.skinning===!1||!X.isSkinnedMesh&&rt.skinning===!0||X.isInstancedMesh&&rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&rt.instancingMorph===!1&&X.morphTexture!==null||rt.envMap!==Ye||te.fog===!0&&rt.fog!==Ie||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==le.numPlanes||rt.numIntersection!==le.numIntersection)||rt.vertexAlphas!==tt||rt.vertexTangents!==at||rt.morphTargets!==W||rt.morphNormals!==we||rt.morphColors!==je||rt.toneMapping!==ot||rt.morphTargetsCount!==Mt)&&(bt=!0):(bt=!0,rt.__version=te.version);let Pn=rt.currentProgram;bt===!0&&(Pn=Be(te,K,X));let Xs=!1,kn=!1,Fr=!1,Ot=Pn.getUniforms(),Wn=rt.uniforms;if(fe.useProgram(Pn.program)&&(Xs=!0,kn=!0,Fr=!0),te.id!==b&&(b=te.id,kn=!0),Xs||g!==I){fe.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ot.setValue(D,"projectionMatrix",I.projectionMatrix),Ot.setValue(D,"viewMatrix",I.matrixWorldInverse);let bn=Ot.map.cameraPosition;bn!==void 0&&bn.setValue(D,de.setFromMatrixPosition(I.matrixWorld)),j.logarithmicDepthBuffer&&Ot.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ot.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),g!==I&&(g=I,kn=!0,Fr=!0)}if(X.isSkinnedMesh){Ot.setOptional(D,X,"bindMatrix"),Ot.setOptional(D,X,"bindMatrixInverse");let fn=X.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ot.setValue(D,"boneTexture",fn.boneTexture,ge))}X.isBatchedMesh&&(Ot.setOptional(D,X,"batchingTexture"),Ot.setValue(D,"batchingTexture",X._matricesTexture,ge),Ot.setOptional(D,X,"batchingIdTexture"),Ot.setValue(D,"batchingIdTexture",X._indirectTexture,ge),Ot.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Ot.setValue(D,"batchingColorTexture",X._colorsTexture,ge));let Xn=re.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&_e.update(X,re,Pn),(kn||rt.receiveShadow!==X.receiveShadow)&&(rt.receiveShadow=X.receiveShadow,Ot.setValue(D,"receiveShadow",X.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Wn.envMap.value=Ye,Wn.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&K.environment!==null&&(Wn.envMapIntensity.value=K.environmentIntensity),kn&&(Ot.setValue(D,"toneMappingExposure",y.toneMappingExposure),rt.needsLights&&Lt(Wn,Fr),Ie&&te.fog===!0&&Q.refreshFogUniforms(Wn,Ie),Q.refreshMaterialUniforms(Wn,te,G,V,d.state.transmissionRenderTarget[I.id]),Ar.upload(D,it(rt),Wn,ge)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ar.upload(D,it(rt),Wn,ge),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ot.setValue(D,"center",X.center),Ot.setValue(D,"modelViewMatrix",X.modelViewMatrix),Ot.setValue(D,"normalMatrix",X.normalMatrix),Ot.setValue(D,"modelMatrix",X.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let fn=te.uniformsGroups;for(let bn=0,ac=fn.length;bn<ac;bn++){let gs=fn[bn];ce.update(gs,Pn),ce.bind(gs,Pn)}}return Pn}function Lt(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function xt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,K,re){let te=me.get(I);te.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),me.get(I.texture).__webglTexture=K,me.get(I.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let re=me.get(I);re.__webglFramebuffer=K,re.__useDefaultFramebuffer=K===void 0};let zt=D.createFramebuffer();this.setRenderTarget=function(I,K=0,re=0){E=I,T=K,C=re;let te=!0,X=null,Ie=!1,We=!1;if(I){let Ye=me.get(I);if(Ye.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(D.FRAMEBUFFER,null),te=!1;else if(Ye.__webglFramebuffer===void 0)ge.setupRenderTarget(I);else if(Ye.__hasExternalTextures)ge.rebindTextures(I,me.get(I.texture).__webglTexture,me.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let W=I.depthTexture;if(Ye.__boundDepthTexture!==W){if(W!==null&&me.has(W)&&(I.width!==W.image.width||I.height!==W.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(I)}}let tt=I.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(We=!0);let at=me.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(at[K])?X=at[K][re]:X=at[K],Ie=!0):I.samples>0&&ge.useMultisampledRTT(I)===!1?X=me.get(I).__webglMultisampledFramebuffer:Array.isArray(at)?X=at[re]:X=at,M.copy(I.viewport),R.copy(I.scissor),k=I.scissorTest}else M.copy(J).multiplyScalar(G).floor(),R.copy(ie).multiplyScalar(G).floor(),k=oe;if(re!==0&&(X=zt),fe.bindFramebuffer(D.FRAMEBUFFER,X)&&te&&fe.drawBuffers(I,X),fe.viewport(M),fe.scissor(R),fe.setScissorTest(k),Ie){let Ye=me.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ye.__webglTexture,re)}else if(We){let Ye=K;for(let tt=0;tt<I.textures.length;tt++){let at=me.get(I.textures[tt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+tt,at.__webglTexture,re,Ye)}}else if(I!==null&&re!==0){let Ye=me.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,re)}b=-1},this.readRenderTargetPixels=function(I,K,re,te,X,Ie,We,Ke=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&We!==void 0&&(Ye=Ye[We]),Ye){fe.bindFramebuffer(D.FRAMEBUFFER,Ye);try{let tt=I.textures[Ke],at=tt.format,W=tt.type;if(!j.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(W)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-te&&re>=0&&re<=I.height-X&&(I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ke),D.readPixels(K,re,te,X,Xe.convert(at),Xe.convert(W),Ie))}finally{let tt=E!==null?me.get(E).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(I,K,re,te,X,Ie,We,Ke=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&We!==void 0&&(Ye=Ye[We]),Ye)if(K>=0&&K<=I.width-te&&re>=0&&re<=I.height-X){fe.bindFramebuffer(D.FRAMEBUFFER,Ye);let tt=I.textures[Ke],at=tt.format,W=tt.type;if(!j.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(W))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.bufferData(D.PIXEL_PACK_BUFFER,Ie.byteLength,D.STREAM_READ),I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ke),D.readPixels(K,re,te,X,Xe.convert(at),Xe.convert(W),0);let je=E!==null?me.get(E).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,je);let ot=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Qd(D,ot,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ie),D.deleteBuffer(we),D.deleteSync(ot),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,re=0){let te=Math.pow(2,-re),X=Math.floor(I.image.width*te),Ie=Math.floor(I.image.height*te),We=K!==null?K.x:0,Ke=K!==null?K.y:0;ge.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,re,0,0,We,Ke,X,Ie),fe.unbindTexture()};let an=D.createFramebuffer(),ms=D.createFramebuffer();this.copyTextureToTexture=function(I,K,re=null,te=null,X=0,Ie=null){Ie===null&&(X!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=X,X=0):Ie=0);let We,Ke,Ye,tt,at,W,we,je,ot,mt=I.isCompressedTexture?I.mipmaps[Ie]:I.image;if(re!==null)We=re.max.x-re.min.x,Ke=re.max.y-re.min.y,Ye=re.isBox3?re.max.z-re.min.z:1,tt=re.min.x,at=re.min.y,W=re.isBox3?re.min.z:0;else{let Xn=Math.pow(2,-X);We=Math.floor(mt.width*Xn),Ke=Math.floor(mt.height*Xn),I.isDataArrayTexture?Ye=mt.depth:I.isData3DTexture?Ye=Math.floor(mt.depth*Xn):Ye=1,tt=0,at=0,W=0}te!==null?(we=te.x,je=te.y,ot=te.z):(we=0,je=0,ot=0);let Mt=Xe.convert(K.format),rt=Xe.convert(K.type),Ft;K.isData3DTexture?(ge.setTexture3D(K,0),Ft=D.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ge.setTexture2DArray(K,0),Ft=D.TEXTURE_2D_ARRAY):(ge.setTexture2D(K,0),Ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,K.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,K.unpackAlignment);let bt=D.getParameter(D.UNPACK_ROW_LENGTH),Pn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Xs=D.getParameter(D.UNPACK_SKIP_PIXELS),kn=D.getParameter(D.UNPACK_SKIP_ROWS),Fr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,tt),D.pixelStorei(D.UNPACK_SKIP_ROWS,at),D.pixelStorei(D.UNPACK_SKIP_IMAGES,W);let Ot=I.isDataArrayTexture||I.isData3DTexture,Wn=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let Xn=me.get(I),fn=me.get(K),bn=me.get(Xn.__renderTarget),ac=me.get(fn.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,bn.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,ac.__webglFramebuffer);for(let gs=0;gs<Ye;gs++)Ot&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(I).__webglTexture,X,W+gs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(K).__webglTexture,Ie,ot+gs)),D.blitFramebuffer(tt,at,We,Ke,we,je,We,Ke,D.DEPTH_BUFFER_BIT,D.NEAREST);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||me.has(I)){let Xn=me.get(I),fn=me.get(K);fe.bindFramebuffer(D.READ_FRAMEBUFFER,an),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,ms);for(let bn=0;bn<Ye;bn++)Ot?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xn.__webglTexture,X,W+bn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xn.__webglTexture,X),Wn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,Ie,ot+bn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,Ie),X!==0?D.blitFramebuffer(tt,at,We,Ke,we,je,We,Ke,D.COLOR_BUFFER_BIT,D.NEAREST):Wn?D.copyTexSubImage3D(Ft,Ie,we,je,ot+bn,tt,at,We,Ke):D.copyTexSubImage2D(Ft,Ie,we,je,tt,at,We,Ke);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Wn?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(Ft,Ie,we,je,ot,We,Ke,Ye,Mt,rt,mt.data):K.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,Ie,we,je,ot,We,Ke,Ye,Mt,mt.data):D.texSubImage3D(Ft,Ie,we,je,ot,We,Ke,Ye,Mt,rt,mt):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ie,we,je,We,Ke,Mt,rt,mt.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ie,we,je,mt.width,mt.height,Mt,mt.data):D.texSubImage2D(D.TEXTURE_2D,Ie,we,je,We,Ke,Mt,rt,mt);D.pixelStorei(D.UNPACK_ROW_LENGTH,bt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xs),D.pixelStorei(D.UNPACK_SKIP_ROWS,kn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fr),Ie===0&&K.generateMipmaps&&D.generateMipmap(Ft),fe.unbindTexture()},this.initRenderTarget=function(I){me.get(I).__webglFramebuffer===void 0&&ge.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ge.setTextureCube(I,0):I.isData3DTexture?ge.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ge.setTexture2DArray(I,0):ge.setTexture2D(I,0),fe.unbindTexture()},this.resetState=function(){T=0,C=0,E=null,fe.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var{sin:wt,cos:$t,PI:Oi}=Math,cv=2*Oi,Mi=n=>Math.min(1,Math.max(0,n)),Pu=n=>n*n*(3-2*n),Ua=[-1,1],Ih=3284775,hv=[10735149,16024612,9754816,16748988,16762218,5294904,12814829,16752200,10797311,16766541],ku=new Set(["sapling","oak","pine","goldtree","apple","dreamtree","palm","maple","willow","sakura"]),fv=new Set(["daisy","flower","rose","lavender","garden"]),dv=["night","sunset"],uv=[1,1.13,1.18,.87,1.04,.91,1.24,.95,1.08,1.29];function pv(){let n=new Uint8Array(4096).fill(255);for(let t=0;t<1024;t++){let i=Math.hypot(t%32-15.5,(t>>5)-15.5)/15.5;n[4*t+3]=Math.round(255*Math.max(0,1-i*i)**3)}let e=new oi(n,32,32);return e.magFilter=e.minFilter=en,e.needsUpdate=!0,e}function Lu(n,e,t,i,s){let r=t.scale*4.61,a=e.filter(c=>c.site===n.site&&dt[c.kind].shape!=="path"&&(c.x-n.x)**2+(c.z-n.z)**2<42),o=dt[n.kind].r+(i?.42:.54),l=i?0:1.86;for(let c of s)a.push({x:c.x-t.x,z:c.z-t.z,clearance:c.r});for(let c=0;c<16;c++){let h=.72+c*2.4,f=wt(h),u=$t(h),m=n.x+f*o,x=n.z+u*o,w=f*l,p=u*l;if(Math.hypot(m,x)>r||Math.hypot(m+w,x+p)>r)continue;if(!a.some(v=>{if(dt[v.kind]?.shape==="brook"){let S=-v.turn*Oi/4,T=m+w-v.x,C=x+p-v.z;if(T*wt(S)+C*$t(S)>0&&Math.abs(T*$t(S)-C*wt(S))<1.04)return!0}let _=l?Mi(((v.x-m)*f+(v.z-x)*u)/l):0,y=v.clearance??dt[v.kind].r;return(m+w*_-v.x)**2+(x+p*_-v.z)**2<(y+.38)**2}))return{x:m+t.x,z:x+t.z,vx:w,vz:p,a:h,resting:i}}}function mv(n,e,t,i){for(let s of[-.16,.87,-1.08,1.31,-1.37]){let r=n+wt(s)*1.62*t,a=e+$t(s)*1.62*t;if(!i.some(o=>(o.x-r)**2+(o.z-a)**2<(o.r+.55)**2))return s}return .87}function Du(n){let e=new Tt;e.name="wildlife",n.add(e);function t(ne,pe,j){let fe=new Li(ne,pe,j);return fe.frustumCulled=!1,fe.instanceMatrix.setUsage(zl),fe.setColorAt(0,new Qe),fe.instanceColor.setUsage(zl),fe.count=0,e.add(fe),fe}let i=pv(),s=new nn,r=t(new Tn(1,8,6),s,224),a=new vi(1,1),o=t(a,new On({map:i,transparent:!0,blending:Ni,depthWrite:!1}),64),l=t(a,new On({map:i,transparent:!0,opacity:.43,depthWrite:!1}),36),c=t(new Rs(.91,1,22),new On({transparent:!0,blending:Ni,depthWrite:!1,opacity:.8}),10),h=new Vt,f=new Vt,u=new ht,m=new Qe,x=new q,w=new q,p=new mn().setFromAxisAngle(new q(1,0,0),-Oi/2),d,v,_,y=[],S=[],T=[],C=[],E=[],b=null,g=0,M=!1;function R(ne,pe=1,j=1.4){return w.set(ne.x,pe,ne.z).project(d),Math.abs(w.x)<1+2*j/(d.right-d.left)&&Math.abs(w.y)<1+2*j/(d.top-d.bottom)}function k(ne,pe,j,fe=1){ne.count>=ne.instanceMatrix.count||(ne.setMatrixAt(ne.count,pe),ne.setColorAt(ne.count++,m.setHex(j).multiplyScalar(fe)))}function L(ne,pe,j,fe=0,Pe=1,me=0,ge=0){h.position.set(ne,pe,j),h.scale.setScalar(Pe),h.rotation.set(me,fe,ge,"YXZ"),h.updateMatrix()}function F(ne,pe,j,fe,Pe,me=Pe,ge=Pe,he=0,xe=0,P=0,A=1){f.position.set(pe,j,fe),f.rotation.set(he,P,xe,"YXZ"),f.scale.set(Pe,me,ge),f.updateMatrix(),k(r,u.multiplyMatrices(h.matrix,f.matrix),ne,A)}function H(ne,pe,j,fe,Pe,me,ge,he=1,xe=!1){u.compose(x.set(pe,j,fe),xe?d.quaternion:p,f.scale.set(Pe,me,1)),k(ne,u,ge,he)}function V(ne,pe,j,fe,Pe,me){x.set(ne,pe,j).applyMatrix4(h.matrix),H(o,x.x,x.y,x.z,fe,fe,Pe,me,!0)}function G(ne){let pe=(g+1.03)%12,j=pe>=6,fe=pe%6,Pe=ne.resting||M?0:Mi(fe/2.1),me=j?1-Pe:Pe,ge=Pe*3%1,he=4*ge*(1-ge),xe=ne.resting||M?.5:ne.a+(j?Oi:0)+Oi*Pu(Mi((fe-4.94)/1.06)),P=ne.x+ne.vx*me,A=ne.z+ne.vz*me,B=v||g%5.5<.095,O=wt(g*2.4),Q=v?-.13:he*.095,U=16775660;H(l,P,.034,A,.94-.24*he,.69,4269593),L(P,.027+he*.34,A,xe,1.09),F(U,0,.223+.008*O,-.07,.222,.194+.009*O,.297+.048*he),F(16776954,0,.269,-.34-he*.04,.098),F(16776695,0,.383+Q,.135,.234,.213,.215);for(let se of Ua){let le=v?-.99:-.19-.26*he+.056*wt(g*2.1+se),Ae=.109+.19*wt(le),Fe=.463+Q+.195*$t(le);F(U,se*.116,Fe,Ae,.083,.23,.057,le,-se*.34),F(16757157,se*.116,Fe-.014*wt(le),Ae+.034,.052,.171,.035,le,-se*.34),F(15786193,se*.156,.149,-.17-.085*he,.099,.129,.171),F(U,se*.104,.17+.056*he,.125+.03*he,.068,.137,.074,-.54),F(U,se*.099,.071+.072*he,.182+.082*he,.074,.071,.119,-.38*he),F(Ih,se*.111,.411+Q,.324,.035,B?.01:.041,.023,0,-.18*se),B||F(16777215,se*.111-.006,.427+Q,.344,.012),F(16756382,se*.151,.36+Q,.303,.041,.017,.02),F(U,se*.036,.351+Q,.34,.049,.041,.031)}F(14841713,0,.38+Q,.358,.033,.022,.023)}function Z(ne,pe){let j=ne.yaw,fe=$t(j),Pe=-wt(j),me=ne.k,ge=pe?.27:-.27,he=v||M?0:Mi(((g+pe*8.4)%17-8.8)/5.4),xe=cv*Pu(he),P=wt(Oi*he)**2,A=ne.x+me*(ge*fe-1.62*Pe+wt(xe)*1.94-1.1*P),B=ne.z+me*(ge*Pe+1.62*fe+(1-$t(xe))*.8),O=ne.y+.085*me+P*(2.66+.23*wt(g*4.2)),Q=j+(pe?-.72:.72)+wt(g*.97+pe)*.14,U=wt(g*19)*1.16,se=Mi(P*6);L(A,O,B,Q+xe+se*.64,me*(pe?.85:.93),v?.19:0,-.22*wt(xe)*P);let le=pe?16748839:4040941,Ae=pe?13197085:2255802,Fe=v||(g+pe*1.1)%4.1<.12;F(le,0,.151,0,.191,.156,.226),F(16773847,0,.11,.058,.168,.122,.194),F(le,0,.283,.116,.175,.169,.175),F(16757274,0,.231,.277,.063,.041,.096,.1);for(let _e of Ua){F(15964711,.073*_e,.015,.06,.028,.026,.062),F(Ih,.096*_e,.294,.255,.029,Fe?.009:.032,.022,0,-_e*.2),Fe||F(16777215,.096*_e-.004,.306,.275,.009),F(Ae,_e*.052,.158,-.227,.058,.041,.147,.25);let Se=.082+se*.092;F(Ae,_e*(.141+Se*$t(U)*se),.182+Se*wt(U)*se,-.03,.063+se*.16,.086-se*.05,.157,0,_e*U*se)}}function ye(ne){let pe=ne.k;L(ne.x,ne.y,ne.z,ne.yaw,pe),F(8406825,0,-.041,1.61,.659,.063,.073,0,.033),F(8929306,0,-.168,.81,.095,.078,.871,-.16);for(let j of Ua)F(9287451,.63*j,.039,1.59,.106,.037,.048,0,.52*j);Z(ne,0),Z(ne,1)}function J(ne){let pe=hv[ne.theme];for(let j=0;j<3;j++){let fe=(g*.153+ne.seed+j*.31)%1,Pe=wt(g*2.1+j),me=.093*Mi((1-fe)*5)*Mi(fe*8);me<.01||(L(ne.x+ne.k*(.72*(j-1)+1.21*fe+.26*Pe),ne.y*(1.64-1.58*fe),ne.z+ne.k*(1.4+.28*$t(g*1.26+j)),g*1.6+j,1,Pe+.2,Pe),F(pe,0,0,0,me*.62,me*.18,me))}}function ie(ne,pe){let j=g*1.19+pe*2.78+ne.seed,fe=ne.x+.48*wt(j),Pe=.98+.13*wt(2.3*j)+.14*$t(1.41*j),me=ne.z+.32*$t(j*1.66);if(L(fe,Pe,me,j+.48,1,0,.34*$t(g*3)),v){let he=.77+.22*$t(g*1.8+ne.seed);F(16772952,0,0,0,.048,.049,.053,0,0,0,3.5),V(0,0,0,.53,16767522,.65*he),V(0,0,0,.16,16775574,1.4);return}let ge=.68+.59*wt(g*15+ne.seed);F(6698521,0,0,0,.023,.023,.121);for(let he of Ua){let xe=he*$t(ge),P=wt(ge);F(16751889,xe*.117,P*.117,.051,.136,.02,.094,0,he*ge),F(16772667,xe*.116,P*.116+.012,.05,.112,.021,.074,0,he*ge),F(16757032,xe*.088,P*.088,-.068,.082,.022,.066,0,he*ge)}}function oe(ne,pe){let j=g*.73+pe*Oi+ne.seed,fe=.48*wt(j),Pe=.335*$t(j),me=ne.x+ne.k*fe,ge=ne.z+ne.k*Pe,he=(g+pe*4.53+ne.seed)%11,xe=M?0:Mi((he-6)/.78),P=4*xe*(1-xe),A=ne.y+.014+P*.335,B=P*(2*xe-1)*1.36;L(me,A,ge,Math.atan2(.48*$t(j),-.335*wt(j)),ne.k*(pe?.89:1),B);let O=pe?16756250:16738595;F(O,0,0,0,.083,.069,.162),F(16775391,0,.012,.055,.084,.064,.034),F(O,0,.024,.092,.069,.053,.074);for(let le of Ua)F(O,le*.078,.026,0,.052,.019,.038,.24,-.22*le,-.31*le),F(Ih,le*.052,.049,.117,.013),F(16758585,le*.033+.04*wt(g*6),.01,-.186,.044,.024,.088,0,.14,le*-.4);let U=(g+.36*pe+ne.seed)%2.32/2.32,se=ne.k*(.06+U*.226);if(H(c,me,ne.y+.012,ge,se,se,v?16764528:12450559,.58*(1-U)),he>6.69&&he<7.32){let le=(he-6.69)/.63,Ae=ne.k*(.1+le*.32);H(c,me,ne.y+.013,ge,Ae,Ae,14417919,1-le);for(let Fe=0;Fe<3;Fe++)F(13631487,.16*(Fe-1),.15*wt(le*Oi),.14,.024*(1-le))}}function z(ne){for(let pe=0;pe<7;pe++){let j=(g*.32+pe/7+ne.seed)%1,fe=(.21+.68*j)*Mi((1-j)*3.2)*Mi(j*16),Pe=j*(.32+.18*wt(g*1.26-5*j));H(l,ne.x+Pe,ne.y+j*1.86,ne.z+.051*wt(9*j),fe*1.17,fe,v?13093615:16775406,1,!0)}if(_&&ne.cottage){L(ne.homeX,0,ne.homeZ,ne.yaw);for(let pe=-4;pe<=4;pe++){let j=pe*.247,fe=2.11-.652*Math.abs(j);F(16766311,j,fe,1.015,.037,.057,.038,0,0,0,4.5),V(j,fe,1.016,.32,16752433,.59)}}}function ue(ne){let pe=.96+.038*wt(g*2.63+ne.seed);H(o,ne.x,.044,ne.z,2.9,2.9,16751145,.49*pe),ne.lantern&&(H(o,ne.x,1.148,ne.z,.37,.48,16768913,1.57,!0),H(o,ne.x,1.148,ne.z,1.05,1.05,16747303,.37*pe,!0))}let Y={value:0},$=new WeakSet,de=!1;function Re(ne,pe=!1){!ne||$.has(ne)||($.add(ne),ne.customProgramCacheKey=()=>pe?"adacik-water":"adacik-wind",ne.onBeforeCompile=j=>{j.uniforms.gardenTime=Y,pe?(j.vertexShader=`varying vec3 stream;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stream = position;`),j.fragmentShader=`uniform float gardenTime; varying vec3 stream;
`+j.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          float flow = stream.y-stream.z;
          float crest = sin(6.0*flow + 7.3*gardenTime + 2.0*sin(stream.x*21.0));
          float foam = smoothstep(0.64,1.0,crest) * smoothstep(0.0,0.13,diffuseColor.b-diffuseColor.r);
          float breakup = .58 + .41 * sin(2.8*flow+gardenTime*2.23+stream.x*8.6);
          diffuseColor.rgb += vec3(.23,.19,.15)*foam*breakup;
        `)):j.vertexShader=`uniform float gardenTime;
`+j.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float wind = sin(gardenTime * 1.73 + position.y * .56) * .049 + sin(position.z * 2.1 + gardenTime * 2.24) * .017;
          transformed.x += wind * smoothstep(.45, 3.3, position.y);
        `)},ne.needsUpdate=!0)}function Ne(ne){ne.name==="waterfall"&&(Re(ne.material,!0),de=!0)}function Ue(ne,pe,j,fe,Pe,me,ge,he,xe=[]){if(e.visible=!Pe,Pe){Y.value=0;return}v=fe==="night",_=dv.includes(fe),E=[],y=[],C=[],S=[],T=[],b=null,de=!1,ge?.traverse(Ne),he?.traverse(Ne);let P=[],A=[];for(let O of xe){if(O.path?.bridge)continue;let Q=O.scale*.68;if(A.push({x:O.x,z:O.z,r:Q}),O.path)for(let U of[.5,1]){let se=U*O.path.length;A.push({x:O.x+wt(O.yaw)*se,z:O.z+$t(O.yaw)*se,r:Q})}}for(let O of j){let Q=pe[O.site],{r:U,shape:se,world:le}=dt[O.kind],Ae=Q.x+O.x,Fe=Q.z+O.z,_e=Math.abs(O.id)*.61803398875%1,Se=-(O.turn??0)*Oi/4,Ze=$t(Se),Xe=wt(Se),ke=U*uv[le],ce=me?.get(O.id)?.children[0]?.material;if(ku.has(se)){if(Re(ce),E.length<12&&se!=="pine"&&se!=="palm"){let Me=O.kind==="oak"?1.04:O.kind==="sapling"?.94:.82;E.push({x:Ae,z:Fe,seed:_e,yaw:mv(Ae,Fe,Me,A),k:Me,y:1.61*Me,theme:Q.theme})}}else if(se==="falls"||se==="brook")Re(ce,!0),de=!0;else if(fv.has(se)&&y.length<16)y.push({x:Ae,z:Fe,seed:_e}),P.push(O);else if(se==="pond"&&C.length<4){let N=O.kind==="pond";C.push({x:Ae,z:Fe,seed:_e,y:N?.087:.22*ke,k:N?ne.portrait&&!O.site?1.49:1:U*.83})}else if((se==="cottage"||se==="lodge")&&T.length<4){let N=O.kind==="cottage",Me=O.kind==="lodge",Le=N?-.61:Me?.615:.49*U,Oe=N?-.32:Me?-.36:-.21*U;T.push({x:Ae+Ze*Le+Xe*Oe,z:Fe-Xe*Le+Ze*Oe,y:N?2.53:Me?2.76:1.6*ke,seed:_e,cottage:N,homeX:Ae,homeZ:Fe,yaw:Se}),_&&S.push({x:Ae+Xe*1.22,z:Fe+Ze*1.22,seed:_e})}else _&&se==="lantern"&&S.length<12&&S.push({x:Ae+Ze*.219,z:Fe-Xe*.219,lantern:O.kind==="lantern",seed:_e})}if(v){let O=j.find(Q=>dt[Q.kind].shape==="bench");O&&P.unshift(O)}let B=j.find(O=>ku.has(dt[O.kind].shape));B&&P.push(B);for(let O of P.slice(0,5))if(b=Lu(O,j,pe[O.site],v,A),b)break;!b&&!v&&P.length&&(b=Lu(P[0],j,pe[P[0].site],!0,A)),!y.length&&E.length&&y.push(E[0])}function Je(ne,pe,j=!1){if(!e.visible)return!1;d=pe,M=j,Y.value=g=j?1.35:ne;for(let ge of e.children)ge.count=0;let fe=d.right-d.left<34,Pe=0;if(fe){b&&R(b,.62,2.7)&&G(b);for(let ge of E)if(R(ge,ge.y,3.5)&&(Pe||ye(ge),J(ge),_&&H(o,ge.x,.055,ge.z+.7,2.98,2.84,16755754,.24),++Pe===3))break;Pe=0;for(let ge of y)if(R(ge)&&(ie(ge,Pe),v&&ie(ge,Pe+8),++Pe===3))break;Pe=0;for(let ge of C)if(R(ge,ge.y)&&(oe(ge,0),oe(ge,1),_&&H(o,ge.x,ge.y+.018,ge.z,2*ge.k,1.7*ge.k,5885951,.23),++Pe===2))break}Pe=0;for(let ge of S)if(R(ge)&&(ue(ge),++Pe===5))break;Pe=0;for(let ge of T)if(R(ge,ge.y,2.5)&&(z(ge),++Pe===3))break;let me=de;for(let ge of e.children)if(ge.visible=ge.count>0,!!ge.visible){me=!0;for(let he of[ge.instanceMatrix,ge.instanceColor])he.clearUpdateRanges(),he.addUpdateRange(0,ge.count*he.itemSize),he.needsUpdate=!0}return!j&&me}function D(){n.remove(e);for(let ne of e.children)ne.geometry!==a&&ne.geometry.dispose(),ne.material.dispose(),ne.dispose();a.dispose(),i.dispose()}return{update:Ue,tick:Je,dispose:D}}var Oa=Math.PI,Ba=2*Oa,Bt=Math.sin,An=Math.cos,sn=[-1,1],gv=new q(0,1,0),xv=new Tn(1,6,4),vv=new Tn(1,9,6),Yl=new Tn(1,16,6,0,Ba,0,Oa*.52),yv=new Tn(1,20,13),_v=new ts(1,1,1,6),bv=new ts(1,1,1,10),Mv=new Is(1,.085,5,18),wv=new xi,Rr=new Tn(1,8,5),as=(n,e,t)=>new q(n,e,t);function Sv(){let n=[],e=[],t=[],i=[],s=[],r=[],a=new Qe,o=new ht,l=new ft,c=new q,h=new q,f=new q,u=new mn,m=new tn,x=null;function w(g,M){let R=new vr;return R.name=g,R.userData.index=n.length,n.push(R),M&&M.add(R),x=R,R}function p(g,M,R,k,L,F,H,V,G=0,Z=0,ye=0){let J=e.length/3;G===null?o.makeRotationFromQuaternion(u):o.makeRotationFromEuler(m.set(G,Z,ye,"YXZ")),o.scale(c.set(F,H,V)).setPosition(R,k,L),l.getNormalMatrix(o),a.setHex(M);let{position:ie,normal:oe}=g.attributes;for(let z=0;z<ie.count;z++){c.fromBufferAttribute(ie,z).applyMatrix4(o),e.push(c.x,c.y,c.z),c.fromBufferAttribute(oe,z).applyNormalMatrix(l),t.push(c.x,c.y,c.z);let ue=.96+.14*c.y;s.push(a.r*ue,a.g*ue,a.b*ue),r.push(x.userData.index,0,0,0)}for(let z of g.index.array)i.push(z+J)}function d(g,M,R,k,L,F,H,V){h.set(M,R,k),f.set(L,F,H),f.sub(h);let G=f.length();u.setFromUnitVectors(gv,f.normalize()),p(_v,g,(M+L)/2,(R+F)/2,(k+H)/2,V,G,V,null)}function v(g,M,R){for(let k=1;k<R.length;k++)d(g,...R[k-1],...R[k],M)}function _(g,M,R,k,L,F=L,H=L,V=0,G=0,Z=0){p(xv,g,M,R,k,L,F,H,V,G,Z)}function y(...g){p(vv,...g)}function S(...g){p(wv,...g)}function T(...g){p(bv,...g)}function C(g,M,R,k=7388456){d(5471791,g,M,R,g+.01,M+.099,R,.015);for(let L of sn)p(Rr,L>0?k:10410027,g+.071*L,M+.114+.01*L,R,.101,.055,.032,0,.12*L,.62*L),d(13756761,g+.01*L,M+.079,R+.026,g+.107*L,M+.14+.01*L,R+.028,.005)}function E(g,M,R,k,L=16775920){for(let F=0;F<5;F++){let H=F*Ba/5;_(L,g+k*An(H)*.65,M+k*Bt(H)*.65,R,k*.5,k*.36,k*.31,0,0,H)}_(16757526,g,M,R+k*.24,k*.41)}function b(){let g=new Ct;g.setAttribute("position",new ct(e,3)),g.setAttribute("normal",new ct(t,3)),g.setAttribute("color",new ct(s,3)),g.setAttribute("skinIndex",new gr(r,4));let M=new Uint8Array(r.length);for(let V=0;V<M.length;V+=4)M[V]=255;g.setAttribute("skinWeight",new gr(M,4,!0)),g.setIndex(i),e.length=t.length=i.length=s.length=r.length=0;let R=new nn({vertexColors:!0}),k={value:0},L={value:as(4,4,4)};R.onBeforeCompile=V=>{V.uniforms.evening=k,V.uniforms.lamp=L,V.vertexShader=`uniform vec3 lamp;
`+V.vertexShader.replace("#include <skinbase_vertex>","mat4 limb = bindMatrixInverse * getBoneMatrix(skinIndex.x) * bindMatrix;").replace("#include <skinnormal_vertex>","objectNormal = mat3(limb) * objectNormal;").replace("#include <skinning_vertex>",`transformed = (limb * vec4(transformed, 1.)).xyz;
        vec3 diff = transformed - lamp;
        float intensity = 1. / (1. + 43. * dot(diff, diff));
        vColor.rgb += vec3(.89,.49,.055) * intensity * intensity;`),V.fragmentShader=`uniform float evening;
`+V.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * (vec3(.18,.15,.14) + evening * vec3(.58,.285,.09));
#include <opaque_fragment>`)};let F=new ua(g,R);F.name="Ada sakini",F.boundingSphere=new Fn(as(0,.83,.2),1.77),F.boundingBox=new Un(as(-.82,-.06,-.74),as(.82,2.05,1.68));let H=new pa(n);for(let V of n)V.parent||F.add(V);return F.bind(H),{mesh:F,warmth:k,glow:L,dispose(){H.dispose(),g.dispose(),R.dispose()}}}return{bone:w,stamp:p,rod:d,curve:v,ball:_,oval:y,box:S,tube:T,sprout:C,flower:E,bind:b}}var ci=16772558,os=9850922,Tv=6828573,Fa=13861956,Ev=3496327,Vs=16758069,Nu=2627108,Ph=16507544,Jl=16760716,Av=7419683,Zl=9324582,Cv={gardener:[6660916,3306808,ci],fisher:[16170049,3237021,16762191],reader:[11954748,11228466,16771262],walker:[1674122,743776,16761939]},Rv=[null,[11751714,9059366,16762961],[12380671,4223136,13758975],[15959978,12732536,16773099],[16768657,12278311,3650494],[5094243,2196871,16771987],[15223094,5909608,16773082],[4795199,10822166,16747566],[5593020,4470124,11444726],[16763706,7899611,16774892]],Iv=[null,[7063290,3302826,14284543],[16353195,11613276,16769504],[16760630,12343323,16771242]];function Pv(n,e,t,i,s){let{stamp:r,ball:a,oval:o,tube:l,rod:c,curve:h,flower:f,sprout:u}=n,m=e==="fisher",x=e==="gardener"||e==="reader",w=e==="walker"?9325350:Av;o(w,0,.016,-.076,.403,.371,.354),r(yv,Jl,0,-.015,.018,.371,.339,.345);for(let p of sn){if(o(Jl,.359*p,-.078,.027,.067,.084,.058),a(15239785,.395*p,-.08,.055,.027,.05,.036),o(16747636,.232*p,-.108,.268,.068,.034,.022,0,p*.72),x){for(let d=0;d<3;d++)o(d===1?Zl:w,p*(.345-d*.024),-.106,-.045-.102*d,.107,.208,.137,.13,0,p*.18);o(w,p*.379,-.232,-.032,.085,.098,.13,0,0,-p*.42)}for(let d=0;d<3;d++)o(d===1?Zl:w,p*(.289+.041*d),.113-.061*d,.162-.042*d,.087,.123,.093,0,0,.24*p);if(m)for(let d=0;d<4;d++)a(d%2?w:Zl,p*(.335+.035*Bt(d)),.03-.055*d,.095-d*.11,.089);for(let d=0;d<2;d++)a(15708018,(.208+.038*d)*p,-.067,.302-.026*d,.008)}for(let p=-2;p<=2;p++){let d=p*.118;o(p%2?Zl:w,d,.107+.005*Math.abs(p),.296-.024*p*p,m?.1:.112,m?.098:.073,.076,0,d*1.8,m?.2:.5-p*.19)}if(m?a(10769448,-.063,.087,.346,.065,.059,.044):o(10901549,-.09,.124,.346,.066,.012,.012,0,0,.48),h(8139048,.014,[[-.058,-.126,.336],[-.038,-.15,.328],[0,-.162,.324],[.038,-.15,.328],[.058,-.126,.336]]),t===6){r(Yl,15549238,0,.178,-.041,.508,.324,.484),o(16770999,0,.166,-.041,.49,.076,.472);for(let p=0;p<8;p++){let d=p*Oa/4;o(16776670,.432*An(d),.349,-.041+.411*Bt(d),.07,.059,.062)}o(ci,-.118,.48,.02,.106,.037,.082),u(.074,.47,-.012)}else if(t===4){r(Yl,i,0,.163,-.03,.445,.293,.414);for(let p of sn)o(p===1?ci:16768931,.043*p,.216,-.02,.433,.106,.438,0,0,p*.18);o(2535086,0,.203,.408,.068,.081,.042),o(16766039,.016,.221,.441,.023,.026,.015),o(i,-.32,-.015,-.25,.127,.356,.117,-.38)}else if(!t&&m){o(15971650,0,.175,-.029,.55,.06,.535),o(16767085,0,.194,-.029,.545,.048,.53),r(Yl,i,0,.216,-.026,.409,.245,.399),l(13913130,0,.264,-.025,.411,.077,.402);for(let p=0;p<17;p++){let d=Ba*p/17;a(16572277,.539*Bt(d),.177,-.029+.515*An(d),.022,.021,.025)}u(-.148,.406,.084)}else if(r(Yl,i,0,.146,-.023,.438,.302,.415),o(e==="reader"&&t!==8?7551525:s,0,.151,-.021,.461,.078,.447),o(i,0,.185,-.014,.462,.056,.449),!t&&e==="reader"){for(let d=0;d<12;d++){let v=Ba*d/12;o(12811337,.378*Bt(v),.249,-.022+.373*An(v),.046,.07,.045,0,0,.25)}c(7551001,-.02,.413,0,.04,.53,-.01,.048),a(os,.04,.534,-.01,.05),r(Rr,9751858,.143,.494,0,.107,.052,.036,0,0,.14)}else if(t===9){for(let d=-2;d<=2;d++){let v=d*.121;c(Vs,v,.205,.385-v*v,v,.345+(d%2===0?.06:0),.382-v*v,.06),a(Ph,v,.34+(d%2===0?.06:0),.379-v*v,.061)}for(let d of sn)for(let v=0;v<3;v++)o(16775920,d*(.43+v*.023),.214+v*.065,.012,.129,.043,.054,0,0,d*(.31+v*.26));a(2603220,0,.278,.434,.053,.071,.029)}else if(t===8){let d=Array.from({length:9},(v,_)=>[.245+.098*An(1.13+_*.55),.259+.098*Bt(1.13+_*.55),.32]);h(16768074,.029,d),a(16777158,.312,.287,.326,.026),a(Ph,.009,.466,-.034,.072)}else if(t===7){for(let d of sn)c(8341566,d*.341,.272,0,d*.411,.43,-.084,.064);r(Rr,16731416,0,.295,.39,.071,.13,.04,0,0,-.27),r(Rr,Vs,0,.258,.427,.041,.071,.018),u(-.062,.426,0,16737813)}else if(t===2)o(16448767,0,.167,-.021,.468,.092,.451),a(16775663,0,.483,0,.115,.11,.12);else if(t===1||t===5)for(let d=-2;d<3;d++)r(Rr,t===1?d%2?16756006:16021271:d%2?10078256:5345330,.088*Bt(.66*d),.486+.057*An(.66*d),.033,.051,.126,.046,0,0,-.66*d);else{for(let d of sn)h(Ph,.006,[[0,.436,.01],[.111*d,.395,.181],[.181*d,.322,.26],[.22*d,.254,.287]]);t===3?f(-.218,.222,.361,.121,16764115):e==="walker"?o(s,0,.127,.252,.329,.036,.227,.155):f(-.305,.187,.29,.053),u(0,.423,0,t===3?14313621:7452968)}}function kv(n,e,t,i,s){let{oval:r,ball:a,box:o,rod:l,tube:c}=n,h=e==="fisher"?Ev:i;r(s,0,.544,0,.187,.206,.148),r(h,0,.401,.014,.196,.166,.167),r(h,0,.469,.132,.139,.135,.056);for(let f of sn)r(i,.107*f,.561,.11,.042,.141,.032,-.38),a(16760376,.103*f,.544,.156,.025,.025,.013),r(ci,.057*f,.652,.114,.072,.042,.029,0,0,f*.36);if(r(i,0,.429,.183,.077,.063,.01),t===2&&(r(16139578,0,.657,0,.239,.077,.214),r(14168617,.16,.524,.165,.06,.159,.03,0,0,.39),l(ci,.157,.407,.189,.246,.45,.189,.015)),e==="walker"){o(os,0,.474,-.189,.347,.32,.186),r(Fa,0,.573,-.247,.19,.088,.094),o(Tv,0,.449,-.282,.059,.142,.025),o(Vs,0,.458,-.309,.08,.044,.021);for(let f of sn)l(os,f*.152,.632,-.19,f*.133,.527,.127,.029)}c(13865042,0,.384,.031,.183,.032,.173)}function Uu(n,e){let{rod:t,ball:i,tube:s,curve:r}=n,a=n.bone("Fener",e);r(os,.011,[[-.086,-.098,0],[-.046,-.013,0],[.046,-.013,0],[.086,-.098,0]]),s(8798233,0,-.107,0,.11,.035,.11),i(16771683,0,-.186,0,.095,.118,.095);for(let o of sn)t(Fa,o*.084,-.266,.035,o*.084,-.112,.035,.013);return t(16776417,0,-.244,.087,.01,-.177,.087,.031),s(os,0,-.291,0,.115,.044,.115),a}function Lv(n,e,t){let{bone:i,rod:s,curve:r,oval:a,ball:o,tube:l,box:c,stamp:h}=n,f={};if(t==="gardener"){f.can=i("Sulama kab\u0131",e),l(5287115,0,-.122,.008,.14,.207,.134),l(3640477,0,-.207,.008,.145,.027,.138),l(8707050,0,-.019,.008,.144,.018,.138),a(1932176,0,-.008,.008,.124,.008,.112),r(5489626,.023,[[-.133,-.094,0],[-.165,.009,0],[-.112,.087,0],[.109,.087,0],[.16,.02,0],[.129,-.1,0]]),s(5555165,0,-.171,.117,0,.035,.36,.041),l(7654362,0,.028,.365,.067,.07,.07,.885),a(ci,-.137,-.108,.016,.009,.048,.023,.45),a(ci,.137,-.108,.016,.009,.048,.023,.45),f.drops=Array.from({length:8},()=>{let u=i("Damla",e);return o(12056319,0,0,0,.015,.027,.015),u}),f.fly=i("Ate\u015Fb\xF6ce\u011Fi",e),o(16772149,0,0,0,.046);for(let u of sn)a(16776386,u*.033,.044,0,.025,.047,.019,0,0,-u*.65);o(16777192,0,0,.031,.028)}if(t==="reader"||t==="fisher"){f.seat=i("Oturak",e);let u=t==="fisher",m=.285;if(!u)for(let x of[.436,.59])c(Fa,0,x,-.21,1.051,.128,.055,-.1);for(let x of sn){for(let w of sn)l(os,x*.399,m/2,w*.171,.051,m,.051);u||(s(os,x*.399,.108,-.183,x*.399,.68,-.235,.044),o(6897698,x*.398,.59,-.178,.018))}for(let x=-1;x<=1;x++){let w=u?.177:.144;c(x===0?13464893:Fa,0,m,x*w,1.04,.067,w-.01);for(let p of sn)o(9130285,p*.443,m+.035,x*w,.014,.005,.014)}if(u)f.pole=i("Olta",e),r(os,.013,[[0,0,0],[.029,.366,.279],[.082,.666,.621],[.133,.751,.885],[.139,.755,.951]]),s(6959126,0,-.119,-.081,0,.127,.1,.032),l(Vs,-.052,-.046,.015,.051,.055,.051,0,0,Oa/2),f.line=i("Misina",e),s(ci,0,0,0,0,1,0,.005),f.float=i("\u015Eamand\u0131ra",e),o(16727839,0,0,0,.066,.067,.066),l(ci,0,.008,0,.066,.032,.066),s(Vs,0,.005,0,0,.112,0,.012),h(Mv,12057855,0,-.026,0,.148,.148,.088,Oa/2),f.lamp=Uu(n,e);else{f.book=i("Kitap",e);for(let x of sn){c(16773065,x*.109,0,0,.211,.237,.038,0,-x*.245),c(11548974,x*.109,0,.023,.221,.253,.011,0,-x*.245);for(let w of[-.084,.084])c(Vs,x*.108,w,.031,.189,.014,.01,0,-x*.245);h(Rr,Vs,x*.107,.009,.036,.027,.051,.01,0,-x*.245,x*.34)}s(8993569,0,-.128,.003,0,.129,.003,.021)}}if(t==="walker"){f.basket=i("Elma sepeti",e),l(Fa,0,-.135,0,.177,.14,.13);for(let u of[-.068,-.116,-.171])l(16038222,0,u,0,.183,.022,.139);r(16168008,.017,[[-.174,-.08,0],[-.127,.021,0],[0,.055,0],[.127,.021,0],[.174,-.08,0]]);for(let u=0;u<5;u++){let m=Ba*u/5;o(u%2?16728090:16360735,.117*Bt(m),-.047,.071*An(m),.064),o(9092128,.124*Bt(m),.006,.071*An(m),.034,.037,.023)}o(15614740,-.03,.002,.031,.061),f.lamp=Uu(n,e)}return f}function Fu(n){let{role:e}=n,t=n.world||0,i=Rv[t]||Cv[e],[s,r,a]=Iv[n.outfit]||i,o=Sv(),{bone:l,ball:c,oval:h,rod:f,curve:u}=o,m=l("K\xF6k"),x=l("G\xF6vde",m);kv(o,e,t,r,a);let w=l("Ba\u015F",x);Pv(o,e,t,s,r);let p=l("G\xF6zler",w);for(let V of sn)h(Nu,V*.146,0,0,.044,.063,.028,0,V*.39),c(16777212,V*.146-.009,.022,.026,.0135);let d=l("Kapal\u0131 g\xF6zler",w);for(let V of sn)u(Nu,.011,[[V*.105,.009,.013],[V*.136,-.011,.006],[V*.166,-.013,-.006],[V*.192,.003,-.022]]);let v=sn.map(V=>{let G=l("Kol",x);h(a,0,-.085,0,.081,.116,.081);let Z=l("Bilek",x);h(a,0,-.08,0,.069,.114,.069),h(ci,0,-.151,0,.079,.039,.082);let ye=l("El",x);h(Jl,0,0,0,.067,.069,.075),c(Jl,-.047*V,.029,.009,.04,.045,.04);let J=l("Bacak",x);h(r,0,-.072,.009,.09,.139,.102);let ie=l("Bot",J);return h(r,0,-.056,0,.096,.11,.09),h(ci,0,-.081,0,.102,.045,.092),h(7419676,0,-.193,.046,.11,.038,.154),h(11757102,0,-.151,.049,.109,.071,.143),f(16307593,-.048,-.116,.109,.041,-.116,.122,.009),{s:V,shoulder:G,forearm:Z,hand:ye,leg:J,boot:ie}}),_=Lv(o,m,e),y=Object.values(_).flat(),{mesh:S,warmth:T,glow:C,dispose:E}=o.bind(),b=new Tt;b.name=n.id,b.add(S);let g=as(0,-1,0),M=as(),R=as(),k=as();function L(V,G,Z){M.subVectors(Z,G);let ye=Math.max(1e-4,M.length());V.position.copy(G),V.quaternion.setFromUnitVectors(g,M.multiplyScalar(1/ye)),V.scale.y=ye/.193}function F(V,G,Z,ye){V&&(V.scale.setScalar(1),V.position.set(G,Z,ye))}function H(V,G,Z){let ye=V*6.6,J=Bt(V*1.7),ie=Bt(V*.97),oe=G==="walk",z=G==="sleep",ue=G==="fish",Y=G==="read",$=ue||Y||z,de=G==="water",Re=G==="flies",Ne=oe&&e==="walker",Ue=oe?.028*Math.abs(Bt(ye)):.007*J;T.value=Z?1:0,x.position.set(0,($?.081:0)+Ue,$?.107:0),w.position.set(0,1.037+.007*J,.018),w.rotation.set(z?.25+.021*J:Y?.045:de?-.129+.054*ie:Re?-.198:-.23+.038*J,z?.041:Bt(V*.77)*(oe?.053:.144),z?.293:.033*ie);let Je=Math.min(1,Math.abs((V+.53)%4.29-.45)*11);p.position.set(0,-.054,.33),d.position.copy(p.position),z?p.scale.setScalar(0):p.scale.set(1,Je,1),d.scale.setScalar(z||Je<.25?1:0);for(let j of y)j.scale.setScalar(0);let D=.234,ne=.32,pe=.048;if(_.can)if(de){let j=.789+.16*ie;D=.132,ne=.528+.029*J,pe=.318,F(_.can,0,ne+Ue,pe),_.can.rotation.set(j,0,0);let fe=_.can.position.y+.031*An(j)-.399*Bt(j),Pe=pe+.031*Bt(j)+.399*An(j);for(let me=0;me<_.drops.length;me++){let ge=(V*1.78+me*.375)%1,he=_.drops[me];F(he,.065*ge*Bt(me*12.22),fe*(1-ge*ge)+.042*ge,Pe+.267*ge),he.rotation.x=-.88+.46*ge}}else Re&&(F(_.can,-.42,.227,.144),_.can.rotation.set(0,-.36,0),D=.064,ne=.555+.041*J,pe=.318,F(_.fly,.083*Bt(2*V),.729+.041*ie,.478+.063*An(2*V)));if($&&F(_.seat,0,0,0),_.book&&(Y||z)&&(D=.187,ne=z?.441:.543,pe=.314,F(_.book,0,ne+x.position.y,pe+x.position.z),_.book.rotation.x=z?-.97:-.377+.04*ie),_.pole&&ue){D=.054,ne=.512,pe=.325,F(_.pole,0,ne+x.position.y,pe+x.position.z),_.pole.rotation.x=.054*ie;let j=_.pole.position.z+.755*Bt(_.pole.rotation.x)+.951*An(_.pole.rotation.x),fe=_.pole.position.y+.755*An(_.pole.rotation.x)-.951*Bt(_.pole.rotation.x);F(_.float,.139,.077+.022*Bt(V*3.6),j),F(_.line,.139,_.float.position.y,j),_.line.scale.y=fe-_.float.position.y,Z&&F(_.lamp,-.381,.634,-.064)}Ne&&(D=.126,ne=.498,pe=.293,Z?(F(_.lamp,.197,.56+Ue,.246),_.lamp.rotation.x=.14*Bt(ye)):F(_.basket,0,ne+Ue,pe)),Re&&_.fly?C.value.copy(_.fly.position):Z&&_.lamp?.scale.x?(C.value.copy(_.lamp.position),C.value.y-=.172):C.value.set(4,4,4);for(let{s:j,leg:fe,boot:Pe,hand:me,shoulder:ge,forearm:he}of v){fe.position.set(j*.103,.355,0),fe.rotation.x=$?-1.362:oe?j*.61*Bt(ye):0,Pe.position.set(0,-.13,0),Pe.rotation.x=$?1.037+j*.08*J:oe?.48*Math.max(0,-j*An(ye)):0;let xe=oe&&(!Ne||Z&&j<0);xe?me.position.set(.233*j,.338,.036+.147*j*Bt(ye)):Ne&&Z?me.position.set(.197,.56,.246):me.position.set(j*D,ne,pe),k.set(j*.163,.626,0),R.lerpVectors(k,me.position,.49),R.x+=j*(xe?.054:.107),R.y-=.068,R.z-=.016,L(ge,k,R),L(he,R,me.position)}}return H(0,"idle",!1),{root:b,animate:H,dispose:E}}function Ou(n,e,t,i){let s=new Map,r=new Tt,a=new q;n.add(r);let o=!1,l=null,c=null;function h(d){n.remove(d.root),d.dispose(),s.delete(d.plan.person.id)}function f(d,v,_,y){o=_==="night";let S=y?[]:$a(d,v,_),T=[];r.clear();for(let[C,E]of s){let b=S.find(g=>g.person.id===C);(!b||b.person.outfit!==E.plan.person.outfit)&&h(E)}for(let C of S){let{person:E,extra:b}=C,g=s.get(E.id);if(!g){g=Fu(E);let M=e.clone();M.position.y=.014,M.scale.set(1.64,1.29,1),g.root.add(M),n.add(g.root),s.set(E.id,g)}if(g.plan=C,b){let M=t(b);i(M,b),r.add(M),T.push(b)}}return{props:T,plans:S}}function u(d,v){l&&l!==v&&(l.style.visibility="hidden"),c=d,l=v}function m(d){let v=s.get(c)?.plan;return v?xs(v,d):null}function x(d,v,_,y){let S=!1,T=!1,C=_/(v.right-v.left);for(let E of s.values()){let b=E.plan,g=xs(b,d),{x:M,y:R,z:k,yaw:L,scale:F,action:H}=g,V=F*C;a.set(M,R,k).project(v);let G=(a.x+1)*_/2,Z=(1-a.y)*y/2;if(E.root.visible=G>=-V&&G<=_+V&&Z>=-.4*V&&Z<=y+2*V,!E.root.visible){b.path&&V>7&&(S=!0);continue}if(E.left=G,E.top=Z,E.size=V,E.root.position.set(M,R,k),E.root.rotation.y=L,E.root.scale.setScalar(F),(V>7||!E.wasVisible||E.action!==H||E.night!==o)&&(E.animate(d+b.person.index*.37,H,o),E.wasVisible=!0,E.action=H,E.night=o),V>7&&(S=!0),l&&c===b.person.id&&G>0&&G<_&&Z>0&&Z<y+V){let ye=Math.min(_/2,l.offsetWidth/2+5),J=Math.round(Math.min(_-ye,Math.max(ye,G))),ie=Math.round(Math.max(l.offsetHeight+2,Z-1.57*V-5)),oe="translate("+J+"px,"+ie+"px) translate(-50%,-100%)";l.style.transform!==oe&&(l.style.transform=oe),T=!0}}return l&&(l.style.visibility=T?"visible":"hidden"),S}function w(d,v){let _=null,y=1;for(let[S,T]of s){if(!T.root.visible||T.size<6)continue;let C=Math.hypot((T.left-d)/Math.max(12,T.size*.57),(T.top-v-T.size*.86)/Math.max(14,T.size*.94));C<y&&(_=S,y=C)}return _}function p(){for(let d of s.values())h(d);n.remove(r),u(null,null)}return{update:f,watch:u,tick:x,selected:m,at:w,dispose:p}}var{PI:Rt,sin:Vn,cos:Cn}=Math,Xt=[-1,1],vn=16756244,kh=12679207,Hn=16773072,ls=16775922,Hs=8602399,Bu=300458;function zu({round:n,bud:e,opening:t,blossoms:i,lampGlass:s}){let r=(S,T,C,E,b,g,M,R=16,k=1)=>S.stamp(n(R,k),T,C,E,b,g,M,g),a=(S,T,C,E,b=1)=>{r(S,kh,T,C+.09*b,E,.036*b,.21*b,8),S.oval(vn,T,C+.18*b,E,.087*b,.136*b,.087*b),r(S,vn,T,C+.327*b,E,.04*b,.138*b,7,0)};function o(S,T,C,E,b,g,M,R){for(let L=0;L<4;L++){let F=1-.241*L;r(S,R[L%R.length],T,C+g*(L+.5)/4,E,b*F,g/4+.014,M,Math.max(0,F-.279)/F)}a(S,T,C+g-.05,E,.9)}function l(S){let{stamp:T,box:C,local:E,oval:b}=S;for(let M=0;M<7;M++){let R=M*.18+.108;C(M%2?11293728:11952427,0,R,0,1.94,.175,1.52);for(let k of Xt)for(let L of Xt)T(n(8),15575654,k*.91,R,L*.794,.085,.16,.085,Rt/2)}T(n(3),10309413,0,1.69,0,1.13,1.52,.83,-Rt/2);let g=15268095;for(let M of Xt){let R=-M*.722;C(Hs,.592*M,1.971,0,1.716,.156,1.925,0,0,R),C(g,.577*M,2.062,0,1.695,.144,1.975,0,0,R);for(let k=0;k<8;k++){let L=(k-3.5)*.241;b(g,M*1.16,1.52,L,.174,.145+.05*Cn(k),.197,0,0,R)}E(M*.971,0,0,M*Rt/2,0,()=>t(S,.436,.596,.659))}E(0,0,.767,0,0,()=>{t(S,.163,.54,.97,!0);for(let M of Xt)E(M*.611,0,0,0,0,()=>t(S,.532,.306,.552));t(S,1.442,.476,.596),C(14667431,0,.115,.207,1,.188,.375),C(g,0,.068,.366,1.23,.135,.285),C(Hs,0,1.309,0,1.89,.088,.122)});for(let M=0;M<4;M++)C(M%2?14923669:Hn,.615,2.04+.167*M,-.36,.304,.17,.32);C(g,.615,2.706,-.36,.421,.09,.421),C(6895899,.615,2.754,-.36,.257,.01,.257);for(let M=0;M<14;M++){let R=M*Rt/7;Cn(R)>.8||b(g,1.031*Vn(R),.1,.852*Cn(R),.432,.133+.05*Vn(M),.308,0,R)}E(-.945,0,.818,.33,0,()=>c(S))}function c(S){let{stamp:T,box:C,oval:E,dot:b}=S;E(15268095,0,.209,0,.238,.23,.227),E(16777215,0,.519,0,.183,.177,.18),r(S,13514298,0,.392,0,.178,.056,12),C(14235447,.087,.327,.163,.068,.164,.052,-.37,0,.3),r(S,2377060,0,.675,0,.204,.045,12),r(S,2442857,0,.758,0,.131,.135,12),r(S,13847860,0,.719,0,.134,.042,12);for(let g of Xt)b(2634049,.063*g,.539,.151,.02),C(6767145,g*.234,.298,0,.027,.27,.027,0,0,-g*.758);for(let g=0;g<2;g++)b(3420732,0,.186+g*.094,.214,.021);T(n(6,0),16742912,0,.49,.205,.04,.152,.04,Rt/2)}function h(S){let{stamp:T,box:C,dot:E}=S,b=15087122,g=6431006;for(let M of Xt){let R=M*.878;r(S,8749963,R,.069,0,.237,.136,8,.88),r(S,2567748,R,.257,0,.172,.249,10),T(n(12,.96),b,R*.95,1.143,0,.112,1.709,.117,0,0,.048*M);for(let L of[.382,1.89])r(S,vn,R*(L<1?1:.91),L,0,.128,.055,12);C(b,R*.9,1.897,0,.334,.129,.273);let k=M*1.119;C(b,k,2.059,0,.677,.156,.325,0,0,M*.217),C(3090488,k,2.188,0,.732,.143,.385,0,0,M*.217),C(g,M*1.096,1.441,0,.024,.253,.035),s(S,M*1.096,1.204,0,.706),C(vn,M*1.461,2.257,0,.056,.139,.381,0,0,M*.217)}C(2567748,0,2.11,0,1.612,.139,.384),C(b,0,1.988,0,1.62,.156,.324),C(b,0,1.579,0,2.468,.119,.136),C(vn,0,1.781,0,.277,.405,.195),C(g,0,1.781,0,.231,.365,.209);for(let M of Xt)E(vn,0,1.781,M*.119,.055)}function f(S){let{box:T,oval:C,local:E}=S,b=16767891;T(b,0,.674,0,1.804,1.348,1.597),T(Hn,0,1.335,0,1.904,.148,1.72),T(kh,0,1.256,0,1.935,.047,1.739);function g(M,R,k,L){r(S,Hn,M,R,k,.739*L,.205*L,24),r(S,vn,M,R+.131*L,k,.774*L,.085*L,24),C(Bu,M,R+.179*L,k,.726*L,.787*L,.726*L);for(let F=0;F<12;F++){let H=F*Rt/6;for(let V=0;V<3;V++){let G=(V+.5)*Rt/6;E(M,R+.18*L,k,H,0,()=>T(4045498,0,Vn(G)*.777*L,Cn(G)*.726*L,.024*L,.432*L,.029*L,-G))}}a(S,M,R+.939*L,k,Math.sqrt(L))}g(0,1.495,0,1);for(let M of Xt){let R=M*.94,k=-.638;r(S,Hn,R,1.092,k,.225,2.184,12,.768),r(S,kh,R,1.945,k,.259,.077),r(S,Hn,R,2.083,k,.232,.182),g(R,2.16,k,.32),E(M*.902,0,0,M*Rt/2,0,()=>t(S,.34,.43,.714)),r(S,Hn,M*.746,.611,.813,.11,1.221,10),r(S,vn,M*.746,1.15,.813,.144,.069,10),E(M*.944,0,.589,M*Rt/2,0,()=>{T(b,0,.306,0,.484,.612,.389),g(0,.669,0,.35)})}for(let M of[0,Rt])E(0,0,0,M,0,()=>{E(0,0,.801,0,0,()=>t(S,.156,.677,1.052,M===0)),T(Hn,0,.089,1.012,.981,.165,.345),T(b,0,.046,1.207,1.035,.081,.134)})}function u(S){let{box:T,local:C}=S,E=[Bu,955038,43959,1610929];function b(g,M,R,k){r(S,Hn,g,R/2,M,k,R,18,.946),r(S,15119207,g,R-.128,M,1.11*k,.12,18),r(S,ls,g,R-.036,M,1.19*k,.124,18);for(let L=0;L<4;L++){let F=L*Rt/2;C(g,0,M,F,0,()=>C(0,0,.938*k,0,0,()=>t(S,R-.851,k*.5,.451)))}o(S,g,R,M,k*1.363,k*1.926,16,E)}for(let g of Xt)b(.729*g,-.438,2.684,.557),b(1.139*g,.608,1.693,.408);T(Hn,0,.877,0,1.973,1.754,1.785),T(14920787,0,1.73,0,2.033,.087,1.845),T(ls,0,1.809,0,2.091,.115,1.902),b(0,.333,2.161,.505);for(let g of[0,Rt])C(0,0,0,g,0,()=>{C(0,0,.902,0,0,()=>t(S,.206,.696,1.257,g===0)),T(Hn,0,.135,1.103,1.154,.152,.288),T(ls,0,.056,1.261,1.219,.112,.212);for(let M of Xt){r(S,ls,M*.581,.891,.957,.085,1.755,10);for(let R=0;R<3;R++)S.oval(R===1?5409300:8040230,M*(.57+R*.165),.23,1.085,.213,.19,.201),i(S,M*(.54+R*.171),.357,1.176,.078,16472982)}})}function m(S){let{box:T,stamp:C,dot:E,local:b}=S;T(Hn,0,1.393,0,1.242,2.79,1.242);for(let g of[.166,1.348,2.654])T(14328163,0,g,0,1.347,.206,1.347),T(16772265,0,g+.087,0,1.408,.061,1.408);for(let g=0;g<4;g++)b(0,0,0,g*Rt/2,0,()=>{b(0,0,.621,0,0,()=>t(S,.188,.466,.947,g===0));for(let M of Xt)T(16768418,M*.527,1.386,.621,.098,2.426,.096);C(n(28),Hs,0,2.037,.629,.501,.09,.501,Rt/2),C(n(28),vn,0,2.037,.672,.475,.076,.475,Rt/2),C(n(28),16775388,0,2.037,.702,.432,.068,.432,Rt/2);for(let M=0;M<12;M++){let R=M*Rt/6;T(Hs,.36*Vn(R),2.037+.36*Cn(R),.737,.028,M%3?.058:.103,.017,0,0,-R)}T(4531744,-.097,2.122,.756,.05,.286,.038,0,0,.83),T(4531744,.12,2.144,.756,.045,.353,.036,0,0,-.846),E(11159300,0,2.037,.781,.058)});b(0,0,0,Rt/4,0,()=>o(S,0,2.777,0,1.151,1.083,4,[12141850,15626546,13127715])),T(vn,.194,4.174,0,.371,.172,.053,0,0,-.163)}function x(S){let{box:T,stamp:C}=S;T(9459253,0,.034,0,1.252,.072,1.056);for(let E=0;E<7;E++)for(let b=0;b<6;b++){let g=E*6+b,M=.572+.079*Cn(g*1.25),R=(E-3)*.166+.031*Vn(g*1.56),k=(b-2.5)*.173,L=.232*Cn(E+b*2.416);C(n(5,.36),b%2?15048994:15250714,R,M*.51,k,.092,M,.088,0,0,L*.24),C(e,b%2?16758060:16764476,R,M,k,.076,.196,.072,0,0,L),C(n(4,0),16772458,R-Vn(L)*.202,M+.18,k,.036,.148,.027,0,0,L)}for(let E of[0,Rt])S.local(0,0,0,E,0,()=>{for(let b of Xt)T(Hs,b*.574,.191,.55,.074,.383,.073);for(let b of[.117,.281])T(13072690,0,b,.592,1.284,.061,.041)})}function w(S){let{box:T,oval:C,local:E,stamp:b}=S;for(let g=0;g<=12;g++){let M=(g-6)*.188,R=.233*Vn(2.61*M),k=.49-.075*Cn(g*1.56);if(C(g%2?2808031:4381918,R,.028,M,k,.065,.438),C(g%2?1423315:2015188,R,.064,M,k*.773,.042,.346),g<4||g>8){for(let L of Xt){let F=R+L*k;b(e,g%2?14927518:16771511,F,.074,M,.132,.103,.173),g%3!==2&&C(6593566,F+L*.138,.109,M,.132,.133,.128)}g%2===0&&C(12320767,R+.096,.111,M,.046,.008,.107,0,.5)}}for(let g of Xt){let M=g*.11,R=1.18*g;r(S,7844394,M,.106,R,.143,.031,12),i(S,M,.166,R,.059,16739743)}for(let g=0;g<13;g++){let M=(g-6)*.159,R=Math.atan(-M*.551),k=.411-M*M*.281,L=.16/Cn(R);E(M,k,0,0,R,()=>{T(g%2?13728296:15245890,0,0,0,L*.97,.09,.824);for(let F of Xt)T(Hs,0,-.049,F*.35,L,.123,.089),g%2===0&&T(Hs,0,.177,F*.386,.047,.372,.05)});for(let F of Xt)T(16102232,M,k+.324,F*.388,L*1.02,.076,.084,0,0,R)}for(let g of Xt)for(let M of Xt)T(Hn,g*.986,.21,M*.393,.153,.42,.151),T(vn,g*.986,.422,M*.393,.186,.054,.183),s(S,g*.986,.612,M*.393,.424)}function p(S){let{box:T,local:C,dot:E}=S;r(S,Hn,0,.061,0,1.455,.122,32),r(S,16760885,0,.136,0,1.351,.034,32),r(S,ls,0,.22,0,1.254,.149,32),r(S,16039249,0,.303,0,1.065,.044,32),r(S,11782739,0,.33,0,.967,.025,32);for(let b=0;b<8;b++){let g=(b-3.5)*Rt/7+Rt;C(1.265*Vn(g),0,1.265*Cn(g),g,0,()=>{r(S,ls,0,.726,0,.084,1.217,12);for(let M of[.202,1.264])r(S,vn,0,M,0,.129,.123,12);T(ls,0,1.368,0,.297,.131,.307),E(vn,0,1.504,0,.094)}),b<7&&C(1.231*Vn(g+Rt/14),1.269,1.231*Cn(g+Rt/14),g+Rt/14,0,()=>{for(let M=0;M<5;M++){let R=(M-2)*.57;T(ls,.272*Vn(R),.255*Cn(R),0,.164,.116,.188,0,0,-R),T(vn,.333*Vn(R),.326*Cn(R),0,.203,.04,.192,0,0,-R)}})}}function d(S,T){r(S,4935520,0,.085,0,.723,.171,18,.928),r(S,T,0,.184,0,.675,.054,18),r(S,5199203,0,.273,0,.616,.146,18,.91),r(S,T,0,.347,0,.596,.052,18),S.box(T,0,.238,.646,.34,.202,.041)}function v(S){d(S,vn),r(S,13664517,0,.806,0,.149,.908,11,.609);for(let T=0;T<8;T++){let C=T*Rt/4;S.local(0,.769,0,C,0,()=>{S.stamp(n(6,.486),15046149,.192,.231,0,.084,.643,.084,0,0,-.758),S.oval(T%2?16764474:16758544,.353,.568+Vn(C*5)*.075,0,.38,.309,.362)})}S.oval(16768844,0,1.636,0,.5,.371,.484),a(S,0,1.948,0,.58)}function _(S){d(S,12439278);for(let C=0;C<3;C++){let E=.721-.184*C,b=.54+.42*C;if(r(S,8164803,0,b-.191,0,.122,.389,14),r(S,12439278,0,b-.037,0,E*.75,.167,20,1.299),r(S,15726847,0,b+.077,0,E,.069,20),r(S,6018815,0,b+.119,0,E*.925,.046,20),C>0)for(let g=0;g<10;g++){let M=g*Rt/5;S.local(0,b,0,M,0,()=>{S.oval(12710911,E-.022,.09,0,.081,.071,.04),S.oval(g%2?8776703:6540779,E+.071,-.088,0,.061,.237,.039,0,0,.266)})}}S.dot(14678783,0,1.621,0,.169)}function y(S){let{oval:E,dot:b}=S;d(S,13663291),E(13663291,0,.819,-.073,.342,.523,.356);for(let g of Xt)E(13663291,g*.295,.604,-.128,.209,.283,.308),E(13663291,g*.202,.666,.215,.136,.287,.123),E(14787430,g*.201,.454,.297,.151,.083,.158);E(9719846,0,1.308,0,.521,.516,.393);for(let g=0;g<11;g++){let M=g*Rt*2/11;E(g%2?9719846:12479785,.403*Cn(M),1.321+.403*Vn(M),.105,.195,.197,.206)}E(13663291,0,1.355,.321,.378,.348,.292);for(let g of Xt)b(13663291,.297*g,1.617,.286,.104),b(5650212,.165*g,1.413,.577,.042),E(15706722,.1*g,1.264,.556,.135,.104,.103);E(9719846,0,1.319,.641,.089,.048,.061)}return{lodge:l,snowman:c,gate:h,palace:f,castle:u,clock:m,wheat:x,brook:w,goldtree:p,trophy1:v,trophy2:_,trophy3:y}}var{sin:Kn,cos:$n,PI:hi}=Math,Bi=2*hi,fi=(n,e,t)=>new q(n,e,t),rn=(n,e,t)=>fi($n(n)*e,t,Kn(n)*e),Ir=(n,e)=>new Qe(n).multiplyScalar(e);function Lh(n){let e=[],t=[],i=[],s=731,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function a(v,_,y,S=!1){let T=0;for(let C=0;C<=v;C++){let E=e.length/3,b=S&&C===v,g=S&&C===1,M=S&&(b||C===0);for(let R=0;R<(M?1:_);R++){let[k,L]=y(C/v,Bi*R/_,C);e.push(k.x,k.y,k.z),t.push(L.r,L.g,L.b)}if(C)for(let R=0;R<_;R++){let k=(R+1)%_;g||i.push(T+R,b?E:E+R,T+k),b||i.push(g?T:T+k,E+R,E+k)}T=E}}function o(v,_,y,S,T,C=0,E=0,b=7,g=4,M=0){let R=rn(C,1,0),k=rn(C,Kn(E),$n(E)),L=rn(C+hi/2,1,0);R.multiplyScalar($n(E)).setY(-Kn(E)),a(g,b,(F,H)=>{let V=-$n(hi*F),G=Kn(hi*F)*(1-M*V),Z=v.clone().addScaledVector(R,_*G*$n(H)).addScaledVector(L,S*G*Kn(H)).addScaledVector(k,y*V);return[Z,Ir(T,.85+.28*(Z.y-v.y)/Math.max(.001,Math.hypot(y*k.y,_*R.y)))]},!0)}function l(v,_,y=8,S=0){let T=v.map(([g,M,R])=>fi(g,M,R)),C=T[1].clone().sub(T[0]).normalize(),E=Math.abs(C.z)<.93?fi(0,0,1):fi(1,0,0),b=fi();a(v.length-1,y,(g,M,R)=>{if(M===0){let H=T[Math.min(v.length-1,R+1)].clone().sub(T[Math.max(0,R-1)]).normalize();b.crossVectors(E,H).normalize(),E.crossVectors(H,b).normalize()}let k=Kn(M*5+R*.22)+$n(M*8-R*.19),L=v[R][3]*(1+S*k*.05);return[T[R].clone().addScaledVector(E,L*$n(M)).addScaledVector(b,L*Kn(M)),Ir(_,(v[R][4]??1)*(1+k*S*.203))]})}function c(){let v={oak:[13595421,2588688,10083850],maple:[10111012,14034691,16757248],dreamtree:[6763639,5314951,9668863],goldtree:[15110169,14845443,16775298],sakura:[11553574,15020917,16763105],sapling:[13595421,4822272,14349838]},[_,y,S]=v[n]||v.sapling,T=n==="oak"?1.15:.855;l([[0,-.04,0,.47*T,.54],[0,.14,0,.35*T,.85],[-.03,.38,.01,.26*T,1.1],[-.06,.67,.04,.22*T],[-.01,.93,.03,.215*T],[.105,1.19,0,.209*T,.85],[.19,1.46,-.02,.157*T,.76],[.13,1.87,-.08,.105,.63],[.065,2.6,-.11,.05,.62]],_,22,1);for(let g=0;g<7;g++){let M=Bi*g/7+.24,R=.61+r()*.2,k=(L,F,H,V,G=0)=>[$n(M+G)*L,F,Kn(M+G)*L,H,V];l([k(R,-.05,.04,.5,.13),k(R*.73,.046,.097,.9),k(.305,.152,.14,1),k(.19,.306,.134,.94),k(.12,.538,.089,.65,.19)],_,9,.9)}for(let g=0;g<6;g++){let M=hi+g*Bi/6+.01,R=(L,F,H,V=0)=>[.025+$n(M+V)*L,F,Kn(M+V)*L,H],k=g%2*.17;l([R(.01,1.02+k,.128),R(.33,1.32+k,.112),R(.6,1.39+k,.094,.09),R(.84,1.52+k,.09),R(1.1,1.85+k,.069,-.13),R(1.15,2.29,.041,-.2)],Ir(_,.83),9,.65),l([R(.59,1.39+k,.091,.09),R(.69,1.61+k,.059,.22),R(.74,2.12+k,.031,.33)],Ir(_,.72),6)}let C=new Qe(y),E=new Qe(S);o(fi(0,2.68,0),1.26,.81,1.31,C,0,0,12,7);let b=(g,M,R,k,L)=>{let F=rn(g,M,R),H=C.clone().lerp(E,Math.max(0,(R-2.4)/1.7));o(F,k,k*.87,k,H.clone().multiplyScalar(.77),0,0,8,5);for(let V=0;V<L;V++){let G=g+V*2.39996,Z=(V+.5)/L*1.65-.66,ye=rn(G,Math.sqrt(1-Z*Z),Z);if(ye.dot(F.clone().setY(R-2.75))<-.35)continue;let J=F.clone().addScaledVector(ye,k*.83),ie=C.clone().lerp(E,ch.clamp((J.y-2.44)*.61+r()*.155,0,1)),oe=k*(.37+r()*.14);o(J,oe*.84,oe*1.14,oe,ie,G,Math.acos(Z)+.32,6,4,.28)}};for(let g=0;g<10;g++)b(Bi*g/10,1.053+r()*.067,2.52+r()*.133,.48+r()*.085,13);for(let g=0;g<7;g++)b(.32+Bi*g/7,.79,2.82+r()*.24,.51+r()*.09,15);for(let g=0;g<4;g++)b(.17+Bi*g/4,.392,3.345+r()*.12,.47,14);b(.25,.08,3.65,.32,13)}function h(){l([[0,-.03,0,.22],[0,.35,0,.14],[0,3.33,0,.034]],11560744,11,.86);for(let v=0;v<5;v++){let _=11-v,y=.54+v*.54,S=1.12-v*.193,T=new Qe(746536).lerp(new Qe(10803225),v*.19);o(fi(0,y+.4,0),S*.81,.69,S*.81,T,0,0,11,6,.57);for(let C=0;C<_;C++){let E=Bi*C/_+v;o(rn(E,S*.57,y+.35+r()*.1),S*.28,Math.hypot(S*.53,.56),S*.255,Ir(T,.86+r()*.26),E,-Math.atan(S),6,5,.1)}}}function f(){let _=y=>.31*(y/2.42)**2;for(let y=0;y<13;y++){let S=2.42*y/13,T=.21-y*.0062;l([[_(S),S,0,T,.67],[_(S+.126),S+.126,0,T+.033],[_(S+.206),S+.206,0,T*.85]],y%2?13534519:11758377,9,.6)}for(let y=0;y<12;y++){let S=y*2.4+.19,T=y<7?1.45:1.06,C=y<7?.43:1.04,E=new Qe(y<7?4232724:9554198).multiplyScalar(.8+r()*.38);a(18,6,(b,g,M)=>{let R=2.42+C*(1-(1-1.8*b)**2)-(y<7?.796:.423)*b*b,k=.355*(.081+Kn(hi*b)**.65)*(M%2?1:.78),L=rn(S,b*T+k*Math.abs($n(g))*.22,R);return L.x+=_(2.42),L.add(rn(S+hi/2,k*$n(g),k*(Kn(g)*.176-Math.abs($n(g))*.4))),[L,Ir(E,.7+.33*b+.21*Kn(g)+.23*(M%2))]})}for(let y=0;y<4;y++){let S=rn(hi*y/2+.5,.207,2.322-r()*.14);S.x+=_(2.42),o(S,.127,.164,.126,10507542,y*hi/2,.3)}for(let y=0;y<7;y++)o(rn(y*.89,.21,.13),.084,.275,.1,9153043,y*.89,.96,5,3,.46)}function u(v){for(let _=0;_<15;_++){let y=_*2.4;o(rn(y,.23,.13),.085,.244,.075,_%2?10145311:5543442,y,.95+r()*.44,5,3,.32)}for(let _=0;_<v;_++){let y=_*2.4,S=rn(y,_===0?0:.31,_===0?.495:.235+r()*.163);l([[S.x*.69,.023,S.z*.69,.012],[S.x,S.y,S.z,.012]],5281815,4);let T=new mn().setFromAxisAngle(rn(y+hi/2,1,0),_===0?-.19:-.63);for(let C=0;C<8;C++){let E=Bi*C/8,b=rn(E,.115,.015).applyQuaternion(T);o(S.clone().add(b),.022,.084,.046,16776954,Math.atan2(b.z,b.x),Math.acos(b.y/b.length()),5,3)}o(S,.078,.076,.078,16757258)}}function m(){u(4);for(let[v,_,y,S,T]of[[.055,1.08,-.26,.67,1.08],[-.28,.823,.132,1.92,.7],[.265,.73,.19,2.75,.81]]){let C=fi(v,_,y);o(C,.022*T,.116*T,.021*T,1134977,S,.91,5,3);for(let E of[1,-1]){let b=S+E*hi/2;for(let g=0;g<2;g++){let M=C.clone().add(rn(b,.093*T,.081*T)).add(rn(S,g?-.071*T:.074*T,g?-.055*T:.071*T)),R=(g?.116:.153)*T;o(M,.023,R,.091*T,820216,b,.78,6,4),o(M,.028,R*.86,.075*T,5500927,b,.78,6,4)}}}}function x(){for(let[v,_,y]of[[-.145,-.16,1],[.244,.17,.66],[-.26,.234,.433]]){let S=T=>fi(v,T*y,_);o(S(.272),.159*y,.35*y,.159*y,16768692,0,0,8,6,.285),o(S(.543),.413*y,.074*y,.413*y,11534333,0,0,11),o(S(.647),.394*y,.213*y,.394*y,10112767,0,0,12,7,.41);for(let T=0;T<9;T++){let C=S(T?.724:.858);T&&C.add(rn(Bi*T/8,y*.289,0)),o(C,.057*y,.05*y,.057*y,16775387,0,0,6,4)}}}n==="palm"?f():n==="pine"?h():n==="daisy"?u(6):n==="butterfly"?m():n==="mushroom"?x():n==="rock"?(o(fi(-.116,.18,-.064),.402,.425,.324,16769724,1.22,.36,8,5,.153),o(fi(.29,.077,.161),.229,.181,.223,16773070,.6,.78,7,4)):c();let w=new Ct;w.setAttribute("position",new ct(e,3)),w.setAttribute("color",new ct(t,3)),w.setIndex(i),w.computeVertexNormals();let p=new Pt(w,new nn({vertexColors:!0}));p.castShadow=!0,p.receiveShadow=!0,n==="oak"&&p.scale.set(1.08,1.1,1.1),n==="sakura"&&p.scale.set(.945,.88,.957),n==="pine"&&(p.scale.y=.95),n==="dreamtree"&&(p.material.emissive.setHex(8148735),p.material.emissiveIntensity=.18,p.scale.set(1,.925,1)),n==="maple"&&p.scale.set(.91,.82,.91),n==="goldtree"&&(p.scale.set(1.06,.85,1.06),p.position.y=.29,p.material.emissive.setHex(16755482),p.material.emissiveIntensity=.24);let d=new Tt;return d.add(p),d}var Nt=Math.PI,Rn=[-1,1],jn=10310435,ui=13928251,di=6829592,$l=16772555,Kl=[13323811,14508071,15038005,12402974,14179370],Dv=new Is(1,.14,6,16),Hu=new xi,Nh=new Tn(1,8,6),Gs=new Tn(1,5,4),Dh=new Map;function St(n,e=1){let t=n+":"+e;return Dh.has(t)||Dh.set(t,new ts(e,1,1,n)),Dh.get(t)}function Nv(){let n=new Map,e=new q,t=new q,i=new Qe,s=new ht,r=new ft,a=new ht,o="solid";function l(w,p,d,v,_,y){let S=a;a=new ht().makeRotationFromEuler(new tn(0,v,_)),a.setPosition(w,p,d).premultiply(S),y(),a=S}function c(w,p){let d=o;o=w,p(),o=d}function h(w,p,d,v,_,y,S,T,C=0,E=0,b=0){n.has(o)||n.set(o,{positions:[],normals:[],colors:[],faces:[]});let g=n.get(o),M=g.positions.length/3;s.makeRotationFromEuler(new tn(C,E,b)),s.scale(e.set(y,S,T)).setPosition(d,v,_).premultiply(a),r.getNormalMatrix(s),i.setHex(p);let R=w.attributes;for(let k=0;k<R.position.count;k++){e.fromBufferAttribute(R.position,k).applyMatrix4(s),t.fromBufferAttribute(R.normal,k).applyNormalMatrix(r),g.positions.push(e.x,e.y,e.z),g.normals.push(t.x,t.y,t.z);let L=o==="solid"?.78+Math.min(.22,Math.max(0,e.y*.85)):1;g.colors.push(i.r*L,i.g*L,i.b*L)}for(let k of w.index.array)g.faces.push(M+k)}function f(w=[0,2.05,.82]){let p=new Tt;for(let[d,v]of n){let _=new Ct;_.setAttribute("position",new ct(v.positions,3)),_.setAttribute("normal",new ct(v.normals,3)),_.setAttribute("color",new ct(v.colors,3)),_.setIndex(v.faces);let y=new nn({vertexColors:!0});y.name=d,d==="glow"&&(y.emissive.setHex(16758340),y.emissiveIntensity=.15);let S=new Pt(_,y);S.name=d,d==="rotor"&&S.position.set(...w),S.castShadow=S.receiveShadow=d!=="glow",p.add(S)}return p}return{stamp:h,box:(...w)=>h(Hu,...w),oval:(...w)=>h(Nh,...w),dot:(w,p,d,v,_)=>h(Gs,w,p,d,v,_,_,_),local:l,part:c,finish:f}}function jl({stamp:n,dot:e},t,i,s,r,a){for(let o=0;o<5;o++){let l=o*2*Nt/5;n(Gs,a,t+r*Math.cos(l),i+r*Math.sin(l)*.8,s-r*Math.sin(l)*.6,r*.86,r*.82,r*.7)}e(16761884,t,i+.25*r,s+.5*r,r*.8)}function Uv(n){n.box(jn,0,.46,.12,.78,.19,.21),n.box(ui,0,.54,.12,.84,.05,.24);for(let e=0;e<9;e++){let t=(e-4)*.092;n.stamp(Gs,e%2?8039212:4756258,t,.59,.17,.125,.113,.135),e%2===0&&jl(n,t,.64+.03*Math.cos(e),.267,.045,e%4?16748441:16775384)}}function Pr({box:n,stamp:e,dot:t,part:i},s,r,a,o=!1){let l=r/2,c=s+a-l;function h(f,u,m){n(m,0,(c+s)/2,u,2*f,c-s,.095),e(St(16),m,0,c,u+.002,f,.096,f,Nt/2)}if(h(l+.075,0,o?14925192:ui),h(l,.032,di),o){h(l*.887,.052,10835750);for(let f=-2;f<=2;f++){let u=f*.298*l,m=c-s+Math.sqrt(l*l*.78-u*u);n(di,u,s+m/2,.1,l*.035,m,.008)}for(let f of Rn)t(7881505,f*.57*l,c-l*.62,.106,.073),t(16758575,f*.57*l,c-l*.62,.15,.06)}else i("glow",()=>h(l*.84,.048,16764772)),n(jn,0,s+a/2,.105,.045,a,.041),n(jn,0,c-.04,.106,r,.045,.042),n(ui,0,s,.074,r+.18,.065,.16)}function Gu(n,e,t,i,s,r,a){let o=Math.atan2(i,t),l=Math.hypot(t,i),c=s/a,h=l/r;for(let f of Rn){n.box(9649180,f*t/2,e-i/2,0,l,.11,s,0,0,-f*o);for(let u=0;u<r;u++){let m=(u+.5)/r;for(let x=0;x<a;x++){let w=Kl[(x*7+u*3+u*x)%Kl.length];n.stamp(St(8,.86),w,f*t*m,e-m*i+.066,c*(x+.5)-s/2,c*.39,h*1.075,c*.54,0,0,f*(Nt/2-o))}}}for(let f=0;f<a;f++)n.stamp(St(8,.92),Kl[(f+1)%3],0,e+.09,(f+.5)*c-s/2,c*.48,c*1.012,c*.48,Nt/2)}function Fv(n){let{box:e,stamp:t,dot:i,local:s}=n;e(16773073,0,.732,0,2.04,1.465,1.56),t(St(3),16773073,0,1.7,0,1.185,1.559,.536,-Nt/2),e(14599066,0,.095,0,2.13,.19,1.62);for(let r of Rn)for(let a of Rn)for(let o=0;o<6;o++)e(o%2?16046761:15189647,r*.939,.29+o*.2,a*.713,o%2?.25:.218,.186,o%2?.191:.224);s(0,0,.78,0,0,()=>{Pr(n,.22,.74,1.11,!0),e(14995380,0,.15,.145,1.02,.15,.29),e(16771789,0,.05,.245,1.13,.105,.38),t(St(12),ui,0,1.655,.026,.197,.091,.197,Nt/2),n.part("glow",()=>t(St(12),16764518,0,1.655,.08,.137,.034,.137,Nt/2)),e(jn,0,1.655,.101,.036,.28,.025),e(jn,0,1.655,.102,.28,.036,.025),e(di,.731,1.236,.16,.032,.035,.304),Uh(n,.731,1,.28,.726);for(let r of Rn){e(5272358,r*.69,.77,.057,.033,1.13,.035,0,0,r*.222);for(let a=0;a<9;a++){let o=r*(.83-a*.034+Math.cos(a)*.056);t(Gs,a%2?7252516:4621602,o,.2+a*.151,.072,.079,.125,.066,0,0,Math.sin(a)*.85)}i(4161308,r*.88,.13,.135,.23),i(7776558,r*.726,.1,.15,.163),jl(n,r*.81,.275,.256,.07,16745126)}});for(let r of Rn)s(r*1.02,0,0,r*Nt/2,0,()=>{Pr(n,.56,.62,.705);for(let a of Rn){e(ui,.475*a,.847,.042,.17,.534,.068);for(let o=0;o<3;o++)e(jn,.475*a,.664+o*.18,.078,.155,.03,.024)}Uv(n)});s(0,0,-.78,Nt,0,()=>Pr(n,.55,.68,.72)),Gu(n,2.153,1.21,.826,1.915,4,7);for(let r=0;r<4;r++)e(r%2?$l:15717541,-.61,1.859+r*.158,-.32,.29,.153,.302);e(14589538,-.61,2.446,-.32,.378,.134,.382),e(5649186,-.61,2.516,-.32,.206,.014,.221)}function Ov(n){let{box:e,stamp:t,local:i}=n;t(St(20,.656),$l,0,.985,0,.75,1.97,.75),t(St(20),13739894,0,.092,0,.768,.184,.768),i(0,0,.69,0,0,()=>Pr(n,.01,.464,.75,!0));for(let s=0;s<4;s++)i(0,0,0,s*Nt/2,0,()=>{i(0,0,.52,0,0,()=>Pr(n,1.084,.325,.47))});t(St(20),di,0,1.88,0,.677,.15,.677);for(let s=0;s<4;s++){let r=.795-s*.184;t(St(20,1-.19/r),Kl[s],0,2.006+s*.169,0,r,.182,r)}n.dot(14849331,0,2.644,0,.103),t(St(10),di,0,2.05,.673,.099,.46,.099,Nt/2),n.part("rotor",()=>{for(let s=0;s<4;s++)i(0,0,0,0,s*Nt/2+Nt*.25,()=>{e(jn,0,.67,0,.067,1.31,.079);for(let r of Rn)e(jn,r*.14,.795,0,.037,1.061,.056,0,0,-r*.092);for(let r=0;r<5;r++)e(ui,0,.279+r*.257,0,.215+r*.048,.046,.06)});t(St(12),di,0,0,.068,.164,.132,.164,Nt/2),t(St(12),16757569,0,0,.148,.086,.047,.086,Nt/2)});for(let s=0;s<44;s++){let r=s%22*.212-.57,a=s<22?.826:.995,o=Math.cos(r)*a,l=-Math.sin(r)*a,c=.346+.084*Math.cos(s*1.33);t(St(4,.35),s%3===0?13798434:15117867,o,c/2,l,.073,c,.066),t(Gs,s%3?16765764:16760118,o,c,l,.053,.142,.054,0,0,Math.cos(s)*.53)}}function Bv({box:n,stamp:e}){for(let t of[.18,.496])n(15056782,0,t,-.045,1.45,.116,.096);for(let t=-2;t<=2;t++){let i=.315*t;n($l,i,.303,.039,.168,.606,.124),e(St(3),$l,i,.65,.039,.097,.124,.089,-Nt/2);for(let s of[.18,.496])e(St(6),11898467,i,s,.103,.018,.012,.018,Nt/2)}}function zv({box:n,stamp:e}){for(let t=0;t<3;t++)n(t%2?ui:15310412,0,.441,(t-1)*.193,1.602,.069,.174),n(t%2?ui:15310412,0,.625+t*.172,-.26-t*.024,1.596,.139,.068,-.142);for(let t of Rn){let i=t*.613;n(di,i,.376,0,.154,.092,.592);for(let s of Rn)n(jn,i,.183,s*.207,.124,.384,.134,-s*.117);n(di,i,.711,-.343,.125,.649,.087,-.142);for(let s=0;s<3;s++)e(St(7),9391136,i,.625+s*.172,-.227-s*.024,.024,.02,.024,Nt/2)}}function Vv({stamp:n}){n(St(8),14332555,0,.025,0,.396,.05,.365,0,.36),n(St(8,.923),16770750,0,.065,0,.397,.036,.365,0,.36)}function Hv(n){let{stamp:e,oval:t}=n;e(St(32),3196371,0,.044,0,1.009,.078,.934),e(St(28),1881034,-.026,.081,-.019,.772,.012,.697);for(let i=0;i<21;i++){let s=i*2*Nt/21,r=1+.023*Math.cos(5*s),a=[14269337,15588278,13285282,14207405][i%4];e(Nh,a,r*Math.sin(s),.059,r*.927*Math.cos(s),.182,.129+Math.sin(i*2.84)*.037,.151,0,s)}for(let[i,s]of[[.38,-.31],[.53,.029],[-.351,.385]])e(St(12,.97),8436774,i,.108,s,.195,.033,.154),jl(n,i,.16,s,.084,16747205);for(let i=0;i<3;i++)t(12844537,-.453+.143*i,.091,-.405+.092*i,.139,.006,.018);for(let i=0;i<8;i++){let s=i*.148-.363;e(St(4,0),i%2?6919715:10205993,Math.sin(s),.233,-.925*Math.cos(s),.089,.412+Math.sin(i)*.169,.063,-.193,0,Math.cos(i)*.48)}}function Gv({oval:n,dot:e}){n(16775139,0,.213,-.059,.219,.235,.275),n(16776169,0,.438,.12,.197,.18,.181),n(16775139,0,.215,-.33,.093,.096,.091);for(let i of Rn)n(16775139,i*.151,.147,-.11,.118,.14,.166),n(16775139,i*.082,.053,.195,.062,.067,.104),n(16776694,i*.102,.665,.073,.071,.201,.049,-.21,0,-i*.246),n(16557732,i*.102,.676,.105,.041,.147,.024,-.21,0,-i*.246),n(2498074,i*.097,.468,.27,.035,.042,.034),e(16777215,i*.097-.009,.483,.299,.012),n(16775139,i*.045,.39,.283,.054,.043,.042);e(15957621,0,.422,.317,.028)}function Uh({box:n,stamp:e,part:t,dot:i},s,r,a,o){t("glow",()=>n(16767857,s,r,a,.249*o,.312*o,.249*o));for(let l of Rn)for(let c of Rn)n(5057318,s+l*o*.12,r,a+c*o*.12,.031*o,.32*o,.031*o);n(5318434,s,r-.176*o,a,.321*o,.067*o,.321*o),e(St(4,.134),5582890,s,r+.224*o,a,.263*o,.154*o,.263*o,0,Nt/4),i(14258471,s,r-.222*o,a,.043*o)}function Wv(n){let{box:e,dot:t}=n;e(jn,-.186,.794,0,.112,1.588,.112),e(di,-.186,.126,0,.168,.252,.168),e(ui,.005,1.515,0,.574,.081,.114,0,0,.183),e(di,.219,1.475,0,.045,.198,.045),t(16758093,-.186,1.482,.066,.036),Uh(n,.219,1.142,0,1)}function Xv(n){let{stamp:e,box:t,local:i}=n;for(let s=0;s<3;s++)for(let r=0;r<12;r++){let a=(r+s/2)*Nt/6;i(Math.sin(a)*.464,.105+.199*s,Math.cos(a)*.464,a,0,()=>{t(s===2?16769455:r%2?14070936:15190694,0,0,0,.256,.192,s===2?.239:.191)})}e(St(16),1745079,0,.231,0,.43,.036,.43);for(let s of Rn)t(jn,s*.492,.887,0,.121,.82,.146);e(St(8),di,0,.997,0,.061,1.328,.061,0,0,Nt/2),e(St(12),14393960,0,.994,0,.097,.222,.097,0,0,Nt/2),t(ui,0,.7,.086,.027,.565,.026),t(jn,.673,.9,0,.063,.244,.062),e(St(8),ui,.756,.798,0,.038,.158,.038,0,0,Nt/2),Gu(n,1.51,.683,.353,1.033,2,5)}var Vu={...zu({round:St,bud:Gs,opening:Pr,blossoms:jl,lampGlass:Uh}),cottage:Fv,mill:Ov,fence:Bv,path:Vv,bench:zv,pond:Hv,rabbit:Gv,lantern:Wv,well:Xv};function Wu(n){if(["maple","palm","dreamtree","sapling","oak","pine","sakura","daisy","butterfly","mushroom","rock"].includes(n))return Lh(n);let e=Nv();if(!Vu[n]){let i={bud:Gs,orb:Nh,box:Hu,ring:Dv},s;for(let r of xf(dt[n])){let a=i[r.shape]??St(10,r.shape);r.pivot&&(s=r.pivot);let[o,l,c]=r.pivot??[0,0,0];e.part(r.part,()=>e.stamp(a,r.color,r.x-o,r.y-l,r.z-c,r.w,r.h,r.d,r.pitch,r.yaw,r.roll))}return e.finish(s)}Vu[n](e);let t=e.finish();return n==="goldtree"&&t.add(...Lh(n).children),n==="snowman"&&t.children[0].scale.setScalar(1.92),t}function Ql(n,e,t,i=!1){let s=[],r=[],a=[],o=new Qe;function l(f,u,m,x,w=1,p=1){return s.push(f,u,m),o.setHex(x),r.push(o.r*w,o.g*w,o.b*w),t.transparent&&r.push(p),s.length/3-1}function c(f,u,m,x){a.push(f,u,m,f,m,x)}function h(f,u=0,m=0){let x=new Ct;x.setAttribute("position",new ct(s,3)),x.setAttribute("color",new ct(r,t.transparent?4:3)),x.setIndex(a),x.rotateY(f),x.translate(u,0,m),x.computeVertexNormals();let w=new Pt(x,t);return w.name=e,w.castShadow=w.receiveShadow=i,n.add(w),w}return{vertex:l,face:c,end:h}}function qv(n,e,t){let i=Ql(n,"bridge",new nn({vertexColors:!0}),!0),s=new nn({vertexColors:!0,emissive:16758340,emissiveIntensity:.15});s.name="glow";let r=Ql(n,"lamps",s);function a(C,E,b,g,M,R,k,L=0,F=1,H=i){let V=Math.min(g*.14,M*.23,R*.14,.023),G=Math.cos(L),Z=Math.sin(L);function ye(Y,$,de,Re){return H.vertex(C+Y,E+G*$+Z*de,b+G*de-Z*$,k,Re)}let J=[[-1,-1],[-1,1],[1,1],[1,-1]];function ie(Y,$,de,Re){return J.map(([Ne,Ue])=>ye(Ne*(g*$*.5-de),Y,Ue*(R*$*.5-de),Re))}let oe=ie(-M*.5,1,0,.79),z=ie(M*.5-V,F,0,1),ue=ie(M*.5,F,V,1.08);for(let Y=0;Y<4;Y++){let $=(Y+1)%4;H.face(oe[Y],oe[$],z[$],z[Y]),H.face(z[Y],z[$],ue[$],ue[Y])}H.face(...ue),H.face(...oe.reverse())}function o(C,E){a(C,.02,E,.41,.22,.41,14528905);for(let b=0;b<3;b++)a(C,.22+b*.195,E,.347,.195,.347,[15846557,16769981,16772041][b]);a(C,.717,E,.42,.13,.42,16771778),a(C,.801,E,.34,.059,.34,16773071),a(C,.857,E,.215,.072,.215,7684644),a(C,.918,E,.118,.09,.118,5649188),a(C,.985,E,.273,.058,.273,9916699),a(C,1.132,E,.218,.25,.218,16770716,0,1,r);for(let b of[-1,1])for(let g of[-1,1])a(C+b*.11,1.132,E+g*.11,.025,.265,.025,7355418);a(C,1.28,E,.331,.044,.331,6501662),a(C,1.356,E,.337,.13,.337,9982754,0,.19),a(C,1.444,E,.066,.075,.066,15970630)}let l=Math.hypot(e.x,e.z),c=4.59*t,h=l-4.49*e.scale,f=h-c,u=Math.max(10,Math.min(45,Math.round(f/.32))),m=C=>.044+Math.min(3.2,.26*f)*C*(1-C);function x(C,E){let b=1/E,g=f*b,M=m(C+b*.5)-m(C-b*.5);return[c+C*f,m(C),Math.atan2(M,g),Math.hypot(M,g)]}let w=[15177540,16037996,15377236,16232547,16300393];for(let C=0;C<u;C++){let[E,b,g,M]=x((C+.5)/u,u);a(0,b,E,1.44,.106,M-.009,w[C%5],g),a(0,b-.083,E,1.22,.1,M+.026,10044181,g)}for(let C of[-1,1]){let E=C*.645;for(let b=0;b<8;b++){let[g,M,R,k]=x((b+.5)/8,8);a(E,M-.067,g,.179,.232,k+.035,11491611,R),a(E,M+.104,g,.098,.115,k+.026,13334053,R),a(E,M+.484,g,.156,.119,k+.024,16365143,R)}for(let b of[.24,.5,.76])a(E,m(b)+.283,c+b*f,.123,.394,.126,13071657);o(E,c+.075),o(E,h-.075)}let p=Math.atan2(e.x,e.z),d=i.end(p);r.end(p);let v=new q(0,1,0);n.userData.lamps=[];for(let C of[-.645,.645])for(let E of[c+.075,h-.075])n.userData.lamps.push(new q(C,1.132,E).applyAxisAngle(v,p));let _=d.geometry.getAttribute("position"),y=new q,S=[];for(let C=0;C<_.count;C++){y.fromBufferAttribute(_,C);let E=0;for(let g of n.userData.lamps)E+=Math.exp(-1.25*y.distanceToSquared(g));let b=Math.min(1,E*(y.y>.845?.045:.43));S.push(.25+b*.5,.5)}d.geometry.setAttribute("uv",new ct(S,2));let T=new oi(new Uint8Array([0,0,0,255,255,255,255,255]),2,1);T.magFilter=T.minFilter=en,T.needsUpdate=!0,d.material.name="glow",d.material.emissive.copy(s.emissive),d.material.emissiveIntensity=s.emissiveIntensity,d.material.emissiveMap=T}function Yv(n,e,t){let i=Ql(n,"stream bank",new nn({vertexColors:!0}),!0),s=Ql(n,"waterfall",new ba({vertexColors:!0,side:En,transparent:!0,depthWrite:!1,shininess:35,specular:10284799,emissive:353146,emissiveIntensity:.64}));function r(c,h,f,u,m,x,w){let p;for(let d of[-1.56,-.49,.43,1.53]){let v=[];for(let _=0;_<8;_++){let y=_*Math.PI/4+h,S=Math.cos(d)*(1+.09*Math.cos(y*3+c));v.push(i.vertex(c+u*S*Math.sin(y),h+m*Math.sin(d),f+x*S*Math.cos(y),w,.89+.12*Math.sin(d)))}if(p)for(let _=0;_<8;_++){let y=(_+1)%8;i.face(p[_],p[y],v[y],v[_])}p=v}}for(let c of[-1,1])for(let h=0;h<5;h++){let f=c*(.64+.07*Math.sin(h*2)),u=1.71+h*.24,m=.156+.057*Math.cos(h*8+c);r(f,.052,u,.215,m,.212,h%2?15846302:16771527),h%2===0&&r(f*1.1,m+.032,u,.131,.065,.166,10999352)}let a,o=[[1.31,.042,.14,1416618,1],[1.59,.058,.51,1095868,1],[1.99,.071,.58,1627342,1],[2.58,.099,.55,3400166,1],[2.82,.134,.54,11927544,1],[2.93,.115,.53,7269119,1],[3.019,.055,.53,5494015,.99],[3.086,-.056,.515,1816045,.99],[3.132,-.212,.49,2144743,.99],[3.18,-.59,.46,3590389,.96],[3.219,-1.49,.444,5823225,.91],[3.252,-2.35,.448,9564927,.78],[3.3,-2.88,.481,14614527,.32],[3.342,-3.59,.505,15794175,0]];for(let[c,h,f,u,m]of o){let x=[];for(let w=0;w<=32;w++){let p=w/16-1,d=Math.sin(w*7.91),v=w%7===2||w===0||w===32||w===26,_=f*p+.012*Math.sin(4*h+w),y=c+(v?.021:0)+.024*d-.066*p*p,S=h+.011*d+(h<-2?.17*d:0);x.push(s.vertex(_,S,y,v?13828091:u,1+.23*d,m)),a&&w>0&&s.face(a[w-1],x[w-1],x[w],a[w])}a=x}for(let c=0;c<15;c++)r(.495*Math.cos(c*2.44),.124+.032*Math.sin(c*9.77),2.87+.105*Math.sin(c*4.94),.088,.043,.072,14286847);for(let c=0;c<23;c++){let h=c%13/13;r((c%2===0?-1:1)*(.487+.14*Math.sin(c*8.7)),-.35-h*2.79,3.18+.155*h,.021,.028+.044*h,.025,12320767)}let l=e.scale/.54;for(let c of[i.end(0),s.end(0)]){if(!t){c.position.set(e.x,0,e.z),c.rotation.y=.4,c.scale.set(l,Math.sqrt(l),l);continue}let h=-t.turn*Math.PI/4,f=Math.cos(h),u=Math.sin(h),m=t.x*u+t.z*f,x=t.x*f-t.z*u,w=c.geometry.attributes.position;for(let p=0;p<w.count;p++){let d=w.getX(p)*.94+.046,v=w.getY(p),_=w.getZ(p),y=Math.sqrt(Math.max(0,(5.32*e.scale)**2-(x+d)**2))-m,S=Math.min(1,(_-1.31)/1.51),T=1.24+S*(y-1.24)+Math.max(0,_-2.82);w.setXYZ(p,d,v<0?v*Math.sqrt(l):v+.048*(1-S),T)}c.geometry.computeVertexNormals(),c.position.set(e.x+t.x,0,e.z+t.z),c.rotation.y=h}}function Xu(n,e){let t=new Tt;return qv(t,n,e),t}function Fh(n,e){let t=new Tt;Yv(t,n,e);let i=t.getObjectByName("waterfall"),s=i.geometry.attributes.position,r=new q().fromBufferAttribute(s,s.count-17);return t.userData.tip=i.localToWorld(r),t}function Zv(n,e){let{position:t,normal:i,color:s}=n.attributes;if(!n.index||!i||!s||s.itemSize!==3||n.index.count<3e3)return n;n.computeBoundingBox();let r=n.boundingBox.getSize(new q),a=e/Math.max(r.x,r.y,r.z);if(!Number.isFinite(a))return n;let o=n.boundingBox.min,l=new Map,c=[],h=[],f=[],u=[],m=new Uint32Array(t.count);for(let v=0;v<t.count;v++){let _=t.getX(v),y=t.getY(v),S=t.getZ(v),T=Math.round((_-o.x)*a)+64*Math.round((y-o.y)*a)+4096*Math.round((S-o.z)*a),C=l.get(T);C===void 0&&(C=c.length,l.set(T,C),c.push(0),h.push(0,0,0),f.push(0,0,0),u.push(0,0,0)),m[v]=C,c[C]++;for(let E=0;E<3;E++)h[C*3+E]+=t.array[v*3+E],f[C*3+E]+=s.array[v*3+E],u[C*3+E]+=i.array[v*3+E]}let x=[],w=new Set,p=n.index.array;for(let v=0;v<p.length;v+=3){let _=m[p[v]],y=m[p[v+1]],S=m[p[v+2]];if(_===y||y===S||_===S)continue;let T=Math.min(_,y,S),C=Math.max(_,y,S),E=(T*c.length+(_+y+S-T-C))*c.length+C;w.has(E)||(w.add(E),x.push(_,y,S))}if(x.length<30||x.length>p.length*.76)return n;for(let v=0;v<h.length;v++){let _=c[Math.floor(v/3)];h[v]/=_,f[v]/=_}let d=new Ct;return d.setAttribute("position",new ct(h,3)),d.setAttribute("color",new ct(f,3)),d.setAttribute("normal",new ct(u,3)),d.normalizeNormals(),d.setIndex(x),d}function qu(n,e){let t=n.clone();return t.traverse(i=>{i.isMesh&&(i.geometry=Zv(i.geometry,e))}),t}function Yu(n){let e=new Tt;n.add(e);let t=new Map,i=new ht().makeScale(0,0,0);function s(){for(let o of e.children)o.dispose();e.clear(),t.clear()}function r(o){let l=t.get(o);if(l){o.visible&&o.updateMatrixWorld(!0);for(let{mesh:c,batch:h,index:f}of l)h.setMatrixAt(f,o.visible?c.matrixWorld:i),h.instanceMatrix.needsUpdate=!0}}function a(o,l){s();let c=new Map;for(let h of o.values()){h.updateMatrixWorld(!0);let f=l.some(u=>u.node===h);h.traverse(u=>{if(!u.isMesh||(u.visible=!0,f))return;let m=c.get(u.geometry);m||(m=[],c.set(u.geometry,m)),m.push({node:h,mesh:u})})}for(let h of c.values()){if(h.length<3)continue;let f=h[0].mesh,u=new Li(f.geometry,f.material,h.length);u.castShadow=f.castShadow,u.receiveShadow=f.receiveShadow;for(let m=0;m<h.length;m++){let{node:x,mesh:w}=h[m];u.setMatrixAt(m,w.matrixWorld),w.visible=!1,t.has(x)||t.set(x,[]),t.get(x).push({mesh:w,batch:u,index:m})}u.computeBoundingSphere(),e.add(u)}}return{clear:s,rebuild:a,sync:r}}var Zu=[[11131685,15662946,5214733,16773070,16762427],[15377970,16768360,12471564,16768958,16744741],[15923967,16777215,8238030,13098991,6858195],[11198304,16773545,6522154,16770008,16738475],[16765042,16773543,8426518,16760703,16742481],[9952587,14942034,1480523,16771785,16742721],[7913104,11337678,1074270,11903948,16477183],[8017507,16751933,4467783,7626871,16739376],[8953568,11992575,5458822,11379163,7598847],[13493896,16777146,10327873,16772559,16762166]],kr=2*Math.PI,Ht=(n,e,t)=>new q(n,e,t),Jv=Ht(0,1,0),Gn=(n,e,t=0)=>Ht(Math.sin(n)*e,t,Math.cos(n)*e),wi=(n,e)=>n.clone().multiplyScalar(e),Qn=(n,e,t)=>n.clone().lerp(e,t),Lr=n=>5.12+.18*Math.sin(3*n+.7)+.14*Math.sin(6*n-2)+.085*Math.sin(10*n+1)+.048*Math.sin(17*n);function Kv(n,e){let i=new Uint8Array(1048576),s=Float32Array.from({length:1024},n),r=(o,l)=>s[(l&31)*32+(o&31)];for(let o=0;o<512;o++)for(let l=0;l<512;l++){let c=4*(l+o*512),h=l>>3,f=o>>3,u=l%8/8,m=o%8/8,x=(1-m)*((1-u)*r(h,f)+u*r(h+1,f))+m*((1-u)*r(h,f+1)+u*r(h+1,f+1)),w=l<64&&o<64?205+40*n():Math.min(255,Math.round(143+53*x+117*n()));i[c]=i[c+1]=i[c+2]=w,i[c+3]=255}for(let[o,l,c,h]of e){let f=(.5+o.x/11.4)*512,u=(.5+o.z/11.4)*512,m=l/11.4*512,x=c/11.4*512;for(let w=Math.max(0,Math.floor(u-x));w<Math.min(512,u+x);w++)for(let p=Math.max(0,Math.floor(f-m));p<Math.min(512,f+m);p++){let d=1-h*Math.max(0,1-((p-f)/m)**2-((w-u)/x)**2)**2,v=4*(p+w*512);i[v]*=d*.99,i[v+1]*=d,i[v+2]*=d}}let a=new oi(i,512,512);return a.wrapS=a.wrapT=hr,a.magFilter=en,a.minFilter=_i,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Ju(n=0,e=!1,t){let i=e?54:144,s=4245,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,[a,o,l,c,h]=(Zu[n]||Zu[0]).map(J=>new Qe(J)),f=new Qe(16776946),u=new Tt,m=!0,x=[],w=[],p=[],d=[],v=[],_=[];function y(J,ie,oe=Jv,z){return w.push(J.x,J.y,J.z),d.push(ie.r,ie.g,ie.b),p.push(oe.x,oe.y,oe.z),m?v.push(.5+J.x/11.4,.5+J.z/11.4):z?v.push(...z):v.push(.06+.009*(J.x+.25*J.y),.06+.009*J.y+.004*J.z),w.length/3-1}function S(J,ie,oe,z){_.push(J,ie,oe,oe,z,J)}function T(J,ie){for(let oe=0;oe<J.length;oe++){let z=(oe+1)%J.length;S(J[oe],ie[oe],ie[z],J[z])}}let C;for(let[J,ie,oe,z]of[[.15,0,0,1.1],[.4,0,0,1.09],[.65,0,0,1.07],[.85,0,0,1],[.945,0,0,.95],[.985,-.015,.3,.94],[1,-.065,.9,.95],[1.003,-.155,1.42,.67],[1,-.23,1.75,.46],[.963,-.29,2.13,.29]]){let ue=Array.from({length:i},(Y,$)=>{let de=kr*$/i,Re=ie+ie*(r()-.5)*.44,Ne=Qn(a,l,Math.max(0,(J-.84)*2));return y(Gn(de,Lr(de)*J,Re),wi(Ne,z*(.975+.064*Math.cos(6*de+J*6)+r()*.05)),Gn(de,Math.sin(oe),Math.cos(oe)))});if(C)T(C,ue);else{let Y=y(Ht(0,0,0),wi(a,1.16));for(let $=0;$<ue.length;$++)_.push(Y,ue[$],ue[($+1)%ue.length])}C=ue}m=!1;function E(J,ie,oe){let z=J.reduce((de,Re)=>de.add(Re),Ht(0,0,0)).divideScalar(J.length),ue=new si(J[0],J[1],J[2]).getNormal(Ht()),Y=J.map((de,Re)=>{let Ne=J[(Re+1)%J.length];return Qn(de,Ne,.04+r()*.09)}),$;for(let[de,Re,Ne]of[[0,.59,0],[.045,.92,.57],[.13,1,1]]){if(e&&de===.045)continue;let Ue=Y.map((Je,D)=>{let ne=de?Qn(Je,z,de+r()*.06).addScaledVector(ue,oe*Ne):J[D],pe=Qn(ue,Je.clone().sub(z).normalize(),de===.13?.073:.41).normalize(),j=.053*(1-de);return y(ne,wi(ie,Re*(.95+.09*r())),pe,[.062+(D>1?j:-j),.062+(D===0||D===3?j:-j)])});$&&T(Ue,$),$=Ue}S(...$)}let b=20,g;for(let[J,ie,oe]of[[-.16,.986,.015],[-1.36,.91,.43],[-2.53,.72,.43],[-3.59,.47,.36],[-4.53,.222,.24],[-5.07,.025,.08]]){let z=Array.from({length:b},(ue,Y)=>{let $=(Y+(J<-.2?(r()-.5)*.7:0))*kr/b;return Gn($,ie*(Lr($)+(J<-.2?(r()-.5)*.46:0)),J+(r()-.5)*2*oe).add(Ht(J*.105,0,-J*.019))});if(g)for(let ue=0;ue<b;ue++){let Y=(ue+1)%b;E([g[ue],z[ue],z[Y],g[Y]],wi(c,.85+.32*r()),.065+.14*r())}g=z}let M=y(Ht(-.54,-5.18,.1),wi(c,.68),Ht(0,-1,0)),R=g.map(J=>y(J,wi(c,.77),Ht(0,-1,0)));for(let J=0;J<b;J++)_.push(R[J],M,R[(J+1)%b]);let k=new _a(1,1);function L(J,ie,oe,z,ue,Y){let $=k.attributes.position;for(let de=0;de<$.count;de+=3){let Re=[0,1,2].map(Je=>{let D=Ht().fromBufferAttribute($,de+Je);return Ht(D.x*z,D.y*ue,D.z*Y).multiplyScalar(1+.11*Math.sin(6*D.x+3*D.z+D.y))}),Ne=new si(...Re).getNormal(Ht()),Ue=wi(c,.97+.1*r());for(let Je of Re){let D=Qn(Ne,Je.clone().normalize(),.46).normalize();_.push(y(Je.add(Ht(J,ie,oe)),Ue,D))}}}x.push([Ht(-3.16,0,-1.29),.94,.8,.83],[Ht(-2.7,0,-1.05),.59,.49,.7]),L(-3.22,.07,-1.29,.48,.34,.36),L(-2.72,.02,-1.05,.26,.21,.24),L(-2.3,-4.55,1.95,.3,.24,.24),L(-1.86,-4.9,1.83,.14,.12,.14),k.dispose();function F(J,ie,oe,z,ue,Y,$,de){let Re=Gn(ie,z,ue),Ne=Gn(ie+Math.PI/2,oe),Ue=Qn(J,J.clone().add(Re),.51);Ue.y+=Y;let Je=Gn(ie,-ue*.34,Math.max(z,.13)).normalize(),D=Qn($,de,.54),ne=y(J,$,Je),pe=y(Ue.clone().sub(Ne),D,Je),j=y(Ue.clone().add(Ne),D,Je),fe=y(J.clone().add(Re),de,Je);if(oe<.036)_.push(ne,pe,fe,fe,j,ne);else{let Pe=Ne.multiplyScalar(.78),me=J.clone().addScaledVector(Re,.78);me.y+=Y*.85;let ge=y(me.clone().sub(Pe),Qn(D,de,.46),Je),he=y(me.clone().add(Pe),Qn(D,de,.62),Je),xe=y(Ue.add(Ht(0,.25*oe,0)),wi(D,1.31),Je);_.push(ne,pe,xe,xe,j,ne,pe,ge,xe,xe,he,j,ge,fe,xe,xe,fe,he)}}let H=wi(l,.5);function V(J,ie){x.push([J,ie*1.12,ie*1.02,.57]);let oe=kr*r();for(let z=0;z<(e?4:10);z++){let ue=z/(e?4:10);F(J,oe+z*2.4,ie*(.125+.045*r()),ie*(.27+ue*.66),ie*(1-ue*.86),ie*.22,H,Qn(o,a,ue))}}for(let J=0;J<(e?345:2450);J++){let ie=r()*kr,oe=r(),z=Gn(ie,Lr(ie)-oe*.3,-.07*(1-oe)),ue=.11+.16*r();F(z,ie+(r()-.5)*3,.016+r()*.02,ue,ue*(oe-.56),ue*.43,l,Qn(l,o,.32+oe*.68))}for(let J=0;J<25;J++){let ie=kr*(J+r())/25;V(Gn(ie,Lr(ie)-.21,-.025),.17+r()*.33)}V(Ht(-3.54,0,-1.17),.43),V(Ht(-2.5,0,-1.1),.28);function G(J){for(let ie=0;ie<(e?1:3);ie++){let oe=J.clone().add(Gn(ie*2.06,.16)),z=.115+r()*.07;V(oe,z);let ue=oe.clone().add(Ht(0,z*1.46,0));F(oe,0,.02,.015,z*1.46,0,l,a);let Y=y(ue.clone().add(Ht(0,z*.23,0)),h),$=[];for(let de=0;de<8;de++){let Re=de*kr/8,Ne=ue.clone().add(Gn(Re,z*.32));$.push(y(Ne,h)),F(Ne,Re,z*.27,z*.7,-z*.07,z*.17,f,f)}for(let de=0;de<8;de++)_.push(Y,$[de],$[(de+1)%8])}}for(let J of[-2.55,-1.91,-1.28,-.91,-.43,.12,.81,1.33,2.03,2.79])G(Gn(J,Lr(J)-.29));G(Ht(-3.58,0,-1.7));for(let J of[-2.46,-1.16,-.64,.67,1.83,2.66]){let ie=Lr(J);V(Gn(J,ie-.07,-.04),.37);let oe=1+r()*.45;for(let z=0;z<11;z++){let ue=z/11,Y=Gn(J+Math.sin(ue*6)*.009,ie+.045-.41*ue+.035*Math.sin(ue*3),-ue*oe-.095),$=J+(z%2?1:-1)*1.27;F(Y,J,.024,-.04,-oe/10,0,l,l),F(Y,$,.106-.05*ue,.22-.128*ue,-.22+.064*ue,.032,wi(l,.73),Qn(a,l,ue*.6))}}let Z=new Ct;for(let[J,ie,oe]of[["position",w,3],["color",d,3],["normal",p,3],["uv",v,2]])Z.setAttribute(J,new ct(ie,oe));Z.setIndex(_);let ye=new Pt(Z,new nn({vertexColors:!0,map:t||Kv(r,x),side:En}));return ye.receiveShadow=!0,u.add(ye),u}var Dr=(n,e,t)=>new q(n,e,t),$v=new Set(["butterfly","mill","watermill","ladybug","bird","firefly","cloud","balloon","trail"]),jv=Math.PI*2,Qv={day:[16776174,15255728,1.85,16776175,2.15,-6,10,5],dawn:[16771830,15975090,1.69,16761228,2.5,-8,6,3],sunset:[16770271,15310248,1.28,16757094,2.86,8,5,2],night:[9481727,7833598,.98,10733055,1.36,-4,8,-1]};function ec(...n){let e=new Set;for(let t of n)t?.traverse(i=>{i.geometry&&e.add(i.geometry);for(let s of[i.material].flat())s&&(s.map&&e.add(s.map),s.emissiveMap&&e.add(s.emissiveMap),e.add(s))});e.forEach(t=>t.dispose())}function ey(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);for(let[i,s]of[[0,1],[.12,.83],[.32,.47],[.7,.12],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,64,64),new xa(n)}function tc(n,e,t,i){let s=new da,r=new ks(-6,6,6,-6,.1,480),a=new Xl({canvas:n,alpha:!0,antialias:!0,powerPreference:"low-power"}),o=a.getContext(),l=null,c=0,h=!1;a.shadowMap.enabled=!0,a.shadowMap.type=Aa,a.shadowMap.autoUpdate=!1;let f=new Sa,u=new Ta;s.add(f,u,u.target),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.2,far:57}),u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=.028,u.shadow.bias=-25e-5;let m=new Ea,x=new Zn(Dr(0,1,0),0),w=ey(),p=new Pt(new vi(1,1),new On({map:w,transparent:!0,color:4008211,opacity:.51,depthWrite:!1}));p.rotation.x=-Math.PI/2;let d=new Pt(new Rs(.91,1,56),new On({color:11665333,transparent:!0,depthWrite:!1,depthTest:!1,opacity:.95}));d.rotation.x=-Math.PI/2,d.renderOrder=6,d.visible=!1,s.add(d);let v=new Li(new vi(1,1),new On({map:w,transparent:!0,blending:Ni,depthWrite:!1,color:16755784,opacity:.78}),54),_=[],y=new ht,S=Dr(1,1,1);v.frustumCulled=!1;function T(){v.count=_.length;for(let be=0;be<_.length;be++){let{position:Te,size:He}=_[be];y.compose(Te,r.quaternion,S.setScalar(He)),v.setMatrixAt(be,y)}v.count&&(v.instanceMatrix.needsUpdate=!0)}let C=new Map,E=new Map,b=new Tt;s.add(b);let g=new Tt,M=new Tt,R,k=new Map,L=new Map,F=[];s.add(g,M);let H=Yu(s),V=new Tt;s.add(V);let G=new Ct;G.setAttribute("position",new ct(Array.from({length:28},(be,Te)=>{let He=Te*2.4,Be=2+2.25*Math.sin(21*He);return[Be*Math.sin(He),.25+Te%8*.17,Be*Math.cos(He)]}).flat(),3));let Z=new ga(G,new _r({map:w,color:16771685,size:14,sizeAttenuation:!1,transparent:!0,depthWrite:!1,blending:Ni}));V.add(Z,v);let ye=matchMedia("(prefers-reduced-motion: reduce)"),J,ie,oe,z=0,ue=0,Y,$=0,de,Re,Ne,Ue=-1,Je=[],D="",ne=0,pe=11,j,fe,Pe=!1,me,ge=!1,he=[],xe=Ou(s,p,Fe,_e),P=Du(s),A=null,B=0,O=0,Q=be=>[Je[be.site].x+be.x,0,Je[be.site].z+be.z],U=be=>Ue<0||be===Ue;function se(be){if(clearTimeout(me),Y==="edit"||document.hidden)return;!ge&&!ye.matches&&O&&(B+=Math.min(.2,(be-O)/1e3)),O=be;let Te=ye.matches?0:B;A&&xe.selected(Te)?.action==="walk"&&ke();let He=xe.tick(Te,r,z,ue),Be=P.tick(Te,r,ye.matches);if(ye.matches||ge)return;let it=He||Be;V.visible&&(Z.rotation.y=Te*.062,Z.position.y=.11*Math.sin(Te*.77),Z.material.opacity=.82+.17*Math.cos(Te*1.28),it=!0);let lt=Dr(0,0,0);for(let{node:st,rotor:Lt}of he)if(lt.copy(st.position).project(r),!(Math.abs(lt.x)>1.24||Math.abs(lt.y)>1.25)){if(Lt)Lt.rotation.z=.42*Math.cos(st.position.x)-Te*.56;else{let xt=.11+.1*Math.sin(Te*2.75+st.position.x);st.children[0].position.y=xt;let zt=st.getObjectByName("glow");zt&&(zt.position.y=xt)}it=!0}it&&(me=setTimeout(N,He&&E.size<110?42:65))}function le(be){ge=be,O=0,clearTimeout(me),be||N()}function Ae(be){return C.has(be)||C.set(be,Wu(be)),C.get(be)}function Fe(be,Te=0){let He=be.kind+"-"+Te;Te&&!C.has(He)&&C.set(He,qu(Ae(be.kind),Te));let Be=(Te?C.get(He):Ae(be.kind)).clone();Be.userData.detail=Te,Be.userData.site=be.site,Be.name=be.kind;let it=p.clone();it.position.y=.044;let lt=dt[be.kind].r;return it.scale.set(lt*3.5,lt*3.2,1),Be.add(it),Be.traverse(st=>st.userData.copy=be.id),Be}function _e(be,Te){if(be.userData.site=Te.site,be.position.set(...Q(Te)),Te.site===0){let He=ie.portrait?{pond:1.68,cottage:1.22,oak:1.25}[Te.kind]??1:1;be.scale.set(He,Te.kind==="pond"?1:He,He)}be.rotation.y=-Te.turn*jv/8}function Se(){F.length=0,b.clear(),ec(g),g.clear();let be=Je[Math.max(0,Ue)];pe=0;for(let He=0;He<Je.length;He++){if(!U(He))continue;let Be=Je[He],it=Ue<0&&Ne>=3&&He>0,lt=Be.theme+"-"+it;if(!k.has(lt)){let Lt=Ju(Be.theme,it,L.get(it));L.set(it,Lt.children[0].material.map),k.set(lt,Lt)}let st=k.get(lt).clone();st.position.set(Be.x,0,Be.z),st.scale.set(Be.scale,Math.sqrt(Be.scale),Be.scale),st.children[0].userData.site=He,F.push(st),b.add(st),He&&Ue<0&&g.add(Xu(Be,Je[0].scale)),(He===5||He===2&&Ne===2&&Be.theme===0)&&g.add(Fh(Be)),pe=Math.max(pe,Math.hypot(Be.x-be.x,Be.z-be.z)+5.7*Be.scale+2)}let Te=pe;Object.assign(u.shadow.camera,{left:-Te,right:Te,bottom:-Te,top:Te,far:Te*5+35}),u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=Math.min(.13,Te*.003),u.target.position.set(be.x,0,be.z),Z.position.set(be.x,0,be.z)}function Ze(be){let Te=new Map;for(let Be of be){let it=dt[Be.kind].shape==="pond";if(!it&&dt[Be.kind].shape!=="brook"||Te.has(Be.site)||Be.site===5)continue;let lt=-Be.turn*Math.PI/4,st=Je[Be.site].scale*5;Be.x*Math.sin(lt)+Be.z*Math.cos(lt)>.3*st&&Math.hypot(Be.x,Be.z)>Math.max(st*.5,st-4.5)&&Te.set(Be.site,it?{...Be,x:Be.x-.54*Math.sin(lt),z:Be.z-.54*Math.cos(lt)}:Be)}let He=D+JSON.stringify([...Te.values()]);if(R!==He){R=He,ec(M),M.clear();for(let[Be,it]of Te)M.add(Fh(Je[Be],it))}}function Xe(){let[be,Te,He,Be,it,lt,st,Lt]=Qv[oe];f.color.set(be),f.groundColor.set(Te),f.intensity=He,u.color.set(Be),u.intensity=it,u.position.set(lt,st,Lt).normalize().multiplyScalar(pe*2+12).add(u.target.position),he.length=0;for(let xt of E.values()){if(he.length===5)break;$v.has(dt[xt.name].shape)&&he.push({node:xt,rotor:xt.getObjectByName("rotor")})}if(_.length=0,V.visible=oe==="night"||oe==="sunset",s.traverse(xt=>{xt.material?.name==="glow"&&xt.material.emissive&&(xt.material.emissive.set(16755778),xt.material.emissiveIntensity=V.visible?2:.15)}),!!V.visible){for(let xt of g.children)for(let zt of xt.userData.lamps||[])_.push({position:zt,size:1.5});for(let xt of E.values()){let zt=dt[xt.name].shape;if(_.length>=v.instanceMatrix.count)break;if(!["cottage","lantern","mill","castle","clock","lodge","palace","gate"].includes(zt))continue;let an=xt.position.clone();an.y=zt==="lantern"?1.28:.92,zt!=="lantern"&&an.add(Dr(0,0,.98).applyQuaternion(xt.quaternion)),_.push({position:an,size:2.25})}}}function ke(){let be=Math.cos(J.angle),Te=Math.sin(J.angle),He=Ue<0&&Ne>0,Be=Y!=="edit"?Gr(ie,A,xe.selected(ye.matches?0:B),z/ue):null,it=Be?.elevation??(He?Ne>3?.704:.68:.558),lt=Math.sqrt(1-it*it),st=1/0,Lt=-1/0,xt=-1/0,zt=1/0;for(let te=0;te<Je.length;te++){if(!U(te))continue;let X=Je[te],Ie=X.x*be-X.z*Te,We=-(X.x*Te+X.z*be)*it,Ke=5.76*X.scale,Ye=5.38*X.scale*it,tt=Math.max(Ye,4.95*Math.sqrt(X.scale)*lt+X.scale*1.98*it);st=Math.min(st,Ie-Ke),Lt=Math.max(Lt,Ie+Ke),xt=Math.max(xt,We+Math.max(Ye,2.3*X.scale*it+lt*4.37)),zt=Math.min(zt,We-tt)}if(Y==="photo")for(let te of[g,M])for(let{userData:X}of te.children){let Ie=X.tip;if(!Ie)continue;let We=Ie.x*be-Ie.z*Te;st=Math.min(st,We-.6),Lt=Math.max(Lt,We+.6),zt=Math.min(zt,Ie.y*lt-(Ie.x*Te+Ie.z*be)*it)}let an=z/ue,ms=Y==="photo"?.955:Y==="edit"&&an>1?.94:1,I=(Be?Be.span/an:Math.max((Lt-st)/an,xt-zt)/ms)/J.zoom,K=Be?Be.x*be-Be.z*Te:(Lt+st)/2,re=Be?-(Be.x*Te+Be.z*be)*it+.34*lt:(xt+zt)/2;r.position.set(Te*lt*170,it*170,be*lt*170),r.lookAt(0,0,0),r.left=K-I*an/2,r.right=K+I*an/2,r.top=re+I/2,r.bottom=re-I/2,r.updateProjectionMatrix(),r.updateMatrixWorld(),T()}function ce(be){if($=0,!(!z||Pe||document.hidden)){if(l){if(o.clientWaitSync(l,0,0)===o.TIMEOUT_EXPIRED&&!o.isContextLost()){!h&&++c>=12&&(h=!0,Me()),clearTimeout(me),me=setTimeout(N,32);return}o.deleteSync(l),l=null,c=Math.max(0,c-1)}if(se(be),de){let Te=Math.min(1,Math.max(0,(be-de.start)/270)),He=E.get(de.id);He&&(He.scale.setScalar(1-.24*(1-Te)**2+.1*Math.sin(Math.PI*Te*1.75)*(1-Te)),He.position.y=.38*(1-Te)**3,H.sync(He)),Te===1||!He?(de=null,a.shadowMap.needsUpdate=!0):N()}if(d.visible){let Te=d.position.clone().add(Dr(.88*d.scale.x,.45,0).applyQuaternion(r.quaternion)).project(r);t.style.transform="translate("+Math.round((Te.x+1)*z/2-11)+"px,"+Math.round((1-Te.y)*ue/2-11)+"px)"}a.render(s,r),Y!=="edit"&&!ge&&!ye.matches&&(l=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0))}}function N(){!$&&!Pe&&($=requestAnimationFrame(ce))}function Me(){if(!ie||Pe)return;let be=n.getBoundingClientRect(),Te=be.width,He=be.height;if(!Te||!He)return;let Be=E.size>110||Ue<0&&Ne>4,it=Math.min(devicePixelRatio||1,h?1.2:Be?1.65:2,Math.sqrt((h?55e4:Be?99e4:15e5)/(Te*He))),lt=Math.round(Te*it),st=Math.round(He*it);(z!==Te||ue!==He||n.width!==lt||n.height!==st)&&(z=Te,ue=He,a.setSize(lt,st,!1),ke(),N()),(e.width!==lt||e.height!==st||e.dataset.id!==oe+Re)&&(e.width=lt,e.height=st,to(e,oe,Re),e.dataset.id=oe+Re)}function Le(be){J=be,ke(),N()}function Oe(be,Te=!0){d.visible=!!be,t.hidden=!be,be&&(d.position.set(...Q(be)),d.position.y=.07,d.scale.setScalar(dt[be.kind].r*1.14),d.material.color.set(Te?12255133:16732497),t.dataset.invalid=String(!Te),t.textContent=Te?"\u2713":"\xD7"),N()}function ve(){fe&&(s.remove(fe),fe=null);for(let be of E.values())be.visible||(be.visible=!0,H.sync(be));Oe(j)}function ee(be,Te){if(!fe){fe=Fe(be),fe.traverse(Be=>Be.castShadow=!1),s.add(fe);let He=E.get(be.id);He&&(He.visible=!1,H.sync(He))}_e(fe,be),fe.position.y=.18,Oe(be,Te)}function Ve(be,Te,He,Be,it=null,lt=null){ve();let st=qs(be),Lt=Number.isInteger(be.focus)&&st[be.focus]?be.focus:-1,xt=Lt+"|"+st.map(I=>I.theme+","+I.scale).join("|"),zt=D!==xt,an=zt||ie?.items!==be.items||Te!==oe||ie?.portrait!==be.portrait,ms=an||ie?.residents!==be.residents||ie?.resting!==be.resting||ie?.portrait!==be.portrait||Y!==He;if(A=it,xe.watch(A,lt),D=xt,Je=st,ie=be,J=be.view,Ue=Lt,oe=Te,Re=Je[Math.max(0,Ue)].theme,Ne=be.sides,Y=He,zt&&Se(),an){let I=ie.items.filter(te=>U(te.site)),K=new Map(I.map(te=>[te.id,te.kind]));ne=I.length>240?7:I.length>90?20:0;for(let[te,X]of E)(K.get(te)!==X.name||X.userData.detail!==ne)&&(s.remove(X),E.delete(te));for(let te of I){if(!E.has(te.id)){let X=Fe(te,ne);s.add(X),E.set(te.id,X)}_e(E.get(te.id),te)}Ze(I),Xe(),H.rebuild(E,he);let re=new Set(K.values());if(C.size>re.size*2+24){let te=[];for(let[X,Ie]of C)re.has(X.replace(/-(7|20)$/,""))||(te.push(Ie),C.delete(X));ec(...te)}a.shadowMap.needsUpdate=!0}if(ms){let{props:I,plans:K}=xe.update(ie,Je,oe,Y==="edit"),re=ie.items.filter(te=>U(te.site)).concat(I);P.update(ie,Je,re,oe,Y==="edit",E,M,g,K),a.shadowMap.needsUpdate=!0}j=ie.items.find(I=>I.id===Be&&U(I.site)),Oe(j),Me(),z&&ke(),N()}function $e(be,Te){let He=n.getBoundingClientRect();m.setFromCamera({x:2*(be-He.left)/He.width-1,y:1-2*(Te-He.top)/He.height},r)}function yt(be,Te){$e(be,Te);let He=m.ray.intersectPlane(x,Dr(0,0,0));if(Ue>=0){let Be=Je[Ue];return{site:Ue,x:Math.round((He.x-Be.x)*10)/10,z:Math.round((He.z-Be.z)*10)/10}}return Ya(He.x,He.z,ie)}function ut(be,Te){$e(be,Te);let He=m.intersectObjects([...E.values()],!0).find(it=>it.object.material!==p.material);if(He)return He.object.userData.copy;let Be=yt(be,Te);return ie.items.find(it=>U(it.site)&&it.site===Be.site&&Math.hypot(it.x-Be.x,it.z-Be.z)<dt[it.kind].r+.09)?.id}function jt(be,Te){let He=ut(be,Te);return E.has(He)?E.get(He).userData.site:m.intersectObjects(F,!0)[0]?.object.userData.site??-1}function Zt(be,Te){return E.get(ut(be,Te))?.name}function yn(be){if(!ye.matches){if(de){let Te=E.get(de.id);Te&&(Te.position.y=0,Te.scale.setScalar(1),H.sync(Te))}de={id:be,start:performance.now()},N()}}function _n(be,Te){let He=document.createElement("canvas");He.width=be,He.height=Te;let Be=He.getContext("2d");if(!Be)throw new Error("canvas");Be.drawImage(e,0,0,be,Te);let{width:it,height:lt}=n;try{a.setSize(be,Te,!1),a.render(s,r),Be.drawImage(n,0,0,be,Te)}finally{a.setSize(it,lt,!1),N()}if(ie.stamp||ie.brand){Be.textAlign="center",Be.fillStyle="#fff",Be.shadowColor="#143539cc",Be.shadowBlur=be*.012;let st=Math.min(be,Te);Be.font="700 "+Math.round(.048*st)+"px Nunito, sans-serif",ie.stamp&&Be.fillText(ie.name,be/2,Te-st*(ie.brand?.102:.055),be*.91),Be.font="700 "+Math.round(.028*st)+"px Nunito, sans-serif",ie.brand&&Be.fillText("ADACIK",be/2,Te-st*.05)}return new Promise((st,Lt)=>He.toBlob(xt=>{He.width=He.height=1,xt?st(xt):Lt(new Error("export"))},"image/png"))}let Hi=new ResizeObserver(Me);Hi.observe(n);function Ut(){document.hidden||N()}return document.addEventListener("visibilitychange",Ut),n.addEventListener("webglcontextlost",i),{update:Ve,preview:ee,cancelGhost:ve,setView:Le,ground:yt,hit:ut,hitInfo:Zt,siteAt:jt,residentAt(be,Te){let He=n.getBoundingClientRect();return xe.at(be-He.left,Te-He.top)},pop:yn,capture:_n,pause:le,dispose(){Pe=!0,clearTimeout(me),cancelAnimationFrame($),Hi.disconnect(),document.removeEventListener("visibilitychange",Ut),n.removeEventListener("webglcontextlost",i),l&&o.deleteSync(l),xe.dispose(),P.dispose(),H.clear(),ec(s,...C.values(),...k.values(),p,v),k.clear(),L.clear(),u.shadow.dispose(),v.dispose(),a.dispose(),a.getContext().isContextLost()||a.forceContextLoss(),e.width=e.height=1}}}function Ku(n,e,t){let i=new Map,s,r=0,a,o,l,c=()=>{let[v,_]=[...i.values()];return Math.max(1,Math.hypot(v.x-_.x,v.y-_.y))};function h(){l&&(t.current.camera(l),l=null,clearTimeout(a))}function f(v){let _=t.current;if(v.button!==0||_.blocked)return;let y=v.target.matches("[data-orbit]"),S=v.target.closest("[data-decor]");if(!y&&!S||S&&!_.rights.available.has(S.dataset.decor))return;h(),clearTimeout(o);let T=v.clientX,C=v.clientY,E={x:T,y:C};if(i.set(v.pointerId,E),(S||v.target).setPointerCapture(v.pointerId),i.size>1){e.cancelGhost();let k=s?.view||_.state.view;s={pinching:!0,dist:c(),base:k,view:k};return}let b=_.editing&&!S&&!_.tool&&e.hit(T,C),g=b&&_.state.items.find(k=>k.id===b),M=S?{id:0,kind:S.dataset.decor,turn:0}:_.tool||g;s={x:T,y:C,view:_.state.view,base:_.state.view,item:M,card:S,picked:b,object:g,touch:v.pointerType==="touch"};let R=!_.editing&&_.inspect;if((M||R)&&(!_.tool||S)){let k=s;o=setTimeout(()=>{if(k!==s||s.moved||t.current.blocked)return;let L=R?e.hitInfo(T,C):M.kind;L&&(i.clear(),s=null,t.current.suppress.current=performance.now()+500,t.current.similar(L))},530)}if(g){let k=e.ground(T,C);k.site===g.site&&(s.offset={x:g.x-k.x,z:g.z-k.z})}}function u(v,_){let y=s,S=e.ground(v,_-(y.touch&&!y.object?22:0));y.offset&&(S.x=+(S.x+y.offset.x).toFixed(1),S.z=+(S.z+y.offset.z).toFixed(1)),y.pending={...y.item,...S},e.preview(y.pending,uf(y.pending,t.current.state))}function m(v){if(!s||!i.has(v.pointerId))return;let _=v.clientX,y=v.clientY,S=s;if(i.set(v.pointerId,{x:_,y}),S.pinching){i.size===2&&(S.view={...S.base,zoom:lc(S.base.zoom*c()/S.dist,.66,2.3)},e.setView(S.view));return}!S.moved&&Math.hypot(_-S.x,y-S.y)<6||(clearTimeout(o),S.moved=!0,S.item?u(_,y):(S.view={...S.base,angle:S.base.angle-(_-S.x)*5/n.clientWidth},e.setView(S.view)))}function x(v){if(!s||!i.delete(v.pointerId))return;clearTimeout(o);let _=t.current,y=s;if(!(y.pinching&&i.size)){if(s=null,v.type==="pointercancel"){e.cancelGhost(),e.setView(_.state.view);return}y.card&&(_.suppress.current=y.moved?performance.now()+360:0),y.pinching||y.moved&&!y.item?_.camera(y.view):y.moved&&y.item?(e.cancelGhost(),_.drop(y.pending)):y.card||(_.tool?_.drop({..._.tool,...e.ground(v.clientX,v.clientY)}):_.editing?_.select(y.picked||null):_.hidden?_.show():_.tap(v.clientX,v.clientY)?r=0:performance.now()-r<330&&r?(_.reset(),r=0):r=performance.now())}}function w(v){if(!v.target.matches("[data-orbit]")||t.current.blocked)return;v.preventDefault();let _=l||t.current.state.view;l={..._,zoom:lc(_.zoom*Math.exp(-v.deltaY*.0013),.66,2.3)},e.setView(l),clearTimeout(a),a=setTimeout(h,130)}function p(){clearTimeout(o),i.clear(),s=null,e.cancelGhost(),e.setView(t.current.state.view)}let d={pointerdown:f,pointermove:m,pointerup:x,pointercancel:x,wheel:w};for(let[v,_]of Object.entries(d))n.addEventListener(v,_,{passive:!1});return window.addEventListener("blur",p),()=>{clearTimeout(o),clearTimeout(a),window.removeEventListener("blur",p);for(let[v,_]of Object.entries(d))n.removeEventListener(v,_)}}var In=Mn(za(),1);var cs=Mn(pi(),1),$u={compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.5 7.5l-3 6-6 3 3-6zM10.5 10.5l3 3",camera:"M2 9q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0",edit:"m15 5 4 4M4 16 17 3l4 4L8 20l-5 1z",close:"m5 5 14 14M5 19 19 5",eye:"M1 12Q12 -3 23 12Q12 27 1 12ZM15 12a3 3 0 1 0 -6 0 3 3 0 0 0 6 0",moon:"M20.5 14.2a9 9 0 0 1-10.7-10.7 9 9 0 1 0 10.7 10.7ZM18 3v5m-2.5-2.5h5",sun:"M18 12a6 6 0 1 0-12 0 6 6 0 0 0 12 0M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5",seed:"M12 21v-9q-1-9-10-9 0 10 10 10M12 17q0-11 10-11 0 10-10 10",hammer:"M9.5 4.5 13 2q2-1 4 1l5 5-4 4-1-1-2 2-4-4-1 1-3-3ZM12 10 2 20l2 2 10-10",copy:"M8 8h13v13H8ZM4 16H3V3h13v1",move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",trash:"M3 6h18m-13 0V3h8v3M5 6l1 15h12l1-15M10 10v7m4-7v7",share:"M12 14V2M8 6l4-4 4 4M5 10H3v11h18V10h-2",downfile:"M12 15V2M8 11l4 4 4-4M3 16v5h18v-5",center:"M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0"};function nt({name:n}){return $u[n]?(0,cs.jsx)("svg",{className:"gi gi-"+n,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,cs.jsx)("path",{d:$u[n]})}):(0,cs.jsx)(nf,{name:n})}function hs({icon:n,label:e,click:t,children:i}){return(0,cs.jsx)("button",{className:"gr","aria-label":e,title:e,onClick:t,children:i||(0,cs.jsx)(nt,{name:n})})}function ju(){return(0,cs.jsx)("svg",{"aria-hidden":"true",className:"g-swipe",viewBox:"0 0 108 52",fill:"none",stroke:"white",strokeWidth:"3.1",strokeLinecap:"round",strokeLinejoin:"round",children:(0,cs.jsx)("path",{d:"M6 12q48-18 96 0M12 3l-6 9 11 2M96 3l6 9-11 2M49 32V16c0-5 7-5 7 0v10q3-5 6 0 4-4 7 2 6-1 5 6l-2 9q-2 6-11 6-9 1-14-7l-6-9q-2-5 3-4l5 6"})})}var ze=Mn(pi(),1),ty="./folk.webp",Oh=["\xD6zg\xFCn","G\xF6k mavisi","G\xFCl","Bal"],Bh=n=>n?"Ada "+n:"Ana ada",ny={gardener:"#65a847",fisher:"#e48d30",reader:"#a96543",walker:"#258f86"},Qu="Bu adada d\xF6rt sakin var. \xD6nce birini ta\u015F\u0131 veya dinlendir.";function zh(){return(0,ze.jsxs)("svg",{className:"gi gi-people",width:"28",height:"28",viewBox:"0 0 32 32",fill:"currentColor","aria-hidden":"true",children:[(0,ze.jsx)("circle",{cx:"11",cy:"10",r:"6"}),(0,ze.jsx)("path",{d:"M2 24a9 8 0 0 1 18 0v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"}),(0,ze.jsx)("path",{d:"M18.4 14.8a7.7 7.7 0 0 0 .25-9.2 5.8 5.8 0 1 1-.25 9.2ZM18.7 17.6C25 15 30 19 30 24v2a2 2 0 0 1-2 2h-6.5c1-3.9.2-8.1-2.8-10.4Z"})]})}function ep({person:n}){let e=n.index,t=e%4*100/3+"% "+Math.floor(e/4)*100/3+"%";return(0,ze.jsx)("span",{className:"folk-face","aria-hidden":"true",style:{"--tint":qn[n.world].sky},children:(0,ze.jsx)("i",{style:{backgroundImage:"url("+ty+")",backgroundPosition:t}})})}function iy({person:n,open:e,state:t,light:i}){let s=n.active&&n.unlocked;return(0,ze.jsxs)("button",{className:"folk-row",onClick:()=>e(n.id),"aria-label":n.name,"data-resident":n.id,children:[(0,ze.jsx)(ep,{person:n}),(0,ze.jsxs)("span",{children:[(0,ze.jsx)("strong",{children:n.name}),(0,ze.jsx)("small",{children:s?Br(n,i,t):n.unlocked?n.job:n.requirement})]}),s?(0,ze.jsx)("em",{children:Bh(n.site)}):n.unlocked?(0,ze.jsx)("em",{className:"folk-away",children:"Davet et"}):(0,ze.jsx)(nt,{name:"lock"}),(0,ze.jsx)(nt,{name:"next"})]})}function sy({people:n,choose:e,state:t,light:i,unlocked:s,trial:r,example:a}){let o=[["Adanda",n.filter(l=>l.unlocked&&l.active)],["Davet edebilirsin",n.filter(l=>l.unlocked&&!l.active)],["Ke\u015Ffedilecek sakinler",n.filter(l=>!l.unlocked)]];return(0,ze.jsxs)(ze.Fragment,{children:[!a&&(0,ze.jsxs)("section",{className:"folk-visit","aria-label":"Bulutk\xF6y \xF6rne\u011Fi",children:[(0,ze.jsx)("strong",{children:"Bulutk\xF6y\u2019\xFC gez"}),(0,ze.jsxs)("a",{href:"?deneme=gunduz",children:[(0,ze.jsx)(nt,{name:"sun"}),"G\xFCnd\xFCz"]}),(0,ze.jsxs)("a",{href:"?deneme=gece",children:[(0,ze.jsx)(nt,{name:"moon"}),"Gece"]})]}),!s&&(0,ze.jsx)("p",{className:"folk-help",children:"Bahar\u2019\u0131n ilk 10 b\xF6l\xFCm\xFCn\xFC tamamlay\u0131nca Filiz, \xC7\u0131nar, F\u0131nd\u0131k ve Atlas adana gelir."}),o.map(([l,c])=>c.length>0&&(0,ze.jsxs)("section",{className:"folk-group",children:[(0,ze.jsxs)("h3",{children:[l," ",(0,ze.jsx)("span",{children:c.length})]}),c.map(h=>(0,ze.jsx)(iy,{person:h,open:e,light:i,state:t},h.id))]},l)),r&&(0,ze.jsxs)("a",{className:"folk-return",href:"./",children:["Kendi oyunuma d\xF6n ",(0,ze.jsx)(nt,{name:"next"})]})]})}function ry({index:n,person:e,selected:t,onPick:i}){let s=[ny[e.role],"#53b6ea","#ed8299","#ffc343"];return(0,ze.jsxs)("button",{type:"button","aria-label":Oh[n],"aria-pressed":t,onClick:()=>i(n),children:[(0,ze.jsxs)("svg",{viewBox:"0 0 40 38","aria-hidden":"true",children:[(0,ze.jsx)("path",{d:"M13 3Q20 7 27 3L38 10 33 19 29.5 16 30 34Q20 36 10 34L10.5 16 7 19 2 10Z",fill:s[n],stroke:"#1a584939",strokeWidth:"2",strokeLinejoin:"round"}),(0,ze.jsx)("path",{d:"M14 4q6 10 12 0M5 9l-2 2 5 6M35 9l2 2-5 6M12 32h16",fill:"none",stroke:"#ffffff88",strokeWidth:"2.7"}),(0,ze.jsx)("path",{d:"M17 19q-.2-5 8-5-.4 7-7 6l-2 3",fill:"#fffacd",stroke:"#fffacd"})]}),Oh[n],t&&(0,ze.jsx)("i",{children:(0,ze.jsx)(nt,{name:"check"})})]})}function ay({person:n,people:e,state:t,rights:i,light:s,commit:r,find:a}){let[o,l]=(0,In.useState)(n.name),[c,h]=(0,In.useState)(n.outfit),[f,u]=(0,In.useState)(n.site),[m,x]=(0,In.useState)(""),w=(0,In.useRef)(),p=Array.from({length:t.sides+1},(y,S)=>e.filter(T=>T.unlocked&&T.active&&T.site===S&&T.id!==n.id).length),d=p[f]>=4,v=i.unlocked&&n.unlocked;function _(y){let S=Za(o);if(!S){w.current.focus(),x("Bir isim yaz.");return}if(y&&d){x(Qu);return}let T=sf(t,i,n.id,{active:y,site:f,outfit:c,name:S});if(!T){x("Ad\u0131 ve ada se\xE7imini kontrol et.");return}r(T,n.id,y)}return(0,ze.jsxs)(ze.Fragment,{children:[(0,ze.jsxs)("div",{className:"folk-profile",children:[(0,ze.jsx)(ep,{person:n}),(0,ze.jsxs)("div",{children:[(0,ze.jsx)("strong",{children:n.name}),(0,ze.jsxs)("small",{children:[n.job," \xB7 ",qn[n.world].name]})]}),v&&n.active&&(0,ze.jsxs)("button",{onClick:()=>a(n),children:[(0,ze.jsx)(nt,{name:"center"}),"Adada bul"]})]}),(0,ze.jsx)("div",{className:"folk-routine",children:["day","night"].map(y=>(0,ze.jsxs)("div",{className:s==="night"==(y==="night")?"folk-now":"",children:[(0,ze.jsx)(nt,{name:y==="day"?"sun":"moon"}),(0,ze.jsx)("span",{children:Br({...n,active:!0,site:f},y,t)})]},y))}),v?(0,ze.jsxs)("form",{className:"folk-details",onSubmit:y=>{y.preventDefault(),_(n.active)},children:[(0,ze.jsxs)("label",{className:"folk-name",children:[(0,ze.jsx)("span",{children:"Sakinin ad\u0131"}),(0,ze.jsx)("input",{ref:w,"aria-label":"Sakinin ad\u0131",autoComplete:"off",autoCapitalize:"words",enterKeyHint:"done",onFocus:y=>y.target.select(),value:o,onChange:y=>{x(""),l(Array.from(y.target.value).slice(0,16).join(""))}}),(0,ze.jsx)(nt,{name:"edit"})]}),(0,ze.jsxs)("fieldset",{children:[(0,ze.jsx)("legend",{children:"K\u0131yafet"}),(0,ze.jsx)("div",{className:"folk-clothes",children:Oh.map((y,S)=>(0,ze.jsx)(ry,{index:S,person:n,selected:S===c,onPick:h},y))})]}),(0,ze.jsxs)("fieldset",{children:[(0,ze.jsx)("legend",{children:"Ya\u015Fad\u0131\u011F\u0131 ada"}),(0,ze.jsx)("div",{className:"folk-sites",children:p.map((y,S)=>(0,ze.jsxs)("button",{type:"button","aria-label":Bh(S),"aria-pressed":f===S,onClick:()=>{u(S),x("")},children:[(0,ze.jsx)("i",{style:{background:qn[t.themes[S]].sky}}),Bh(S)," ",(0,ze.jsxs)("small",{children:[y+Number(n.active&&S===f&&y<4),"/4"]})]},S))})]}),(m||d)&&(0,ze.jsx)("p",{className:"folk-help",role:"status",children:m||Qu}),(0,ze.jsxs)("div",{className:"folk-actions",children:[(0,ze.jsxs)("button",{type:"button",className:n.active?"folk-rest":"gp",onClick:()=>_(!n.active),children:[(0,ze.jsx)(nt,{name:n.active?"moon":"island"}),n.active?"Dinlendir":"Davet et"]}),(0,ze.jsx)("button",{type:"submit",className:n.active?"gp":"folk-rest",children:"Kaydet"})]})]}):(0,ze.jsxs)("p",{className:"folk-help",children:[(0,ze.jsx)(nt,{name:"lock"}),n.requirement||"Bahar\u2019\u0131n ilk 10 b\xF6l\xFCm\xFCn\xFC tamamla."]})]})}function Vh({people:n,initial:e,close:t,state:i,rights:s,light:r,commit:a,find:o,trial:l,example:c}){let[h,f]=(0,In.useState)(e),u=n.find(v=>v.id===h),m=(0,In.useRef)(),x=(0,In.useRef)(),w=(0,In.useRef)(0);(0,In.useLayoutEffect)(()=>{let v=document.activeElement;return m.current.focus({preventScroll:!0}),()=>v?.focus({preventScroll:!0})},[]),(0,In.useLayoutEffect)(()=>{x.current.scrollTop=u?0:w.current,m.current.focus({preventScroll:!0})},[h]);let p=()=>h?f(null):t();function d(v){if(v.key==="Escape")v.preventDefault(),v.stopPropagation(),p();else if(v.key==="Tab"){let _=v.currentTarget.querySelectorAll("button:not(:disabled), a[href], input"),y=_[0],S=_[_.length-1];document.activeElement===(v.shiftKey?y:S)&&(v.preventDefault(),(v.shiftKey?S:y).focus())}}return(0,ze.jsx)("div",{className:"g-dim folk-shade",onClick:v=>{v.target===v.currentTarget&&t()},children:(0,ze.jsxs)("section",{className:"folk-drawer",role:"dialog","aria-modal":"true","aria-labelledby":"folk-heading",onKeyDown:d,children:[(0,ze.jsxs)("header",{children:[u?(0,ze.jsx)("button",{className:"gr","aria-label":"Sakinlere d\xF6n",onClick:p,children:(0,ze.jsx)(nt,{name:"back"})}):(0,ze.jsx)("span",{children:(0,ze.jsx)(zh,{})}),(0,ze.jsx)("h2",{id:"folk-heading",children:u?"Ada sakini":"Sakinler"}),(0,ze.jsx)("button",{ref:m,className:"gr","aria-label":"Kapat",onClick:t,children:(0,ze.jsx)(nt,{name:"close"})})]}),(0,ze.jsx)("div",{ref:x,className:"folk-body",children:u?(0,ze.jsx)(ay,{person:u,people:n,state:i,light:r,rights:s,commit:a,find:o},h):(0,ze.jsx)(sy,{people:n,choose:v=>{w.current=x.current.scrollTop,f(v)},state:i,light:r,unlocked:s.unlocked,trial:l,example:c})})]})})}var At=Mn(za(),1);var De=Mn(pi(),1),ds="\xD6d\xFCller",np=[ds,"Do\u011Fa","Yap\u0131lar","Hayvanlar","Adalar",...af.filter(n=>![ds,"Do\u011Fa","Yap\u0131lar","Hayvanlar","Adalar"].includes(n))],oy=["T\xFCm\xFC","S\xFCreli","Kal\u0131c\u0131","Yar\u0131\u015Fma"],tp=["compact","half","full"],Ws=24,Yh=Object.values(dt),Hh=n=>n.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("\u0131","i").trim(),Gh=new Map,Wh=new Map;for(let n of Yh){let e=Hh(n.name),t=Hh([n.category,n.group,n.slot?qn[n.world].name:ds].join(" "));Gh.set(n.kind,{name:e,text:e+" "+t}),Wh.set(n.base,(Wh.get(n.base)||0)+1)}var ly=Object.fromEntries(np.map(n=>[n,["T\xFCm\xFC",...new Set(Yh.filter(e=>e.category===n&&e.group).map(e=>e.group))]])),Xh=n=>n.temporary||n.category===ds||n.contest||n.trophy,ip={\u00D6d\u00FCller:"M3 11h18v10H3zM2 7h20v4H2zM12 7v14M12 7c-8 0-8-5-5-5s5 5 5 5c8 0 8-5 5-5s-5 5-5 5",Hayvanlar:"M7 13q5-7 10 0c6 6 2 10-3 7q-2-1-4 0c-5 3-9-1-3-7M4 12a2 2.7 0 1 0 0-5.4A2 2.7 0 1 0 4 12M20 12a2 2.7 0 1 1 0-5.4A2 2.7 0 1 1 20 12M9 7.5a2 2.8 0 1 0 0-5.6 2 2.8 0 1 0 0 5.6M15 7.5a2 2.8 0 1 0 0-5.6 2 2.8 0 1 0 0 5.6",Do\u011Fa:"M12 21v-7Q2 14 2 4q10 0 10 10v3q10 0 10-10-10 0-10 10",Yap\u0131lar:"M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9",heart:"M12 21C8 18 2 13 2 8A5.4 5.4 0 0 1 12 5a5.4 5.4 0 0 1 10 3q0 5-10 13Z",search:"M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M15.3 15.3 22 22",filter:"M2 7h11m6 0h3M2 17h3m6 0h11M19 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M11 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0",clock:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",layers:"m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"};function fs({name:n,fill:e}){return(0,De.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:e?"currentColor":"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2.15",children:(0,De.jsx)("path",{d:ip[n]})})}var nc=new Map;function qh(n){try{let e=nc.get(n)||JSON.parse(localStorage.getItem(n));if(Array.isArray(e))return e.filter(t=>Object.prototype.hasOwnProperty.call(dt,t))}catch{}return nc.get(n)||[]}function sp(n,e){try{localStorage.setItem(n,JSON.stringify(e)),nc.delete(n)}catch{nc.set(n,e)}}function rp(n,e){let t=n+":recent";sp(t,[e,...qh(t).filter(i=>i!==e)].slice(0,15))}function cy(n){let e=Math.ceil(n/6e4);return e>1440?Math.ceil(e/1440)+" g\xFCn":e>60?Math.ceil(e/60)+" sa.":Math.max(1,e)+" dk."}function hy({kind:n,hub:e}){let t=(0,At.useRef)(null);return(0,At.useEffect)(()=>{let i=t.current,s,r=!1;function a(){clearTimeout(s);let l=r&&!document.hidden;i.classList.toggle("g-pop",l),l&&(s=setTimeout(()=>e.seen(n),1020))}let o=new IntersectionObserver(([l])=>{r=l.intersectionRatio>=.63,a()},{threshold:.63});return o.observe(i),document.addEventListener("visibilitychange",a),()=>{o.disconnect(),clearTimeout(s),document.removeEventListener("visibilitychange",a)}},[n,e]),(0,De.jsxs)("span",{ref:t,className:"g-reveal","aria-hidden":"true",children:[(0,De.jsx)("i",{children:(0,De.jsx)(nt,{name:"lock"})}),(0,De.jsx)("i",{children:(0,De.jsx)(nt,{name:"lock"})})]})}function fy({item:n,count:e,showFamily:t,reward:i,pending:s,hub:r,open:a,favorite:o,like:l,active:c,pick:h}){return(0,De.jsxs)("div",{className:"g-card"+(c?" g-picked":""),children:[(0,De.jsxs)("button",{className:"g-tile"+(a?"":" g-locked"),"aria-label":n.name,title:n.name,"aria-pressed":c,"data-decor":n.kind,onClick:h,children:[(0,De.jsx)("span",{className:"g-art",children:(0,De.jsx)(yf,{kind:n.kind})}),(0,De.jsx)("span",{className:"g-card-label",children:n.name}),!!Xh(n)&&(0,De.jsx)("small",{children:i&&!i.permanent?i.active?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(fs,{name:"clock"}),cy(i.remaining)]}):"S\xFCre doldu":n.temporary&&!i&&!a?n.kind.startsWith("day")?"G\xFCnl\xFCk":"Haftal\u0131k":n.trophy||n.contest?"Yar\u0131\u015Fma":"Kal\u0131c\u0131"}),!a&&(0,De.jsx)("span",{className:"g-lock",children:(0,De.jsx)(nt,{name:"lock"})}),s&&(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("b",{className:"g-fresh",children:"Yeni"}),(0,De.jsx)(hy,{kind:n.kind,hub:r})]})]}),(0,De.jsx)("button",{className:"g-like","aria-pressed":o,"aria-label":n.name+(o?" favorilerden \xE7\u0131kar":" favorilere ekle"),onClick:l,children:(0,De.jsx)(fs,{name:"heart",fill:o})}),e>1&&(0,De.jsxs)("button",{className:"g-styles","aria-label":n.name+" g\xF6r\xFCn\xFCmleri \xB7 "+e,onClick:t,children:[(0,De.jsx)(fs,{name:"layers"}),e]})]})}function dy({reward:n,restore:e,place:t}){return(0,De.jsxs)("footer",{className:"g-ownership",children:[(0,De.jsxs)("div",{children:[(0,De.jsx)("span",{children:"Kal\u0131c\u0131 sahiplik"}),(0,De.jsxs)("strong",{children:[n.count,"/5"]})]}),(0,De.jsx)("div",{className:"g-checks","aria-hidden":"true",children:[1,2,3,4,5].map(i=>(0,De.jsx)("i",{className:n.count>=i?"checked":"",children:n.count>=i&&(0,De.jsx)(nt,{name:"check"})},i))}),n.active?(0,De.jsxs)("div",{className:"g-reward-controls",children:[(0,De.jsx)("button",{className:"gp",onClick:t,children:"Yerle\u015Ftir"}),e&&(0,De.jsx)("button",{className:"g-restore",onClick:e,children:"Eski yerine koy"})]}):(0,De.jsx)("span",{children:"Tekrar kazan"})]})}function Zh({storage:n,demo:e,hub:t,rewards:i,pending:s,recover:r,rights:a,category:o,tab:l,dock:c,resize:h,similar:f,suggest:u,busy:m,previous:x,canUndo:w,done:p,suppress:d,tool:v,selected:_,setTool:y,clear:S,tell:T,children:C,actions:E}){let[b,g]=(0,At.useState)(()=>qh(n+":favorites")),[M,R]=(0,At.useState)(""),[k,L]=(0,At.useState)(""),[F,H]=(0,At.useState)(""),[V,G]=(0,At.useState)(e&&o===ds?"S\xFCreli":"T\xFCm\xFC"),[Z,ye]=(0,At.useState)(""),[J,ie]=(0,At.useState)(""),[oe,z]=(0,At.useState)(!1),[ue,Y]=(0,At.useState)(""),[$,de]=(0,At.useState)(0),[Re]=(0,At.useState)(()=>new Map(s.map((ce,N)=>[ce,N]))),Ne=(0,At.useMemo)(()=>new Set(s),[s]),Ue=(0,At.useRef)(),Je=(0,At.useRef)(),D=(0,At.useRef)(),ne=(0,At.useRef)(!1),pe=(0,At.useRef)(),j=Hh(F),fe=!!Z&&o===ds,Pe=!!(j||M||k||f||fe),me=c==="compact",ge=o==="Adalar",he=o===ds?oy:ly[o],{available:xe}=a;function P(){S(),u(""),Y(""),L(""),G("T\xFCm\xFC"),de(0)}function A(){P(),z(!1),R(""),H(""),ye(""),ie("")}(0,At.useEffect)(()=>{f&&(H(""),L(""),R(""),ye(""),ie(""),z(!1),G("T\xFCm\xFC"),Y(""),de(0))},[f]);function B(ce){A(),l(ce),ce==="Adalar"?h("compact"):me&&h("half")}function O(ce){let N=b.includes(ce)?b.filter(Me=>Me!==ce):[ce,...b];sp(n+":favorites",N),g(N)}function Q(){P(),z(!1),H(""),R(M==="Favoriler"?"":"Favoriler")}let U=(0,At.useMemo)(()=>{let ce=M==="Son kullan\u0131lanlar"?qh(n+":recent"):[],N=dt[f],Me=j.split(/\s+/),Le=Yh.filter(ee=>{let{kind:Ve}=ee;return k?ee.base===k:M==="Son kullan\u0131lanlar"&&!ce.includes(Ve)||M==="Favoriler"&&!b.includes(Ve)||M==="Yeni"&&!Re.has(Ve)&&!Ne.has(Ve)||Z&&(!ee.slot||ee.world!==Number(Z))||J&&xe.has(Ve)!==(J==="open")?!1:N?ee.shape===N.shape||ee.group===N.group:j&&!Me.every($e=>Gh.get(Ve).text.includes($e))?!1:Pe?!0:o!==ds?ee.category===o&&(V==="T\xFCm\xFC"||ee.group===V):Xh(ee)?V==="S\xFCreli"?ee.temporary&&!i[Ve]?.permanent:V==="Kal\u0131c\u0131"?(!ee.temporary||i[Ve]?.permanent)&&!ee.trophy&&!ee.contest:V==="Yar\u0131\u015Fma"?ee.trophy||ee.contest:!0:!1});function Oe(ee){return k?ee.style:ce.length?ce.indexOf(ee.kind):f===ee.kind?-4:Re.has(ee.kind)?-3+Re.get(ee.kind)/Re.size:Ne.has(ee.kind)||j&&Gh.get(ee.kind).name===j?-2:xe.has(ee.kind)?i[ee.kind]?.active?-1:0:i[ee.kind]?1:2}Le.sort((ee,Ve)=>Oe(ee)-Oe(Ve));let ve=new Map;for(let ee of Le)Pe||Xh(ee)?ve.set(ee.kind,{item:ee,count:1}):ve.has(ee.base)?(Re.has(ee.kind)||Ne.has(ee.kind))&&ve.set("new-"+ee.kind,{item:ee,count:1}):ve.set(ee.base,{item:ee,count:Wh.get(ee.base)});return[...ve.values()]},[o,V,j,M,k,Z,J,f,i,xe,Re,b,Ne,n,Pe]),se=Math.min($,Math.floor(Math.max(0,U.length-1)/Ws)*Ws),le=U.slice(se,se+Ws),Ae=le.find(({item:ce})=>ce.kind===ue)?.item||le[0]?.item,Fe=Ae&&i[Ae.kind];function _e(ce){if(!xe.has(ce.kind)){T(Vr(ce,a));return}y({id:0,kind:ce.kind,turn:0})}function Se(ce,N){ce.detail&&performance.now()<d.current||(S(),Y(N.kind),N.temporary&&i[N.kind]?(xe.has(N.kind)||T(Vr(N,a)),me&&h("half")):_e(N))}(0,At.useLayoutEffect)(()=>{Ue.current&&(Ue.current.scrollTop=0,Ue.current.scrollLeft=0),pe.current&&(pe.current.scrollLeft=0)},[o,j,M,f,k,Z,J,se]),(0,At.useLayoutEffect)(()=>{Ue.current&&(Ue.current.scrollTop=0,Ue.current.scrollLeft=0)},[V]),(0,At.useLayoutEffect)(()=>{D.current?.querySelector('.g-cats [aria-pressed="true"]')?.scrollIntoView({block:"nearest",inline:"nearest"})},[o,Pe]);function Ze(ce){h(ce),ce==="compact"&&z(!1)}function Xe(ce){if(!Je.current)return;let N=Je.current.y-ce.clientY,Me=tp.indexOf(c);if(Je.current=null,ne.current=Math.abs(N)>24,ne.current){let Le=Math.abs(N)>205?2:1;Ze(tp[Math.min(2,Math.max(0,Me+Math.sign(N)*Le))])}}function ke(ce){de(se+ce*Ws),Y("")}return(0,De.jsxs)("section",{className:"g-sheet","aria-label":"Dekorasyon paneli",ref:D,onWheel:ce=>{let N=ce.target.closest(".g-cats, .g-sub, .g-items, .g-locations");N&&N.scrollWidth>N.clientWidth&&!ce.deltaX&&!ce.shiftKey&&(N.scrollLeft+=ce.deltaY)},children:[(0,De.jsxs)("header",{onPointerDown:ce=>{ce.button!==0||ce.target.closest("button:not(.g-handle)")||(Je.current={y:ce.clientY},ce.target.setPointerCapture(ce.pointerId))},onPointerUp:Xe,onPointerCancel:()=>{Je.current=null},children:[(0,De.jsx)("button",{className:"g-handle","aria-label":c==="full"?"Paneli k\xFC\xE7\xFClt":"Paneli geni\u015Flet",onClick:ce=>{(!ce.detail||!ne.current)&&Ze(c==="compact"?"half":c==="half"?"full":"half")}}),(0,De.jsx)("h2",{children:"Dekorasyonlar"}),e&&!me&&(0,De.jsx)("small",{className:"g-demo",children:"Deneme"}),me&&!ge&&(0,De.jsx)("button",{"aria-label":"Dekor ara",className:"g-enlarge",onClick:()=>h("half"),children:(0,De.jsx)(fs,{name:"search"})}),(0,De.jsx)("button",{"aria-label":"D\xFCzenlemeyi geri al",className:"g-revert",disabled:!w,onClick:x,children:(0,De.jsx)(nt,{name:"undo"})}),(0,De.jsx)("button",{className:"gp",onClick:p,children:"Bitti"})]}),!me&&!ge&&(0,De.jsxs)("div",{className:"g-search",children:[(0,De.jsxs)("label",{children:[(0,De.jsx)(fs,{name:"search"}),(0,De.jsx)("input",{type:"search","aria-label":"Dekor ara",placeholder:"Dekor ara",autoComplete:"off",value:F,onChange:ce=>{P(),H(ce.target.value),z(!1)}})]}),(0,De.jsx)("button",{className:"gr","aria-pressed":M==="Favoriler","aria-label":"Favoriler",onClick:Q,children:(0,De.jsx)(fs,{name:"heart",fill:M==="Favoriler"})}),(0,De.jsxs)("button",{className:"gr","aria-pressed":oe,"aria-label":"Filtreler",onClick:()=>z(!oe),children:[(0,De.jsx)(fs,{name:"filter"}),(J||Z||M)&&(0,De.jsx)("i",{className:"g-new-dot"})]})]}),oe&&!ge&&(0,De.jsxs)("div",{className:"g-filters",children:[(0,De.jsx)("div",{children:["Son kullan\u0131lanlar","Yeni"].map(ce=>(0,De.jsx)("button",{"aria-pressed":M===ce,onClick:()=>{P(),R(M===ce?"":ce),H(""),z(!1)},children:ce},ce))}),(0,De.jsxs)("select",{"aria-label":"D\xFCnya",value:Z,onChange:ce=>{P(),ye(ce.target.value),z(!1)},children:[(0,De.jsx)("option",{value:"",children:"T\xFCm d\xFCnyalar"}),qn.map(({name:ce},N)=>(0,De.jsx)("option",{value:N,children:ce},ce))]}),(0,De.jsxs)("select",{"aria-label":"Kilit durumu",value:J,onChange:ce=>{P(),ie(ce.target.value),z(!1)},children:[(0,De.jsx)("option",{value:"",children:"T\xFCm dekorlar"}),(0,De.jsx)("option",{value:"open",children:"A\xE7\u0131k"}),(0,De.jsx)("option",{value:"locked",children:"Kilitli"})]}),(0,De.jsxs)("div",{children:[(0,De.jsx)("button",{onClick:A,children:"Temizle"}),(0,De.jsx)("button",{className:"gp",onClick:()=>z(!1),children:"Uygula"})]})]}),(0,De.jsx)("div",{className:"g-cats","aria-label":"Kategoriler",children:np.map(ce=>(0,De.jsxs)("button",{"aria-pressed":!Pe&&o===ce,onClick:()=>B(ce),children:[ip[ce]?(0,De.jsx)(fs,{name:ce}):ce==="Adalar"?(0,De.jsx)(nt,{name:"island"}):null,ce,s.some(N=>dt[N].category===ce)&&(0,De.jsx)("i",{className:"g-new-dot"})]},ce))}),ge?C:(0,De.jsxs)(De.Fragment,{children:[Pe?(0,De.jsxs)("div",{className:"g-sub g-results",children:[(0,De.jsx)("button",{"aria-label":"Listeye d\xF6n",onClick:A,children:(0,De.jsx)(nt,{name:"back"})}),(0,De.jsxs)("span",{children:[k?dt[k].name+" \xB7 G\xF6r\xFCn\xFCmler":f?"Benzer dekorlar":M||(fe?qn[Number(Z)].name:"Arama")," ","\xB7 ",U.length]}),(se>0||U.length>Ws)&&(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("button",{"aria-label":"\xD6nceki sayfa",onClick:()=>ke(-1),disabled:!se,children:(0,De.jsx)(nt,{name:"back"})}),(0,De.jsx)("button",{"aria-label":"Sonraki sayfa",onClick:()=>ke(1),disabled:se+Ws>=U.length,children:(0,De.jsx)(nt,{name:"next"})})]})]}):!me&&(0,De.jsx)("div",{className:"g-sub",ref:pe,children:he.map(ce=>(0,De.jsx)("button",{"aria-pressed":V===ce,onClick:N=>{P(),G(ce),N.currentTarget.scrollIntoView({block:"nearest",inline:"nearest"})},children:ce==="\xC7i\xE7ekler"?"K\u0131r bitkileri":ce},ce))}),(0,De.jsxs)("div",{ref:Ue,className:"g-items",children:[!Pe&&se>0&&(0,De.jsxs)("button",{className:"g-pages",onClick:()=>ke(-1),children:[(0,De.jsx)(nt,{name:"back"}),"\xD6nceki"]}),le.map(({item:ce,count:N})=>(0,De.jsx)(fy,{item:ce,count:N,open:xe.has(ce.kind),pending:!m&&!oe&&Ne.has(ce.kind),hub:t,active:(v?.kind||_?.kind||ue||Fe&&Ae?.kind)===ce.kind,reward:i[ce.kind],favorite:b.includes(ce.kind),like:()=>O(ce.kind),showFamily:()=>{P(),L(ce.base),me&&h("half")},pick:Me=>Se(Me,ce)},ce.kind)),!Pe&&se+Ws<U.length&&(0,De.jsxs)("button",{className:"g-pages",onClick:()=>ke(1),children:["Sonraki",(0,De.jsx)(nt,{name:"next"})]}),!le.length&&(0,De.jsxs)("div",{className:"g-empty",children:[M==="Favoriler"?"Sevdi\u011Fin dekorlar\u0131 kalbe dokunarak ekle.":M==="Son kullan\u0131lanlar"?"Kulland\u0131\u011F\u0131n son 15 dekor burada g\xF6r\xFCnecek.":M==="Yeni"?"T\xFCm yeni dekorlar\u0131n\u0131 g\xF6rd\xFCn.":"E\u015Fle\u015Fen dekor yok.",(0,De.jsx)("button",{onClick:A,children:"Temizle"})]})]})]}),E||(!me&&Fe?(0,De.jsx)(dy,{reward:Fe,place:()=>_e(Ae),restore:t?.recoverable(Ae.kind)>0?()=>r(Ae.kind):null}):(0,De.jsx)("div",{className:"g-actions",children:(0,De.jsx)("span",{children:k?"Bir g\xF6r\xFCn\xFCm se\xE7ip adana ekle.":c==="full"?"Benzerlerini g\xF6rmek i\xE7in bir dekora bas\u0131l\u0131 tut.":"Dekoru adaya s\xFCr\xFCkle veya se\xE7ip bir yere dokun."})}))]})}var kt=Mn(za(),1);var Nr=(n,...e)=>e.map(t=>[n,...t]),hn=(...n)=>Nr("daisy",...n),Si=(...n)=>Nr("lantern",...n),Gt=(...n)=>Nr("path",...n);function us(n,e,...t){let i=Ys(),s={...Xa(),name:n,time:e,sides:t.length-1,items:[],next:1};s.theme=t[0].theme;for(let[r,{theme:a,size:o=0}]of t.entries())s.themes[r]=a,s.sizes[r]=o;for(let[r,{layout:a}]of t.entries())for(let[o,l,c,h=0]of a)s=qa(s,{id:0,kind:o,x:l,z:c,turn:h,site:r},i)??s;return s}function uy(){return us("Bulutk\xF6y","day",{theme:0,size:1,layout:[["oak",-2.9,-4.5],["clock",1.65,-4.45],["sakura",4.5,-3.5],["sapling",-5.1,-3.25],["cottage",-.65,-3.45,7],["cottage",-4.35,-.95,7],["cottage",4.45,-.5,1],["cottage",.78,3.74,1],["brook",3.8,3.6],["well",-3.85,2.95],["bench",.85,5.95],["rabbit",-1.55,5.15,7],["rabbit",-.75,5.35,1],...hn([0,0],[.76,-.26],[-.76,-.26],[.43,.66],[-.43,.66]),...Gt([-1.5,-.1],[-1.25,-.85],[-.7,-1.38],[0,-1.53],[.7,-1.38],[1.25,-.85],[1.5,-.1],[1.38,.6],[.83,1.31],[0,1.36],[-.83,1.31],[-1.38,.6]),...Gt([-2.2,.1],[-2.91,.28],[-3.48,.76],[-4.21,.8],[-4.95,.85],[-5.7,.7],[-6.4,.42]),...Gt([2.22,.14],[2.89,.45],[3.46,.95],[4.14,1.24],[4.92,1.28],[5.65,1.1],[6.32,.72]),...Gt([-.35,2],[-.98,2.4],[-1.55,2.87],[-2.05,3.44],[-2.59,3.93],[-3.1,4.48],[-3.71,4.9]),...Gt([.88,2.01],[1.59,1.94],[2.21,2.32]),...Gt([1.89,-1.32],[2.37,-1.9],[2.71,-2.55],[2.86,-3.27],[3.2,-3.92],[3.39,-4.65],[3.65,-5.35]),...Gt([-1.89,-1.3],[-2.43,-1.81],[-2.88,-2.41],[-3.35,-3],[-3.9,-3.49],[-4.1,-4.2],[-4.2,-4.93]),...Si([-2.08,1.06],[2.09,1.1],[-2.67,-.74],[2.65,-.43],[-1.92,-2.25],[1.59,-2.12],[-2.61,2.48],[-1.05,3.51]),...hn([-5.48,1.7],[-4.96,2.32],[-1.66,-4.92],[.89,-2.52],[3.51,-2.14],[5.7,-1.76],[6.18,-.11],[-2.58,5.3],[2.39,4.99],[2.91,5.62]),["butterfly",-4.9,3.9]]},{theme:1,layout:[["maple",-.4,-.48],["maple",1.43,-1.1,4],["bench",-1.57,.94,7],["bench",.55,1.26,1],["rock",1.9,.3],["rock",-1.83,-.55,2],...hn([1.78,1.3],[-2.56,.14],[0,2.45])]},{theme:3,layout:[["sakura",.93,-1.24],["gate",-.77,.07],["lantern",1.43,.46],...Gt([-.63,1.63],[.11,1.84],[.57,2.41]),["rock",1.13,1.58],["rock",-1.41,-1.59],...hn([-1.88,1.27],[-1.56,2.02],[2.17,1.12],[2.24,-.54])]},{theme:2,layout:[["lodge",0,.18],["pine",-1.94,-.9],["pine",1.78,-1.15,3],["pine",-.45,-1.95],["fence",-1.3,1.74,1],["lantern",-1.61,.75],["rock",1.32,1.53],["snowman",2.07,.48],...Gt([0,1.88],[0,2.6])]},{theme:0,layout:[["mill",.21,-1.35],["wheat",-1.12,.34],["wheat",.58,.7],["fence",-1.05,1.98],["fence",.36,2.23],["rock",-1.75,-1.06],["lantern",1.77,0],...hn([-2.16,1.07],[1.88,1.57],[1.99,-1.15])]},{theme:5,layout:[["pond",.4,.85],["palm",-1.54,-.32,3],["palm",-.18,-1.52],["palm",1.43,-.74,6],["rock",-1.28,1.33],["rock",1.96,.51,2],["rock",-.41,2.22],...hn([-1.99,.86],[1.86,1.58],[-1.36,2.17])]},{theme:6,layout:[["dreamtree",-.35,-1.02],["dreamtree",1.48,-.53,3],...Nr("mushroom",[-1.84,-.9],[-1.36,.62],[-.8,1.69,6],[1.22,1.23,4],[2.3,.64]),["lantern",-.5,.42],["butterfly",-2.35,.1],...Gt([.3,.81],[.13,1.58],[.15,2.36]),...hn([.97,2.19],[-1.89,1.51])]},{theme:4,layout:[["palace",.02,-1.21],["palm",-2.06,-.54,5],["palm",2.02,-.54],["pond",0,1.48],["rock",1.6,1.16],["rock",-1.91,.72],...hn([-1.52,1.76],[2.33,.43])]},{theme:9,size:1,layout:[["goldtree",0,-.5],...Si([-1,2.45],[1,2.45],[-2.43,-.53],[2.43,-.53]),...Gt([0,1.36],[0,2.11],[0,2.86],[-.74,1.36],[.74,1.36],[-1.42,1.04],[1.42,1.04],[-1.93,.48],[1.93,.48]),...hn([-2.66,.93],[2.66,.93],[-2.07,1.85],[2.07,1.85],[-1.7,2.56],[1.7,2.56])]})}function py(){return us("\xC7i\xE7ekli","day",{theme:0,size:2,layout:[["mill",-2.83,-6.15],["wheat",-4.39,-4.61],["wheat",-2.78,-3.94],["fence",-4.54,-3.02],["fence",-3.16,-2.4],["oak",-6.57,-1.6],["butterfly",-5.22,-1.4],["sakura",4.53,-4.99],["pond",3.72,-3.11],["rock",2.07,-3.79],["cottage",-4.55,1.13,7],["cottage",-.11,-2.13,7],["cottage",5.91,.39],["cottage",.9,2.92,1],["well",-1.48,1.44],["brook",3.85,2.78],["fence",-4.86,3.2],["fence",-3.43,3.2],["rabbit",.49,5.59,7],["rabbit",1.29,5.74,1],["bench",2.55,6.19,1],["rock",4.63,4.68],...Gt([-1.93,-4.74],[-1.45,-4.16],[-1.34,-3.43],[-1.72,-2.83],[-2.01,-2.16],[-2.11,-1.4],[-1.94,-.69],[-1.35,-.24],[-.63,-.05],[.11,.06],[.88,.13],[1.62,.42],[2.13,.99],[2.33,1.68]),...Gt([-1.99,.09],[-2.58,.55],[-2.8,1.25],[-2.68,2.02],[-2.23,2.61],[-2.05,3.37],[-1.82,4.06],[-1.26,4.59],[-.48,4.71],[.26,4.62],[1.01,4.63]),...Gt([5.74,2.21],[6.33,2.7],[6.98,3.05]),...Si([-1.04,-5.41],[-2.8,-1.02],[-.64,.64],[-2.75,4.03],[-.93,3.36],[2.95,.87],[5.29,3.99]),...hn([-6.47,.12],[-6.01,-2.95],[-6.39,1.13],[-5.99,2.24],[-5.94,3.48],[-3.75,-.76],[-4,4.16],[-2.56,5.03],[1.68,-2.24],[1.49,-1.41],[.42,-4.07],[-.25,-4.68],[2.25,4.28],[2.98,4.62],[5.19,5.38],[5.5,-1.61],[6.81,-1.39],[7.26,1.57],[6.31,3.61],[-4.76,-5.76]),["sapling",-.65,-6.74],["rock",6.44,-2.67]]})}function my(){return us("Kirazl\u0131","day",{theme:3,layout:[["sakura",1.71,-2.37],["sakura",-.9,-3.5,5],["sakura",3.82,-1,3],["gate",-1.64,-.12],["pond",.61,3.24],["rock",-2.05,-2.64],["rock",-1.12,3.53],["rock",3.21,2.65],["bench",2.84,.68,1],...Si([-3.35,-.3],[.12,.12],[2.41,3.31],[-2.44,2.8]),...Gt([-1.35,-1.82],[-.62,-1.98],[.14,-1.86],[.72,-1.39],[-1.67,1.44],[-.97,1.83],[-.24,1.69],[.47,1.48],[1.15,1.15],[1.64,.57]),...hn([-3.31,.75],[-4.12,.46],[-4.18,1.48],[-2.91,1.6],[-3.49,2.51],[-2.49,-1.76],[1.23,-.52],[2.38,-.84],[4.16,.45],[4.43,1.31],[3.59,1.82],[1.95,4.21],[-1.09,4.59],[-1.98,3.99]),["butterfly",.87,.33]]})}function gy(){return us("G\xF6kova","day",{theme:9,layout:[["castle",.64,-1.59],["well",-2.64,1.01,7],["brook",1.71,3.29],["oak",-2.66,-2.94],["bench",-4.07,-1.52,7],["sapling",3.52,-2.4],["rock",-.98,3.35],["rock",3.85,1.7,4],...Si([-1.98,-.12],[-1.17,2.1],[2.56,.42],[3.61,2.82]),...Gt([.64,.45],[.13,1.02],[-.62,1.13],[-1.36,1.27],[-1.95,1.99],[-2.15,2.69],[-2.62,3.28],[-3.16,3.81]),...hn([-3.77,.12],[-4.45,.82],[-4.03,1.61],[-3.72,2.41],[-1.84,-1.21],[-1.06,-.35],[1.65,.33],[1.83,1.21],[2.56,1.56],[3.32,.98],[4.16,.69],[3.52,-.25],[2.84,-1.24],[4.61,-1],[-1.56,4.16],[-.7,4.53]),["butterfly",4.57,-.07]]})}function xy(){return us("G\xFCz Yeli","day",{theme:1,layout:[["mill",-.8,-1.73],["cottage",2.35,.62,1],["maple",-3.58,-.65],["maple",1.85,-2.64,3],["maple",4.03,-1.56,6],["wheat",-2.78,1.31],["wheat",-4.33,1.84],["bench",-1.98,3.22,7],["fence",2.68,3.58,7],["fence",3.78,2.55,7],["rock",.52,4.27],...Si([-1.78,.16],[.65,-.65],[2.2,2.65]),...Gt([-.84,-.04],[-.76,.71],[-.26,1.27],[.27,1.78],[.98,1.98],[.66,2.66],[.01,3.15],[-.69,3.45],[-.86,4.17]),...hn([-3.67,2.9],[-2.61,-.01],[-2.62,-1.94],[-1.69,1.98],[.45,.33],[4.3,.56],[4.09,1.35],[1.54,3.81],[.76,5.13],[-1.55,4.59])]})}function vy(){return us("Papatya","sunset",{theme:0,layout:[["oak",-2.83,-2.23],["sapling",3.3,-2.64],["cottage",1.05,-2.94,1],["cottage",-.99,-.36,7],["cottage",-3.67,1.23,7],["well",3.52,.05,1],["brook",1.51,3.13],["fence",-3.28,3.27,1],["fence",-2.06,4.01],...Si([-1.73,2.47],[2.28,.13],[.34,-1.4]),...Gt([1.26,-1.16],[1.48,-.45],[1.43,.27],[.94,.84],[.26,1.18],[-.41,1.49],[-.88,2.1],[-.91,2.85],[-.62,3.53]),...hn([-4.43,-1.44],[-3.8,-.57],[-2.73,-.95],[2.81,-1.45],[4.58,-.92],[4.69,.65],[3.88,1.5],[3.25,2.11],[3.72,2.93],[3.32,3.86],[-.25,4.58],[-.93,5.08],[-4.66,2.84])]})}function yy(){return us("Ayaz","night",{theme:2,layout:[["lodge",.86,-1.02],["lodge",-2.62,.73,7],["snowman",2.47,2.51,1],...Nr("pine",[-4.27,-1.14],[-3.01,-2.95,1],[-1.16,-3.57],[1.01,-3.86,7],[3.09,-3.01],[3.87,.33,3]),...Nr("fence",[-3.56,3.05,1],[-2.49,4.01,1],[2.24,4.15,7],[3.4,3.32,7],[4.33,2.21,7]),...Si([-1.41,-1.28],[2.72,.58],[-.65,1.04],[-1.66,3.34],[1.24,3.42]),...Gt([.84,.68],[.46,1.29],[-.19,1.66],[-.91,1.82],[-.05,2.37],[.18,3.08],[.1,3.82],[-.24,4.49],[-.89,4.87]),["rock",-4.42,1.81],["rock",3.18,1.52],["rabbit",1.94,1.56]]})}function ap(n="day"){return{...us("Bulutk\xF6y",n,{theme:0,layout:[["cottage",-2.76,-2.53,0],["oak",-.09,-3.88],["pond",1.54,3.69],["w0s8",-3.55,3.56],["rabbit",-.47,.48,7],["butterfly",-1.44,2.31],...Si([-4.63,.76],[2.67,-2.54],[-.36,2.87],[-3.91,-.75]),...hn([-4.35,-1.57],[-1.65,-1.13],[-4.93,-.41],[-2.64,3.65],[-1.95,3.13],[-2.16,4.4],[-4.25,3.02],[-1.06,3.73],[3.58,3.36],[3.53,2.41],[3.05,1.57],[3.79,-2.13],[-4.91,1.67]),...Gt([-3.31,-.75],[-2.79,-.21],[-2.12,.1],[-1.42,.02],[-.87,-.47],[-.19,-.68],[.52,-.65],[1.23,-.81],[1.77,-1.32],[2.18,-1.92],[2,-2.66],[2.48,-3.24],[2.94,-3.81],[3.36,-4.39]),...Gt([-1.61,.75],[-1.95,1.4],[-2.15,2.14]),["rock",3.7,.26],["fence",4.46,-1.2,2]]},{theme:0,layout:[["sakura",.45,-.79],["cottage",-.75,1.18],...Si([1.33,1.28])]},{theme:0,layout:[["mill",0,-.69],["fence",1.38,.78],["lantern",-.99,.89],...hn([1.8,-.58],[-1.77,.18],[-.11,1.97])]}),portrait:!0,view:{angle:-.405,zoom:1}}}var zi=(n,e)=>({id:n,name:e.name,world:e}),ic=[zi("legend",uy()),zi("village",py()),zi("kiraz",my()),zi("gokova",gy()),zi("guz",xy()),zi("papatya",vy()),zi("ayaz",yy()),zi("gunduz",ap()),zi("gece",ap("night"))];var _y="https://adacik-kesfet.theyasin522757.chatgpt.site/api/gallery",op="adacik-gallery-device-v1",cp="adacik-gallery-prizes-v1",by=Ys(),sc;function My(){try{let n=localStorage.getItem(op);if(/^[a-f0-9]{64}$/.test(n))return n;let e=Array.from(crypto.getRandomValues(new Uint8Array(32)),t=>t.toString(16).padStart(2,"0")).join("");return localStorage.setItem(op,e),e}catch{return""}}function Kh(){if(sc)return sc;try{let n=JSON.parse(localStorage.getItem(cp));if(Array.isArray(n))return n.filter(e=>[1,2,3].includes(e))}catch{}return[]}function Jh(n){let e=pf(JSON.stringify(n.world),by);return{...n,name:e.name,world:e}}function lp(n){let e=new Map((n.examples||[]).map(i=>[i.id,i])),t=ic.filter(i=>!i.world.portrait).map(i=>{let s=e.get(i.id);return{...i,example:!0,image:"./gallery-"+i.id+".webp",created:0,likes:s?.likes||0,total:s?.total||0,liked:!!s?.liked}});return{...n,entries:[...n.entries.map(Jh),...t].sort((i,s)=>s.likes-i.likes),winners:n.winners.map(Jh),archive:n.archive.map(i=>({...i,winners:i.winners.map(Jh)}))}}async function hp(n="list",e={}){let t=My();if(!t&&n!=="list")throw Error("Oylamak veya payla\u015Fmak i\xE7in cihaz kayd\u0131n\u0131 a\xE7.");if(n==="publish"){let{name:a,version:o,items:l,sizes:c,sides:h,themes:f,theme:u,time:m,residents:x}=e.world;e={world:{name:a,version:o,items:l,sizes:c,sides:h,themes:f,theme:u,time:m,residents:rf(x)}}}let i=new AbortController,s=setTimeout(()=>i.abort(),7500),r;try{let a=await fetch(_y,{method:"POST",credentials:"omit",cache:"no-store",headers:{"Content-Type":"text/plain"},signal:i.signal,body:JSON.stringify({...e,action:n,device:t})});if(r=await a.json(),!a.ok||r.error||!Array.isArray(r.entries))throw Error();sc=r.awards;try{localStorage.setItem(cp,JSON.stringify(sc))}catch{}return lp(r)}catch{if(n!=="list")throw Error(r?.error||"\u0130\u015Flem kaydedilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip tekrar dene.");let a=Va(Date.now());return lp({...oc(a),prevWeek:oc(a-Ha).week,entries:[],winners:[],archive:[],awards:Kh(),error:"Ba\u011Flant\u0131 yok. \xD6rnek adalar\u0131 gezebilirsin."})}finally{clearTimeout(s)}}var Ur=new Map;function fp(n,{image:e,x:t,y:i,span:s}){let r=n.getContext("2d");r&&(r.clearRect(0,0,n.width,n.height),r.drawImage(e,t,i,s,s,0,0,n.width,n.height))}function wy(n){let e=document.createElement("canvas"),t=e.width=e.height=n.width,i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t,t).data,r=t,a=t,o=-1,l=-1;for(let h=0;h<t;h++)for(let f=0;f<t;f++)s[(h*t+f)*4+3]&&(r=Math.min(r,f),o=Math.max(o,f),a=Math.min(a,h),l=Math.max(l,h));if(o<r)return null;let c=Math.max(o-r+1,l-a+1)/.96;return{image:e,x:(r+o+1-c)/2,y:(a+l+1-c)/2,span:c}}function dp(n,e,t){let i=[];for(let[p,{world:d}]of n.slice(0,3).entries()){let v=e[p];if(!v||!d)continue;let _=Wa(d.time),y=_+JSON.stringify(d);Ur.has(y)?fp(v,Ur.get(y)):(t(v,d),i.push({canvas:v,world:d,time:_,key:y}))}if(!i.length)return;let s,r,a,o,l,c=!1,h=window.requestIdleCallback&&window.cancelIdleCallback,f=new Set,u=()=>i.find(p=>f.has(p.canvas));function m(){c||(c=!0,a?.disconnect(),document.removeEventListener("visibilitychange",x),o!=null&&(h?window.cancelIdleCallback(o):clearTimeout(o)),l!=null&&cancelAnimationFrame(l),s?.dispose(),r&&(r.remove(),r.width=r.height=1),s=r=null,i.length=0,f.clear())}function x(){c||document.hidden||l!=null||o!=null||!u()||(o=h?window.requestIdleCallback(w,{timeout:600}):setTimeout(w,65))}function w(){o=null;let p=u();if(!(c||document.hidden||!p))try{if(!s){if(r=document.createElement("canvas"),r.setAttribute("aria-hidden","true"),r.style.cssText="position:fixed;left:0;top:0;opacity:0;pointer-events:none",r.style.width=r.style.height=Math.ceil(240/Math.min(devicePixelRatio||1,2))+"px",!r.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return m();document.body.append(r),s=tc(r,document.createElement("canvas"),document.createElement("span"),m),s.pause(!0)}s.update({...p.world,focus:-1,view:{angle:0,zoom:1}},p.time,"photo",null),l=requestAnimationFrame(()=>{if(l=null,!(c||document.hidden)){try{let d=wy(r);d&&(Ur.size>=3&&Ur.delete(Ur.keys().next().value),Ur.set(p.key,d),fp(p.canvas,d))}catch{}i.splice(i.indexOf(p),1),i.length?x():m()}})}catch{m()}}if(document.addEventListener("visibilitychange",x),window.IntersectionObserver){a=new IntersectionObserver(p=>{for(let{target:d,isIntersecting:v}of p)v?f.add(d):f.delete(d);x()});for(let{canvas:p}of i)a.observe(p)}else{for(let{canvas:p}of i)f.add(p);x()}return m}var Ce=Mn(pi(),1),Sy=["Pop\xFCler","Yeni","Favorilerim"],mp="adacik-discovery-stars-v1",jh=new Set,ps=null;function Ty(){try{let n=JSON.parse(localStorage.getItem(mp));Array.isArray(n)&&(jh=new Set(n.filter(e=>typeof e=="string")))}catch{}return jh}function Vi({name:n,filled:e=!1}){let t={bookmark:"M7 3h10a2 2 0 0 1 2 2v16l-7-5-7 5V5a2 2 0 0 1 2-2Z",heart:"M12 21C9 18 2 13 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-7 10-10 13Z",trophy:"M7 3h10v5c0 4-2 7-5 7s-5-3-5-7ZM7 5H2q0 7 6 7m9-7h5q0 7-6 7m-4 3v5m-4 1h8"};return t[n]?(0,Ce.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:e?"currentColor":"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round",children:(0,Ce.jsx)("path",{d:t[n]})}):(0,Ce.jsx)(nt,{name:n})}function up(){return(0,Ce.jsxs)("svg",{className:"ex-laurel",viewBox:"0 0 30 46","aria-hidden":"true",children:[(0,Ce.jsx)("path",{d:"M26 44Q-2 27 13 6",stroke:"#c9860a",strokeWidth:"1.7",fill:"none"}),[[14,8,47],[7,14,-23],[13,17,42],[6,23,-37],[14,26,28],[9,32,-56],[17,34,10],[16,40,-72]].map(([n,e,t])=>(0,Ce.jsxs)("g",{transform:"translate("+n+" "+e+") rotate("+t+")",children:[(0,Ce.jsx)("path",{fill:"#eda211",d:"M0-7Q-5 0 0 6Q5 0 0-7"}),(0,Ce.jsx)("path",{fill:"#ffdb49",d:"M0-7Q-5 0 0 6Z"})]},e))]})}function Ey(){return(0,Ce.jsxs)("svg",{className:"ex-crown","aria-hidden":"true",viewBox:"0 0 64 44",children:[(0,Ce.jsx)("defs",{children:(0,Ce.jsxs)("linearGradient",{id:"ex-crown",x2:"0",y2:"1",children:[(0,Ce.jsx)("stop",{stopColor:"#ffe56c"}),(0,Ce.jsx)("stop",{offset:".52",stopColor:"#ffb200"}),(0,Ce.jsx)("stop",{offset:".84",stopColor:"#fff54f"}),(0,Ce.jsx)("stop",{offset:"1",stopColor:"#f78202"})]})}),(0,Ce.jsxs)("g",{fill:"url(#ex-crown)",stroke:"#eb8703",strokeWidth:"1.2",children:[(0,Ce.jsx)("path",{d:"M6 10 Q25 27 32 5Q41 27 58 10L52 35Q32 39 12 35Z"}),(0,Ce.jsx)("ellipse",{cx:"32",cy:"35.5",rx:"20.5",ry:"4.7"}),[6,32,58].map(n=>(0,Ce.jsx)("circle",{cx:n,cy:n===32?5:10,r:"4"},n))]}),(0,Ce.jsx)("path",{d:"M8 12l5 16m17-18q-5 12-15 8m1 16q16-5 32-.5",stroke:"#fffcbe",fill:"none",strokeWidth:"2.5"})]})}function Qh(n,e){if(!e||!n)return;let t=n.getContext("2d");if(!t)return;let i=qs(e).map((x,w)=>({...x,r:x.scale*5,y:x.z*.71,i:w})),s=Math.min(...i.map(x=>x.x-x.r)),r=Math.max(...i.map(x=>x.x+x.r)),a=Math.min(...i.map(x=>x.y-x.r*.58-3.6)),o=Math.max(...i.map(x=>x.y+x.r*1.05)),l=304/Math.max(r-s,o-a);t.clearRect(0,0,320,320),t.save(),t.translate(160,165),t.scale(l,l),t.translate(-(s+r)/2,-(a+o)/2);let c=(x,w,p,d,v)=>{t.beginPath(),t.ellipse(x,w,p,d,0,0,Math.PI*2),t.fillStyle=v,t.fill()},h=(x,...w)=>{t.fillStyle=x,t.beginPath();for(let p=0;p<w.length;p+=2)t.lineTo(w[p],w[p+1]);t.closePath(),t.fill()},f=(x,w,p,...d)=>{let v=t.createLinearGradient(x,w,x+p*.21,w+p);return d.forEach((_,y)=>v.addColorStop(y/(d.length-1),_)),v},u=(x,w,p,d,v,_)=>{t.beginPath(),t.moveTo(x,w),t.lineTo(p,d),t.strokeStyle=v,t.lineWidth=_,t.stroke()},m="#76412c";for(let x of i.slice(1))u(0,0,x.x,x.y,m,1),u(0,0,x.x,x.y,"#f3b365",.74);for(let{x,y:w,r:p,i:d,theme:v}of i.sort((_,y)=>_.y-y.y)){t.save(),t.translate(x,w);let _=["#90cb26","#ffae33","#e6f4ff","#a9d45a","#f3c573","#89d64c","#9584d9","#64465c","#768be6","#d2eb82"][v]||"#94d336",y=f(0,0,p,"#ac8654","#ffe3bc","#b6a597");h(y,-p,0,-.85*p,.51*p,-.39*p,.81*p,.04*p,p,.39*p,.89*p,.82*p,.55*p,p,0),h("#77636133",-.87*p,.35*p,-.39*p,.81*p,.04*p,p,-.19*p,.45*p),c(0,.08*p,p,.54*p,"#5b881e"),c(0,0,p,.54*p,f(0,-.54*p,1.1*p,"#fff8bf",_,_));for(let S=0;S<21;S++){let T=S*2.4;c(Math.cos(T)*p*.96,Math.sin(T)*p*.51,.07*p,.046*p,_)}for(let S of e.items.filter(T=>T.site===d).sort((T,C)=>T.z-C.z)){t.save();let T=dt[S.kind]?.shape;if(t.translate(S.x,S.z*.53),c(.11,0,.65,.24,"#32271735"),["oak","sakura","maple","pine","palm","sapling","goldtree","mushroom"].includes(T)){t.fillStyle=m,t.fillRect(-.17,-2,.34,2);let C={sakura:"#ff7eb7",maple:"#fb7620",goldtree:"#ffba1b",mushroom:"#a570ff"}[T]||"#7fbe0a";for(let[E,b]of[[-.6,-1.9],[.47,-2],[0,-2.61]])c(E,b,.97,.84,f(E,b-.87,1.6,"#ffffae",C,C,"#315b1b"))}else if(["cottage","lodge","palace","mill","castle","clock","gate","well"].includes(T)){let C=["palace","castle"].includes(T)?"#00a5b4":T==="lodge"?"#abc8ef":"#d35524";if(t.fillStyle="#ffedc9",t.fillRect(-1,-1.6,2,1.6),h(f(0,-2.7,1.5,"#fffabb",C,C),-1.3,-1.22,0,-2.72,1.32,-1.22),t.fillStyle=m,t.fillRect(-.2,-.84,.42,.84),t.fillStyle="#ffe774",t.fillRect(.49,-.84,.34,.4),T==="mill")for(let E of[-1,1])u(-1,-1.6-E,1,-1.6+E,m,.18)}else["brook","pond"].includes(T)?(c(0,0,1.18,.6,"#fffbd0"),c(0,0,1,.48,"#39d9e0")):T==="lantern"?(u(0,0,0,-1.2,m,.12),c(0,-1.2,.22,.27,"#ffdf67")):["bench","fence"].includes(T)?(t.fillStyle=m,t.fillRect(-.72,-.36,1.44,.34)):c(0,-.16,.34,.27,T==="path"?"#f4d89b":"#fff9dd");t.restore()}t.restore()}t.restore()}function gp({entry:n}){let[e,t]=(0,kt.useState)(!1),i=(0,kt.useRef)(null),s=!e&&n.image;return(0,kt.useEffect)(()=>{if(s)return;let r=i.current;if(!window.IntersectionObserver){Qh(r,n.world);return}let a=new IntersectionObserver(o=>{o.some(l=>l.isIntersecting)&&(a.disconnect(),Qh(r,n.world))},{rootMargin:"100px"});return a.observe(r),()=>a.disconnect()},[n.world,s]),s?(0,Ce.jsx)("img",{src:s,alt:"",loading:"lazy",draggable:"false",decoding:"async",onError:()=>t(!0)}):(0,Ce.jsx)("canvas",{"aria-hidden":"true",ref:i,width:"320",height:"320"})}function pp({entries:n,open:e,examples:t=!1,featured:i=!1}){let s=(0,kt.useRef)([]),r=i&&!t;(0,kt.useEffect)(()=>{if(r)return dp(n,s.current,Qh)},[r,n]);let a=n.length===3?[1,0,2]:n.map((o,l)=>l);return(0,Ce.jsx)("div",{className:"ex-trio "+(t?"ex-samples":""),children:a.map(o=>{let l=n[o];return(0,Ce.jsxs)("button",{className:"ex-slot ex-rank"+(o+1),onClick:()=>e(l),"aria-label":l.name+" adas\u0131n\u0131 ziyaret et"+(t?"":" \xB7 "+(o+1)+". s\u0131ra"),children:[(0,Ce.jsxs)("span",{className:"ex-figure",children:[o===0&&(0,Ce.jsx)(Ey,{}),r&&!l.image?(0,Ce.jsx)("canvas",{ref:c=>{s.current[o]=c},width:"320",height:"320","aria-hidden":"true"}):(0,Ce.jsx)(gp,{entry:l}),!t&&(0,Ce.jsx)("span",{className:"ex-medal","aria-hidden":"true",children:(0,Ce.jsx)("b",{children:o+1})})]}),(0,Ce.jsx)("span",{className:"ex-truncate",children:l.name})]},l.id)})})}function $h({title:n,close:e,children:t}){let i=(0,kt.useRef)();return(0,kt.useEffect)(()=>{let s=i.current;s.showModal?.();let r=a=>{a.key==="Escape"&&(a.stopImmediatePropagation(),a.preventDefault(),e())};return window.addEventListener("keydown",r,!0),()=>{window.removeEventListener("keydown",r,!0),s.close?.()}},[]),(0,Ce.jsx)("div",{className:"ex-dim",onClick:s=>{s.currentTarget===s.target&&e()},children:(0,Ce.jsxs)("dialog",{ref:i,className:"ex-dialog","aria-label":n,onCancel:s=>{s.preventDefault(),e()},onClick:s=>{let{left:r,top:a,bottom:o,right:l}=s.currentTarget.getBoundingClientRect();s.clientX&&(s.clientX<r||s.clientX>l||s.clientY<a||s.clientY>o)&&e()},children:[(0,Ce.jsxs)("header",{children:[(0,Ce.jsx)("h2",{children:n}),(0,Ce.jsx)("button",{"aria-label":"Kapat",className:"ex-icon",onClick:e,children:(0,Ce.jsx)(Vi,{name:"close"})})]}),t]})})}function ef({exit:n,visit:e,owned:t,rights:i,trial:s,hub:r}){let[a,o]=(0,kt.useState)(null),[l,c]=(0,kt.useState)(Ty),[h,f]=(0,kt.useState)(ps?.tab||0),[u,m]=(0,kt.useState)(ps?.limit||12),[x,w]=(0,kt.useState)(ps?.panel||""),[p,d]=(0,kt.useState)("list"),[v,_]=(0,kt.useState)(""),[y,S]=(0,kt.useState)(""),[T,C]=(0,kt.useState)(()=>navigator.onLine!==!1),E=(0,kt.useRef)(),b=(0,kt.useRef)(),g=(0,kt.useRef)(0),M=a?.entries||[],R=a?.winners||[],k=M.find(z=>z.mine),L=["gokova","kiraz","guz"].map(z=>M.find(ue=>ue.id===z)).filter(Boolean),F=!T||!!a?.error||!!v&&!a,H=!R.length,V=h===2?M.filter(z=>l.has(z.id)):h===1?[...M].sort((z,ue)=>+!!z.example-+!!ue.example||ue.created-z.created):M;function G(z){ps={panel:x,limit:u,tab:h,y:E.current.scrollTop},!s&&!z.mine&&r?.event("visit",{id:z.id}),e(z)}function Z(z,ue=!1){f(z),m(12),b.current&&(ue||E.current.scrollTop>b.current.offsetTop)&&(E.current.scrollTop=b.current.offsetTop-6)}function ye(z){let ue=new Set(l);ue.has(z)?ue.delete(z):(ue.add(z),s||r?.event("favorite",{id:z})),jh=ue,c(ue);try{localStorage.setItem(mp,JSON.stringify([...ue]))}catch{S("Favoriler bu oturum i\xE7in sakland\u0131.")}}async function J(z="list",ue={}){let Y=++g.current;d(ue.id||z),_("");try{let $=await hp(z,ue);if(Y!==g.current)return;if(o($),!s&&!$.error&&r){let de=$.entries.find(Ne=>Ne.mine),Re=r.event("gallery",{published:!!de,likes:de?.total||0,awards:$.awards,rankCounts:$.rankCounts});Re.length&&S("Yeni dekor \xB7 "+r.name(Re[0]))}(z==="publish"||z==="remove")&&(w(""),S(z==="publish"?"Adan ke\u015Ffe a\xE7\u0131ld\u0131.":"Adan yay\u0131ndan kald\u0131r\u0131ld\u0131."))}catch($){Y===g.current&&_($.message||"Ba\u011Flant\u0131 kurulamad\u0131.")}finally{Y===g.current&&d("")}}(0,kt.useEffect)(()=>{let z=()=>{C(!0),J()},ue=()=>C(!1);return J(),window.addEventListener("online",z),window.addEventListener("offline",ue),()=>{g.current++,window.removeEventListener("online",z),window.removeEventListener("offline",ue)}},[]),(0,kt.useEffect)(()=>{if(!T||p)return;let z=Date.now(),ue=Va(z)+Ha-3*36e5,Y=()=>{!document.hidden&&Date.now()>=ue&&J()},$=setTimeout(Y,Math.max(1e3,ue-z+1e3));return document.addEventListener("visibilitychange",Y),()=>{clearTimeout($),document.removeEventListener("visibilitychange",Y)}},[T,p,a]),(0,kt.useEffect)(()=>{a&&ps&&(E.current.scrollTop=ps.y,ps=null)},[a]),(0,kt.useEffect)(()=>{if(!y)return;let z=setTimeout(()=>S(""),2300);return()=>clearTimeout(z)},[y]);let ie=()=>{w(""),a&&_("")},oe=v||a?.error||!T&&"Oylama ve yay\u0131n i\xE7in internete ba\u011Flan.";return(0,Ce.jsxs)("main",{className:"explore",ref:E,children:[(0,Ce.jsxs)("section",{className:"ex-sky",children:[(0,Ce.jsxs)("header",{className:"ex-head",children:[(0,Ce.jsx)("button",{className:"ex-icon",onClick:()=>{ps=null,n()},"aria-label":"Benim D\xFCnyam\u2019a d\xF6n",children:(0,Ce.jsx)(Vi,{name:"back"})}),(0,Ce.jsx)("h1",{children:"Adalar\u0131 Ke\u015Ffet"}),(0,Ce.jsx)("button",{className:"ex-icon",onClick:()=>Z(2,!0),"aria-label":"Favorilerimi a\xE7",children:(0,Ce.jsx)(Vi,{name:"bookmark",filled:h===2})})]}),a&&(0,Ce.jsxs)("div",{className:"ex-feature",children:[(0,Ce.jsxs)("h2",{children:[(0,Ce.jsx)(up,{}),H?"Adac\u0131k \xF6rnekleri":a.prevWeek+(R.length===3?". Haftan\u0131n En \u0130yi \xDC\xE7\xFC":". Haftan\u0131n En \u0130yileri"),(0,Ce.jsx)(up,{})]}),(0,Ce.jsx)(pp,{featured:!0,open:G,entries:H?L:R,examples:H})]})]}),!a&&!v?(0,Ce.jsx)("div",{className:"ex-loading",role:"status",children:"Adalar y\xFCkleniyor\u2026"}):(0,Ce.jsxs)("section",{className:"ex-sheet",ref:b,children:[(0,Ce.jsxs)("header",{className:"ex-controls",children:[(0,Ce.jsx)("h2",{children:a?a.week+". Hafta Oylamas\u0131":"Adalar"}),(0,Ce.jsx)("button",{className:"ex-icon","aria-label":"\u015E\xF6hretler Salonu",onClick:()=>w("archive"),children:(0,Ce.jsx)(Vi,{name:"trophy"})}),a&&(0,Ce.jsxs)("button",{className:"ex-share",onClick:()=>w("publish"),children:[(0,Ce.jsx)(Vi,{name:k?"edit":"share"}),k?"Yay\u0131n\u0131m":"Yay\u0131mla"]})]}),(0,Ce.jsx)("nav",{className:"ex-tabs","aria-label":"Adalar\u0131 s\u0131rala",children:Sy.map((z,ue)=>(0,Ce.jsx)("button",{"aria-pressed":ue===h,onClick:()=>Z(ue),children:z},ue))}),oe&&(0,Ce.jsxs)("div",{className:"ex-error",role:"status",children:[oe,(0,Ce.jsx)("button",{disabled:!!p,onClick:()=>J(),children:"Yenile"})]}),a&&(0,Ce.jsx)("div",{className:"ex-cards",children:V.slice(0,u).map(z=>{let ue=l.has(z.id),Y=z.likes||0,$=z.id==="papatya"?"sunset":z.id==="ayaz"?"night":z.world?.time;return(0,Ce.jsxs)("article",{className:"ex-card",children:[(0,Ce.jsxs)("button",{className:"ex-open","aria-label":z.name+" adas\u0131n\u0131 ziyaret et",onClick:()=>G(z),children:[(0,Ce.jsxs)("span",{className:"ex-view","data-sky":$,children:[(0,Ce.jsx)(gp,{entry:z}),(z.example||z.mine)&&(0,Ce.jsx)("small",{children:z.mine?"Benim":"\xD6rnek"})]}),(0,Ce.jsx)("span",{className:"ex-truncate",children:z.name})]}),(0,Ce.jsx)("button",{className:"ex-icon ex-bookmark","aria-label":z.name+(ue?" favorilerden \xE7\u0131kar":" favorilere ekle"),"aria-pressed":ue,onClick:()=>ye(z.id),children:(0,Ce.jsx)(Vi,{name:"bookmark",filled:ue})}),(0,Ce.jsx)("button",{className:"ex-vote","aria-label":z.name+(z.mine?" benim adam":z.liked?" be\u011Feniyi geri al":" be\u011Fen")+" \xB7 "+Y,title:"T\xFCm zamanlarda "+(z.total||0)+" be\u011Feni","aria-pressed":!!z.liked,disabled:!!p||F||!!z.mine,onClick:()=>J("vote",{id:z.id,value:!z.liked}),children:(0,Ce.jsxs)("span",{children:[(0,Ce.jsx)(Vi,{name:"heart",filled:!!z.liked}),p===z.id?"\u2026":Y.toLocaleString("tr-TR")]})})]},z.id)})}),!V.length&&a&&(0,Ce.jsx)("p",{className:"ex-empty",children:h===2?"Adalar\u0131n sa\u011F \xFCst\xFCndeki yer imiyle favorilerini buraya ekleyebilirsin.":"Bu hafta hen\xFCz payla\u015F\u0131lan ada yok."}),V.length>u&&(0,Ce.jsx)("button",{className:"ex-show",onClick:()=>m(z=>z+12),children:"Daha fazla g\xF6ster"}),(0,Ce.jsx)("p",{className:"ex-foot",children:"Yeni oylama her pazartesi ba\u015Flar. \xD6rnek adalar s\u0131ralamaya girmez."}),(0,Ce.jsxs)("button",{className:"ex-show",onClick:()=>w("archive"),children:[(0,Ce.jsx)(Vi,{name:"trophy"})," \u015E\xF6hretler Salonu"]})]}),y&&(0,Ce.jsx)("aside",{className:"ex-message",role:"status",children:y}),x==="publish"&&(0,Ce.jsx)($h,{title:k?"Yay\u0131n\u0131m":"Adan\u0131 yay\u0131mla",close:ie,children:s?(0,Ce.jsx)("p",{children:"Deneme adalar\u0131 yay\u0131mlanamaz. Kendi adan\u0131 oyundaki Benim D\xFCnyam ekran\u0131ndan payla\u015Fabilirsin."}):i.unlocked?(0,Ce.jsxs)(Ce.Fragment,{children:[(0,Ce.jsxs)("p",{children:[(0,Ce.jsx)("strong",{children:t.name})," ad\u0131n\u0131, dekorlar\u0131 ve ada sakinlerinin adlar\u0131n\u0131 herkes g\xF6rebilir. \u0130simlerde ki\u015Fisel bilgi kullanma. Taray\u0131c\u0131 verilerini silersen yay\u0131n\u0131 y\xF6netme eri\u015Fimini kaybedersin."]}),(0,Ce.jsx)("p",{children:"Yeni oylama her pazartesi ba\u015Flar. D\xFCzenlemelerini g\xF6stermek i\xE7in adan\u0131 tekrar yay\u0131mla."}),oe&&(0,Ce.jsx)("p",{role:"alert",children:oe}),(0,Ce.jsxs)("button",{className:"ex-action",disabled:!!p||F,onClick:()=>J("publish",{world:t}),children:[(0,Ce.jsx)(Vi,{name:"share"}),p==="publish"?"Yay\u0131mlan\u0131yor\u2026":k?"Yay\u0131n\u0131 g\xFCncelle":"Herkese a\xE7\u0131k yay\u0131mla"]}),k&&(0,Ce.jsx)("button",{disabled:!!p||F,className:"ex-delete",onClick:()=>w("remove"),children:"Yay\u0131ndan kald\u0131r"})]}):(0,Ce.jsx)("p",{children:"Adan\u0131 yay\u0131mlamak i\xE7in ilk 10 b\xF6l\xFCm\xFC tamamla."})}),x==="remove"&&(0,Ce.jsxs)($h,{title:"Yay\u0131ndan kald\u0131r",close:ie,children:[(0,Ce.jsx)("p",{children:"Adan ke\u015Fiften kalkacak. Cihaz\u0131ndaki d\xFCzenin korunacak."}),oe&&(0,Ce.jsx)("p",{role:"alert",children:oe}),(0,Ce.jsx)("button",{className:"ex-action ex-remove",disabled:!!p||F,onClick:()=>J("remove"),children:"Yay\u0131ndan kald\u0131r"}),(0,Ce.jsx)("button",{className:"ex-delete",onClick:ie,children:"Vazge\xE7"})]}),x==="archive"&&(0,Ce.jsxs)($h,{title:"\u015E\xF6hretler Salonu",close:ie,children:[(0,Ce.jsx)("p",{children:"Her hafta en \xE7ok be\u011Fenilen \xFC\xE7 oyuncu adas\u0131 burada yer al\u0131r."}),!a?.archive?.length&&(0,Ce.jsx)("p",{className:"ex-empty",children:"\u0130lk sonu\xE7lar hen\xFCz a\xE7\u0131klanmad\u0131."}),a?.archive?.map(z=>(0,Ce.jsxs)("section",{className:"ex-history",children:[(0,Ce.jsxs)("h3",{children:[z.year," \xB7 ",z.week,". Hafta"]}),(0,Ce.jsx)(pp,{open:G,entries:z.winners})]},z.year+"-"+z.week))]})]})}var ae=Mn(pi(),1),Ay=Object.fromEntries([["day0",6,3],["day1",2,1],["week0",26,2]].map(([n,e,t])=>[n,{kind:n,count:t,active:!0,permanent:!1,remaining:e*864e5}])),tf={"9:16":[900,1600],"1:1":[1200,1200],"16:9":[1600,900]};function Cy(n){let[e,t]=(0,et.useState)(null),[i,s]=(0,et.useState)(null);return i?(0,ae.jsx)(xp,{...n,visitor:i,exit:()=>s(null)},"visit"):e?(0,ae.jsx)(ef,{exit:()=>t(null),visit:s,owned:e.world,rights:e.rights,trial:!!n.trial,hub:n.trial||n.example?void 0:n.hub}):(0,ae.jsx)(xp,{...n,discover:(r,a)=>t({world:r,rights:a})})}var rc=n=>n?"Ada "+n:"Ana ada";function xp({visitor:n,hub:e,onTunes:t,onTheme:i,discover:s,trial:r,save:a,feedback:o,exit:l,play:c,example:h,loading:f,notice:u}){let m=r||h||n?void 0:e,[x,w]=(0,et.useState)(0),p=(0,et.useMemo)(()=>r||h?Ys():df(a,Kh(),e),[r,h,a,e,x]),d=(0,et.useMemo)(()=>r?Ay:m?.tasks.rewards()||{},[m,x,r]),v=(0,et.useMemo)(()=>(m?.unseen()||[]).filter(W=>p.available.has(W)),[m,p]),[_,y]=(0,et.useState)("half"),[S,T]=(0,et.useState)(""),C=r&&ic.find(W=>W.id===r),[E,b]=(0,et.useState)(!1),g=r?zr+"-try-"+r:h?zr+"-preview-"+Number(E):zr,[M,R]=(0,et.useState)(()=>n?.world||cc(g,p,C?()=>C.world:void 0)),[k,L]=(0,et.useState)(()=>M.portrait?"filiz":null),[F,H]=(0,et.useState)(null),V=(0,et.useMemo)(()=>Or(M,n?void 0:p),[M.sides,M.residents,n,p]),G=V.find(W=>W.active&&W.unlocked&&W.id===k),Z=(0,et.useRef)(),[ye,J]=(0,et.useState)("watch"),[ie,oe]=(0,et.useState)(""),[z,ue]=(0,et.useState)("Do\u011Fa"),[Y,$]=(0,et.useState)(null),[de,Re]=(0,et.useState)(null),[Ne,Ue]=(0,et.useState)(""),[Je,D]=(0,et.useState)(!1),[ne,pe]=(0,et.useState)(!1),[j,fe]=(0,et.useState)(!0),[Pe,me]=(0,et.useState)(!1),[ge,he]=(0,et.useState)(!1),[xe,P]=(0,et.useState)(0),[A,B]=(0,et.useState)("9:16"),[O,Q]=(0,et.useState)(null),[U,se]=(0,et.useState)(!1),[le,Ae]=(0,et.useState)(null),[Fe,_e]=(0,et.useState)(new Date().getHours()),Se=(0,et.useRef)(),Ze=(0,et.useRef)(),Xe=(0,et.useRef)(),ke=(0,et.useRef)(),ce=(0,et.useRef)(),N=(0,et.useRef)(),Me=(0,et.useRef)(0),Le=(0,et.useRef)([]),Oe=ye==="photo",ve=ye==="edit",ee=p.unlocked&&!n,Ve=Math.max(0,M.focus),$e=M.sizes[Ve],yt=M.themes[Ve];(0,et.useEffect)(()=>{i?.(yt)},[i,yt]);let ut=z==="Adalar",jt=Wa(le||M.time,Fe),Zt=jt==="night",yn=M.items.find(W=>W.id===Y);function _n(W,we){let je=m?.event(W,we);if(je?.length){let ot=je.length>1?" +"+(je.length-1):"";Ue("Yeni dekor \xB7 "+dt[je[0]].name+ot)}}(0,et.useEffect)(()=>{if(!m)return;let W=()=>w(ot=>ot+1),we=m.subscribe(W),je=()=>{document.hidden||W()};return document.addEventListener("visibilitychange",je),()=>{we(),document.removeEventListener("visibilitychange",je)}},[m]),(0,et.useEffect)(()=>{if(!m||!ee)return;let W=Object.values(d).filter(we=>we.active&&!we.permanent);if(W.length){let we=Math.min(...W.map(ot=>ot.expires))-Date.now(),je=setTimeout(()=>w(ot=>ot+1),Math.max(1e3,Math.min(we+25,6e4)));return()=>clearTimeout(je)}},[m,d,ee]),(0,et.useEffect)(()=>{if(!m||!ee)return;let W=m.manageTimed(M);W.items.length!==M.items.length&&(Le.current=[],lt(),Ut(W),Ue("S\xFCresi dolan dekorlar\u0131n yerleri sakland\u0131.")),de&&!p.available.has(de.kind)&&Re(null)},[m,p]);function Hi(W){let we=m.restorePositions(M,W,p),je=we.items.length-M.items.length;je>0&&Ut(we,!0),Ue(je>0?je+" dekor eski yerine d\xF6nd\xFC.":"Eski yerler dolu. \xD6nce yer a\xE7.")}function Ut(W,we=!1){we&&(Le.current=[...Le.current.slice(-19),{sides:M.sides,items:M.items,next:M.next,focus:M.focus,sizes:M.sizes,themes:M.themes,theme:M.theme,view:M.view}]),(ee||!n&&W.name!==M.name)&&D(!mf(g,W,!ee)),R(W)}function be(W){fe(!1),Ut({...M,view:W})}function Te(W=null){Ue(""),H(W),oe("residents")}function He(W,we=M){oe(""),fe(!1),L(W.id);let je=we.sides&&W.role!=="walker"?W.site:-1;Ut({...we,focus:je,view:Zs,...we.portrait?{portrait:!1}:{}})}function Be(W,we,je){let ot=Or(W,p).find(mt=>mt.id===we);o.touch(),je?He(ot,W):(oe(""),k===we&&L(null),Ut(W),Ue(ot.name+" \xB7 Dinleniyor"))}function it(){L(null),fe(!1),Ut({...M,view:Zs,...M.portrait?{portrait:!1,focus:-1}:{}})}function lt(){$(null),Re(null),Ue("")}function st(W="watch"){lt(),W==="edit"&&(M.portrait?it():L(null),y("half"),T(""),ue(dt[v[0]]?.category||(Object.keys(d).length?"\xD6d\xFCller":"Do\u011Fa"))),oe(""),J(W),pe(!1),fe(!1),Ae(null)}function Lt(){O?Q(null):ie?oe(""):ne?pe(!1):de||yn?lt():ve&&_==="full"?y("half"):Oe||ve?st():M.focus>=0?xt(-1):l()}function xt(W){lt(),fe(!1),L(null),Ut({...M,focus:W,view:Zs,...M.portrait?{portrait:!1}:{}})}function zt(W,we){if(Oe||ve&&!ut)return!1;let je=ce.current;if(!ve){let ot=je.residentAt?.(W,we),mt=ot&&V.find(Mt=>Mt.id===ot&&Mt.active&&Mt.unlocked);if(mt)return n?Ue(mt.name+" \xB7 "+Br(mt,jt,M)):k===ot?Te(ot):(fe(!1),L(ot)),!0}if(M.focus<0&&M.sides>0){let ot=je.siteAt(W,we);if(ot>=0)return xt(ot),!0}if(n){let ot=je.hitInfo(W,we),mt=dt[ot];if(mt)return Ue(mt.name+" \xB7 "+(p.available.has(ot)?"Envanterinde":Vr(mt,p))),!0}return!1}function an(){let W=cf(M,Ve,p);W&&(lt(),Ut({...W,focus:Ve,view:Zs},!0),o.touch(),o.preview())}function ms(){let W=hf(M,p);W&&(lt(),Ut({...W,focus:-1,view:Zs},!0),Ue(rc(W.sides)+" k\xF6pr\xFCyle ba\u011Fland\u0131."),_n("site",{sides:W.sides,themes:W.themes}),o.touch(),o.preview())}function I(){let W=!E,we=zr+"-preview-"+Number(W),je=cc(we,p,W?()=>h(p):void 0);st(),L(null),b(W),D(!1),Le.current=[],R(je)}function K(W){let we=qa(M,W,p);if(!we){Ue("Buraya s\u0131\u011Fm\u0131yor. \xC7imenlerde bo\u015F bir yer se\xE7.");return}Ut(we,!0),lt(),$(W.id||M.next),W.id||(y("compact"),rp(g,W.kind),_n("place",{kind:W.kind,category:dt[W.kind].category,night:Zt,theme:M.themes[W.site]??yt})),ce.current.pop(W.id||M.next),o.touch(),o.preview()}function re(W){y("compact"),Re(W),$(null),fe(!1),Ue("")}function te(){let W=Le.current.pop();if(!W)return;lt();let we={...M,...W};Ut(m?m.manageTimed(we):we)}function X({action:W}){W==="move"&&re(yn),W==="copy"&&re({...yn,id:0}),W==="reset"&&K({...yn,turn:(yn.turn+1)%8}),W==="trash"&&(Ut({...M,items:M.items.filter(we=>we.id!==yn.id)},!0),lt())}N.current={state:M,editing:ve&&!ut,tap:zt,blocked:!!ie||!!O||U||ge,inspect:ee&&!Oe&&!ve,similar(W){!ee||Oe||(st("edit"),ue(dt[W].category),T(W),o.touch())},tool:de,rights:p,suppress:Me,drop:K,select:$,hidden:ne,show:()=>pe(!1),camera:be,reset:it,back:Lt},(0,et.useLayoutEffect)(()=>{if(ge)return;let W;try{if(!Pe&&!Xe.current.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"})){me(!0);return}let we=ce.current=Pe?Pf(Xe.current,Ze.current,ke.current):tc(Xe.current,Ze.current,ke.current,()=>me(!0));W=Ku(Se.current,we,N)}catch(we){Pe?(console.error(we),he(!0)):me(!0)}return()=>{W?.(),ce.current?.dispose(),ce.current=null}},[xe,ge,Pe]),(0,et.useLayoutEffect)(()=>{if(ce.current)try{ce.current.update(ee||n?M:{...M,resting:!0},jt,ye,Y,G?.id||null,Z.current)}catch(W){Pe?(console.error(W),he(!0)):me(!0)}},[M,ee,n,jt,ye,Y,G,xe,A,Pe]),(0,et.useLayoutEffect)(()=>{ve&&ut&&Se.current?.querySelector('.g-locations [aria-pressed="true"]')?.scrollIntoView({block:"nearest",inline:"nearest"})},[ve,ut,M.focus,M.sides]),(0,et.useEffect)(()=>{ce.current?.pause(!!ie||!!O||U||ve&&_==="full")},[ie,O,U,xe,Pe,ve,_]),(0,et.useEffect)(()=>{if(!Ne)return;let W=setTimeout(()=>Ue(""),2550);return()=>clearTimeout(W)},[Ne]),(0,et.useEffect)(()=>{let W=ot=>{ot.key==="Escape"&&N.current.back()},we=()=>{document.hidden||_e(new Date().getHours())},je=setInterval(we,6e4);return document.addEventListener("visibilitychange",we),window.addEventListener("keydown",W),()=>{clearInterval(je),window.removeEventListener("keydown",W),document.removeEventListener("visibilitychange",we)}},[]),(0,et.useEffect)(()=>()=>{O&&URL.revokeObjectURL(O.href)},[O]),(0,et.useEffect)(()=>{let W=document.querySelector('meta[name="theme-color"]'),we=W?.content;return W&&(W.content=Zt?"#102559":"#9bdafb"),()=>{W&&(W.content=we)}},[Zt]);async function Ie(){if(!U){se(!0);try{let[W,we]=tf[A],je=await ce.current.capture(W,we),ot=new File([je],"Adacik-"+A.replace(":","x")+".png",{type:"image/png"}),mt=!1;try{mt=!!navigator.share&&!!navigator.canShare?.({files:[ot]})}catch{}Q({href:URL.createObjectURL(je),file:ot,share:mt}),_n("photo",{theme:yt})}catch{Ue("Foto\u011Fraf haz\u0131rlanamad\u0131. Tekrar dene.")}finally{se(!1)}}}if(ge)return(0,ae.jsxs)("main",{className:"garden g-error",children:[(0,ae.jsx)("h1",{children:"Benim D\xFCnyam"}),(0,ae.jsx)("p",{children:"Ada g\xF6r\xFCn\xFCm\xFC y\xFCklenemedi. Tekrar deneyebilirsin."}),(0,ae.jsx)("button",{className:"gp",onClick:()=>{he(!1),me(!1),P(W=>W+1)},children:"Tekrar dene"}),(0,ae.jsx)("button",{onClick:l,children:"Geri d\xF6n"})]});let[We,Ke]=tf[A],Ye=!!G||!!M.portrait||Math.abs(M.view.angle)>.02||Math.abs(M.view.zoom-1)>.01,tt=Zt?"moon":"sun",at=Ne||u||(Je?"Cihaz kayd\u0131 kapal\u0131. Bu d\xFCzen oturum boyunca saklan\u0131r.":"");return(0,ae.jsxs)("main",{ref:Se,className:["garden","g-"+ye,Zt?"g-dark":"",ne?"g-hidden":""].join(" "),style:{"--frame":We/Ke},"data-dock":ve?_:void 0,"data-close":M.portrait?"portrait":G?"resident":void 0,onContextMenu:W=>{W.target.tagName!=="INPUT"&&W.preventDefault()},children:[(0,ae.jsx)("section",{className:"g-window",children:(0,ae.jsxs)("div",{className:"g-view",children:[(0,ae.jsx)("canvas",{ref:Ze,"aria-hidden":"true",className:"g-sky"}),(0,ae.jsxs)("div",{className:"g-orbit",children:[(0,ae.jsx)("canvas",{ref:Xe,"data-renderer":Pe?"2d":"3d","data-orbit":"",className:"g-gl","aria-label":"Adan\u0131 s\xFCr\xFCkleyerek \xE7evir, iki parmakla yak\u0131nla\u015F. \xC7ift dokunarak ba\u015Flang\u0131\xE7 a\xE7\u0131s\u0131na d\xF6n."},xe+(Pe?"-2d":"-3d")),G&&ee&&ye==="watch"&&(0,ae.jsxs)("button",{className:"g-person-tag",ref:Z,onClick:()=>Te(G.id),children:[(0,ae.jsx)("span",{children:G.name}),(0,ae.jsx)(nt,{name:"edit"})]})]}),(0,ae.jsx)("span",{ref:ke,className:"g-mark",hidden:!0}),Oe&&(M.stamp||M.brand)&&(0,ae.jsxs)("div",{className:"g-sign",children:[M.stamp&&M.name,M.brand&&(0,ae.jsx)("small",{children:"ADACIK"})]})]})}),!ne&&(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("header",{className:"g-head",children:[(0,ae.jsx)(hs,{icon:Oe?"close":h&&!ve?"island":"back",label:Oe?"Foto\u011Fraf modundan \xE7\u0131k":h&&!ve?"\xD6rnekler":"Geri",click:h&&!Oe&&!ve?()=>oe("examples"):Lt}),(0,ae.jsx)("h1",{children:Oe?"Foto\u011Fraf modu":n?"Ada ziyareti":"Benim D\xFCnyam"}),Oe?(0,ae.jsx)(hs,{icon:"eye",label:"Ara\xE7lar\u0131 gizle",click:()=>pe(!0)}):(0,ae.jsx)(hs,{icon:"camera",label:"Foto\u011Fraf modu",click:()=>st("photo")})]}),!Oe&&(0,ae.jsxs)("div",{className:"g-namebar",children:[t&&!ve&&(0,ae.jsx)("button",{className:"gr g-audio","aria-label":"D\xFCnya m\xFCzikleri",onClick:t,children:(0,ae.jsx)(nt,{name:"music"})}),(0,ae.jsxs)("div",{className:"g-name-group",children:[(0,ae.jsxs)("button",{className:"g-chip g-name",disabled:!!n,title:n?M.name:"Adan\u0131n ad\u0131n\u0131 de\u011Fi\u015Ftir",onClick:()=>oe("name"),children:[(0,ae.jsx)("span",{children:M.name}),!n&&(0,ae.jsx)(nt,{name:"edit"})]}),M.focus>=0&&M.sides>0&&(0,ae.jsxs)("button",{className:"g-chip g-all",onClick:()=>xt(-1),children:[(0,ae.jsx)(nt,{name:"island"}),rc(Ve)," \xB7 T\xFCm\xFC"]})]}),ee&&!ve&&(0,ae.jsxs)(ae.Fragment,{children:[!h&&(0,ae.jsx)("button",{className:"gr g-theme"+(t?" g-secondary":""),"aria-label":"D\xFCnya temas\u0131",title:"D\xFCnya temas\u0131",onClick:()=>oe("theme"),children:(0,ae.jsx)(nt,{name:"seed"})}),(0,ae.jsx)("button",{className:"gr g-time","aria-label":"G\xFCn\xFCn saati",title:"G\xFCn\xFCn saati",onClick:()=>oe("time"),children:(0,ae.jsx)(nt,{name:tt})})]}),Ye&&(0,ae.jsx)("button",{className:"gr"+(ee&&!ve?" g-secondary":""),"aria-label":"A\xE7\u0131y\u0131 s\u0131f\u0131rla",title:"A\xE7\u0131y\u0131 s\u0131f\u0131rla",onClick:it,children:(0,ae.jsx)(nt,{name:"center"})})]}),!ve&&!Oe&&(0,ae.jsxs)("footer",{className:"g-main",children:[j&&ee&&!M.sides&&!G&&(0,ae.jsx)(ju,{}),n?(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)("p",{className:"g-guide",children:M.sides&&M.focus<0?"Yak\u0131ndan g\xF6rmek i\xE7in bir adaya dokun.":"Bir dekora dokun, nas\u0131l kazan\u0131ld\u0131\u011F\u0131n\u0131 g\xF6r."}),n.example&&(0,ae.jsx)("a",{className:"gp",href:"?deneme="+n.id,children:"D\xFCzenlemeyi dene"}),(0,ae.jsxs)("button",{className:"g-discover g-chip",onClick:l,children:[(0,ae.jsx)(nt,{name:"compass"})," Ke\u015Ffet\u2019e d\xF6n"]})]}):(0,ae.jsxs)(ae.Fragment,{children:[!ee&&(0,ae.jsx)("div",{className:"g-gate",children:(0,ae.jsxs)("p",{children:[(0,ae.jsx)(nt,{name:"lock"})," \u0130lk 10 b\xF6l\xFCm\xFC bitir, adan\u0131 d\xFCzenle."]})}),(0,ae.jsxs)("nav",{className:"g-nav","aria-label":"Ada ara\xE7lar\u0131",children:[h?(0,ae.jsxs)("button",{className:"g-link",onClick:()=>oe("theme"),"aria-label":"D\xFCnya temas\u0131",children:[(0,ae.jsx)("span",{className:"gr",children:(0,ae.jsx)(nt,{name:"seed"})}),"Tema"]}):(0,ae.jsxs)("button",{className:"g-link",onClick:()=>s(M,p),children:[(0,ae.jsx)("span",{className:"gr",children:(0,ae.jsx)(nt,{name:"compass"})}),"Ke\u015Ffet"]}),ee?(0,ae.jsxs)("button",{className:"gp",onClick:()=>st("edit"),children:[(0,ae.jsx)(nt,{name:"edit"})," D\xFCzenle",!!v.length&&(0,ae.jsx)("i",{className:"g-new-dot","aria-hidden":"true"})]}):(0,ae.jsxs)("button",{className:"gp g-play",disabled:f,onClick:c,children:[f?"A\xE7\u0131l\u0131yor\u2026":"Oyna \xB7 "+p.done+" / 10"," ",(0,ae.jsx)(nt,{name:"next"})]}),(0,ae.jsxs)("button",{className:"g-link",onClick:()=>Te(),children:[(0,ae.jsx)("span",{className:"gr",children:(0,ae.jsx)(zh,{})}),"Sakinler"]})]})]}),r&&!n&&(0,ae.jsxs)("button",{className:"g-trial",onClick:()=>oe("trial"),children:["Deneme alan\u0131 \xB7 \xD6rnekleri de\u011Fi\u015Ftir ",(0,ae.jsx)(nt,{name:"next"})]}),h&&(0,ae.jsxs)("button",{className:"g-switch",onClick:I,children:[E?"Ba\u015Flang\u0131\xE7 adas\u0131na d\xF6n":"\xD6rnek k\xF6y\xFC a\xE7",(0,ae.jsx)(nt,{name:"next"})]})]}),ve&&(0,ae.jsx)(Zh,{storage:g,demo:!!r,hub:m,rewards:d,pending:v,recover:Hi,rights:p,category:z,tab:ue,dock:_,resize:y,similar:S,suggest:T,busy:!!ie,previous:te,canUndo:!!Le.current.length,done:()=>st(),suppress:Me,tool:de,selected:yn,setTool:re,clear:lt,tell:Ue,actions:(yn||de||ut)&&(0,ae.jsx)("div",{className:"g-actions",children:yn?[["move","Ta\u015F\u0131"],["reset","D\xF6nd\xFCr"],["copy","\xC7o\u011Falt"],["trash","Kald\u0131r"]].map(([W,we])=>(0,ae.jsxs)("button",{onClick:()=>X({action:W}),children:[(0,ae.jsx)(nt,{name:W}),we]},W)):de?(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("span",{children:[dt[de.kind].name," i\xE7in bir yer se\xE7"]}),(0,ae.jsx)("button",{onClick:lt,children:"Vazge\xE7"})]}):p.maxSides===0?(0,ae.jsxs)("span",{children:["Yan adalar \xB7 Bahar\u2019da ",p.stars," / 1.000 y\u0131ld\u0131z"]}):M.sides<p.maxSides?(0,ae.jsxs)("button",{className:"g-add",onClick:ms,children:["+ Yan ada ekle \xB7 ",M.sides," / 8"]}):(0,ae.jsx)("span",{children:"8 yan ada ba\u011Fl\u0131 \xB7 D\xFCzenlemek i\xE7in birini se\xE7."})}),children:ut&&(0,ae.jsxs)("div",{className:"g-land",children:[(0,ae.jsxs)("div",{className:"g-locations",children:[M.sides>0&&(0,ae.jsx)("button",{"aria-pressed":M.focus<0,onClick:()=>xt(-1),children:"T\xFCm\xFC"}),Array.from({length:M.sides+1},(W,we)=>(0,ae.jsxs)("button",{"aria-pressed":M.focus===we||!M.sides,onClick:()=>xt(we),children:[(0,ae.jsx)("i",{style:{background:qn[M.themes[we]].sky}}),rc(we)]},we))]}),(0,ae.jsxs)("div",{className:"g-growth",children:[(0,ae.jsxs)("div",{children:[(0,ae.jsxs)("b",{children:[rc(Ve)," \xB7 ",Ga[$e].toLocaleString("tr-TR"),"\xD7"]}),(0,ae.jsx)("small",{children:$e===Ga.length-1?"En geni\u015F alan":$e<p.maxSize?"Yeni alan \xB7 "+Ga[$e+1].toLocaleString("tr-TR")+"\xD7":p.total.toLocaleString("tr-TR")+" / "+lf[$e+1].toLocaleString("tr-TR")+" y\u0131ld\u0131z"})]}),(0,ae.jsx)("button",{className:"g-theme-btn",onClick:()=>oe("theme"),children:"Tema"}),(0,ae.jsx)("button",{className:"gp",disabled:$e>=p.maxSize,onClick:an,children:"B\xFCy\xFCt"})]})]})}),Oe&&(0,ae.jsxs)("footer",{className:"g-camera",children:[(0,ae.jsx)("div",{children:Object.keys(tf).map(W=>(0,ae.jsx)("button",{"aria-pressed":W===A,onClick:()=>B(W),children:W},W))}),(0,ae.jsxs)("section",{children:[(0,ae.jsx)(hs,{label:"Foto\u011Fraf \u0131\u015F\u0131\u011F\u0131",icon:tt,click:()=>oe("time")}),(0,ae.jsx)("button",{className:"g-shutter",onClick:Ie,"aria-label":"Foto\u011Fraf \xE7ek",disabled:U}),(0,ae.jsx)(hs,{label:"Foto\u011Fraf imzas\u0131",click:()=>oe("sign"),children:"Aa"})]})]})]}),ie==="residents"&&(0,ae.jsx)(Vh,{state:M,people:V,rights:p,light:jt,find:He,trial:r,example:h,initial:F,commit:Be,close:()=>oe("")}),ie&&ie!=="residents"&&(0,ae.jsx)("div",{className:"g-dim",onClick:W=>{W.target===W.currentTarget&&oe("")},children:(0,ae.jsxs)("section",{role:"dialog","aria-modal":"true",className:"g-panel",children:[(0,ae.jsxs)("header",{children:[(0,ae.jsx)("h2",{children:{name:"Adan\u0131n ad\u0131",theme:"D\xFCnya temas\u0131",time:"G\xFCn\xFCn saati",sign:"Foto\u011Fraf imzas\u0131",examples:"\xD6rnek adalar",trial:"Deneme alan\u0131",resetTrial:"\xD6rnek s\u0131f\u0131rlans\u0131n m\u0131?"}[ie]}),(0,ae.jsx)(hs,{icon:"close",label:"Kapat",click:()=>oe("")})]}),ie==="name"&&(0,ae.jsxs)("form",{onSubmit:W=>{W.preventDefault();let we=Za(W.currentTarget.elements.namedItem("islandName").value);if(!we){Ue("Adana bir isim ver.");return}Ut({...M,name:we}),oe("")},children:[(0,ae.jsx)("input",{autoFocus:!0,onFocus:W=>W.target.select(),"aria-label":"Adan\u0131n ad\u0131",name:"islandName",autoComplete:"off",enterKeyHint:"done",autoCapitalize:"words",required:!0,maxLength:22,defaultValue:M.name}),(0,ae.jsx)("button",{className:"gp",children:"Kaydet"})]}),ie==="theme"&&(0,ae.jsx)("div",{className:"g-themes",children:qn.map((W,we)=>(0,ae.jsxs)("button",{"aria-pressed":we===M.themes[Ve],onClick:()=>{if(!p.themes[we]){Ue(qn[we-1].name+" \xB7 500 y\u0131ld\u0131z gerekli.");return}let je=ff(M,Ve,we,p);Ut(je,ve),we!==M.themes[Ve]&&_n("theme",{theme:we,sides:je.sides,themes:je.themes}),oe("")},children:[(0,ae.jsx)("i",{style:{background:W.sky}}),W.name,!p.themes[we]&&(0,ae.jsx)(nt,{name:"lock"})]},we))}),ie==="time"&&of.map(([W,we])=>(0,ae.jsxs)("button",{className:"g-option","aria-pressed":(le||M.time)===W,onClick:()=>{Oe?Ae(W):Ut({...M,time:W}),oe("")},children:[we,(le||M.time)===W&&(0,ae.jsx)(nt,{name:"check"})]},W)),ie==="sign"&&[["stamp","Ada ad\u0131"],["brand","Adac\u0131k logosu"]].map(([W,we])=>(0,ae.jsxs)("button",{className:"g-option","aria-pressed":M[W],onClick:()=>Ut({...M,[W]:!M[W]}),children:[we,M[W]&&(0,ae.jsx)(nt,{name:"check"})]},W)),ie==="trial"&&(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)("p",{children:"Her \xF6rne\u011Fi ayr\u0131 d\xFCzenleyebilirsin. Bu de\u011Fi\u015Fiklikler kendi adan\u0131 etkilemez."}),[["gunduz","Bulutk\xF6y \xB7 G\xFCnd\xFCz"],["gece","Bulutk\xF6y \xB7 Gece"],["start","Ba\u015Flang\u0131\xE7 adas\u0131"],["village","\xC7i\xE7ekli \xB7 Geli\u015Fmi\u015F k\xF6y"],["legend","Bulutk\xF6y \xB7 8 yan ada"],["ayaz","Ayaz \xB7 Gece"]].map(([W,we])=>(0,ae.jsxs)("a",{className:"g-option",href:"?deneme="+W,children:[we,(0,ae.jsx)(nt,{name:r===W?"check":"next"})]},W)),(0,ae.jsx)("button",{className:"g-option",onClick:()=>oe("resetTrial"),children:"Bu \xF6rne\u011Fi s\u0131f\u0131rla"}),(0,ae.jsxs)("a",{className:"g-option",href:"./",children:["Oyuna d\xF6n",(0,ae.jsx)(nt,{name:"next"})]})]}),ie==="resetTrial"&&(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)("p",{children:"Bu \xF6rnekte yapt\u0131\u011F\u0131n de\u011Fi\u015Fiklikler silinecek."}),(0,ae.jsx)("button",{className:"g-option",onClick:()=>{L(C?.world.portrait?"filiz":null),Ut(C?.world||Xa()),Le.current=[],oe("")},children:"S\u0131f\u0131rla"})]}),ie==="examples"&&(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)("p",{children:"Bu denemede t\xFCm dekorlar a\xE7\u0131k. \u0130ki adadaki de\u011Fi\u015Fiklikler ayr\u0131 saklan\u0131r."}),(0,ae.jsxs)("button",{className:"g-option",onClick:I,children:[E?"Ba\u015Flang\u0131\xE7 adas\u0131na d\xF6n":"\xD6rnek k\xF6y\xFC a\xE7",(0,ae.jsx)(nt,{name:"next"})]})]})]})}),O&&(0,ae.jsxs)("div",{className:"g-dim g-shot",children:[(0,ae.jsx)("img",{src:O.href,alt:"Adan\u0131n kaydedilecek foto\u011Fraf\u0131"}),(0,ae.jsxs)("div",{children:[(0,ae.jsx)(hs,{icon:"close",label:"Foto\u011Fraf\u0131 kapat",click:()=>Q(null)}),(0,ae.jsxs)("a",{href:O.href,className:"gp",download:O.file.name,children:[(0,ae.jsx)(nt,{name:"downfile"})," Kaydet"]}),O.share&&(0,ae.jsxs)("button",{className:"gp",onClick:async()=>{try{await navigator.share({files:[O.file]})}catch(W){W.name!=="AbortError"&&Ue("Payla\u015F\u0131m a\xE7\u0131lamad\u0131. Foto\u011Fraf\u0131 kaydedebilirsin.")}},children:[(0,ae.jsx)(nt,{name:"share"})," Payla\u015F"]})]})]}),at&&(0,ae.jsx)("p",{role:"status",className:"g-notice",children:at})]})}export{Cy as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
