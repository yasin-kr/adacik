import{a as Hc,b as hs,c as Gc}from"./chunk-LCC5QGPN.js";import{b as gi,e as Qn}from"./chunk-QPMGLWFI.js";var et=gi(Hc(),1);var Wc={day:["#80cdf6","#a1e6ff","#8eddf2","#b6eff9"],dawn:["#a6b7ed","#ffdfce","#ffc6a4","#ffe6c6"],sunset:["#776fc5","#f098a8","#ffbd7e","#fedca1"],night:["#001033","#0c2f7a","#2546a5","#4c56ae"]},Xc=["","#fac381","#c3d9fb","#ffadd8","#ffd88d","#36e7d6","#9877ea","#ff7654","#4e65c7","#ffedab"];function qc(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var or=(i,e,t)=>i+t*(e-i),lr=i=>i<=0?0:i>=1?1:i*i*(3-i*2),sl=new Map;function Md(i){let e=i==="dawn"?"sunset":i;if(sl.has(e))return sl.get(e);let t=qc(138),n=Float32Array.from({length:4096},()=>t()-.5);function s(u,f){let m=Math.floor(u),v=Math.floor(f),_=m+64*v&4095,p=lr(u-m),d=lr(f-v);return or(or(n[_],n[_+1&4095],p),or(n[_+64&4095],n[_+65&4095],p),d)}let r=document.createElement("canvas");r.width=256,r.height=144;let a=r.getContext("2d"),o=a.createImageData(r.width,r.height),c=[[129,91,91,21],[154,86,43,29],[92,77,42,37],[115,69,39,41],[137,66,29,28],[56,86,27,25],[76,87,33,26],[179,82,27,23],[202,90,27,14],[114,94,29,19],[148,87,19,18]],[l,h]=i==="night"?[[35,62,136],[173,173,254]]:i==="day"?[[155,182,222],[255,254,249]]:[[137,122,182],[255,234,204]];for(let u=0;u<r.height;u++)for(let f=0;f<r.width;f++){let m=12*s(f/21,u/20)+6*s(f/9,u/10)+2*s(f/4,u/4),v=f+m,_=u+7*s(u/10,f/7)+.55*m,p=0,d=.55;for(let x=0;x<c.length;x++){let b=c[x],w=(v-b[0])/b[2],E=(_-b[1])/b[3],C=w*w+E*E;if(C>2.4)continue;let y=lr(1.21-.81*C);p+=(1-p)*(.12*lr(1-C*.42)+y*.9);let g=.56-.54*E-.22*w+m*.028;d=or(d,g,y*.88)}let S=lr(d+(78-u)/94),M=(u*r.width+f)*4;for(let x=0;x<3;x++)o.data[M+x]=or(l[x],h[x],S);o.data[M+3]=255*p*(.56+.44*S)}return a.putImageData(o,0,0),sl.set(e,r),r}function Qr(i,e,t,n,s,r){let a=i.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,s),a.addColorStop(.4,s+"70"),a.addColorStop(1,s+"00"),i.globalAlpha=r,i.fillStyle=a,i.fillRect(e-n,t-n,n*2,n*2),i.globalAlpha=1}function Sd(i,e,t,n){let s=qc(1479),r=e*.52,a=t*.128,o=n*.055,c=Math.min(750,Math.round(280*e*t/(n*n)));i.fillStyle="#fff";for(let h=0;h<c;h++){let u=e*s(),f=t*s();if((r-u)**2+(a-f)**2<o*o*1.16)continue;let m=n*(78e-5+.0012*s()**3);if(i.globalAlpha=(.42+.58*s())*(1-f/t*.72),i.beginPath(),i.arc(u,f,m,0,2*Math.PI),i.fill(),m>n*.00181){i.save(),i.translate(u,f),i.scale(m,m),Qr(i,0,0,11,"#afc9ff",.32*(1-f/t)),i.fillStyle="#fff",i.globalAlpha=1-f/t,i.beginPath();for(let v=0;v<4;v++)i.lineTo(0,-5),i.lineTo(.6,-.6),i.rotate(Math.PI/2);i.fill(),i.restore()}}Qr(i,r,a,o*4.8,"#abc3ff",.3),i.save(),i.translate(r,a),i.rotate(.73),i.scale(o,o);let l=Math.acos(.17);i.beginPath(),i.arc(0,0,1,l-Math.PI,Math.PI-l),i.arc(-.34,0,1,l,-l,!0),i.fillStyle="#fffef4",i.shadowColor="#e8efff",i.shadowBlur=o*.37,i.fill(),i.restore()}function wd(i,e,t,n,s){let r=-.08*n,a=t*.048;Qr(i,r,a,n*.8,"#fff2d5",.91),Qr(i,r,a,n*.35,"#fffbea",.95),i.save(),i.translate(r,a),i.globalCompositeOperation="screen";for(let[o,c]of[[.38,.045],[.56,.085],[.7,.027],[.94,.12],[1.18,.03]]){i.save(),i.rotate(o);let l=i.createLinearGradient(0,0,.66*n,0);l.addColorStop(0,"#fff4ce"),l.addColorStop(1,"#fff4ce00"),i.fillStyle=l,i.globalAlpha=.065;for(let h=1;h<=6;h++)i.beginPath(),i.moveTo(0,0),i.lineTo(.79*n,-c*n*h*.17),i.lineTo(.79*n,c*n*h*.17),i.fill();i.restore()}if(i.restore(),s!=="sunset")for(let[o,c,l,h]of[[.738,.225,.045,-.2],[.797,.244,.038,.06]])i.save(),i.translate(e*o,t*c),i.rotate(h),i.scale(l*n,l*n),i.fillStyle="#fffef4",i.beginPath(),i.moveTo(-.54,.05),i.quadraticCurveTo(-.27,-.12,0,.05),i.quadraticCurveTo(.23,-.14,.54,.03),i.quadraticCurveTo(.2,-.01,.05,.16),i.lineTo(-.07,.16),i.quadraticCurveTo(-.22,0,-.54,.05),i.fill(),i.restore()}function ea(i,e,t=0){let n=i.getContext("2d"),{width:s,height:r}=i;if(!s||!r)return;n.save();let a=Math.min(s,r),o=n.createLinearGradient(0,0,0,r);(Wc[e]||Wc.day).forEach((f,m)=>o.addColorStop([0,.47,.78,1][m],f)),n.fillStyle=o,n.fillRect(0,0,s,r);let l=e==="night";Xc[t]&&(n.globalAlpha=l?.13:.32,n.fillStyle=Xc[t],n.fillRect(0,0,s,r),n.globalAlpha=1),l?Sd(n,s,r,a):wd(n,s,r,a,e);let h=Md(e);function u(f,m,v,_,p=1,d=1){n.save(),n.globalAlpha=_;let S=a*v;n.translate(f*s,m*r),n.scale(p,d),n.drawImage(h,-S*.5,-S*.282,S,S*.563),n.restore()}l||(u(.025,.206,.61,.28,-1,.62),u(0,.18,.52,.97),u(1,.18,.42,.54,-1)),u(.943,.316,.45,.45,-1,.62),u(1.015,.31,.52,.66,-1),u(-.06,.52,.43,.48),u(.922,.766,.67,.4,1,.6),u(1.02,.73,.68,.95,-1),u(.103,.853,.59,.31,-1,.6),u(-.03,.815,.73,.92),u(1,.865,.49,.44),u(.01,1.014,.82,.84,-1),u(1,1.015,.76,.87),n.restore()}var rl={sapling:[[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29]],daisy:[[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4]],oak:[[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48]],pine:[[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3]],sakura:[[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62]],mushroom:[[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4]],rock:[[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4]],cottage:[[896,0,64,83.05,21.02],[1024,0,64,81.26,19.49],[1152,0,66.66,84.63,21.3],[1280,0,64,81.2,21.44],[1408,0,64,87.12,22.65],[0,128,64,81.2,21.44],[128,128,60.78,81.96,25.73],[256,128,64,79.98,21.02]],well:[[384,128,62.62,87.14,33.15],[512,128,64,86.69,34.58],[640,128,64,85.81,37.4],[768,128,64,86.69,34.58],[384,128,62.62,87.14,33.15],[512,128,64,86.69,34.58],[640,128,64,85.81,37.4],[768,128,64,86.69,34.58]],mill:[[896,128,64,86.76,24.55],[1024,128,67.28,85.24,21.02],[1152,128,63.43,86.46,18.27],[1280,128,66.73,87.3,17.48],[1408,128,64,86.52,18.17],[0,256,61.27,87.3,17.48],[128,256,64.57,86.46,18.27],[256,256,60.72,85.24,21.02]],butterfly:[[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4]],rabbit:[[512,256,64,77.65,50.4],[640,256,63.48,79.22,50.4],[768,256,61.9,81.33,50.4],[896,256,62.95,80.8,50.4],[1024,256,64,79.75,50.4],[1152,256,65.05,80.8,50.4],[1280,256,66.1,81.33,50.4],[1408,256,65.05,79.75,50.4]],fence:[[0,384,64,76.92,45.94],[128,384,64,77.65,50.4],[256,384,64.5,77.5,48],[384,384,64,79.22,50.4],[0,384,64,76.92,45.94],[128,384,64,77.65,50.4],[256,384,64.5,77.5,48],[384,384,64,79.22,50.4]],path:[[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4]],bench:[[640,384,64,83.33,41.23],[768,384,63.18,81.98,39.22],[896,384,61.55,81.98,39.22],[1024,384,63.12,78.11,42.32],[1152,384,64,75.17,41.23],[1280,384,64.88,78.55,42.32],[1408,384,66.45,81.98,39.22],[0,512,64.82,81.98,39.22]],pond:[[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14]],lantern:[[256,512,61.09,94.59,46.61],[384,512,60.12,97.5,46.61],[512,512,64,99.47,47.29],[640,512,67.88,97.5,46.61],[768,512,66.91,94.59,46.61],[896,512,67.44,91.49,41.23],[1024,512,64,90.8,40.2],[1152,512,60.56,91.49,41.23]],maple:[[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15]],dreamtree:[[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75]],snowman:[[0,640,64,93.03,42.88],[128,640,64,92.21,42.32],[256,640,66.2,92.21,42.32],[384,640,64.44,92.21,42.32],[512,640,64,93.03,42.88],[640,640,64,92.21,42.32],[768,640,61.8,92.21,42.32],[896,640,64,92.21,42.32]],gate:[[1024,640,64,85.11,22.03],[1152,640,64,87.09,21.73],[1280,640,64,85.17,19.73],[1408,640,64,87.09,21.73],[1024,640,64,85.11,22.03],[1152,640,64,87.09,21.73],[1280,640,64,85.17,19.73],[1408,640,64,87.09,21.73]],lodge:[[0,768,64,83.54,19.14],[128,768,64,82.52,19.98],[256,768,65.44,81.71,22.97],[384,768,64,83.59,20.23],[512,768,64,85.17,19.73],[640,768,64,83.51,20.35],[768,768,62.77,84.43,19.61],[896,768,64,83.48,18.7]],palm:[[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23]],palace:[[1152,768,64,83.08,20.35],[1280,768,64.19,82.95,18.38],[1408,768,64.2,84.43,19.61],[0,896,64.22,81.31,21.58],[128,896,64,81.9,22.03],[256,896,63.78,81.31,21.58],[384,896,64.2,84.43,19.61],[512,896,63.81,82.95,18.38]],goldtree:[[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39]],clock:[[768,896,64,91.47,17.02],[896,896,64.17,89.25,16.49],[1024,896,64,91.44,17.11],[1152,896,64.17,89.25,16.49],[768,896,64,91.47,17.02],[896,896,64.17,89.25,16.49],[1024,896,64,91.44,17.11],[1152,896,64.17,89.25,16.49]],castle:[[1280,896,64,85.7,15.31],[1408,896,65.18,84.57,14.11],[0,1024,64,84.88,14.42],[128,1024,65.31,85.08,15.69],[256,1024,64,84.24,17.2],[384,1024,62.7,85.14,15.61],[512,1024,64,84.88,14.42],[640,1024,62.82,84.57,14.11]],wheat:[[768,1024,64,80.28,50.4],[896,1024,64,76.08,37.4],[1024,1024,64,80.5,48],[1152,1024,64,76.08,37.4],[768,1024,64,80.28,50.4],[896,1024,64,76.08,37.4],[1024,1024,64,80.5,48],[1152,1024,64,76.08,37.4]],brook:[[1280,1024,64,64.61,29.24],[1408,1024,64,69.67,25.94],[0,1152,64,70.03,21.44],[128,1152,64,69.93,24.74],[1280,1024,64,64.61,29.24],[1408,1024,64,69.67,25.94],[0,1152,64,70.03,21.44],[128,1152,64,69.93,24.74]],trophy1:[[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79]],trophy2:[[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32]],trophy3:[[512,1152,64,83.54,33.5],[640,1152,64,83.83,32.82],[768,1152,64,84.9,31.84],[896,1152,64,84.36,31.53],[1024,1152,64,84.23,31.84],[1152,1152,64,84.36,31.53],[1280,1152,64,84.77,32.16],[1408,1152,64,83.83,32.82]]};var cr="adacik-island-v1",ll=[["dawn","G\xFCn do\u011Fumu"],["day","\xD6\u011Fle"],["sunset","G\xFCn bat\u0131m\u0131"],["night","Gece"],["auto","Otomatik"]],hr=[1,1.5,2,3,4,6,9,12,16],cl=[0,100,300,750,1500,3e3,7500,15e3,3e4],us=[[0,0],[-.765,-1.025],[.765,-1.025],[0,-1.47],[-1,0],[1,0],[-.765,1.025],[.765,1.025],[0,1.47]],Ed=[0,1,3,2,0,5,6,4,9],Yc=()=>Array(us.length).fill(0),Sn=(i,e)=>Number.isInteger(i)&&i>=0&&i<=e,al=(i,e)=>(e===0?1.25:.64)*Math.sqrt(hr[i.sizes?.[e]]??1);function xi(i){let e=al(i,0);return us.slice(0,i.sides+1).map(([t,n],s)=>{let r=al(i,s),a=5.45*Math.max(e+r,2.55*r)+1.8,o=s===0?i.theme:i.themes?.[s]??i.theme;return{x:t*a,z:n*a,scale:r,theme:o}})}var Jc=xi({sides:us.length-1,theme:0});function $c(i,e,t){if(!t.unlocked||!Sn(e,i.sides)||e>t.maxSides||!Sn(i.sizes[e],t.maxSize-1))return null;let n=i.sizes.slice();return n[e]++,{...i,sizes:n}}function Kc(i,e){let t=i.sides+1;if(!e.unlocked||t>e.maxSides||!Sn(t,us.length-1))return null;let n=i.themes.slice(),s=i.sizes.slice(),r=Ed[t];return n[t]=e.themes[r]?r:i.theme,s[t]=0,{...i,sides:t,themes:n,sizes:s}}function jc(i,e,t,n){if(!n.unlocked||!Sn(e,i.sides)||e>n.maxSides||!Sn(t,Qn.length-1)||!n.themes[t])return null;let s=i.themes.slice();return s[e]=t,{...i,themes:s,theme:s[0]}}var Qc=[["sapling","Fidan","Do\u011Fa",.68],["daisy","Papatya","Do\u011Fa",.39,25],["oak","Me\u015Fe","Do\u011Fa",.86,100],["pine","\xC7am","Do\u011Fa",.78,0,2],["sakura","Sakura","Do\u011Fa",.77,0,3],["mushroom","Mantar","Do\u011Fa",.55,0,6],["rock","Kaya","Do\u011Fa",.45],["cottage","K\u0131r evi","Yap\u0131lar",1.35,600],["well","Kuyu","Yap\u0131lar",.82,900],["mill","De\u011Firmen","Yap\u0131lar",1.21,1200],["butterfly","Kelebek","Hayvanlar",.45,0,0,1],["rabbit","Tav\u015Fan","Hayvanlar",.36,400],["fence","\xC7it","Bah\xE7e",.7,50],["path","Patika","Bah\xE7e",.35,150],["bench","Bank","Bah\xE7e",.84,200],["pond","G\xF6let","Bah\xE7e",1.13,300],["lantern","Fener","Bah\xE7e",.3,0,1],["maple","Ak\xE7aa\u011Fa\xE7","Do\u011Fa",.75,0,1],["dreamtree","R\xFCya a\u011Fac\u0131","Do\u011Fa",.84,0,6],["snowman","Kardan adam","Bah\xE7e",.48,0,2],["gate","Torii","Yap\u0131lar",1.2,0,3],["lodge","Da\u011F evi","Yap\u0131lar",1.32,0,2],["palm","Palmiye","Do\u011Fa",.62,0,5],["palace","Saray","Yap\u0131lar",1.45,0,4],["goldtree","Hayat A\u011Fac\u0131","Do\u011Fa",1.45,3e3],["clock","Saat kulesi","Yap\u0131lar",.9,1500],["castle","\u015Eato","Yap\u0131lar",1.65,0,9],["wheat","Bu\u011Fday","Bah\xE7e",.8,200],["brook","Dere","Bah\xE7e",1.5,300],["trophy1","Alt\u0131n a\u011Fa\xE7","\xD6d\xFCller",.75,0,0,0,1],["trophy2","G\xFCm\xFC\u015F \u015Felale","\xD6d\xFCller",.75,0,0,0,2],["trophy3","Bronz aslan","\xD6d\xFCller",.75,0,0,0,3]],Ht=Object.fromEntries(Qc.map(([i,e,t,n,s=0,r=0,a=0,o=0])=>[i,{kind:i,name:e,category:t,r:n,stars:s,world:r,badges:a,trophy:o}])),ur=[...new Set(Qc.map(i=>i[2])),"Adalar"];function hl(i,e=[]){let t=Qn.map((f,m)=>i.stats(m)),n=Array.from({length:10},(f,m)=>i.record(m+1)).filter(Boolean).length,{stars:s,badges:r}=t[0],a=t.map(f=>f.open),o=t.reduce((f,m)=>f+(m.open?m.stars:0),0),c=cl.filter(f=>o>=f).length-1,l=s>=1e3?us.length-1:0,h=new Set(e),u=new Set(Object.values(Ht).filter(f=>a[f.world]&&s>=f.stars&&r>=f.badges&&(!f.trophy||h.has(f.trophy))).map(f=>f.kind));return{done:n,unlocked:n===10,stars:s,badges:r,themes:a,available:u,sides:l>0,total:o,maxSize:c,maxSides:l}}function ds(){return hl({record:()=>({stars:3}),stats:()=>({open:!0,stars:3e3,badges:100})},[1,2,3])}function ul(i,e){return i.trophy?"Haftal\u0131k oylamada "+i.trophy+". ol.":i.world?Qn[i.world].name+" d\xFCnyas\u0131n\u0131 a\xE7.":i.badges?"Bahar \xB7 "+e.badges+" / "+i.badges+" ustal\u0131k rozeti":"Bahar \xB7 "+e.stars+" / "+i.stars+" y\u0131ld\u0131z"}function ta(i,e=new Date().getHours()){return i!=="auto"?i:e<6||e>=20?"night":e<9?"dawn":e<17?"day":"sunset"}var zi={angle:0,zoom:1},na=(i,e,t)=>Math.min(t,Math.max(e,i));function ki(){return{version:2,sizes:Yc(),themes:Yc(),focus:-1,name:"Bulutk\xF6y",theme:0,time:"day",view:{...zi},sides:0,next:2,items:[{id:1,kind:"sapling",x:-3.5,z:-2.2,site:0,turn:0}],stamp:!1,brand:!1}}var Zc=2*Math.max(...Object.values(Ht).map(i=>i.r));function eh(i,e){let t=Ht[i.kind].r;for(let n of e){if(n.site!==i.site||n.id===i.id)continue;let s=i.x-n.x,r=i.z-n.z,a=t+Ht[n.kind].r-.001;if(s*s+r*r<a*a)return!0}return!1}function th(i,e){return Object.prototype.hasOwnProperty.call(Ht,i.kind)&&Sn(i.site,e.sides)&&!!Jc[i.site]&&Number.isFinite(i.x)&&Number.isFinite(i.z)&&Sn(i.turn,7)&&Math.hypot(i.x,i.z)+Ht[i.kind].r<=al(e,i.site)*4.68}function dl(i,e){return th(i,e)&&!eh(i,e.items)}function Td(i,e){let t=Math.floor(e.x/Zc),n=Math.floor(e.z/Zc);for(let r=t-1;r<=t+1;r++)for(let a=n-1;a<=n+1;a++){let o=i.get(r+","+a);if(o&&eh(e,o))return!1}let s=t+","+n;return i.has(s)||i.set(s,[]),i.get(s).push(e),!0}function ia(i,e,t){if(!t.unlocked||e.site!==0&&!t.sides||!t.available.has(e.kind)||!dl(e,i))return null;if(e.id)return i.items.some(s=>s.id===e.id&&s.kind===e.kind)?{...i,items:i.items.map(s=>s.id===e.id?e:s)}:null;let n=i.next;for(n>=1e9&&(n=1);i.items.some(s=>s.id===n);)n++;return{...i,next:n+1,items:[...i.items,{...e,id:n}]}}function sa(i,e,t){let n=typeof t=="number"?Jc.slice(0,t+1):xi(t),s=0,r=1/0;for(let o=0;o<n.length;o++){let c=n[o],l=Math.hypot(i-c.x,e-c.z)-5*c.scale;l<r&&(s=o,r=l)}let a=o=>Math.round(o*10)/10;return{site:s,x:a(i-n[s].x),z:a(e-n[s].z)}}var fl=i=>Array.from(String(i).replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim()).slice(0,22).join("");function pl(i,e){let t=ki(),n;try{n=JSON.parse(i)}catch{return t}if(!e.unlocked||![1,2].includes(n?.version)||!Array.isArray(n.items))return t;let s=n.version===1;if(!s&&(!Array.isArray(n.sizes)||!Array.isArray(n.themes)))return t;typeof n.name=="string"&&(t.name=fl(n.name)||t.name),ll.some(([o])=>o===n.time)&&(t.time=n.time),Number.isInteger(n.theme)&&e.themes[n.theme]===!0&&(t.theme=n.theme),Number.isFinite(n.view?.angle)&&(t.view.angle=n.view.angle%(Math.PI*2)),Number.isFinite(n.view?.zoom)&&(t.view.zoom=na(n.view.zoom,.66,2.3)),t.sides=Sn(n.sides,Math.min(e.maxSides,s?2:us.length-1))?n.sides:0,t.focus=!s&&Sn(n.focus,t.sides)?n.focus:-1,t.themes[0]=t.theme;for(let o=0;o<=t.sides;o++){if(!s&&Sn(n.sizes[o],e.maxSize)&&(t.sizes[o]=n.sizes[o]),o===0)continue;let c=s?t.theme:n.themes[o];t.themes[o]=Sn(c,Qn.length-1)&&e.themes[c]?c:t.theme}t.stamp=n.stamp===!0,t.brand=n.brand===!0;let r=new Set,a=Array.from({length:t.sides+1},()=>new Map);t.items=[];for(let o of n.items){if(!Number.isSafeInteger(o?.id)||o.id<=0||o.id>=1e9||r.has(o.id)||!e.available.has(o.kind)||!th(o,t)||!Td(a[o.site],o))continue;r.add(o.id);let{id:c,kind:l,x:h,z:u,site:f,turn:m}=o;t.items.push({id:c,kind:l,x:h,z:u,site:f,turn:m}),t.next=Math.max(t.next,c+1)}return Sn(n.next,999999999)&&(t.next=Math.max(t.next,n.next)),!t.items.length&&n.items.length&&(t.items=ki().items),t}var ol=new Map;function ml(i,e,t=ki){let n=ol.get(i);try{n??(n=window.localStorage.getItem(i))}catch{}return n==null?t():pl(n,e)}function nh(i,e){let t=JSON.stringify(e);try{return window.localStorage.setItem(i,t),ol.delete(i),!0}catch{return ol.set(i,t),!1}}var Ad="./garden-land.webp",Cd="./garden-props.webp",sh=Math.PI*2,Rd=new Set(["lantern","cottage","lodge","mill","clock","castle","palace","gate","goldtree"]);function ih(i,e){let t=new Image;return t.onload=e,t.src=i,t}function Vi(i,e,t,n,s,r){i.fillStyle=r,i.beginPath(),i.ellipse(e,t,n,s,0,0,sh),i.fill()}function Id(i,e,t,n,s){let r=t.x-e.x,a=t.y-e.y,o=Math.hypot(r,a),c=o/Math.hypot(t.site.x-e.site.x,t.site.z-e.site.z),l=e.site.scale*4.65*c,h=o-t.site.scale*4.65*c,u=n*1.33,f=Math.max(4,Math.round((h-l)/c*3));i.save(),i.translate(e.x,e.y),i.rotate(Math.atan2(a,r)),i.fillStyle="#98512b",i.fillRect(l,-u*.53,h-l,u*1.12);let m=(h-l)/f;for(let v=0;v<f;v++)i.fillStyle=v%2?"#efae66":"#f7b875",i.fillRect(l+m*v,-u*.4,m*.92,u*.8);for(let v of[-1,1]){i.fillStyle="#ffd79a",i.fillRect(l,v*u*.43-u*.04,h-l,u*.08);for(let _ of[l,h])Vi(i,_,v*u*.47,u*.135,u*.135,s?"#ffcb63":"#fff0c7")}i.restore()}function rh(i,e,t){let n=i.getContext("2d",{alpha:!0}),s,r,a,o,c,l,h=0,u=0,f=1,m=0,v=[],_=[],p=-1,d=null,S=!0,M=[],x=!1,b="",w=1,E=0,C=0,y=1,g=0,T=.558,I=!1,D=ih(Ad,k),N=ih(Cd,()=>{k(),Z(_)});function k(){!m&&!x&&!I&&!document.hidden&&(m=requestAnimationFrame(()=>{m=0,fe()}))}function X(){if(x||!s)return;let U=i.getBoundingClientRect();if(h=U.width,u=U.height,!h||!u)return;f=Math.min(2,devicePixelRatio||1,Math.sqrt(99e4/h/u));let H=Math.round(h*f),J=Math.round(u*f);(i.width!==H||i.height!==J)&&(i.width=H,i.height=J);let $=l[Math.max(0,p)].theme,de=[H,J,$,r].join("-");de!==b&&(e.width=H,e.height=J,ea(e,r,$),b=de),se(),k()}function ie(U,H){return E+(U*y-H*g)*w}function G(U,H){return C+(U*g+H*y)*w*T}function se(){if(!c||!h||!u)return;y=Math.cos(c.angle),g=Math.sin(c.angle),T=s.sides>0&&p<0?.695:.558,v=l.map((de,we)=>({site:de,i:we,u:de.x*y-de.z*g,v:(de.x*g+de.z*y)*T})).filter(de=>p<0||de.i===p);let U=1/0,H=-1/0,J=1/0,$=-1/0;for(let{site:de,u:we,v:L}of v){let ke=de.scale;U=Math.min(U,we-5.8*ke),H=Math.max(H,we+5.8*ke),J=Math.min(J,L-Math.max(5.5*ke*T,2.1*ke*T+4)),$=Math.max($,L+(3.4*T+2.55)*ke)}w=Math.min(h/(H-U),u/($-J))*c.zoom*(a==="photo"?.92:1),E=h/2-w*(U+H)/2,C=u/2-w*(J+$)/2;for(let de of v)de.x=E+de.u*w,de.y=C+de.v*w;v.sort((de,we)=>de.v-we.v)}function fe(){if(x||!s||!h||!u)return;M=[],n.setTransform(f,0,0,f,0,0),n.clearRect(0,0,h,u);let U=r==="night";for(let J of v){let{site:$,i:de,x:we,y:L}=J,ke=w*$.scale/35,Fe=ke*(T/.558);if(D.naturalWidth?n.drawImage(D,$.theme%5*400,Math.floor($.theme/5)*360,400,360,we-200*ke,L-134*Fe,400*ke,360*Fe):(Vi(n,we,L+w*$.scale,5*w*$.scale,5*w*T*$.scale,"#cfb798"),Vi(n,we,L,5*w*$.scale,5*w*T*$.scale,"#9ed64b")),de===5){let Pe=w*.7,Ae=L+w*$.scale*T*4.8,je=n.createLinearGradient(0,Ae,0,Ae+w*4);je.addColorStop(0,"#b4ffff"),je.addColorStop(.25,"#56dffa"),je.addColorStop(1,"#49aff000"),n.fillStyle=je,n.fillRect(we-Pe/2,Ae,Pe,w*4)}}if(p<0&&s.sides){let J=v.find($=>!$.i);for(let $ of v)$.i&&Id(n,J,$,w,U)}t.hidden=!0;let H=[];for(let J of s.items){if(p>=0&&p!==J.site||d?.id===J.id)continue;let $=l[J.site],de=ie($.x+J.x,$.z+J.z),we=G($.x+J.x,$.z+J.z);H.push({p:J,x:de,y:we})}if(H.sort((J,$)=>J.y-$.y),d){let J=l[d.site];H.push({p:d,x:ie(J.x+d.x,J.z+d.z),y:G(J.x+d.x,J.z+d.z)})}for(let{p:J,x:$,y:de}of H){let we=Ht[J.kind].r*w,L=d?J===d:J.id===o;Vi(n,$+we*.1,de+we*.05,we*1.1,we*T,"#34421138"),L&&(Vi(n,$,de,we*1.25,we*T*1.25,S?"#c2ff8ecc":"#ff5949dd"),t.dataset.invalid=String(!S),t.textContent=S?"\u2713":"\xD7",t.hidden=!1,t.style.transform="translate("+Math.round($+we-11)+"px,"+Math.round(de-we-11)+"px)");let ke=rl[J.kind],Fe=ke.length,Pe=(Math.round((J.turn/8+c.angle/sh)*Fe)%Fe+Fe)%Fe,[Ae,je,Te,Ve,xt]=ke[Pe],tt=w/xt;N.naturalWidth?n.drawImage(N,Ae,je,128,128,$-Te*tt,de-Ve*tt,128*tt,128*tt):Vi(n,$,de-we*.45,we*.75,we*.75,"#659b47"),M.push({p:J,x:$,y:de,r:Math.max(7,Math.min(we*1.3,60)),above:Ve*tt})}if(r!=="day"&&(n.save(),n.globalCompositeOperation="source-atop",n.fillStyle=U?"#091f6590":r==="sunset"?"#fa82492e":"#ffbf8030",n.fillRect(0,0,h,u),n.restore(),U))for(let J of M){if(!Rd.has(J.p.kind))continue;let $=J.y-w*.72,de=n.createRadialGradient(J.x,$,0,J.x,$,w);de.addColorStop(0,"#fff9a7"),de.addColorStop(.28,"#ffbd4877"),de.addColorStop(1,"#ffab2f00"),Vi(n,J.x,$,w,w,de)}}function Z(U){if(_=Array.from(U),!(!N.naturalWidth||x))for(let H of _){let[J,$]=rl[H.dataset.kind][0];H.width=H.height=128,H.getContext("2d").drawImage(N,J,$,128,128,0,0,128,128)}}function le(U,H){let J=i.getBoundingClientRect();return[U-J.left,H-J.top]}function Y(U,H){let[J,$]=le(U,H),de=(J-E)/w,we=($-C)/(T*w),L=de*y+we*g,ke=we*y-de*g;return p<0?sa(L,ke,s):{site:p,x:Math.round((L-l[p].x)*10)/10,z:Math.round((ke-l[p].z)*10)/10}}function re(U,H){let[J,$]=le(U,H);for(let de=M.length-1;de>=0;de--){let we=M[de];if(Math.abs(J-we.x)<we.r&&$>we.y-we.above*.9&&$<we.y+we.r*T)return we.p}}async function ue(U,H){await Promise.all([N.decode(),D.decode()]),fe();let J=document.createElement("canvas");J.width=U,J.height=H;let $=J.getContext("2d");$.drawImage(e,0,0,U,H),$.drawImage(i,0,0,U,H);let de=Math.min(U,H);return $.fillStyle="#fff",$.textAlign="center",$.shadowColor="#123456bb",$.shadowBlur=8,s.stamp&&($.font="700 "+Math.round(.048*de)+"px Nunito,sans-serif",$.fillText(s.name,U/2,H-de*(s.brand?.102:.055),U*.9)),s.brand&&($.font="700 "+Math.round(.028*de)+"px Nunito,sans-serif",$.fillText("ADACIK",U/2,H-de*.045)),new Promise((we,L)=>J.toBlob(ke=>ke?we(ke):L(Error("export")),"image/png"))}let W=new ResizeObserver(X);return W.observe(i),document.addEventListener("visibilitychange",k),{update(U,H,J,$){s=U,l=xi(U),c=U.view,r=H,a=J,o=$,p=U.focus,d=null,S=!0,X()},hit:(U,H)=>re(U,H)?.id,hitInfo:(U,H)=>re(U,H)?.kind,siteAt(U,H){let J=re(U,H);if(J)return J.site;let $=Y(U,H);return Math.hypot($.x,$.z)<l[$.site].scale*5.4?$.site:-1},ground:Y,thumbnails:Z,capture:ue,setView(U){c=U,se(),k()},preview(U,H){d=U,S=H,k()},cancelGhost(){d=null,S=!0,k()},pause(U){I=U,U||k()},pop(){matchMedia("(prefers-reduced-motion: reduce)").matches||i.animate?.([{opacity:.9},{opacity:1}],{duration:130})},dispose(){x=!0,cancelAnimationFrame(m),W.disconnect(),_=[],D.onload=N.onload=null,document.removeEventListener("visibilitychange",k),i.width=i.height=e.width=e.height=1}}}var Lh=0,Zl=1,Dh=2;var Vr=1,Nh=2,Jn=3,ai=0,Kt=1,sn=2,hi=0,Yi=1,Hs=2,Jl=3,$l=4,Uh=5,Ei=100,Fh=101,Oh=102,Bh=103,kh=104,zh=200,Vh=201,Hh=202,Gh=203,Aa=204,Ca=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,jh=214,Ja=0,$a=1,Ka=2,Zi=3,ja=4,Qa=5,eo=6,to=7,Hr=0,Qh=1,eu=2,ui=0,tu=1,nu=2,iu=3,su=4,ru=5,au=6,ou=7;var Kl=300,ji=301,Qi=302,no=303,io=304,Gr=306,Cs=1e3,wi=1001,Ra=1002,nn=1003,lu=1004;var Wr=1005;var Zt=1006,so=1007;var $n=1008;var zn=1009,jl=1010,Ql=1011,Gs=1012,ro=1013,Li=1014,Vn=1015,Ws=1016,ao=1017,oo=1018,Xs=1020,ec=35902,tc=35899,nc=1021,ic=1022,An=1023,Rs=1026,qs=1027,lo=1028,co=1029,sc=1030,ho=1031;var uo=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,fo=35840,po=35841,mo=35842,go=35843,xo=36196,_o=37492,vo=37496,yo=37808,bo=37809,Mo=37810,So=37811,wo=37812,Eo=37813,To=37814,Ao=37815,Co=37816,Ro=37817,Io=37818,Po=37819,Lo=37820,Do=37821,No=36492,Uo=36494,Fo=36495,Oo=36283,Bo=36284,ko=36285,zo=36286;var yr=2300,Ia=2301,Ta=2302,Bl=2400,kl=2401,zl=2402;var cu=3200,hu=3201;var Vo=0,uu=1,di="",pn="srgb",Ji="srgb-linear",br="linear",mt="srgb";var qi=7680;var Vl=519,du=512,fu=513,pu=514,rc=515,mu=516,gu=517,xu=518,_u=519,Hl=35044;var ac="300 es",On=2e3,Mr=2001;var oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ah=1234567,_r=Math.PI/180,Is=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function oc(i,e){return(i%e+e)%e}function Pd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ld(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function Nd(i,e=1){return e-Math.abs(oc(i,e*2)-e)}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Od(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bd(i,e){return i+Math.random()*(e-i)}function kd(i){return i*(.5-Math.random())}function zd(i){i!==void 0&&(ah=i);let e=ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vd(i){return i*_r}function Hd(i){return i*Is}function Gd(i){return(i&i-1)===0&&i!==0}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*v,c*m,o*l);break;case"YXY":i.set(c*m,o*h,c*v,o*l);break;case"ZYZ":i.set(c*v,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ts(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lc={DEG2RAD:_r,RAD2DEG:Is,generateUUID:Ys,clamp:ot,euclideanModulo:oc,mapLinear:Pd,inverseLerp:Ld,lerp:vr,damp:Dd,pingpong:Nd,smoothstep:Ud,smootherstep:Fd,randInt:Od,randFloat:Bd,randFloatSpread:kd,seededRandom:zd,degToRad:Vd,radToDeg:Hd,isPowerOfTwo:Gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:qd,normalize:Yt,denormalize:Ts},rt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],v=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(u!==_||c!==f||l!==m||h!==v){let p=1-o,d=c*f+l*m+h*v+u*_,S=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let b=Math.sqrt(M),w=Math.atan2(b,d*S);p=Math.sin(p*w)/b,o=Math.sin(o*w)/b}let x=o*S;if(c=c*p+f*x,l=l*p+m*x,h=h*p+v*x,u=u*p+_*x,p===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+h*u+c*m-l*f,e[t+1]=c*v+h*f+l*u-o*m,e[t+2]=l*v+h*m+o*f-c*u,e[t+3]=h*v-o*u-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*m*v,this._y=l*m*u-f*h*v,this._z=l*h*v+f*m*u,this._w=l*h*u-f*m*v;break;case"YXZ":this._x=f*h*u+l*m*v,this._y=l*m*u-f*h*v,this._z=l*h*v-f*m*u,this._w=l*h*u+f*m*v;break;case"ZXY":this._x=f*h*u-l*m*v,this._y=l*m*u+f*h*v,this._z=l*h*v+f*m*u,this._w=l*h*u-f*m*v;break;case"ZYX":this._x=f*h*u-l*m*v,this._y=l*m*u+f*h*v,this._z=l*h*v-f*m*u,this._w=l*h*u+f*m*v;break;case"YZX":this._x=f*h*u+l*m*v,this._y=l*m*u+f*h*v,this._z=l*h*v-f*m*u,this._w=l*h*u-f*m*v;break;case"XZY":this._x=f*h*u-l*m*v,this._y=l*m*u-f*h*v,this._z=l*h*v+f*m*u,this._w=l*h*u+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new O,oh=new Bn,Qe=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],v=n[8],_=s[0],p=s[3],d=s[6],S=s[1],M=s[4],x=s[7],b=s[2],w=s[5],E=s[8];return r[0]=a*_+o*S+c*b,r[3]=a*p+o*M+c*w,r[6]=a*d+o*x+c*E,r[1]=l*_+h*S+u*b,r[4]=l*p+h*M+u*w,r[7]=l*d+h*x+u*E,r[2]=f*_+m*S+v*b,r[5]=f*p+m*M+v*w,r[8]=f*d+m*x+v*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,m=l*r-a*c,v=t*u+n*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xl=new Qe;function cc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){let i=Sr("canvas");return i.style.display="block",i}var lh={};function Ps(i){i in lh||(lh[i]=!0,console.warn(i))}function yu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ch=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:e,whitePoint:n,transfer:br,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var ut=Yd();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,Pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Sr("canvas")),fs.width=e.width,fs.height=e.height;let s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zd=0,Ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jd=0,vl=new O,Jt=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=Zt,a=$n,o=An,c=zn,l=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ys(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Kl;Jt.DEFAULT_ANISOTROPY=1;var Pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],v=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,x=(m+1)/2,b=(d+1)/2,w=(h+f)/4,E=(u+_)/4,C=(v+p)/4;return M>x&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=E/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=C/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-v)*(p-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-v)/S,this.y=(u-_)/S,this.z=(f-h)/S,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Jt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),aa.subVectors(this.max,dr),ps.subVectors(e.a,dr),ms.subVectors(e.b,dr),gs.subVectors(e.c,dr),_i.subVectors(ms,ps),vi.subVectors(gs,ms),Hi.subVectors(ps,gs);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Hi.z,Hi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Hi.z,0,-Hi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Hi.y,Hi.x,0];return!yl(t,ps,ms,gs,aa)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,ps,ms,gs,aa))?!1:(oa.crossVectors(_i,vi),t=[oa.x,oa.y,oa.z],yl(t,ps,ms,gs,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new O,new O,new O,new O,new O,new O,new O,new O],Dn=new O,ra=new Tn,ps=new O,ms=new O,gs=new O,_i=new O,vi=new O,Hi=new O,dr=new O,aa=new O,oa=new O,Gi=new O;function yl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=e.dot(Gi),l=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $d=new Tn,fr=new O,bl=new O,li=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(bl)),this.expandByPoint(fr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ti=new O,Ml=new O,la=new O,yi=new O,Sl=new O,ca=new O,wl=new O,Ds=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ml.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(Ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(la),o=yi.dot(this.direction),c=-yi.dot(la),l=yi.lengthSq(),h=Math.abs(1-a*a),u,f,m,v;if(h>0)if(u=a*c-o,f=a*o-c,v=r*h,u>=0)if(f>=-v)if(f<=v){let _=1/h;u*=_,f*=_,m=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ml).addScaledVector(la,f),m}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){Sl.subVectors(t,e),ca.subVectors(n,e),wl.crossVectors(Sl,ca);let a=this.direction.dot(wl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);let c=o*this.direction.dot(ca.crossVectors(yi,ca));if(c<0)return null;let l=o*this.direction.dot(Sl.cross(yi));if(l<0||c+l>a)return null;let h=-o*yi.dot(wl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,m,v,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,m,v,_,p)}set(e,t,n,s,r,a,o,c,l,h,u,f,m,v,_,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=v,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*u,v=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+v*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=v+m*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,m=c*u,v=l*h,_=l*u;t[0]=f+_*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-v,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,m=c*u,v=l*h,_=l*u;t[0]=f-_*o,t[4]=-a*u,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,m=a*u,v=o*h,_=o*u;t[0]=c*h,t[4]=v*l-m,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=_-f*u,t[8]=v*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+v,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*c,m=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=a*h,t[9]=m*u-v,t[2]=v*u-m,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,jd)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),bi.crossVectors(n,dn),bi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),bi.crossVectors(n,dn)),bi.normalize(),ha.crossVectors(dn,bi),s[0]=bi.x,s[4]=ha.x,s[8]=dn.x,s[1]=bi.y,s[5]=ha.y,s[9]=dn.y,s[2]=bi.z,s[6]=ha.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],v=n[2],_=n[6],p=n[10],d=n[14],S=n[3],M=n[7],x=n[11],b=n[15],w=s[0],E=s[4],C=s[8],y=s[12],g=s[1],T=s[5],I=s[9],D=s[13],N=s[2],k=s[6],X=s[10],ie=s[14],G=s[3],se=s[7],fe=s[11],Z=s[15];return r[0]=a*w+o*g+c*N+l*G,r[4]=a*E+o*T+c*k+l*se,r[8]=a*C+o*I+c*X+l*fe,r[12]=a*y+o*D+c*ie+l*Z,r[1]=h*w+u*g+f*N+m*G,r[5]=h*E+u*T+f*k+m*se,r[9]=h*C+u*I+f*X+m*fe,r[13]=h*y+u*D+f*ie+m*Z,r[2]=v*w+_*g+p*N+d*G,r[6]=v*E+_*T+p*k+d*se,r[10]=v*C+_*I+p*X+d*fe,r[14]=v*y+_*D+p*ie+d*Z,r[3]=S*w+M*g+x*N+b*G,r[7]=S*E+M*T+x*k+b*se,r[11]=S*C+M*I+x*X+b*fe,r[15]=S*y+M*D+x*ie+b*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],m=e[14],v=e[3],_=e[7],p=e[11],d=e[15];return v*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*m-n*c*m)+_*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*h-r*c*h)+p*(+t*l*u-t*o*m-r*a*u+n*a*m+r*o*h-n*l*h)+d*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],m=e[11],v=e[12],_=e[13],p=e[14],d=e[15],S=u*p*l-_*f*l+_*c*m-o*p*m-u*c*d+o*f*d,M=v*f*l-h*p*l-v*c*m+a*p*m+h*c*d-a*f*d,x=h*_*l-v*u*l+v*o*m-a*_*m-h*o*d+a*u*d,b=v*u*c-h*_*c-v*o*f+a*_*f+h*o*p-a*u*p,w=t*S+n*M+s*x+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=S*E,e[1]=(_*f*r-u*p*r-_*s*m+n*p*m+u*s*d-n*f*d)*E,e[2]=(o*p*r-_*c*r+_*s*l-n*p*l-o*s*d+n*c*d)*E,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*m-n*c*m)*E,e[4]=M*E,e[5]=(h*p*r-v*f*r+v*s*m-t*p*m-h*s*d+t*f*d)*E,e[6]=(v*c*r-a*p*r-v*s*l+t*p*l+a*s*d-t*c*d)*E,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*m+t*c*m)*E,e[8]=x*E,e[9]=(v*u*r-h*_*r-v*n*m+t*_*m+h*n*d-t*u*d)*E,e[10]=(a*_*r-v*o*r+v*n*l-t*_*l-a*n*d+t*o*d)*E,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*m-t*o*m)*E,e[12]=b*E,e[13]=(h*_*s-v*u*s+v*n*f-t*_*f-h*n*p+t*u*p)*E,e[14]=(v*o*s-a*_*s-v*n*c+t*_*c+a*n*p-t*o*p)*E,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,m=r*h,v=r*u,_=a*h,p=a*u,d=o*u,S=c*l,M=c*h,x=c*u,b=n.x,w=n.y,E=n.z;return s[0]=(1-(_+d))*b,s[1]=(m+x)*b,s[2]=(v-M)*b,s[3]=0,s[4]=(m-x)*w,s[5]=(1-(f+d))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(v+M)*E,s[9]=(p-S)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),a=xs.set(s[4],s[5],s[6]).length(),o=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let l=1/r,h=1/a,u=1/o;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=On,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),v,_;if(c)v=r/(a-r),_=a*r/(a-r);else if(o===On)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Mr)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),v,_;if(c)v=1/(a-r),_=a/(a-r);else if(o===On)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===Mr)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new O,Nn=new ht,Kd=new O(0,0,0),jd=new O(1,1,1),bi=new O,ha=new O,dn=new O,uh=new ht,dh=new Bn,$t=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qd=0,fh=new O,_s=new Bn,ni=new ht,ua=new O,pr=new O,ef=new O,tf=new Bn,ph=new O(1,0,0),mh=new O(0,1,0),gh=new O(0,0,1),xh={type:"added"},nf={type:"removed"},vs={type:"childadded",child:null},El={type:"childremoved",child:null},zt=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new $t,n=new Bn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Qe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(pr,ua,this.up):ni.lookAt(ua,pr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ni),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nf),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new O(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new O,ii=new O,Tl=new O,si=new O,ys=new O,bs=new O,_h=new O,Al=new O,Cl=new O,Rl=new O,Il=new Pt,Pl=new Pt,Ll=new Pt,Fn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),ii.subVectors(n,t),Tl.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(ii),c=Un.dot(Tl),l=ii.dot(ii),h=ii.dot(Tl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-o*h)*f,v=(a*h-o*c)*f;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),ii.subVectors(e,t),Un.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Un.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),bs.subVectors(r,n),Al.subVectors(e,n);let c=ys.dot(Al),l=bs.dot(Al);if(c<=0&&l<=0)return t.copy(n);Cl.subVectors(e,s);let h=ys.dot(Cl),u=bs.dot(Cl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ys,a);Rl.subVectors(e,r);let m=ys.dot(Rl),v=bs.dot(Rl);if(v>=0&&m<=v)return t.copy(r);let _=m*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(bs,o);let p=h*v-m*u;if(p<=0&&u-h>=0&&m-v>=0)return _h.subVectors(r,s),o=(u-h)/(u-h+(m-v)),t.copy(s).addScaledVector(_h,o);let d=1/(p+_+f);return a=_*d,o=f*d,t.copy(n).addScaledVector(ys,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},da={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=oc(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dl(a,r,e+1/3),this.g=Dl(a,r,e),this.b=Dl(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return ut.workingToColorSpace(Wt.copy(this),e),Math.round(ot(Wt.r*255,0,255))*65536+Math.round(ot(Wt.g*255,0,255))*256+Math.round(ot(Wt.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=pn){ut.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(da);let n=vr(Mi.h,da.h,t),s=vr(Mi.s,da.s,t),r=vr(Mi.l,da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Xe;Xe.NAMES=bu;var sf=0,Zn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Yi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=Hr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new O,fa=new rt,rf=0,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ts(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var Er=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},af=0,wn=new ht,Nl=new zt,Ms=new O,fn=new Tn,mr=new Tn,kt=new O,wt=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cc(e)?Tr:Er)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(fn.min,mr.min),fn.expandByPoint(kt),kt.addVectors(fn.max,mr.max),fn.expandByPoint(kt)):(fn.expandByPoint(mr.min),fn.expandByPoint(mr.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)kt.fromBufferAttribute(o,l),c&&(Ms.fromBufferAttribute(e,l),kt.add(Ms)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new O,c[C]=new O;let l=new O,h=new O,u=new O,f=new rt,m=new rt,v=new rt,_=new O,p=new O;function d(C,y,g){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,g),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,y),v.fromBufferAttribute(r,g),h.sub(l),u.sub(l),m.sub(f),v.sub(f);let T=1/(m.x*v.y-v.x*m.y);isFinite(T)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(T),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(T),o[C].add(_),o[y].add(_),o[g].add(_),c[C].add(p),c[y].add(p),c[g].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,y=S.length;C<y;++C){let g=S[C],T=g.start,I=g.count;for(let D=T,N=T+I;D<N;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new O,x=new O,b=new O,w=new O;function E(C){b.fromBufferAttribute(s,C),w.copy(b);let y=o[C];M.copy(y),M.sub(b.multiplyScalar(b.dot(y))).normalize(),x.crossVectors(w,y);let T=x.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,T)}for(let C=0,y=S.length;C<y;++C){let g=S[C],T=g.start,I=g.count;for(let D=T,N=T+I;D<N;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let f=0,m=e.count;f<m;f+=3){let v=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),m=0,v=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let d=0;d<h;d++)f[v++]=l[m++]}return new tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new ht,Wi=new Ds,pa=new li,yh=new O,ma=new O,ga=new O,xa=new O,Ul=new O,_a=new O,bh=new O,va=new O,Et=class extends zt{constructor(e=new wt,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ul.fromBufferAttribute(u,e),a?_a.addScaledVector(Ul,h):_a.addScaledVector(Ul.sub(t),h))}t.add(_a)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(pa.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(pa,yh)===null||Wi.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(vh.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let p=f[v],d=a[p.materialIndex],S=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=S,b=M;x<b;x+=3){let w=o.getX(x),E=o.getX(x+1),C=o.getX(x+2);s=ya(this,d,e,n,l,h,u,w,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=v,d=_;p<d;p+=3){let S=o.getX(p),M=o.getX(p+1),x=o.getX(p+2);s=ya(this,a,e,n,l,h,u,S,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let p=f[v],d=a[p.materialIndex],S=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=S,b=M;x<b;x+=3){let w=x,E=x+1,C=x+2;s=ya(this,d,e,n,l,h,u,w,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=v,d=_;p<d;p+=3){let S=p,M=p+1,x=p+2;s=ya(this,a,e,n,l,h,u,S,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function of(i,e,t,n,s,r,a,o){let c;if(e.side===Kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ai,o),c===null)return null;va.copy(o),va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:i}}function ya(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ma),i.getVertexPosition(c,ga),i.getVertexPosition(l,xa);let h=of(i,e,t,n,ma,ga,xa,bh);if(h){let u=new O;Fn.getBarycoord(bh,ma,ga,xa,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,o,c,l,u,new rt)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,o,c,l,u,new rt)),a&&(h.normal=Fn.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};Fn.getNormal(ma,ga,xa,f.normal),h.face=f,h.barycoord=u}return h}var Ti=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function v(_,p,d,S,M,x,b,w,E,C,y){let g=x/E,T=b/C,I=x/2,D=b/2,N=w/2,k=E+1,X=C+1,ie=0,G=0,se=new O;for(let fe=0;fe<X;fe++){let Z=fe*T-D;for(let le=0;le<k;le++){let Y=le*g-I;se[_]=Y*S,se[p]=Z*M,se[d]=N,l.push(se.x,se.y,se.z),se[_]=0,se[p]=0,se[d]=w>0?1:-1,h.push(se.x,se.y,se.z),u.push(le/E),u.push(1-fe/C),ie+=1}}for(let fe=0;fe<C;fe++)for(let Z=0;Z<E;Z++){let le=f+Z+k*fe,Y=f+Z+k*(fe+1),re=f+(Z+1)+k*(fe+1),ue=f+(Z+1)+k*fe;c.push(le,Y,ue),c.push(Y,re,ue),G+=6}o.addGroup(m,G,y),m+=G,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let s in n)e[s]=n[s]}return e}function lf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Mu={clone:es,merge:Xt},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ar=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new O,Mh=new rt,Sh=new rt,en=class extends Ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,Sh),t.subVectors(Sh,Mh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=-90,ws=1,Na=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ss,ws,e,t);s.layers=this.layers,this.add(s);let r=new en(Ss,ws,e,t);r.layers=this.layers,this.add(r);let a=new en(Ss,ws,e,t);a.layers=this.layers,this.add(a);let o=new en(Ss,ws,e,t);o.layers=this.layers,this.add(o);let c=new en(Ss,ws,e,t);c.layers=this.layers,this.add(c);let l=new en(Ss,ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Cr=class extends Jt{constructor(e=[],t=ji,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:hi});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=Zt),new Na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},At=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},uf={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),d=this._getHandJoint(l,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,v=.005;l.inputState.pinching&&f>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fs=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ai=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=nn,h=nn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new ht,wh=new ht,ba=[],Eh=new Tn,df=new ht,gr=new Et,xr=new li,$i=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,df)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Eh.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),xr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),wh.multiplyMatrices(n,Es),gr.matrixWorld=wh,gr.raycast(e,ba);for(let a=0,o=ba.length;a<o;a++){let c=ba[a];c.instanceId=r,c.object=this,t.push(c)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(s*this.count),s,this.count,lo,Vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fl=new O,ff=new O,pf=new Qe,En=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new li,mf=new rt(.5,.5),Ma=new O,Os=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],m=r[7],v=r[8],_=r[9],p=r[10],d=r[11],S=r[12],M=r[13],x=r[14],b=r[15];if(s[0].setComponents(l-a,m-h,d-v,b-S).normalize(),s[1].setComponents(l+a,m+h,d+v,b+S).normalize(),s[2].setComponents(l+o,m+u,d+_,b+M).normalize(),s[3].setComponents(l-o,m-u,d-_,b-M).normalize(),n)s[4].setComponents(c,f,p,x).normalize(),s[5].setComponents(l-c,m-f,d-p,b-x).normalize();else if(s[4].setComponents(l-c,m-f,d-p,b-x).normalize(),t===On)s[5].setComponents(l+c,m+f,d+p,b+x).normalize();else if(t===Mr)s[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=mf.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bs=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new ht,Gl=new Ds,Sa=new li,wa=new O,Ir=class extends zt{constructor(e=new wt,t=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;Th.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(Th);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let v=f,_=m;v<_;v++){let p=l.getX(v);wa.fromBufferAttribute(u,p),Ah(wa,p,c,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=f,_=m;v<_;v++)wa.fromBufferAttribute(u,v),Ah(wa,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ah(i,e,t,n,s,r,a){let o=Gl.distanceSqToPoint(i);if(o<t){let c=new O;Gl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pr=class extends Jt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lr=class extends Jt{constructor(e,t,n=Li,s,r,a,o=nn,c=nn,l,h=Rs,u=1){if(h!==Rs&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dr=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nr=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],v=0,_=[],p=n/2,d=0;S(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(m,2));function S(){let x=new O,b=new O,w=0,E=(t-e)/n;for(let C=0;C<=r;C++){let y=[],g=C/r,T=g*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,N=D*c+o,k=Math.sin(N),X=Math.cos(N);b.x=T*k,b.y=-g*n+p,b.z=T*X,u.push(b.x,b.y,b.z),x.set(k,E,X).normalize(),f.push(x.x,x.y,x.z),m.push(D,1-g),y.push(v++)}_.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){let g=_[y][C],T=_[y+1][C],I=_[y+1][C+1],D=_[y][C+1];(e>0||y!==0)&&(h.push(g,T,D),w+=3),(t>0||y!==r-1)&&(h.push(T,I,D),w+=3)}l.addGroup(d,w,0),d+=w}function M(x){let b=v,w=new rt,E=new O,C=0,y=x===!0?e:t,g=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*g,0),f.push(0,g,0),m.push(.5,.5),v++;let T=v;for(let I=0;I<=s;I++){let N=I/s*c+o,k=Math.cos(N),X=Math.sin(N);E.x=y*X,E.y=p*g,E.z=y*k,u.push(E.x,E.y,E.z),f.push(0,g,0),w.x=k*.5+.5,w.y=X*.5*g+.5,m.push(w.x,w.y),v++}for(let I=0;I<s;I++){let D=b+I,N=T+I;x===!0?h.push(N,N+1,D):h.push(N+1,N,D),C+=3}l.addGroup(d,C,x===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fa=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let M=new O,x=new O,b=new O;for(let w=0;w<t.length;w+=3)m(t[w+0],M),m(t[w+1],x),m(t[w+2],b),c(M,x,b,S)}function c(S,M,x,b){let w=b+1,E=[];for(let C=0;C<=w;C++){E[C]=[];let y=S.clone().lerp(x,C/w),g=M.clone().lerp(x,C/w),T=w-C;for(let I=0;I<=T;I++)I===0&&C===w?E[C][I]=y:E[C][I]=y.clone().lerp(g,I/T)}for(let C=0;C<w;C++)for(let y=0;y<2*(w-C)-1;y++){let g=Math.floor(y/2);y%2===0?(f(E[C][g+1]),f(E[C+1][g]),f(E[C][g])):(f(E[C][g+1]),f(E[C+1][g+1]),f(E[C+1][g]))}}function l(S){let M=new O;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(S),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let S=new O;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let x=p(S)/2/Math.PI+.5,b=d(S)/Math.PI+.5;a.push(x,1-b)}v(),u()}function u(){for(let S=0;S<a.length;S+=6){let M=a[S+0],x=a[S+2],b=a[S+4],w=Math.max(M,x,b),E=Math.min(M,x,b);w>.9&&E<.1&&(M<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),b<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function m(S,M){let x=S*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function v(){let S=new O,M=new O,x=new O,b=new O,w=new rt,E=new rt,C=new rt;for(let y=0,g=0;y<r.length;y+=9,g+=6){S.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),w.set(a[g+0],a[g+1]),E.set(a[g+2],a[g+3]),C.set(a[g+4],a[g+5]),b.copy(S).add(M).add(x).divideScalar(3);let T=p(b);_(w,g+0,S,T),_(E,g+2,M,T),_(C,g+4,x,T)}}function _(S,M,x,b){b<0&&S.x===1&&(a[M]=S.x-1),x.x===0&&x.z===0&&(a[M]=b/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ur=class i extends Fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ci=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,m=[],v=[],_=[],p=[];for(let d=0;d<h;d++){let S=d*f-a;for(let M=0;M<l;M++){let x=M*u-r;v.push(x,-S,0),_.push(0,0,1),p.push(M/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let S=0;S<o;S++){let M=S+l*d,x=S+l*(d+1),b=S+1+l*(d+1),w=S+1+l*d;m.push(M,x,w),m.push(x,b,w)}this.setIndex(m),this.setAttribute("position",new nt(v,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fr=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/s,m=new O,v=new rt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let d=r+p/n*a;m.x=u*Math.cos(d),m.y=u*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,h.push(v.x,v.y)}u+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let d=0;d<n;d++){let S=d+p,M=S,x=S+n+1,b=S+n+2,w=S+1;o.push(M,x,w),o.push(x,b,w)}}this.setIndex(o),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ks=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,f=new O,m=[],v=[],_=[],p=[];for(let d=0;d<=n;d++){let S=[],M=d/n,x=0;d===0&&a===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let w=b/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+M*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(w+x,1-M),S.push(l++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<t;S++){let M=h[d][S+1],x=h[d][S],b=h[d+1][S],w=h[d+1][S+1];(d!==0||a>0)&&m.push(M,x,w),(d!==n-1||c<Math.PI)&&m.push(x,b,w)}this.setIndex(m),this.setAttribute("position",new nt(v,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class extends Zn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=Hr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var mn=class extends Zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=Hr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oa=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ba=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ea(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ka=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:r=e,o=2*t-n;break;case zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=e,c=2*n-t;break;case zl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),_=v*v,p=_*v,d=-f*p+2*f*_-f*v,S=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*v+1,M=(-1-m)*p+(1.5+m)*_+.5*v,x=m*p-m*_;for(let b=0;b!==o;++b)r[b]=d*a[h+b]+S*a[l+b]+M*a[c+b]+x*a[u+b];return r}},za=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Va=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ka(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&gf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,m=u+n;for(let v=0;v!==n;++v){let _=t[u+v];if(_!==t[f+v]||_!==t[m+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Ia;var Ri=class extends gn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=yr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var Ga=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="number";var Wa=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Br=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends gn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=yr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="vector";var qa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],v=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Su=new qa,Ya=class{constructor(e){this.manager=e!==void 0?e:Su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zs=class extends kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ol=new ht,Ch=new O,Rh=new O,Wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Pi=class extends Ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xl=class extends Wl{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Za=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var uc="\\[\\]\\.:\\/",xf=new RegExp("["+uc+"]","g"),dc="[^"+uc+"]",_f="[^"+uc.replace("\\.","")+"]",vf=/((?:WC+[\/:])*)/.source.replace("WC",dc),yf=/(WCOD+)?/.source.replace("WCOD",_f),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Sf=new RegExp("^"+vf+yf+bf+Mf+"$"),wf=["material","materials","bones","map"],ql=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(e){let t=Sf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=ql;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var Ih=new ht,zr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(e,t=!0,n=[]){return Yl(e,this,n,t),n.sort(Ph),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yl(e[s],this,n,t);return n.sort(Ph),n}};function Ph(i,e){return i.distance-e.distance}function Yl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yl(r[a],e,t,!0)}}function fc(i,e,t,n){let s=Ef(n);switch(t){case nc:return i*e;case lo:return i*e/s.components*s.byteLength;case co:return i*e/s.components*s.byteLength;case sc:return i*e*2/s.components*s.byteLength;case ho:return i*e*2/s.components*s.byteLength;case ic:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case uo:return i*e*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case No:case Uo:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ko:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ef(i){switch(i){case zn:case jl:return{byteLength:1,components:1};case Gs:case Ql:case Ws:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Li:case ro:case Vn:return{byteLength:4,components:1};case ec:case tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Af(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<u.length;m++){let v=u[f],_=u[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,v=u.length;m<v;m++){let _=u[m];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Hf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qf=`vec3 transformedNormal = objectNormal;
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
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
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
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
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
#endif`,Tp=`struct PhysicalMaterial {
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
}`,Ap=`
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
}`,U0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define TOON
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
}`,em=`#define TOON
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
}`,tm=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Cf,alphahash_pars_fragment:Rf,alphamap_fragment:If,alphamap_pars_fragment:Pf,alphatest_fragment:Lf,alphatest_pars_fragment:Df,aomap_fragment:Nf,aomap_pars_fragment:Uf,batching_pars_vertex:Ff,batching_vertex:Of,begin_vertex:Bf,beginnormal_vertex:kf,bsdfs:zf,iridescence_fragment:Vf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:Zf,color_pars_vertex:Jf,color_vertex:$f,common:Kf,cube_uv_reflection_fragment:jf,defaultnormal_vertex:Qf,displacementmap_pars_vertex:ep,displacementmap_vertex:tp,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:ap,envmap_common_pars_fragment:op,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:yp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:dp,fog_fragment:fp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:_p,lights_pars_begin:vp,lights_toon_fragment:bp,lights_toon_pars_fragment:Mp,lights_phong_fragment:Sp,lights_phong_pars_fragment:wp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ap,lights_fragment_maps:Cp,lights_fragment_end:Rp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Dp,map_fragment:Np,map_pars_fragment:Up,map_particle_fragment:Fp,map_particle_pars_fragment:Op,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:kp,morphinstance_vertex:zp,morphcolor_vertex:Vp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:Zp,normal_vertex:Jp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:e0,opaque_fragment:t0,packing:n0,premultiplied_alpha_fragment:i0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:a0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:h0,shadowmap_vertex:u0,shadowmask_pars_fragment:d0,skinbase_vertex:f0,skinning_pars_vertex:p0,skinning_vertex:m0,skinnormal_vertex:g0,specularmap_fragment:x0,specularmap_pars_fragment:_0,tonemapping_fragment:v0,tonemapping_pars_fragment:y0,transmission_fragment:b0,transmission_pars_fragment:M0,uv_pars_fragment:S0,uv_pars_vertex:w0,uv_vertex:E0,worldpos_vertex:T0,background_vert:A0,background_frag:C0,backgroundCube_vert:R0,backgroundCube_frag:I0,cube_vert:P0,cube_frag:L0,depth_vert:D0,depth_frag:N0,distanceRGBA_vert:U0,distanceRGBA_frag:F0,equirect_vert:O0,equirect_frag:B0,linedashed_vert:k0,linedashed_frag:z0,meshbasic_vert:V0,meshbasic_frag:H0,meshlambert_vert:G0,meshlambert_frag:W0,meshmatcap_vert:X0,meshmatcap_frag:q0,meshnormal_vert:Y0,meshnormal_frag:Z0,meshphong_vert:J0,meshphong_frag:$0,meshphysical_vert:K0,meshphysical_frag:j0,meshtoon_vert:Q0,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:am},Ce={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Kn={basic:{uniforms:Xt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Xt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Xt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Xt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Xt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Xt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Xt([Ce.points,Ce.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Xt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Xt([Ce.common,Ce.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Xt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Xt([Ce.sprite,Ce.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:Xt([Ce.common,Ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:Xt([Ce.lights,Ce.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Kn.physical={uniforms:Xt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ho={r:0,b:0,g:0},ts=new $t,om=new ht;function lm(i,e,t,n,s,r,a){let o=new Xe(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function v(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function _(M){let x=!1,b=v(M);b===null?d(o,c):b&&b.isColor&&(d(b,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,x){let b=v(x);b&&(b.isCubeTexture||b.mapping===Gr)?(h===void 0&&(h=new Et(new Ti(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:es(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(x.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(ts)),h.material.toneMapped=ut.getTransfer(b.colorSpace)!==mt,(u!==b||f!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Et(new Ci(2,2),new kn({name:"BackgroundMaterial",uniforms:es(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ut.getTransfer(b.colorSpace)!==mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,m=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,x){M.getRGB(Ho,hc(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),c=x,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(o,c)},render:_,addToRenderList:p,dispose:S}}function cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(g,T,I,D,N){let k=!1,X=u(D,I,T);r!==X&&(r=X,l(r.object)),k=m(g,D,I,N),k&&v(g,D,I,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(g,T,I,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,T,I){let D=I.wireframe===!0,N=n[g.id];N===void 0&&(N={},n[g.id]=N);let k=N[T.id];k===void 0&&(k={},N[T.id]=k);let X=k[D];return X===void 0&&(X=f(c()),k[D]=X),X}function f(g){let T=[],I=[],D=[];for(let N=0;N<t;N++)T[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:D,object:g,attributes:{},index:null}}function m(g,T,I,D){let N=r.attributes,k=T.attributes,X=0,ie=I.getAttributes();for(let G in ie)if(ie[G].location>=0){let fe=N[G],Z=k[G];if(Z===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&(Z=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&(Z=g.instanceColor)),fe===void 0||fe.attribute!==Z||Z&&fe.data!==Z.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function v(g,T,I,D){let N={},k=T.attributes,X=0,ie=I.getAttributes();for(let G in ie)if(ie[G].location>=0){let fe=k[G];fe===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&(fe=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&(fe=g.instanceColor));let Z={};Z.attribute=fe,fe&&fe.data&&(Z.data=fe.data),N[G]=Z,X++}r.attributes=N,r.attributesNum=X,r.index=D}function _(){let g=r.newAttributes;for(let T=0,I=g.length;T<I;T++)g[T]=0}function p(g){d(g,0)}function d(g,T){let I=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;I[g]=1,D[g]===0&&(i.enableVertexAttribArray(g),D[g]=1),N[g]!==T&&(i.vertexAttribDivisor(g,T),N[g]=T)}function S(){let g=r.newAttributes,T=r.enabledAttributes;for(let I=0,D=T.length;I<D;I++)T[I]!==g[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function M(g,T,I,D,N,k,X){X===!0?i.vertexAttribIPointer(g,T,I,N,k):i.vertexAttribPointer(g,T,I,D,N,k)}function x(g,T,I,D){_();let N=D.attributes,k=I.getAttributes(),X=T.defaultAttributeValues;for(let ie in k){let G=k[ie];if(G.location>=0){let se=N[ie];if(se===void 0&&(ie==="instanceMatrix"&&g.instanceMatrix&&(se=g.instanceMatrix),ie==="instanceColor"&&g.instanceColor&&(se=g.instanceColor)),se!==void 0){let fe=se.normalized,Z=se.itemSize,le=e.get(se);if(le===void 0)continue;let Y=le.buffer,re=le.type,ue=le.bytesPerElement,W=re===i.INT||re===i.UNSIGNED_INT||se.gpuType===ro;if(se.isInterleavedBufferAttribute){let U=se.data,H=U.stride,J=se.offset;if(U.isInstancedInterleavedBuffer){for(let $=0;$<G.locationSize;$++)d(G.location+$,U.meshPerAttribute);g.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let $=0;$<G.locationSize;$++)p(G.location+$);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let $=0;$<G.locationSize;$++)M(G.location+$,Z/G.locationSize,re,fe,H*ue,(J+Z/G.locationSize*$)*ue,W)}else{if(se.isInstancedBufferAttribute){for(let U=0;U<G.locationSize;U++)d(G.location+U,se.meshPerAttribute);g.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let U=0;U<G.locationSize;U++)p(G.location+U);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let U=0;U<G.locationSize;U++)M(G.location+U,Z/G.locationSize,re,fe,Z*ue,Z/G.locationSize*U*ue,W)}}else if(X!==void 0){let fe=X[ie];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(G.location,fe);break;case 3:i.vertexAttrib3fv(G.location,fe);break;case 4:i.vertexAttrib4fv(G.location,fe);break;default:i.vertexAttrib1fv(G.location,fe)}}}}S()}function b(){C();for(let g in n){let T=n[g];for(let I in T){let D=T[I];for(let N in D)h(D[N].object),delete D[N];delete T[I]}delete n[g]}}function w(g){if(n[g.id]===void 0)return;let T=n[g.id];for(let I in T){let D=T[I];for(let N in D)h(D[N].object),delete D[N];delete T[I]}delete n[g.id]}function E(g){for(let T in n){let I=n[T];if(I[g.id]===void 0)continue;let D=I[g.id];for(let N in D)h(D[N].object),delete D[N];delete I[g.id]}}function C(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function hm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v];t.update(m,n,1)}function c(l,h,u,f){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)a(l[v],h[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_]*f[_];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==An&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let C=E===Ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Vn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=v>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:b,maxSamples:w}}function dm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let v=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):l();else{let S=r?0:n,M=S*4,x=d.clippingState||null;c.value=x,x=h(v,f,M,m);for(let b=0;b!==M;++b)x[b]=t[b];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,v){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,v!==!0||p===null){let d=m+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,x=m;M!==_;++M,x+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function fm(i){let e=new WeakMap;function t(a,o){return o===no?a.mapping=ji:o===io&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===no||o===io)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ua(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Js=4,wu=[.125,.215,.35,.446,.526,.582],ss=20,pc=new Pi,Eu=new Xe,mc=null,gc=0,xc=0,_c=!1,is=(1+Math.sqrt(5))/2,Zs=1/is,Tu=[new O(-is,Zs,0),new O(is,Zs,0),new O(-Zs,0,is),new O(Zs,0,is),new O(0,is,-Zs),new O(0,is,Zs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],pm=new O,Xo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=pm}=r;mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mc,gc,xc),this._renderer.xr.enabled=_c,e.scissorTest=!1,Go(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Ws,format:An,colorSpace:Ji,depthBuffer:!1},s=Au(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Au(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(r)),this._blurMaterial=gm(r,e,t)}return s}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,pc)}_sceneToCubeUV(e,t,n,s,r){let c=new en(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(Eu),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new ci({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),p=new Et(new Ti,_),d=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,d=!0):(_.color.copy(Eu),d=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let b=this._cubeSize;Go(s,x*b,M>2?b:0,b,b),u.setRenderTarget(s),d&&u.render(p,c),u.render(e,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ji||e.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Go(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,pc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tu[(s-r-1)%Tu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Et(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ss-1),_=r/v,p=isFinite(r)?1+Math.floor(h*_):ss;p>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ss}`);let d=[],S=0;for(let E=0;E<ss;++E){let C=E/_,y=Math.exp(-C*C/2);d.push(y),E===0?S+=y:E<p&&(S+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=v,f.mipInt.value=M-n;let x=this._sizeLods[s],b=3*x*(s>M-Js?s-M+Js:0),w=4*(this._cubeSize-x);Go(t,b,w,3*x,2*x),c.setRenderTarget(t),c.render(u,pc)}};function mm(i){let e=[],t=[],n=[],s=i,r=i-Js+1+wu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Js?c=wu[a-i+Js-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,v=6,_=3,p=2,d=1,S=new Float32Array(_*v*m),M=new Float32Array(p*v*m),x=new Float32Array(d*v*m);for(let w=0;w<m;w++){let E=w%3*2/3-1,C=w>2?0:-1,y=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];S.set(y,_*v*w),M.set(f,p*v*w);let g=[w,w,w,w,w,w];x.set(g,d*v*w)}let b=new wt;b.setAttribute("position",new tn(S,_)),b.setAttribute("uv",new tn(M,p)),b.setAttribute("faceIndex",new tn(x,d)),e.push(b),s>Js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Au(i,e,t){let n=new Yn(i,e,t);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function gm(i,e,t){let n=new Float32Array(ss),s=new O(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Cu(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ru(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function xm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===no||c===io,h=c===ji||c===Qi;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Xo(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Xo(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _m(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function l(u){let f=[],m=u.index,v=u.attributes.position,_=0;if(m!==null){let S=m.array;_=m.version;for(let M=0,x=S.length;M<x;M+=3){let b=S[M+0],w=S[M+1],E=S[M+2];f.push(b,w,w,E,E,b)}}else if(v!==void 0){let S=v.array;_=v.version;for(let M=0,x=S.length/3-1;M<x;M+=3){let b=M+0,w=M+1,E=M+2;f.push(b,w,w,E,E,b)}}else return;let p=new(cc(f)?Tr:Er)(f,1);p.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function ym(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function l(f,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,f*a,v),t.update(m,n,v))}function h(f,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,v);let p=0;for(let d=0;d<v;d++)p+=m[d];t.update(p,n,1)}function u(f,m,v,_){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/a,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,v);let d=0;for(let S=0;S<v;S++)d+=m[S]*_[S];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,e,t){let n=new WeakMap,s=new Pt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let y=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;m===!0&&(M=1),v===!0&&(M=2),_===!0&&(M=3);let x=o.attributes.position.count*M,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*b*4*u),E=new wr(w,x,b,u);E.type=Vn,E.needsUpdate=!0;let C=M*4;for(let g=0;g<u;g++){let T=p[g],I=d[g],D=S[g],N=x*b*4*g;for(let k=0;k<T.count;k++){let X=k*C;m===!0&&(s.fromBufferAttribute(T,k),w[N+X+0]=s.x,w[N+X+1]=s.y,w[N+X+2]=s.z,w[N+X+3]=0),v===!0&&(s.fromBufferAttribute(I,k),w[N+X+4]=s.x,w[N+X+5]=s.y,w[N+X+6]=s.z,w[N+X+7]=0),_===!0&&(s.fromBufferAttribute(D,k),w[N+X+8]=s.x,w[N+X+9]=s.y,w[N+X+10]=s.z,w[N+X+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new rt(x,b)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Sm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Zu=new Jt,Iu=new Lr(1,1),Ju=new wr,$u=new Da,Ku=new Cr,Pu=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function Ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yo(i,e){let t=Lu[e];t===void 0&&(t=new Int32Array(e),Lu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),Ot(t,n)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),Ot(t,n)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),Ot(t,n)}}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function Um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Iu.compareFunction=rc,r=Iu):r=Zu,t.setTexture2D(e||r,s)}function zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$u,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ku,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ju,s)}function Gm(i){switch(i){case 5126:return wm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Cm;case 35675:return Rm;case 35676:return Im;case 5124:case 35670:return Pm;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Hm}}function Wm(i,e){i.uniform1fv(this.addr,e)}function Xm(i,e){let t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function qm(i,e){let t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Ym(i,e){let t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function Zm(i,e){let t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jm(i,e){let t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $m(i,e){let t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Km(i,e){i.uniform1iv(this.addr,e)}function jm(i,e){i.uniform2iv(this.addr,e)}function Qm(i,e){i.uniform3iv(this.addr,e)}function eg(i,e){i.uniform4iv(this.addr,e)}function tg(i,e){i.uniform1uiv(this.addr,e)}function ng(i,e){i.uniform2uiv(this.addr,e)}function ig(i,e){i.uniform3uiv(this.addr,e)}function sg(i,e){i.uniform4uiv(this.addr,e)}function rg(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zu,r[a])}function ag(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$u,r[a])}function og(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ku,r[a])}function lg(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ju,r[a])}function cg(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return Jm;case 35676:return $m;case 5124:case 35670:return Km;case 35667:case 35671:return jm;case 35668:case 35672:return Qm;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}var yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gm(t.type)}},bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cg(t.type)}},Mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Fu(i,e){i.seq.push(e),i.map[e.id]=e}function hg(i,e,t){let n=i.name,s=n.length;for(vc.lastIndex=0;;){let r=vc.exec(n),a=vc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Fu(t,l===void 0?new yc(o,i,e):new bc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Mc(o),Fu(t,u)),t=u}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);hg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ou(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ug=37297,dg=0;function fg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bu=new Qe;function pg(i){ut._getMatrix(Bu,ut.workingColorSpace,i);let e=`mat3( ${Bu.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ku(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fg(i.getShaderSource(e),o)}else return r}function mg(i,e){let t=pg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,e){let t;switch(e){case tu:t="Linear";break;case nu:t="Reinhard";break;case iu:t="Cineon";break;case su:t="ACESFilmic";break;case au:t="AgX";break;case ou:t="Neutral";break;case ru:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wo=new O;function xg(){ut.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),e=Wo.y.toFixed(4),t=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Jr(i){return i!==""}function zu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(bg,Sg)}var Mg=new Map;function Sg(i,e){let t=it[e];if(t===void 0){let n=Mg.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sc(t)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(i){return i.replace(wg,Eg)}function Eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Tg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ag(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Qi:e="ENVMAP_TYPE_CUBE";break;case Gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qi&&(e="ENVMAP_MODE_REFRACTION"),e}function Rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hr:e="ENVMAP_BLENDING_MULTIPLY";break;case Qh:e="ENVMAP_BLENDING_MIX";break;case eu:e="ENVMAP_BLENDING_ADD";break}return e}function Ig(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Tg(t),l=Ag(t),h=Cg(t),u=Rg(t),f=Ig(t),m=_g(t),v=vg(r),_=s.createProgram(),p,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Jr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Jr).join(`
`),d.length>0&&(d+=`
`)):(p=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),d=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?it.tonemapping_pars_fragment:"",t.toneMapping!==ui?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,mg("linearToOutputTexel",t.outputColorSpace),xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),a=Sc(a),a=zu(a,t),a=Vu(a,t),o=Sc(o),o=zu(o,t),o=Vu(o,t),a=Hu(a),o=Hu(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=S+p+a,x=S+d+o,b=Ou(s,s.VERTEX_SHADER,M),w=Ou(s,s.FRAGMENT_SHADER,x);s.attachShader(_,b),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(w)||"",k=I.trim(),X=D.trim(),ie=N.trim(),G=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,w);else{let fe=ku(s,b,"vertex"),Z=ku(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+fe+`
`+Z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(X===""||ie==="")&&(se=!1);se&&(T.diagnostics={runnable:G,programLog:k,vertexShader:{log:X,prefix:p},fragmentShader:{log:ie,prefix:d}})}s.deleteShader(b),s.deleteShader(w),C=new $s(s,_),y=yg(s,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(_,ug)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}var Lg=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ec(e),t.set(e,n)),n}},Ec=class{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}};function Dg(i,e,t,n,s,r,a){let o=new Ns,c=new wc,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,g,T,I,D){let N=I.fog,k=D.geometry,X=y.isMeshStandardMaterial?I.environment:null,ie=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),G=ie&&ie.mapping===Gr?ie.image.height:null,se=v[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let fe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=fe!==void 0?fe.length:0,le=0;k.morphAttributes.position!==void 0&&(le=1),k.morphAttributes.normal!==void 0&&(le=2),k.morphAttributes.color!==void 0&&(le=3);let Y,re,ue,W;if(se){let lt=Kn[se];Y=lt.vertexShader,re=lt.fragmentShader}else Y=y.vertexShader,re=y.fragmentShader,c.update(y),ue=c.getVertexShaderID(y),W=c.getFragmentShaderID(y);let U=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),J=D.isInstancedMesh===!0,$=D.isBatchedMesh===!0,de=!!y.map,we=!!y.matcap,L=!!ie,ke=!!y.aoMap,Fe=!!y.lightMap,Pe=!!y.bumpMap,Ae=!!y.normalMap,je=!!y.displacementMap,Te=!!y.emissiveMap,Ve=!!y.metalnessMap,xt=!!y.roughnessMap,tt=y.anisotropy>0,P=y.clearcoat>0,A=y.dispersion>0,z=y.iridescence>0,ne=y.sheen>0,oe=y.transmission>0,ee=tt&&!!y.anisotropyMap,Oe=P&&!!y.clearcoatMap,ye=P&&!!y.clearcoatNormalMap,Re=P&&!!y.clearcoatRoughnessMap,De=z&&!!y.iridescenceMap,xe=z&&!!y.iridescenceThicknessMap,be=ne&&!!y.sheenColorMap,He=ne&&!!y.sheenRoughnessMap,Le=!!y.specularMap,Ee=!!y.specularColorMap,Je=!!y.specularIntensityMap,F=oe&&!!y.transmissionMap,ge=oe&&!!y.thicknessMap,Me=!!y.gradientMap,Ne=!!y.alphaMap,pe=y.alphaTest>0,ae=!!y.alphaHash,Ue=!!y.extensions,$e=ui;y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&($e=i.toneMapping);let ft={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:Y,fragmentShader:re,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:$,batchingColor:$&&D._colorsTexture!==null,instancing:J,instancingColor:J&&D.instanceColor!==null,instancingMorph:J&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ji,alphaToCoverage:!!y.alphaToCoverage,map:de,matcap:we,envMap:L,envMapMode:L&&ie.mapping,envMapCubeUVHeight:G,aoMap:ke,lightMap:Fe,bumpMap:Pe,normalMap:Ae,displacementMap:f&&je,emissiveMap:Te,normalMapObjectSpace:Ae&&y.normalMapType===uu,normalMapTangentSpace:Ae&&y.normalMapType===Vo,metalnessMap:Ve,roughnessMap:xt,anisotropy:tt,anisotropyMap:ee,clearcoat:P,clearcoatMap:Oe,clearcoatNormalMap:ye,clearcoatRoughnessMap:Re,dispersion:A,iridescence:z,iridescenceMap:De,iridescenceThicknessMap:xe,sheen:ne,sheenColorMap:be,sheenRoughnessMap:He,specularMap:Le,specularColorMap:Ee,specularIntensityMap:Je,transmission:oe,transmissionMap:F,thicknessMap:ge,gradientMap:Me,opaque:y.transparent===!1&&y.blending===Yi&&y.alphaToCoverage===!1,alphaMap:Ne,alphaTest:pe,alphaHash:ae,combine:y.combine,mapUv:de&&_(y.map.channel),aoMapUv:ke&&_(y.aoMap.channel),lightMapUv:Fe&&_(y.lightMap.channel),bumpMapUv:Pe&&_(y.bumpMap.channel),normalMapUv:Ae&&_(y.normalMap.channel),displacementMapUv:je&&_(y.displacementMap.channel),emissiveMapUv:Te&&_(y.emissiveMap.channel),metalnessMapUv:Ve&&_(y.metalnessMap.channel),roughnessMapUv:xt&&_(y.roughnessMap.channel),anisotropyMapUv:ee&&_(y.anisotropyMap.channel),clearcoatMapUv:Oe&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(y.sheenRoughnessMap.channel),specularMapUv:Le&&_(y.specularMap.channel),specularColorMapUv:Ee&&_(y.specularColorMap.channel),specularIntensityMapUv:Je&&_(y.specularIntensityMap.channel),transmissionMapUv:F&&_(y.transmissionMap.channel),thicknessMapUv:ge&&_(y.thicknessMap.channel),alphaMapUv:Ne&&_(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ae||tt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(de||Ne),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:D.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:le,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:de&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===mt,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ue&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&y.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function d(y){let g=[];if(y.shaderID?g.push(y.shaderID):(g.push(y.customVertexShaderID),g.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)g.push(T),g.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(S(g,y),M(g,y),g.push(i.outputColorSpace)),g.push(y.customProgramCacheKey),g.join()}function S(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)}function M(y,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let g=v[y.type],T;if(g){let I=Kn[g];T=Mu.clone(I.uniforms)}else T=y.uniforms;return T}function b(y,g){let T;for(let I=0,D=h.length;I<D;I++){let N=h[I];if(N.cacheKey===g){T=N,++T.usedTimes;break}}return T===void 0&&(T=new Pg(i,g,y,r),h.push(T)),T}function w(y){if(--y.usedTimes===0){let g=h.indexOf(y);h[g]=h[h.length-1],h.pop(),y.destroy()}}function E(y){c.remove(y)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:C}}function Ng(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,v,_,p){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:v,renderOrder:u.renderOrder,z:_,group:p},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=_,d.group=p),e++,d}function o(u,f,m,v,_,p){let d=a(u,f,m,v,_,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function c(u,f,m,v,_,p){let d=a(u,f,m,v,_,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||Ug),n.length>1&&n.sort(f||Wu),s.length>1&&s.sort(f||Wu)}function h(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Fg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xu,i.set(n,[a])):s>=r.length?(a=new Xu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Xe};break;case"SpotLight":t={position:new O,direction:new O,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kg=0;function zg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vg(i){let e=new Og,t=Bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new ht,a=new ht;function o(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,v=0,_=0,p=0,d=0,S=0,M=0,x=0,b=0,w=0,E=0;l.sort(zg);for(let y=0,g=l.length;y<g;y++){let T=l[y],I=T.color,D=T.intensity,N=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=I.r*D,u+=I.g*D,f+=I.b*D;else if(T.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(T.sh.coefficients[X],D);E++}else if(T.isDirectionalLight){let X=e.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ie=T.shadow,G=t.get(T);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=T.shadow.matrix,S++}n.directional[m]=X,m++}else if(T.isSpotLight){let X=e.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(I).multiplyScalar(D),X.distance=N,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,n.spot[_]=X;let ie=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,ie.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[_]=ie.matrix,T.castShadow){let G=t.get(T);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=k,x++}_++}else if(T.isRectAreaLight){let X=e.get(T);X.color.copy(I).multiplyScalar(D),X.halfWidth.set(T.width*.5,0,0),X.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=X,p++}else if(T.isPointLight){let X=e.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),X.distance=T.distance,X.decay=T.decay,T.castShadow){let ie=T.shadow,G=t.get(T);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,G.shadowCameraNear=ie.camera.near,G.shadowCameraFar=ie.camera.far,n.pointShadow[v]=G,n.pointShadowMap[v]=k,n.pointShadowMatrix[v]=T.shadow.matrix,M++}n.point[v]=X,v++}else if(T.isHemisphereLight){let X=e.get(T);X.skyColor.copy(T.color).multiplyScalar(D),X.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[d]=X,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==m||C.pointLength!==v||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==d||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==b||C.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=m,C.pointLength=v,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=d,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=b,C.numLightProbes=E,n.version=kg++)}function c(l,h){let u=0,f=0,m=0,v=0,_=0,p=h.matrixWorldInverse;for(let d=0,S=l.length;d<S;d++){let M=l[d];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(M.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:o,setupView:c,state:n}}function qu(i){let e=new Vg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Hg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qu(i),e.set(s,[o])):r>=a.length?(o=new qu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Xg(i,e,t){let n=new Os,s=new rt,r=new rt,a=new Pt,o=new Oa({depthPacking:hu}),c=new Ba,l={},h=t.maxTextureSize,u={[ai]:Kt,[Kt]:ai,[sn]:sn},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Gg,fragmentShader:Wg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let v=new wt;v.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Et(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let d=this.type;this.render=function(w,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),g=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(hi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=d!==Jn&&this.type===Jn,N=d===Jn&&this.type!==Jn;for(let k=0,X=w.length;k<X;k++){let ie=w[k],G=ie.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let se=G.getFrameExtents();if(s.multiply(se),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||D===!0||N===!0){let Z=this.type!==Jn?{minFilter:nn,magFilter:nn}:{};G.map!==null&&G.map.dispose(),G.map=new Yn(s.x,s.y,Z),G.map.texture.name=ie.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let fe=G.getViewportCount();for(let Z=0;Z<fe;Z++){let le=G.getViewport(Z);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),I.viewport(a),G.updateMatrices(ie,Z),n=G.getFrustum(),x(E,C,G.camera,ie,this.type)}G.isPointLightShadow!==!0&&this.type===Jn&&S(G,C),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(y,g,T)};function S(w,E){let C=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,C,m,_,null)}function M(w,E,C,y){let g=null,T=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)g=T;else if(g=C.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=g.uuid,D=E.uuid,N=l[I];N===void 0&&(N={},l[I]=N);let k=N[D];k===void 0&&(k=g.clone(),N[D]=k,E.addEventListener("dispose",b)),g=k}if(g.visible=E.visible,g.wireframe=E.wireframe,y===Jn?g.side=E.shadowSide!==null?E.shadowSide:E.side:g.side=E.shadowSide!==null?E.shadowSide:u[E.side],g.alphaMap=E.alphaMap,g.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,g.map=E.map,g.clipShadows=E.clipShadows,g.clippingPlanes=E.clippingPlanes,g.clipIntersection=E.clipIntersection,g.displacementMap=E.displacementMap,g.displacementScale=E.displacementScale,g.displacementBias=E.displacementBias,g.wireframeLinewidth=E.wireframeLinewidth,g.linewidth=E.linewidth,C.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let I=i.properties.get(g);I.light=C}return g}function x(w,E,C,y,g){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&g===Jn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let D=e.update(w),N=w.material;if(Array.isArray(N)){let k=D.groups;for(let X=0,ie=k.length;X<ie;X++){let G=k[X],se=N[G.materialIndex];if(se&&se.visible){let fe=M(w,se,y,g);w.onBeforeShadow(i,w,E,C,D,fe,G),i.renderBufferDirect(C,null,D,fe,w,G),w.onAfterShadow(i,w,E,C,D,fe,G)}}}else if(N.visible){let k=M(w,N,y,g);w.onBeforeShadow(i,w,E,C,D,k,null),i.renderBufferDirect(C,null,D,k,w,null),w.onAfterShadow(i,w,E,C,D,k,null)}}let I=w.children;for(let D=0,N=I.length;D<N;D++)x(I[D],E,C,y,g)}function b(w){w.target.removeEventListener("dispose",b);for(let C in l){let y=l[C],g=w.target.uuid;g in y&&(y[g].dispose(),delete y[g])}}}var qg={[Ja]:$a,[Ka]:eo,[ja]:to,[Zi]:Qa,[$a]:Ja,[eo]:Ka,[to]:ja,[Qa]:Zi};function Yg(i,e){function t(){let F=!1,ge=new Pt,Me=null,Ne=new Pt(0,0,0,0);return{setMask:function(pe){Me!==pe&&!F&&(i.colorMask(pe,pe,pe,pe),Me=pe)},setLocked:function(pe){F=pe},setClear:function(pe,ae,Ue,$e,ft){ft===!0&&(pe*=$e,ae*=$e,Ue*=$e),ge.set(pe,ae,Ue,$e),Ne.equals(ge)===!1&&(i.clearColor(pe,ae,Ue,$e),Ne.copy(ge))},reset:function(){F=!1,Me=null,Ne.set(-1,0,0,0)}}}function n(){let F=!1,ge=!1,Me=null,Ne=null,pe=null;return{setReversed:function(ae){if(ge!==ae){let Ue=e.get("EXT_clip_control");ae?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ge=ae;let $e=pe;pe=null,this.setClear($e)}},getReversed:function(){return ge},setTest:function(ae){ae?U(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(ae){Me!==ae&&!F&&(i.depthMask(ae),Me=ae)},setFunc:function(ae){if(ge&&(ae=qg[ae]),Ne!==ae){switch(ae){case Ja:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case to:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=ae}},setLocked:function(ae){F=ae},setClear:function(ae){pe!==ae&&(ge&&(ae=1-ae),i.clearDepth(ae),pe=ae)},reset:function(){F=!1,Me=null,Ne=null,pe=null,ge=!1}}}function s(){let F=!1,ge=null,Me=null,Ne=null,pe=null,ae=null,Ue=null,$e=null,ft=null;return{setTest:function(lt){F||(lt?U(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(lt){ge!==lt&&!F&&(i.stencilMask(lt),ge=lt)},setFunc:function(lt,te,ce){(Me!==lt||Ne!==te||pe!==ce)&&(i.stencilFunc(lt,te,ce),Me=lt,Ne=te,pe=ce)},setOp:function(lt,te,ce){(ae!==lt||Ue!==te||$e!==ce)&&(i.stencilOp(lt,te,ce),ae=lt,Ue=te,$e=ce)},setLocked:function(lt){F=lt},setClear:function(lt){ft!==lt&&(i.clearStencil(lt),ft=lt)},reset:function(){F=!1,ge=null,Me=null,Ne=null,pe=null,ae=null,Ue=null,$e=null,ft=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,m=[],v=null,_=!1,p=null,d=null,S=null,M=null,x=null,b=null,w=null,E=new Xe(0,0,0),C=0,y=!1,g=null,T=null,I=null,D=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=ie>=1):G.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=ie>=2);let se=null,fe={},Z=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Y=new Pt().fromArray(Z),re=new Pt().fromArray(le);function ue(F,ge,Me,Ne){let pe=new Uint8Array(4),ae=i.createTexture();i.bindTexture(F,ae),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Me;Ue++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ge+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ae}let W={};W[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(i.DEPTH_TEST),a.setFunc(Zi),Pe(!1),Ae(Zl),U(i.CULL_FACE),ke(hi);function U(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function H(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function J(F,ge){return u[F]!==ge?(i.bindFramebuffer(F,ge),u[F]=ge,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function $(F,ge){let Me=m,Ne=!1;if(F){Me=f.get(ge),Me===void 0&&(Me=[],f.set(ge,Me));let pe=F.textures;if(Me.length!==pe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Ue=pe.length;ae<Ue;ae++)Me[ae]=i.COLOR_ATTACHMENT0+ae;Me.length=pe.length,Ne=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(Me)}function de(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let we={[Ei]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Oh]:i.FUNC_REVERSE_SUBTRACT};we[Bh]=i.MIN,we[kh]=i.MAX;let L={[zh]:i.ZERO,[Vh]:i.ONE,[Hh]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[jh]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(F,ge,Me,Ne,pe,ae,Ue,$e,ft,lt){if(F===hi){_===!0&&(H(i.BLEND),_=!1);return}if(_===!1&&(U(i.BLEND),_=!0),F!==Uh){if(F!==p||lt!==y){if((d!==Ei||x!==Ei)&&(i.blendEquation(i.FUNC_ADD),d=Ei,x=Ei),lt)switch(F){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,M=null,b=null,w=null,E.set(0,0,0),C=0,p=F,y=lt}return}pe=pe||ge,ae=ae||Me,Ue=Ue||Ne,(ge!==d||pe!==x)&&(i.blendEquationSeparate(we[ge],we[pe]),d=ge,x=pe),(Me!==S||Ne!==M||ae!==b||Ue!==w)&&(i.blendFuncSeparate(L[Me],L[Ne],L[ae],L[Ue]),S=Me,M=Ne,b=ae,w=Ue),($e.equals(E)===!1||ft!==C)&&(i.blendColor($e.r,$e.g,$e.b,ft),E.copy($e),C=ft),p=F,y=!1}function Fe(F,ge){F.side===sn?H(i.CULL_FACE):U(i.CULL_FACE);let Me=F.side===Kt;ge&&(Me=!Me),Pe(Me),F.blending===Yi&&F.transparent===!1?ke(hi):ke(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ne=F.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(F){g!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),g=F)}function Ae(F){F!==Lh?(U(i.CULL_FACE),F!==T&&(F===Zl?i.cullFace(i.BACK):F===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),T=F}function je(F){F!==I&&(X&&i.lineWidth(F),I=F)}function Te(F,ge,Me){F?(U(i.POLYGON_OFFSET_FILL),(D!==ge||N!==Me)&&(i.polygonOffset(ge,Me),D=ge,N=Me)):H(i.POLYGON_OFFSET_FILL)}function Ve(F){F?U(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function xt(F){F===void 0&&(F=i.TEXTURE0+k-1),se!==F&&(i.activeTexture(F),se=F)}function tt(F,ge,Me){Me===void 0&&(se===null?Me=i.TEXTURE0+k-1:Me=se);let Ne=fe[Me];Ne===void 0&&(Ne={type:void 0,texture:void 0},fe[Me]=Ne),(Ne.type!==F||Ne.texture!==ge)&&(se!==Me&&(i.activeTexture(Me),se=Me),i.bindTexture(F,ge||W[F]),Ne.type=F,Ne.texture=ge)}function P(){let F=fe[se];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(F){Y.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function He(F){re.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),re.copy(F))}function Le(F,ge){let Me=l.get(ge);Me===void 0&&(Me=new WeakMap,l.set(ge,Me));let Ne=Me.get(F);Ne===void 0&&(Ne=i.getUniformBlockIndex(ge,F.name),Me.set(F,Ne))}function Ee(F,ge){let Ne=l.get(ge).get(F);c.get(ge)!==Ne&&(i.uniformBlockBinding(ge,Ne,F.__bindingPointIndex),c.set(ge,Ne))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,fe={},u={},f=new WeakMap,m=[],v=null,_=!1,p=null,d=null,S=null,M=null,x=null,b=null,w=null,E=new Xe(0,0,0),C=0,y=!1,g=null,T=null,I=null,D=null,N=null,Y.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:U,disable:H,bindFramebuffer:J,drawBuffers:$,useProgram:de,setBlending:ke,setMaterial:Fe,setFlipSided:Pe,setCullFace:Ae,setLineWidth:je,setPolygonOffset:Te,setScissorTest:Ve,activeTexture:xt,bindTexture:tt,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:z,texImage2D:De,texImage3D:xe,updateUBOMapping:Le,uniformBlockBinding:Ee,texStorage2D:ye,texStorage3D:Re,texSubImage2D:ne,texSubImage3D:oe,compressedTexSubImage2D:ee,compressedTexSubImage3D:Oe,scissor:be,viewport:He,reset:Je}}function Zg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,A){return m?new OffscreenCanvas(P,A):Sr("canvas")}function _(P,A,z){let ne=1,oe=tt(P);if((oe.width>z||oe.height>z)&&(ne=z/Math.max(oe.width,oe.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ee=Math.floor(ne*oe.width),Oe=Math.floor(ne*oe.height);u===void 0&&(u=v(ee,Oe));let ye=A?v(ee,Oe):u;return ye.width=ee,ye.height=Oe,ye.getContext("2d").drawImage(P,0,0,ee,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+Oe+")."),ye}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,A,z,ne,oe=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=A;if(A===i.RED&&(z===i.FLOAT&&(ee=i.R32F),z===i.HALF_FLOAT&&(ee=i.R16F),z===i.UNSIGNED_BYTE&&(ee=i.R8)),A===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.R8UI),z===i.UNSIGNED_SHORT&&(ee=i.R16UI),z===i.UNSIGNED_INT&&(ee=i.R32UI),z===i.BYTE&&(ee=i.R8I),z===i.SHORT&&(ee=i.R16I),z===i.INT&&(ee=i.R32I)),A===i.RG&&(z===i.FLOAT&&(ee=i.RG32F),z===i.HALF_FLOAT&&(ee=i.RG16F),z===i.UNSIGNED_BYTE&&(ee=i.RG8)),A===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RG8UI),z===i.UNSIGNED_SHORT&&(ee=i.RG16UI),z===i.UNSIGNED_INT&&(ee=i.RG32UI),z===i.BYTE&&(ee=i.RG8I),z===i.SHORT&&(ee=i.RG16I),z===i.INT&&(ee=i.RG32I)),A===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),z===i.UNSIGNED_INT&&(ee=i.RGB32UI),z===i.BYTE&&(ee=i.RGB8I),z===i.SHORT&&(ee=i.RGB16I),z===i.INT&&(ee=i.RGB32I)),A===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),z===i.UNSIGNED_INT&&(ee=i.RGBA32UI),z===i.BYTE&&(ee=i.RGBA8I),z===i.SHORT&&(ee=i.RGBA16I),z===i.INT&&(ee=i.RGBA32I)),A===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),A===i.RGBA){let Oe=oe?br:ut.getTransfer(ne);z===i.FLOAT&&(ee=i.RGBA32F),z===i.HALF_FLOAT&&(ee=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ee=Oe===mt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(P,A){let z;return P?A===null||A===Li||A===Xs?z=i.DEPTH24_STENCIL8:A===Vn?z=i.DEPTH32F_STENCIL8:A===Gs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Li||A===Xs?z=i.DEPTH_COMPONENT24:A===Vn?z=i.DEPTH_COMPONENT32F:A===Gs&&(z=i.DEPTH_COMPONENT16),z}function b(P,A){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==Zt?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function w(P){let A=P.target;A.removeEventListener("dispose",w),C(A),A.isVideoTexture&&h.delete(A)}function E(P){let A=P.target;A.removeEventListener("dispose",E),g(A)}function C(P){let A=n.get(P);if(A.__webglInit===void 0)return;let z=P.source,ne=f.get(z);if(ne){let oe=ne[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&y(P),Object.keys(ne).length===0&&f.delete(z)}n.remove(P)}function y(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let z=P.source,ne=f.get(z);delete ne[A.__cacheKey],a.memory.textures--}function g(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(A.__webglFramebuffer[ne]))for(let oe=0;oe<A.__webglFramebuffer[ne].length;oe++)i.deleteFramebuffer(A.__webglFramebuffer[ne][oe]);else i.deleteFramebuffer(A.__webglFramebuffer[ne]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ne])}else{if(Array.isArray(A.__webglFramebuffer))for(let ne=0;ne<A.__webglFramebuffer.length;ne++)i.deleteFramebuffer(A.__webglFramebuffer[ne]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ne=0;ne<A.__webglColorRenderbuffer.length;ne++)A.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ne]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let z=P.textures;for(let ne=0,oe=z.length;ne<oe;ne++){let ee=n.get(z[ne]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(z[ne])}n.remove(P)}let T=0;function I(){T=0}function D(){let P=T;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),T+=1,P}function N(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function k(P,A){let z=n.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(z,P,A);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+A)}function X(P,A){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){W(z,P,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+A)}function ie(P,A){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){W(z,P,A);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+A)}function G(P,A){let z=n.get(P);if(P.version>0&&z.__version!==P.version){U(z,P,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+A)}let se={[Cs]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},fe={[nn]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Z={[du]:i.NEVER,[_u]:i.ALWAYS,[fu]:i.LESS,[rc]:i.LEQUAL,[pu]:i.EQUAL,[xu]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function le(P,A){if(A.type===Vn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Zt||A.magFilter===so||A.magFilter===Wr||A.magFilter===$n||A.minFilter===Zt||A.minFilter===so||A.minFilter===Wr||A.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,se[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,se[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,se[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,fe[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,fe[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Z[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===nn||A.minFilter!==Wr&&A.minFilter!==$n||A.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Y(P,A){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",w));let ne=A.source,oe=f.get(ne);oe===void 0&&(oe={},f.set(ne,oe));let ee=N(A);if(ee!==P.__cacheKey){oe[ee]===void 0&&(oe[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),oe[ee].usedTimes++;let Oe=oe[P.__cacheKey];Oe!==void 0&&(oe[P.__cacheKey].usedTimes--,Oe.usedTimes===0&&y(A)),P.__cacheKey=ee,P.__webglTexture=oe[ee].texture}return z}function re(P,A,z){return Math.floor(Math.floor(P/z)/A)}function ue(P,A,z,ne){let ee=P.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,z,ne,A.data);else{ee.sort((xe,be)=>xe.start-be.start);let Oe=0;for(let xe=1;xe<ee.length;xe++){let be=ee[Oe],He=ee[xe],Le=be.start+be.count,Ee=re(He.start,A.width,4),Je=re(be.start,A.width,4);He.start<=Le+1&&Ee===Je&&re(He.start+He.count-1,A.width,4)===Ee?be.count=Math.max(be.count,He.start+He.count-be.start):(++Oe,ee[Oe]=He)}ee.length=Oe+1;let ye=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let xe=0,be=ee.length;xe<be;xe++){let He=ee[xe],Le=Math.floor(He.start/4),Ee=Math.ceil(He.count/4),Je=Le%A.width,F=Math.floor(Le/A.width),ge=Ee,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Je,F,ge,Me,z,ne,A.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function W(P,A,z){let ne=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ne=i.TEXTURE_3D);let oe=Y(P,A),ee=A.source;t.bindTexture(ne,P.__webglTexture,i.TEXTURE0+z);let Oe=n.get(ee);if(ee.version!==Oe.__version||oe===!0){t.activeTexture(i.TEXTURE0+z);let ye=ut.getPrimaries(ut.workingColorSpace),Re=A.colorSpace===di?null:ut.getPrimaries(A.colorSpace),De=A.colorSpace===di||ye===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let xe=_(A.image,!1,s.maxTextureSize);xe=xt(A,xe);let be=r.convert(A.format,A.colorSpace),He=r.convert(A.type),Le=M(A.internalFormat,be,He,A.colorSpace,A.isVideoTexture);le(ne,A);let Ee,Je=A.mipmaps,F=A.isVideoTexture!==!0,ge=Oe.__version===void 0||oe===!0,Me=ee.dataReady,Ne=b(A,xe);if(A.isDepthTexture)Le=x(A.format===qs,A.type),ge&&(F?t.texStorage2D(i.TEXTURE_2D,1,Le,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Le,xe.width,xe.height,0,be,He,null));else if(A.isDataTexture)if(Je.length>0){F&&ge&&t.texStorage2D(i.TEXTURE_2D,Ne,Le,Je[0].width,Je[0].height);for(let pe=0,ae=Je.length;pe<ae;pe++)Ee=Je[pe],F?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ee.width,Ee.height,be,He,Ee.data):t.texImage2D(i.TEXTURE_2D,pe,Le,Ee.width,Ee.height,0,be,He,Ee.data);A.generateMipmaps=!1}else F?(ge&&t.texStorage2D(i.TEXTURE_2D,Ne,Le,xe.width,xe.height),Me&&ue(A,xe,be,He)):t.texImage2D(i.TEXTURE_2D,0,Le,xe.width,xe.height,0,be,He,xe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){F&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Le,Je[0].width,Je[0].height,xe.depth);for(let pe=0,ae=Je.length;pe<ae;pe++)if(Ee=Je[pe],A.format!==An)if(be!==null)if(F){if(Me)if(A.layerUpdates.size>0){let Ue=fc(Ee.width,Ee.height,A.format,A.type);for(let $e of A.layerUpdates){let ft=Ee.data.subarray($e*Ue/Ee.data.BYTES_PER_ELEMENT,($e+1)*Ue/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,$e,Ee.width,Ee.height,1,be,ft)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Ee.width,Ee.height,xe.depth,be,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,Le,Ee.width,Ee.height,xe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Ee.width,Ee.height,xe.depth,be,He,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,Le,Ee.width,Ee.height,xe.depth,0,be,He,Ee.data)}else{F&&ge&&t.texStorage2D(i.TEXTURE_2D,Ne,Le,Je[0].width,Je[0].height);for(let pe=0,ae=Je.length;pe<ae;pe++)Ee=Je[pe],A.format!==An?be!==null?F?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Ee.width,Ee.height,be,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,Le,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ee.width,Ee.height,be,He,Ee.data):t.texImage2D(i.TEXTURE_2D,pe,Le,Ee.width,Ee.height,0,be,He,Ee.data)}else if(A.isDataArrayTexture)if(F){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Le,xe.width,xe.height,xe.depth),Me)if(A.layerUpdates.size>0){let pe=fc(xe.width,xe.height,A.format,A.type);for(let ae of A.layerUpdates){let Ue=xe.data.subarray(ae*pe/xe.data.BYTES_PER_ELEMENT,(ae+1)*pe/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,xe.width,xe.height,1,be,He,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,be,He,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,xe.width,xe.height,xe.depth,0,be,He,xe.data);else if(A.isData3DTexture)F?(ge&&t.texStorage3D(i.TEXTURE_3D,Ne,Le,xe.width,xe.height,xe.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,be,He,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Le,xe.width,xe.height,xe.depth,0,be,He,xe.data);else if(A.isFramebufferTexture){if(ge)if(F)t.texStorage2D(i.TEXTURE_2D,Ne,Le,xe.width,xe.height);else{let pe=xe.width,ae=xe.height;for(let Ue=0;Ue<Ne;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,Le,pe,ae,0,be,He,null),pe>>=1,ae>>=1}}else if(Je.length>0){if(F&&ge){let pe=tt(Je[0]);t.texStorage2D(i.TEXTURE_2D,Ne,Le,pe.width,pe.height)}for(let pe=0,ae=Je.length;pe<ae;pe++)Ee=Je[pe],F?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,be,He,Ee):t.texImage2D(i.TEXTURE_2D,pe,Le,be,He,Ee);A.generateMipmaps=!1}else if(F){if(ge){let pe=tt(xe);t.texStorage2D(i.TEXTURE_2D,Ne,Le,pe.width,pe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,He,xe)}else t.texImage2D(i.TEXTURE_2D,0,Le,be,He,xe);p(A)&&d(ne),Oe.__version=ee.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function U(P,A,z){if(A.image.length!==6)return;let ne=Y(P,A),oe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);let ee=n.get(oe);if(oe.version!==ee.__version||ne===!0){t.activeTexture(i.TEXTURE0+z);let Oe=ut.getPrimaries(ut.workingColorSpace),ye=A.colorSpace===di?null:ut.getPrimaries(A.colorSpace),Re=A.colorSpace===di||Oe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let De=A.isCompressedTexture||A.image[0].isCompressedTexture,xe=A.image[0]&&A.image[0].isDataTexture,be=[];for(let ae=0;ae<6;ae++)!De&&!xe?be[ae]=_(A.image[ae],!0,s.maxCubemapSize):be[ae]=xe?A.image[ae].image:A.image[ae],be[ae]=xt(A,be[ae]);let He=be[0],Le=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),Je=M(A.internalFormat,Le,Ee,A.colorSpace),F=A.isVideoTexture!==!0,ge=ee.__version===void 0||ne===!0,Me=oe.dataReady,Ne=b(A,He);le(i.TEXTURE_CUBE_MAP,A);let pe;if(De){F&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Je,He.width,He.height);for(let ae=0;ae<6;ae++){pe=be[ae].mipmaps;for(let Ue=0;Ue<pe.length;Ue++){let $e=pe[Ue];A.format!==An?Le!==null?F?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,0,0,$e.width,$e.height,Le,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,Je,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,0,0,$e.width,$e.height,Le,Ee,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,Je,$e.width,$e.height,0,Le,Ee,$e.data)}}}else{if(pe=A.mipmaps,F&&ge){pe.length>0&&Ne++;let ae=tt(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Je,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(xe){F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,be[ae].width,be[ae].height,Le,Ee,be[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,be[ae].width,be[ae].height,0,Le,Ee,be[ae].data);for(let Ue=0;Ue<pe.length;Ue++){let ft=pe[Ue].image[ae].image;F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,0,0,ft.width,ft.height,Le,Ee,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,Je,ft.width,ft.height,0,Le,Ee,ft.data)}}else{F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Le,Ee,be[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,Le,Ee,be[ae]);for(let Ue=0;Ue<pe.length;Ue++){let $e=pe[Ue];F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,0,0,Le,Ee,$e.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,Je,Le,Ee,$e.image[ae])}}}p(A)&&d(i.TEXTURE_CUBE_MAP),ee.__version=oe.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function H(P,A,z,ne,oe,ee){let Oe=r.convert(z.format,z.colorSpace),ye=r.convert(z.type),Re=M(z.internalFormat,Oe,ye,z.colorSpace),De=n.get(A),xe=n.get(z);if(xe.__renderTarget=A,!De.__hasExternalTextures){let be=Math.max(1,A.width>>ee),He=Math.max(1,A.height>>ee);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ee,Re,be,He,A.depth,0,Oe,ye,null):t.texImage2D(oe,ee,Re,be,He,0,Oe,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Te(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,oe,xe.__webglTexture,0,je(A)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,oe,xe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(P,A,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let ne=A.depthTexture,oe=ne&&ne.isDepthTexture?ne.type:null,ee=x(A.stencilBuffer,oe),Oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=je(A);Te(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ee,A.width,A.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ee,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ee,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,P)}else{let ne=A.textures;for(let oe=0;oe<ne.length;oe++){let ee=ne[oe],Oe=r.convert(ee.format,ee.colorSpace),ye=r.convert(ee.type),Re=M(ee.internalFormat,Oe,ye,ee.colorSpace),De=je(A);z&&Te(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Re,A.width,A.height):Te(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Re,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(A.depthTexture);ne.__renderTarget=A,(!ne.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let oe=ne.__webglTexture,ee=je(A);if(A.depthTexture.format===Rs)Te(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(A.depthTexture.format===qs)Te(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function de(P){let A=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ne){let oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ne.removeEventListener("dispose",oe)};ne.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=ne}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let ne=P.texture.mipmaps;ne&&ne.length>0?$(A.__webglFramebuffer[0],P):$(A.__webglFramebuffer,P)}else if(z){A.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ne]),A.__webglDepthbuffer[ne]===void 0)A.__webglDepthbuffer[ne]=i.createRenderbuffer(),J(A.__webglDepthbuffer[ne],P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ee)}}else{let ne=P.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),J(A.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(P,A,z){let ne=n.get(P);A!==void 0&&H(ne.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&de(P)}function L(P){let A=P.texture,z=n.get(P),ne=n.get(A);P.addEventListener("dispose",E);let oe=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Oe=oe.length>1;if(Oe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=A.version,a.memory.textures++),ee){z.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[ye]=[];for(let Re=0;Re<A.mipmaps.length;Re++)z.__webglFramebuffer[ye][Re]=i.createFramebuffer()}else z.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let ye=0;ye<A.mipmaps.length;ye++)z.__webglFramebuffer[ye]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let ye=0,Re=oe.length;ye<Re;ye++){let De=n.get(oe[ye]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Te(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ye=0;ye<oe.length;ye++){let Re=oe[ye];z.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ye]);let De=r.convert(Re.format,Re.colorSpace),xe=r.convert(Re.type),be=M(Re.internalFormat,De,xe,Re.colorSpace,P.isXRRenderTarget===!0),He=je(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,be,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,z.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),J(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),le(i.TEXTURE_CUBE_MAP,A);for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)H(z.__webglFramebuffer[ye][Re],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re);else H(z.__webglFramebuffer[ye],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);p(A)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let ye=0,Re=oe.length;ye<Re;ye++){let De=oe[ye],xe=n.get(De),be=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(be=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,xe.__webglTexture),le(be,De),H(z.__webglFramebuffer,P,De,i.COLOR_ATTACHMENT0+ye,be,0),p(De)&&d(be)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ne.__webglTexture),le(ye,A),A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)H(z.__webglFramebuffer[Re],P,A,i.COLOR_ATTACHMENT0,ye,Re);else H(z.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,ye,0);p(A)&&d(ye),t.unbindTexture()}P.depthBuffer&&de(P)}function ke(P){let A=P.textures;for(let z=0,ne=A.length;z<ne;z++){let oe=A[z];if(p(oe)){let ee=S(P),Oe=n.get(oe).__webglTexture;t.bindTexture(ee,Oe),d(ee),t.unbindTexture()}}}let Fe=[],Pe=[];function Ae(P){if(P.samples>0){if(Te(P)===!1){let A=P.textures,z=P.width,ne=P.height,oe=i.COLOR_BUFFER_BIT,ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(P),ye=A.length>1;if(ye)for(let De=0;De<A.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);let Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let De=0;De<A.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);let xe=n.get(A[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,z,ne,0,0,z,ne,oe,i.NEAREST),c===!0&&(Fe.length=0,Pe.length=0,Fe.push(i.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Fe.push(ee),Pe.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let De=0;De<A.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);let xe=n.get(A[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function je(P){return Math.min(s.maxSamples,P.samples)}function Te(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ve(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function xt(P,A){let z=P.colorSpace,ne=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Ji&&z!==di&&(ut.getTransfer(z)===mt?(ne!==An||oe!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=X,this.setTexture3D=ie,this.setTextureCube=G,this.rebindTextures=we,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Te}function Jg(i,e){function t(n,s=di){let r,a=ut.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===ro)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Ws)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===An)return i.RGBA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===qs)return i.DEPTH_STENCIL;if(n===lo)return i.RED;if(n===co)return i.RED_INTEGER;if(n===sc)return i.RG;if(n===ho)return i.RG_INTEGER;if(n===uo)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===_o||n===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xo||n===_o)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yo||n===bo||n===Mo||n===So||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===To)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ao)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Io)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Do)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Uo||n===Fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===Bo||n===ko||n===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:$g,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,v=null,_=typeof XRWebGLBinding<"u",p=new Tc,d={},S=t.getContextAttributes(),M=null,x=null,b=[],w=[],E=new rt,C=null,y=new en;y.viewport=new Pt;let g=new en;g.viewport=new Pt;let T=[y,g],I=new Za,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let U=b[W];return U===void 0&&(U=new Us,b[W]=U),U.getTargetRaySpace()},this.getControllerGrip=function(W){let U=b[W];return U===void 0&&(U=new Us,b[W]=U),U.getGripSpace()},this.getHand=function(W){let U=b[W];return U===void 0&&(U=new Us,b[W]=U),U.getHandSpace()};function k(W){let U=w.indexOf(W.inputSource);if(U===-1)return;let H=b[U];H!==void 0&&(H.update(W.inputSource,W.frame,l||a),H.dispatchEvent({type:W.type,data:W.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let W=0;W<b.length;W++){let U=w[W];U!==null&&(w[W]=null,b[W].disconnect(U))}D=null,N=null,p.reset();for(let W in d)delete d[W];e.setRenderTarget(M),m=null,f=null,u=null,s=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,J=null,$=null;S.depth&&($=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=S.stencil?qs:Rs,J=S.stencil?Xs:Li);let de={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(de),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Yn(f.textureWidth,f.textureHeight,{format:An,type:zn,depthTexture:new Lr(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let H={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Yn(m.framebufferWidth,m.framebufferHeight,{format:An,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ie(W){for(let U=0;U<W.removed.length;U++){let H=W.removed[U],J=w.indexOf(H);J>=0&&(w[J]=null,b[J].disconnect(H))}for(let U=0;U<W.added.length;U++){let H=W.added[U],J=w.indexOf(H);if(J===-1){for(let de=0;de<b.length;de++)if(de>=w.length){w.push(H),J=de;break}else if(w[de]===null){w[de]=H,J=de;break}if(J===-1)break}let $=b[J];$&&$.connect(H)}}let G=new O,se=new O;function fe(W,U,H){G.setFromMatrixPosition(U.matrixWorld),se.setFromMatrixPosition(H.matrixWorld);let J=G.distanceTo(se),$=U.projectionMatrix.elements,de=H.projectionMatrix.elements,we=$[14]/($[10]-1),L=$[14]/($[10]+1),ke=($[9]+1)/$[5],Fe=($[9]-1)/$[5],Pe=($[8]-1)/$[0],Ae=(de[8]+1)/de[0],je=we*Pe,Te=we*Ae,Ve=J/(-Pe+Ae),xt=Ve*-Pe;if(U.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(xt),W.translateZ(Ve),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),$[10]===-1)W.projectionMatrix.copy(U.projectionMatrix),W.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let tt=we+Ve,P=L+Ve,A=je-xt,z=Te+(J-xt),ne=ke*L/P*tt,oe=Fe*L/P*tt;W.projectionMatrix.makePerspective(A,z,ne,oe,tt,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Z(W,U){U===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(U.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let U=W.near,H=W.far;p.texture!==null&&(p.depthNear>0&&(U=p.depthNear),p.depthFar>0&&(H=p.depthFar)),I.near=g.near=y.near=U,I.far=g.far=y.far=H,(D!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,N=I.far),I.layers.mask=W.layers.mask|6,y.layers.mask=I.layers.mask&3,g.layers.mask=I.layers.mask&5;let J=W.parent,$=I.cameras;Z(I,J);for(let de=0;de<$.length;de++)Z($[de],J);$.length===2?fe(I,y,g):I.projectionMatrix.copy(y.projectionMatrix),le(W,I,J)};function le(W,U,H){H===null?W.matrix.copy(U.matrixWorld):(W.matrix.copy(H.matrixWorld),W.matrix.invert(),W.matrix.multiply(U.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(U.projectionMatrix),W.projectionMatrixInverse.copy(U.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Is*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(W){return d[W]};let Y=null;function re(W,U){if(h=U.getViewerPose(l||a),v=U,h!==null){let H=h.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let J=!1;H.length!==I.cameras.length&&(I.cameras.length=0,J=!0);for(let L=0;L<H.length;L++){let ke=H[L],Fe=null;if(m!==null)Fe=m.getViewport(ke);else{let Ae=u.getViewSubImage(f,ke);Fe=Ae.viewport,L===0&&(e.setRenderTargetTextures(x,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(x))}let Pe=T[L];Pe===void 0&&(Pe=new en,Pe.layers.enable(L),Pe.viewport=new Pt,T[L]=Pe),Pe.matrix.fromArray(ke.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ke.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),L===0&&(I.matrix.copy(Pe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),J===!0&&I.cameras.push(Pe)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let L=u.getDepthInformation(H[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if($&&$.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<H.length;L++){let ke=H[L].camera;if(ke){let Fe=d[ke];Fe||(Fe=new Dr,d[ke]=Fe);let Pe=u.getCameraImage(ke);Fe.sourceTexture=Pe}}}}for(let H=0;H<b.length;H++){let J=w[H],$=b[H];J!==null&&$!==void 0&&$.update(J,U,l||a)}Y&&Y(W,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),v=null}let ue=new Yu;ue.setAnimationLoop(re),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}},ns=new $t,jg=new ht;function Qg(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,hc(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,S,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,x)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,S,M):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Kt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Kt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let S=e.get(d),M=S.envMap,x=S.envMapRotation;M&&(p.envMap.value=M,ns.copy(x),ns.x*=-1,ns.y*=-1,ns.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),p.envMapRotation.value.setFromMatrix4(jg.makeRotationFromEuler(ns)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,S,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,S){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Kt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let S=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ex(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let x=M.program;n.uniformBlockBinding(S,x)}function l(S,M){let x=s[S.id];x===void 0&&(v(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(S,b);let w=e.render.frame;r[S.id]!==w&&(f(S),r[S.id]=w)}function h(S){let M=u();S.__bindingPointIndex=M;let x=i.createBuffer(),b=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=s[S.id],x=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,E=x.length;w<E;w++){let C=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,g=C.length;y<g;y++){let T=C[y];if(m(T,w,y,b)===!0){let I=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],N=0;for(let k=0;k<D.length;k++){let X=D[k],ie=_(X);typeof X=="number"||typeof X=="boolean"?(T.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,I+N,T.__data)):X.isMatrix3?(T.__data[0]=X.elements[0],T.__data[1]=X.elements[1],T.__data[2]=X.elements[2],T.__data[3]=0,T.__data[4]=X.elements[3],T.__data[5]=X.elements[4],T.__data[6]=X.elements[5],T.__data[7]=0,T.__data[8]=X.elements[6],T.__data[9]=X.elements[7],T.__data[10]=X.elements[8],T.__data[11]=0):(X.toArray(T.__data,N),N+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,M,x,b){let w=S.value,E=M+"_"+x;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{let C=b[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return b[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function v(S){let M=S.uniforms,x=0,b=16;for(let E=0,C=M.length;E<C;E++){let y=Array.isArray(M[E])?M[E]:[M[E]];for(let g=0,T=y.length;g<T;g++){let I=y[g],D=Array.isArray(I.value)?I.value:[I.value];for(let N=0,k=D.length;N<k;N++){let X=D[N],ie=_(X),G=x%b,se=G%ie.boundary,fe=G+se;x+=se,fe!==0&&b-fe<ie.storage&&(x+=b-fe),I.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=ie.storage}}}let w=x%b;return w>0&&(x+=b-w),S.__size=x,S.__cache={},this}function _(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function p(S){let M=S.target;M.removeEventListener("dispose",p);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var qo=class{constructor(e={}){let{canvas:t=vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=new Uint32Array(4),_=new Int32Array(4),p=null,d=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=pn;let w=0,E=0,C=null,y=-1,g=null,T=new Pt,I=new Pt,D=null,N=new Xe(0),k=0,X=t.width,ie=t.height,G=1,se=null,fe=null,Z=new Pt(0,0,X,ie),le=new Pt(0,0,X,ie),Y=!1,re=new Os,ue=!1,W=!1,U=new ht,H=new O,J=new Pt,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function we(){return C===null?G:1}let L=n;function ke(R,B){return t.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){let B="webgl2";if(L=ke(B,R),L===null)throw ke(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Fe,Pe,Ae,je,Te,Ve,xt,tt,P,A,z,ne,oe,ee,Oe,ye,Re,De,xe,be,He,Le,Ee,Je;function F(){Fe=new _m(L),Fe.init(),Le=new Jg(L,Fe),Pe=new um(L,Fe,e,Le),Ae=new Yg(L,Fe),Pe.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),je=new bm(L),Te=new Ng,Ve=new Zg(L,Fe,Ae,Te,Pe,Le,je),xt=new fm(x),tt=new xm(x),P=new Af(L),Ee=new cm(L,P),A=new vm(L,P,je,Ee),z=new Sm(L,A,P,je),xe=new Mm(L,Pe,Ve),ye=new dm(Te),ne=new Dg(x,xt,tt,Fe,Pe,Ee,ye),oe=new Qg(x,Te),ee=new Fg,Oe=new Hg(Fe),De=new lm(x,xt,tt,Ae,z,m,c),Re=new Xg(x,z,Pe),Je=new ex(L,je,Pe,Ae),be=new hm(L,Fe,je),He=new ym(L,Fe,je),je.programs=ne.programs,x.capabilities=Pe,x.extensions=Fe,x.properties=Te,x.renderLists=ee,x.shadowMap=Re,x.state=Ae,x.info=je}F();let ge=new Ac(x,L);this.xr=ge,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=Fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(X,ie,!1))},this.getSize=function(R){return R.set(X,ie)},this.setSize=function(R,B,K=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,ie=B,t.width=Math.floor(R*G),t.height=Math.floor(B*G),K===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(X*G,ie*G).floor()},this.setDrawingBufferSize=function(R,B,K){X=R,ie=B,G=K,t.width=Math.floor(R*K),t.height=Math.floor(B*K),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,B,K,Q){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,B,K,Q),Ae.viewport(T.copy(Z).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,B,K,Q){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,B,K,Q),Ae.scissor(I.copy(le).multiplyScalar(G).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(R){Ae.setScissorTest(Y=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){fe=R},this.getClearColor=function(R){return R.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,K=!0){let Q=0;if(R){let V=!1;if(C!==null){let ve=C.texture.format;V=ve===uo||ve===ho||ve===co}if(V){let ve=C.texture.type,Ie=ve===zn||ve===Li||ve===Gs||ve===Xs||ve===ao||ve===oo,ze=De.getClearColor(),Be=De.getClearAlpha(),Ye=ze.r,Ke=ze.g,We=ze.b;Ie?(v[0]=Ye,v[1]=Ke,v[2]=We,v[3]=Be,L.clearBufferuiv(L.COLOR,0,v)):(_[0]=Ye,_[1]=Ke,_[2]=We,_[3]=Be,L.clearBufferiv(L.COLOR,0,_))}else Q|=L.COLOR_BUFFER_BIT}B&&(Q|=L.DEPTH_BUFFER_BIT),K&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),De.dispose(),ee.dispose(),Oe.dispose(),Te.dispose(),xt.dispose(),tt.dispose(),z.dispose(),Ee.dispose(),Je.dispose(),ne.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ce),ge.removeEventListener("sessionend",Se),_e.stop()};function Me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=je.autoReset,B=Re.enabled,K=Re.autoUpdate,Q=Re.needsUpdate,V=Re.type;F(),je.autoReset=R,Re.enabled=B,Re.autoUpdate=K,Re.needsUpdate=Q,Re.type=V}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){let B=R.target;B.removeEventListener("dispose",ae),Ue(B)}function Ue(R){$e(R),Te.remove(R)}function $e(R){let B=Te.get(R).programs;B!==void 0&&(B.forEach(function(K){ne.releaseProgram(K)}),R.isShaderMaterial&&ne.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,K,Q,V,ve){B===null&&(B=$);let Ie=V.isMesh&&V.matrixWorld.determinant()<0,ze=ln(R,B,K,Q,V);Ae.setMaterial(Q,Ie);let Be=K.index,Ye=1;if(Q.wireframe===!0){if(Be=A.getWireframeAttribute(K),Be===void 0)return;Ye=2}let Ke=K.drawRange,We=K.attributes.position,at=Ke.start*Ye,_t=(Ke.start+Ke.count)*Ye;ve!==null&&(at=Math.max(at,ve.start*Ye),_t=Math.min(_t,(ve.start+ve.count)*Ye)),Be!==null?(at=Math.max(at,0),_t=Math.min(_t,Be.count)):We!=null&&(at=Math.max(at,0),_t=Math.min(_t,We.count));let Lt=_t-at;if(Lt<0||Lt===1/0)return;Ee.setup(V,Q,ze,K,Be);let Mt,vt=be;if(Be!==null&&(Mt=P.get(Be),vt=He,vt.setIndex(Mt)),V.isMesh)Q.wireframe===!0?(Ae.setLineWidth(Q.wireframeLinewidth*we()),vt.setMode(L.LINES)):vt.setMode(L.TRIANGLES);else if(V.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),Ae.setLineWidth(qe*we()),V.isLineSegments?vt.setMode(L.LINES):V.isLineLoop?vt.setMode(L.LINE_LOOP):vt.setMode(L.LINE_STRIP)}else V.isPoints?vt.setMode(L.POINTS):V.isSprite&&vt.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let qe=V._multiDrawStarts,Rt=V._multiDrawCounts,dt=V._multiDrawCount,hn=Be?P.get(Be).bytesPerElement:1,cs=Te.get(Q).currentProgram.getUniforms();for(let un=0;un<dt;un++)cs.setValue(L,"_gl_DrawID",un),vt.render(qe[un]/hn,Rt[un])}else if(V.isInstancedMesh)vt.renderInstances(at,Lt,V.count);else if(K.isInstancedBufferGeometry){let qe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Rt=Math.min(K.instanceCount,qe);vt.renderInstances(at,Lt,Rt)}else vt.render(at,Lt)};function ft(R,B,K){R.transparent===!0&&R.side===sn&&R.forceSinglePass===!1?(R.side=Kt,R.needsUpdate=!0,st(R,B,K),R.side=ai,R.needsUpdate=!0,st(R,B,K),R.side=sn):st(R,B,K)}this.compile=function(R,B,K=null){K===null&&(K=R),d=Oe.get(K),d.init(B),M.push(d),K.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),R!==K&&R.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let Q=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ve=V.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let ze=ve[Ie];ft(ze,K,V),Q.add(ze)}else ft(ve,K,V),Q.add(ve)}),d=M.pop(),Q},this.compileAsync=function(R,B,K=null){let Q=this.compile(R,B,K);return new Promise(V=>{function ve(){if(Q.forEach(function(Ie){Te.get(Ie).currentProgram.isReady()&&Q.delete(Ie)}),Q.size===0){V(R);return}setTimeout(ve,10)}Fe.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let lt=null;function te(R){lt&&lt(R)}function ce(){_e.stop()}function Se(){_e.start()}let _e=new Yu;_e.setAnimationLoop(te),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(R){lt=R,ge.setAnimationLoop(R),R===null?_e.stop():_e.start()},ge.addEventListener("sessionstart",ce),ge.addEventListener("sessionend",Se),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(B),B=ge.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,B,C),d=Oe.get(R,M.length),d.init(B),M.push(d),U.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),re.setFromProjectionMatrix(U,On,B.reversedDepth),W=this.localClippingEnabled,ue=ye.init(this.clippingPlanes,W),p=ee.get(R,S.length),p.init(),S.push(p),ge.enabled===!0&&ge.isPresenting===!0){let ve=x.xr.getDepthSensingMesh();ve!==null&&Ge(ve,B,-1/0,x.sortObjects)}Ge(R,B,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(se,fe),de=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,de&&De.addToRenderList(p,R),this.info.render.frame++,ue===!0&&ye.beginShadows();let K=d.state.shadowsArray;Re.render(K,R,B),ue===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=p.opaque,V=p.transmissive;if(d.setupLights(),B.isArrayCamera){let ve=B.cameras;if(V.length>0)for(let Ie=0,ze=ve.length;Ie<ze;Ie++){let Be=ve[Ie];me(Q,V,R,Be)}de&&De.render(R);for(let Ie=0,ze=ve.length;Ie<ze;Ie++){let Be=ve[Ie];q(p,R,Be,Be.viewport)}}else V.length>0&&me(Q,V,R,B),de&&De.render(R),q(p,R,B);C!==null&&E===0&&(Ve.updateMultisampleRenderTarget(C),Ve.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,B),Ee.resetDefaultState(),y=-1,g=null,M.pop(),M.length>0?(d=M[M.length-1],ue===!0&&ye.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function Ge(R,B,K,Q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||re.intersectsSprite(R)){Q&&J.setFromMatrixPosition(R.matrixWorld).applyMatrix4(U);let Ie=z.update(R),ze=R.material;ze.visible&&p.push(R,Ie,ze,K,J.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||re.intersectsObject(R))){let Ie=z.update(R),ze=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),J.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),J.copy(Ie.boundingSphere.center)),J.applyMatrix4(R.matrixWorld).applyMatrix4(U)),Array.isArray(ze)){let Be=Ie.groups;for(let Ye=0,Ke=Be.length;Ye<Ke;Ye++){let We=Be[Ye],at=ze[We.materialIndex];at&&at.visible&&p.push(R,Ie,at,K,J.z,We)}}else ze.visible&&p.push(R,Ie,ze,K,J.z,null)}}let ve=R.children;for(let Ie=0,ze=ve.length;Ie<ze;Ie++)Ge(ve[Ie],B,K,Q)}function q(R,B,K,Q){let V=R.opaque,ve=R.transmissive,Ie=R.transparent;d.setupLightsView(K),ue===!0&&ye.setGlobalState(x.clippingPlanes,K),Q&&Ae.viewport(T.copy(Q)),V.length>0&&ct(V,B,K),ve.length>0&&ct(ve,B,K),Ie.length>0&&ct(Ie,B,K),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function me(R,B,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Q.id]===void 0&&(d.state.transmissionRenderTarget[Q.id]=new Yn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Ws:zn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let ve=d.state.transmissionRenderTarget[Q.id],Ie=Q.viewport||T;ve.setSize(Ie.z*x.transmissionResolutionScale,Ie.w*x.transmissionResolutionScale);let ze=x.getRenderTarget(),Be=x.getActiveCubeFace(),Ye=x.getActiveMipmapLevel();x.setRenderTarget(ve),x.getClearColor(N),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),de&&De.render(K);let Ke=x.toneMapping;x.toneMapping=ui;let We=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),d.setupLightsView(Q),ue===!0&&ye.setGlobalState(x.clippingPlanes,Q),ct(R,K,Q),Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let _t=0,Lt=B.length;_t<Lt;_t++){let Mt=B[_t],vt=Mt.object,qe=Mt.geometry,Rt=Mt.material,dt=Mt.group;if(Rt.side===sn&&vt.layers.test(Q.layers)){let hn=Rt.side;Rt.side=Kt,Rt.needsUpdate=!0,Ze(vt,K,Q,qe,Rt,dt),Rt.side=hn,Rt.needsUpdate=!0,at=!0}}at===!0&&(Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve))}x.setRenderTarget(ze,Be,Ye),x.setClearColor(N,k),We!==void 0&&(Q.viewport=We),x.toneMapping=Ke}function ct(R,B,K){let Q=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ve=R.length;V<ve;V++){let Ie=R[V],ze=Ie.object,Be=Ie.geometry,Ye=Ie.group,Ke=Ie.material;Ke.allowOverride===!0&&Q!==null&&(Ke=Q),ze.layers.test(K.layers)&&Ze(ze,B,K,Be,Ke,Ye)}}function Ze(R,B,K,Q,V,ve){R.onBeforeRender(x,B,K,Q,V,ve),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(x,B,K,Q,R,ve),V.transparent===!0&&V.side===sn&&V.forceSinglePass===!1?(V.side=Kt,V.needsUpdate=!0,x.renderBufferDirect(K,B,Q,V,R,ve),V.side=ai,V.needsUpdate=!0,x.renderBufferDirect(K,B,Q,V,R,ve),V.side=sn):x.renderBufferDirect(K,B,Q,V,R,ve),R.onAfterRender(x,B,K,Q,V,ve)}function st(R,B,K){B.isScene!==!0&&(B=$);let Q=Te.get(R),V=d.state.lights,ve=d.state.shadowsArray,Ie=V.state.version,ze=ne.getParameters(R,V.state,ve,B,K),Be=ne.getProgramCacheKey(ze),Ye=Q.programs;Q.environment=R.isMeshStandardMaterial?B.environment:null,Q.fog=B.fog,Q.envMap=(R.isMeshStandardMaterial?tt:xt).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",ae),Ye=new Map,Q.programs=Ye);let Ke=Ye.get(Be);if(Ke!==void 0){if(Q.currentProgram===Ke&&Q.lightsStateVersion===Ie)return pt(R,ze),Ke}else ze.uniforms=ne.getUniforms(R),R.onBeforeCompile(ze,x),Ke=ne.acquireProgram(ze,Be),Ye.set(Be,Ke),Q.uniforms=ze.uniforms;let We=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=ye.uniform),pt(R,ze),Q.needsLights=mi(R),Q.lightsStateVersion=Ie,Q.needsLights&&(We.ambientLightColor.value=V.state.ambient,We.lightProbe.value=V.state.probe,We.directionalLights.value=V.state.directional,We.directionalLightShadows.value=V.state.directionalShadow,We.spotLights.value=V.state.spot,We.spotLightShadows.value=V.state.spotShadow,We.rectAreaLights.value=V.state.rectArea,We.ltc_1.value=V.state.rectAreaLTC1,We.ltc_2.value=V.state.rectAreaLTC2,We.pointLights.value=V.state.point,We.pointLightShadows.value=V.state.pointShadow,We.hemisphereLights.value=V.state.hemi,We.directionalShadowMap.value=V.state.directionalShadowMap,We.directionalShadowMatrix.value=V.state.directionalShadowMatrix,We.spotShadowMap.value=V.state.spotShadowMap,We.spotLightMatrix.value=V.state.spotLightMatrix,We.spotLightMap.value=V.state.spotLightMap,We.pointShadowMap.value=V.state.pointShadowMap,We.pointShadowMatrix.value=V.state.pointShadowMatrix),Q.currentProgram=Ke,Q.uniformsList=null,Ke}function yn(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=$s.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function pt(R,B){let K=Te.get(R);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function ln(R,B,K,Q,V){B.isScene!==!0&&(B=$),Ve.resetTextureUnits();let ve=B.fog,Ie=Q.isMeshStandardMaterial?B.environment:null,ze=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ji,Be=(Q.isMeshStandardMaterial?tt:xt).get(Q.envMap||Ie),Ye=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ke=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),We=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,_t=!!K.morphAttributes.color,Lt=ui;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Lt=x.toneMapping);let Mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,vt=Mt!==void 0?Mt.length:0,qe=Te.get(Q),Rt=d.state.lights;if(ue===!0&&(W===!0||R!==g)){let qt=R===g&&Q.id===y;ye.setState(Q,R,qt)}let dt=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Rt.state.version||qe.outputColorSpace!==ze||V.isBatchedMesh&&qe.batching===!1||!V.isBatchedMesh&&qe.batching===!0||V.isBatchedMesh&&qe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&qe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&qe.instancing===!1||!V.isInstancedMesh&&qe.instancing===!0||V.isSkinnedMesh&&qe.skinning===!1||!V.isSkinnedMesh&&qe.skinning===!0||V.isInstancedMesh&&qe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&qe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&qe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&qe.instancingMorph===!1&&V.morphTexture!==null||qe.envMap!==Be||Q.fog===!0&&qe.fog!==ve||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ye.numPlanes||qe.numIntersection!==ye.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==Ke||qe.morphTargets!==We||qe.morphNormals!==at||qe.morphColors!==_t||qe.toneMapping!==Lt||qe.morphTargetsCount!==vt)&&(dt=!0):(dt=!0,qe.__version=Q.version);let hn=qe.currentProgram;dt===!0&&(hn=st(Q,B,V));let cs=!1,un=!1,ar=!1,It=hn.getUniforms(),bn=qe.uniforms;if(Ae.useProgram(hn.program)&&(cs=!0,un=!0,ar=!0),Q.id!==y&&(y=Q.id,un=!0),cs||g!==R){Ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),It.setValue(L,"projectionMatrix",R.projectionMatrix),It.setValue(L,"viewMatrix",R.matrixWorldInverse);let Qt=It.map.cameraPosition;Qt!==void 0&&Qt.setValue(L,H.setFromMatrixPosition(R.matrixWorld)),Pe.logarithmicDepthBuffer&&It.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&It.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),g!==R&&(g=R,un=!0,ar=!0)}if(V.isSkinnedMesh){It.setOptional(L,V,"bindMatrix"),It.setOptional(L,V,"bindMatrixInverse");let qt=V.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),It.setValue(L,"boneTexture",qt.boneTexture,Ve))}V.isBatchedMesh&&(It.setOptional(L,V,"batchingTexture"),It.setValue(L,"batchingTexture",V._matricesTexture,Ve),It.setOptional(L,V,"batchingIdTexture"),It.setValue(L,"batchingIdTexture",V._indirectTexture,Ve),It.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&It.setValue(L,"batchingColorTexture",V._colorsTexture,Ve));let Mn=K.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&xe.update(V,K,hn),(un||qe.receiveShadow!==V.receiveShadow)&&(qe.receiveShadow=V.receiveShadow,It.setValue(L,"receiveShadow",V.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(bn.envMap.value=Be,bn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),un&&(It.setValue(L,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&jr(bn,ar),ve&&Q.fog===!0&&oe.refreshFogUniforms(bn,ve),oe.refreshMaterialUniforms(bn,Q,G,ie,d.state.transmissionRenderTarget[R.id]),$s.upload(L,yn(qe),bn,Ve)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&($s.upload(L,yn(qe),bn,Ve),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&It.setValue(L,"center",V.center),It.setValue(L,"modelViewMatrix",V.modelViewMatrix),It.setValue(L,"normalMatrix",V.normalMatrix),It.setValue(L,"modelMatrix",V.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let qt=Q.uniformsGroups;for(let Qt=0,il=qt.length;Qt<il;Qt++){let Bi=qt[Qt];Je.update(Bi,hn),Je.bind(Bi,hn)}}return hn}function jr(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function mi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,B,K){let Q=Te.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Te.get(R.texture).__webglTexture=B,Te.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:K,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let K=Te.get(R);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0};let cn=L.createFramebuffer();this.setRenderTarget=function(R,B=0,K=0){C=R,w=B,E=K;let Q=!0,V=null,ve=!1,Ie=!1;if(R){let Be=Te.get(R);if(Be.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1;else if(Be.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(Be.__hasExternalTextures)Ve.rebindTextures(R,Te.get(R.texture).__webglTexture,Te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(Be.__boundDepthTexture!==We){if(We!==null&&Te.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}let Ye=R.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ie=!0);let Ke=Te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?V=Ke[B][K]:V=Ke[B],ve=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?V=Te.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?V=Ke[K]:V=Ke,T.copy(R.viewport),I.copy(R.scissor),D=R.scissorTest}else T.copy(Z).multiplyScalar(G).floor(),I.copy(le).multiplyScalar(G).floor(),D=Y;if(K!==0&&(V=cn),Ae.bindFramebuffer(L.FRAMEBUFFER,V)&&Q&&Ae.drawBuffers(R,V),Ae.viewport(T),Ae.scissor(I),Ae.setScissorTest(D),ve){let Be=Te.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Be.__webglTexture,K)}else if(Ie){let Be=B;for(let Ye=0;Ye<R.textures.length;Ye++){let Ke=Te.get(R.textures[Ye]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ye,Ke.__webglTexture,K,Be)}}else if(R!==null&&K!==0){let Be=Te.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,K)}y=-1},this.readRenderTargetPixels=function(R,B,K,Q,V,ve,Ie,ze=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be){Ae.bindFramebuffer(L.FRAMEBUFFER,Be);try{let Ye=R.textures[ze],Ke=Ye.format,We=Ye.type;if(!Pe.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-Q&&K>=0&&K<=R.height-V&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(B,K,Q,V,Le.convert(Ke),Le.convert(We),ve))}finally{let Ye=C!==null?Te.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(L.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,B,K,Q,V,ve,Ie,ze=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be)if(B>=0&&B<=R.width-Q&&K>=0&&K<=R.height-V){Ae.bindFramebuffer(L.FRAMEBUFFER,Be);let Ye=R.textures[ze],Ke=Ye.format,We=Ye.type;if(!Pe.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,at),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(B,K,Q,V,Le.convert(Ke),Le.convert(We),0);let _t=C!==null?Te.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(L.FRAMEBUFFER,_t);let Lt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yu(L,Lt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,at),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.deleteBuffer(at),L.deleteSync(Lt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,K=0){let Q=Math.pow(2,-K),V=Math.floor(R.image.width*Q),ve=Math.floor(R.image.height*Q),Ie=B!==null?B.x:0,ze=B!==null?B.y:0;Ve.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,Ie,ze,V,ve),Ae.unbindTexture()};let Ln=L.createFramebuffer(),Oi=L.createFramebuffer();this.copyTextureToTexture=function(R,B,K=null,Q=null,V=0,ve=null){ve===null&&(V!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=V,V=0):ve=0);let Ie,ze,Be,Ye,Ke,We,at,_t,Lt,Mt=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(K!==null)Ie=K.max.x-K.min.x,ze=K.max.y-K.min.y,Be=K.isBox3?K.max.z-K.min.z:1,Ye=K.min.x,Ke=K.min.y,We=K.isBox3?K.min.z:0;else{let Mn=Math.pow(2,-V);Ie=Math.floor(Mt.width*Mn),ze=Math.floor(Mt.height*Mn),R.isDataArrayTexture?Be=Mt.depth:R.isData3DTexture?Be=Math.floor(Mt.depth*Mn):Be=1,Ye=0,Ke=0,We=0}Q!==null?(at=Q.x,_t=Q.y,Lt=Q.z):(at=0,_t=0,Lt=0);let vt=Le.convert(B.format),qe=Le.convert(B.type),Rt;B.isData3DTexture?(Ve.setTexture3D(B,0),Rt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ve.setTexture2DArray(B,0),Rt=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(B,0),Rt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let dt=L.getParameter(L.UNPACK_ROW_LENGTH),hn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),cs=L.getParameter(L.UNPACK_SKIP_PIXELS),un=L.getParameter(L.UNPACK_SKIP_ROWS),ar=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Mt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ye),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,We);let It=R.isDataArrayTexture||R.isData3DTexture,bn=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Mn=Te.get(R),qt=Te.get(B),Qt=Te.get(Mn.__renderTarget),il=Te.get(qt.__renderTarget);Ae.bindFramebuffer(L.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,il.__webglFramebuffer);for(let Bi=0;Bi<Be;Bi++)It&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(R).__webglTexture,V,We+Bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(B).__webglTexture,ve,Lt+Bi)),L.blitFramebuffer(Ye,Ke,Ie,ze,at,_t,Ie,ze,L.DEPTH_BUFFER_BIT,L.NEAREST);Ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||Te.has(R)){let Mn=Te.get(R),qt=Te.get(B);Ae.bindFramebuffer(L.READ_FRAMEBUFFER,Ln),Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,Oi);for(let Qt=0;Qt<Be;Qt++)It?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mn.__webglTexture,V,We+Qt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mn.__webglTexture,V),bn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,ve,Lt+Qt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,ve),V!==0?L.blitFramebuffer(Ye,Ke,Ie,ze,at,_t,Ie,ze,L.COLOR_BUFFER_BIT,L.NEAREST):bn?L.copyTexSubImage3D(Rt,ve,at,_t,Lt+Qt,Ye,Ke,Ie,ze):L.copyTexSubImage2D(Rt,ve,at,_t,Ye,Ke,Ie,ze);Ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Rt,ve,at,_t,Lt,Ie,ze,Be,vt,qe,Mt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,ve,at,_t,Lt,Ie,ze,Be,vt,Mt.data):L.texSubImage3D(Rt,ve,at,_t,Lt,Ie,ze,Be,vt,qe,Mt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ve,at,_t,Ie,ze,vt,qe,Mt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ve,at,_t,Mt.width,Mt.height,vt,Mt.data):L.texSubImage2D(L.TEXTURE_2D,ve,at,_t,Ie,ze,vt,qe,Mt);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,hn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,cs),L.pixelStorei(L.UNPACK_SKIP_ROWS,un),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ar),ve===0&&B.generateMipmaps&&L.generateMipmap(Rt),Ae.unbindTexture()},this.initRenderTarget=function(R){Te.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),Ae.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,Ae.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var{sin:Cn,cos:Rn,PI:Hn}=Math,fi=2*Hn,Gn=(i,e,t)=>new O(i,e,t),Vt=(i,e,t)=>Gn(Rn(i)*e,t,Cn(i)*e),Qs=(i,e)=>new Xe(i).multiplyScalar(e);function $r(i){let e=[],t=[],n=[],s=731,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function a(S,M,x,b=!1){let w=0;for(let E=0;E<=S;E++){let C=e.length/3,y=b&&E===S,g=b&&E===1,T=b&&(y||E===0);for(let I=0;I<(T?1:M);I++){let[D,N]=x(E/S,fi*I/M,E);e.push(D.x,D.y,D.z),t.push(N.r,N.g,N.b)}if(E)for(let I=0;I<M;I++){let D=(I+1)%M;g||n.push(w+I,y?C:C+I,w+D),y||n.push(g?w:w+D,C+I,C+D)}w=C}}function o(S,M,x,b,w,E=0,C=0,y=7,g=4,T=0){let I=Vt(E,1,0),D=Vt(E,Cn(C),Rn(C)),N=Vt(E+Hn/2,1,0);I.multiplyScalar(Rn(C)).setY(-Cn(C)),a(g,y,(k,X)=>{let ie=-Rn(Hn*k),G=Cn(Hn*k)*(1-T*ie),se=S.clone().addScaledVector(I,M*G*Rn(X)).addScaledVector(N,b*G*Cn(X)).addScaledVector(D,x*ie);return[se,Qs(w,.85+.28*(se.y-S.y)/Math.max(.001,Math.hypot(x*D.y,M*I.y)))]},!0)}function c(S,M,x=8,b=0){let w=S.map(([g,T,I])=>Gn(g,T,I)),E=w[1].clone().sub(w[0]).normalize(),C=Math.abs(E.z)<.93?Gn(0,0,1):Gn(1,0,0),y=Gn();a(S.length-1,x,(g,T,I)=>{if(T===0){let X=w[Math.min(S.length-1,I+1)].clone().sub(w[Math.max(0,I-1)]).normalize();y.crossVectors(C,X).normalize(),C.crossVectors(X,y).normalize()}let D=Cn(T*5+I*.22)+Rn(T*8-I*.19),N=S[I][3]*(1+b*D*.05);return[w[I].clone().addScaledVector(C,N*Rn(T)).addScaledVector(y,N*Cn(T)),Qs(M,(S[I][4]??1)*(1+D*b*.203))]})}function l(){let S={oak:[13595421,2588688,10083850],maple:[10111012,14034691,16757248],dreamtree:[6763639,5314951,9668863],goldtree:[15110169,14845443,16775298],sakura:[11553574,15020917,16763105],sapling:[13595421,4822272,14349838]},[M,x,b]=S[i]||S.sapling,w=i==="oak"?1.15:.855;c([[0,-.04,0,.47*w,.54],[0,.14,0,.35*w,.85],[-.03,.38,.01,.26*w,1.1],[-.06,.67,.04,.22*w],[-.01,.93,.03,.215*w],[.105,1.19,0,.209*w,.85],[.19,1.46,-.02,.157*w,.76],[.13,1.87,-.08,.105,.63],[.065,2.6,-.11,.05,.62]],M,22,1);for(let g=0;g<7;g++){let T=fi*g/7+.24,I=.61+r()*.2,D=(N,k,X,ie,G=0)=>[Rn(T+G)*N,k,Cn(T+G)*N,X,ie];c([D(I,-.05,.04,.5,.13),D(I*.73,.046,.097,.9),D(.305,.152,.14,1),D(.19,.306,.134,.94),D(.12,.538,.089,.65,.19)],M,9,.9)}for(let g=0;g<6;g++){let T=Hn+g*fi/6+.01,I=(N,k,X,ie=0)=>[.025+Rn(T+ie)*N,k,Cn(T+ie)*N,X],D=g%2*.17;c([I(.01,1.02+D,.128),I(.33,1.32+D,.112),I(.6,1.39+D,.094,.09),I(.84,1.52+D,.09),I(1.1,1.85+D,.069,-.13),I(1.15,2.29,.041,-.2)],Qs(M,.83),9,.65),c([I(.59,1.39+D,.091,.09),I(.69,1.61+D,.059,.22),I(.74,2.12+D,.031,.33)],Qs(M,.72),6)}let E=new Xe(x),C=new Xe(b);o(Gn(0,2.68,0),1.26,.81,1.31,E,0,0,12,7);let y=(g,T,I,D,N)=>{let k=Vt(g,T,I),X=E.clone().lerp(C,Math.max(0,(I-2.4)/1.7));o(k,D,D*.87,D,X.clone().multiplyScalar(.77),0,0,8,5);for(let ie=0;ie<N;ie++){let G=g+ie*2.39996,se=(ie+.5)/N*1.65-.66,fe=Vt(G,Math.sqrt(1-se*se),se);if(fe.dot(k.clone().setY(I-2.75))<-.35)continue;let Z=k.clone().addScaledVector(fe,D*.83),le=E.clone().lerp(C,lc.clamp((Z.y-2.44)*.61+r()*.155,0,1)),Y=D*(.37+r()*.14);o(Z,Y*.84,Y*1.14,Y,le,G,Math.acos(se)+.32,6,4,.28)}};for(let g=0;g<10;g++)y(fi*g/10,1.053+r()*.067,2.52+r()*.133,.48+r()*.085,13);for(let g=0;g<7;g++)y(.32+fi*g/7,.79,2.82+r()*.24,.51+r()*.09,15);for(let g=0;g<4;g++)y(.17+fi*g/4,.392,3.345+r()*.12,.47,14);y(.25,.08,3.65,.32,13)}function h(){c([[0,-.03,0,.22],[0,.35,0,.14],[0,3.33,0,.034]],11560744,11,.86);for(let S=0;S<5;S++){let M=11-S,x=.54+S*.54,b=1.12-S*.193,w=new Xe(746536).lerp(new Xe(10803225),S*.19);o(Gn(0,x+.4,0),b*.81,.69,b*.81,w,0,0,11,6,.57);for(let E=0;E<M;E++){let C=fi*E/M+S;o(Vt(C,b*.57,x+.35+r()*.1),b*.28,Math.hypot(b*.53,.56),b*.255,Qs(w,.86+r()*.26),C,-Math.atan(b),6,5,.1)}}}function u(){let M=x=>.31*(x/2.42)**2;for(let x=0;x<13;x++){let b=2.42*x/13,w=.21-x*.0062;c([[M(b),b,0,w,.67],[M(b+.126),b+.126,0,w+.033],[M(b+.206),b+.206,0,w*.85]],x%2?13534519:11758377,9,.6)}for(let x=0;x<12;x++){let b=x*2.4+.19,w=x<7?1.45:1.06,E=x<7?.43:1.04,C=new Xe(x<7?4232724:9554198).multiplyScalar(.8+r()*.38);a(18,6,(y,g,T)=>{let I=2.42+E*(1-(1-1.8*y)**2)-(x<7?.796:.423)*y*y,D=.355*(.081+Cn(Hn*y)**.65)*(T%2?1:.78),N=Vt(b,y*w+D*Math.abs(Rn(g))*.22,I);return N.x+=M(2.42),N.add(Vt(b+Hn/2,D*Rn(g),D*(Cn(g)*.176-Math.abs(Rn(g))*.4))),[N,Qs(C,.7+.33*y+.21*Cn(g)+.23*(T%2))]})}for(let x=0;x<4;x++){let b=Vt(Hn*x/2+.5,.207,2.322-r()*.14);b.x+=M(2.42),o(b,.127,.164,.126,10507542,x*Hn/2,.3)}for(let x=0;x<7;x++)o(Vt(x*.89,.21,.13),.084,.275,.1,9153043,x*.89,.96,5,3,.46)}function f(S){for(let M=0;M<15;M++){let x=M*2.4;o(Vt(x,.23,.13),.085,.244,.075,M%2?10145311:5543442,x,.95+r()*.44,5,3,.32)}for(let M=0;M<S;M++){let x=M*2.4,b=Vt(x,M===0?0:.31,M===0?.495:.235+r()*.163);c([[b.x*.69,.023,b.z*.69,.012],[b.x,b.y,b.z,.012]],5281815,4);let w=new Bn().setFromAxisAngle(Vt(x+Hn/2,1,0),M===0?-.19:-.63);for(let E=0;E<8;E++){let C=fi*E/8,y=Vt(C,.115,.015).applyQuaternion(w);o(b.clone().add(y),.022,.084,.046,16776954,Math.atan2(y.z,y.x),Math.acos(y.y/y.length()),5,3)}o(b,.078,.076,.078,16757258)}}function m(){f(4);for(let[S,M,x,b,w]of[[.055,1.08,-.26,.67,1.08],[-.28,.823,.132,1.92,.7],[.265,.73,.19,2.75,.81]]){let E=Gn(S,M,x);o(E,.022*w,.116*w,.021*w,1134977,b,.91,5,3);for(let C of[1,-1]){let y=b+C*Hn/2;for(let g=0;g<2;g++){let T=E.clone().add(Vt(y,.093*w,.081*w)).add(Vt(b,g?-.071*w:.074*w,g?-.055*w:.071*w)),I=(g?.116:.153)*w;o(T,.023,I,.091*w,820216,y,.78,6,4),o(T,.028,I*.86,.075*w,5500927,y,.78,6,4)}}}}function v(){for(let[S,M,x]of[[-.145,-.16,1],[.244,.17,.66],[-.26,.234,.433]]){let b=w=>Gn(S,w*x,M);o(b(.272),.159*x,.35*x,.159*x,16768692,0,0,8,6,.285),o(b(.543),.413*x,.074*x,.413*x,11534333,0,0,11),o(b(.647),.394*x,.213*x,.394*x,10112767,0,0,12,7,.41);for(let w=0;w<9;w++){let E=b(w?.724:.858);w&&E.add(Vt(fi*w/8,x*.289,0)),o(E,.057*x,.05*x,.057*x,16775387,0,0,6,4)}}}i==="palm"?u():i==="pine"?h():i==="daisy"?f(6):i==="butterfly"?m():i==="mushroom"?v():i==="rock"?(o(Gn(-.116,.18,-.064),.402,.425,.324,16769724,1.22,.36,8,5,.153),o(Gn(.29,.077,.161),.229,.181,.223,16773070,.6,.78,7,4)):l();let _=new wt;_.setAttribute("position",new nt(e,3)),_.setAttribute("color",new nt(t,3)),_.setIndex(n),_.computeVertexNormals();let p=new Et(_,new mn({vertexColors:!0}));p.castShadow=!0,p.receiveShadow=!0,i==="oak"&&p.scale.set(1.08,1.1,1.1),i==="sakura"&&p.scale.set(.945,.88,.957),i==="pine"&&(p.scale.y=.95),i==="dreamtree"&&(p.material.emissive.setHex(8148735),p.material.emissiveIntensity=.18,p.scale.set(1,.925,1)),i==="maple"&&p.scale.set(.91,.82,.91),i==="goldtree"&&(p.scale.set(1.06,.85,1.06),p.position.y=.29,p.material.emissive.setHex(16755482),p.material.emissiveIntensity=.24);let d=new At;return d.add(p),d}var{PI:yt,sin:xn,cos:rn}=Math,Ut=[-1,1],jt=16756244,Rc=12679207,_n=16773072,Di=16775922,rs=8602399,ju=300458;function Qu({round:i,bud:e,opening:t,blossoms:n,lampGlass:s}){let r=(b,w,E,C,y,g,T,I=16,D=1)=>b.stamp(i(I,D),w,E,C,y,g,T,g),a=(b,w,E,C,y=1)=>{r(b,Rc,w,E+.09*y,C,.036*y,.21*y,8),b.oval(jt,w,E+.18*y,C,.087*y,.136*y,.087*y),r(b,jt,w,E+.327*y,C,.04*y,.138*y,7,0)};function o(b,w,E,C,y,g,T,I){for(let N=0;N<4;N++){let k=1-.241*N;r(b,I[N%I.length],w,E+g*(N+.5)/4,C,y*k,g/4+.014,T,Math.max(0,k-.279)/k)}a(b,w,E+g-.05,C,.9)}function c(b){let{stamp:w,box:E,local:C,oval:y}=b;for(let T=0;T<7;T++){let I=T*.18+.108;E(T%2?11293728:11952427,0,I,0,1.94,.175,1.52);for(let D of Ut)for(let N of Ut)w(i(8),15575654,D*.91,I,N*.794,.085,.16,.085,yt/2)}w(i(3),10309413,0,1.69,0,1.13,1.52,.83,-yt/2);let g=15268095;for(let T of Ut){let I=-T*.722;E(rs,.592*T,1.971,0,1.716,.156,1.925,0,0,I),E(g,.577*T,2.062,0,1.695,.144,1.975,0,0,I);for(let D=0;D<8;D++){let N=(D-3.5)*.241;y(g,T*1.16,1.52,N,.174,.145+.05*rn(D),.197,0,0,I)}C(T*.971,0,0,T*yt/2,0,()=>t(b,.436,.596,.659))}C(0,0,.767,0,0,()=>{t(b,.163,.54,.97,!0);for(let T of Ut)C(T*.611,0,0,0,0,()=>t(b,.532,.306,.552));t(b,1.442,.476,.596),E(14667431,0,.115,.207,1,.188,.375),E(g,0,.068,.366,1.23,.135,.285),E(rs,0,1.309,0,1.89,.088,.122)});for(let T=0;T<4;T++)E(T%2?14923669:_n,.615,2.04+.167*T,-.36,.304,.17,.32);E(g,.615,2.706,-.36,.421,.09,.421),E(6895899,.615,2.754,-.36,.257,.01,.257);for(let T=0;T<14;T++){let I=T*yt/7;rn(I)>.8||y(g,1.031*xn(I),.1,.852*rn(I),.432,.133+.05*xn(T),.308,0,I)}C(-.945,0,.818,.33,0,()=>l(b))}function l(b){let{stamp:w,box:E,oval:C,dot:y}=b;C(15268095,0,.209,0,.238,.23,.227),C(16777215,0,.519,0,.183,.177,.18),r(b,13514298,0,.392,0,.178,.056,12),E(14235447,.087,.327,.163,.068,.164,.052,-.37,0,.3),r(b,2377060,0,.675,0,.204,.045,12),r(b,2442857,0,.758,0,.131,.135,12),r(b,13847860,0,.719,0,.134,.042,12);for(let g of Ut)y(2634049,.063*g,.539,.151,.02),E(6767145,g*.234,.298,0,.027,.27,.027,0,0,-g*.758);for(let g=0;g<2;g++)y(3420732,0,.186+g*.094,.214,.021);w(i(6,0),16742912,0,.49,.205,.04,.152,.04,yt/2)}function h(b){let{stamp:w,box:E,dot:C}=b,y=15087122,g=6431006;for(let T of Ut){let I=T*.878;r(b,8749963,I,.069,0,.237,.136,8,.88),r(b,2567748,I,.257,0,.172,.249,10),w(i(12,.96),y,I*.95,1.143,0,.112,1.709,.117,0,0,.048*T);for(let N of[.382,1.89])r(b,jt,I*(N<1?1:.91),N,0,.128,.055,12);E(y,I*.9,1.897,0,.334,.129,.273);let D=T*1.119;E(y,D,2.059,0,.677,.156,.325,0,0,T*.217),E(3090488,D,2.188,0,.732,.143,.385,0,0,T*.217),E(g,T*1.096,1.441,0,.024,.253,.035),s(b,T*1.096,1.204,0,.706),E(jt,T*1.461,2.257,0,.056,.139,.381,0,0,T*.217)}E(2567748,0,2.11,0,1.612,.139,.384),E(y,0,1.988,0,1.62,.156,.324),E(y,0,1.579,0,2.468,.119,.136),E(jt,0,1.781,0,.277,.405,.195),E(g,0,1.781,0,.231,.365,.209);for(let T of Ut)C(jt,0,1.781,T*.119,.055)}function u(b){let{box:w,oval:E,local:C}=b,y=16767891;w(y,0,.674,0,1.804,1.348,1.597),w(_n,0,1.335,0,1.904,.148,1.72),w(Rc,0,1.256,0,1.935,.047,1.739);function g(T,I,D,N){r(b,_n,T,I,D,.739*N,.205*N,24),r(b,jt,T,I+.131*N,D,.774*N,.085*N,24),E(ju,T,I+.179*N,D,.726*N,.787*N,.726*N);for(let k=0;k<12;k++){let X=k*yt/6;for(let ie=0;ie<3;ie++){let G=(ie+.5)*yt/6;C(T,I+.18*N,D,X,0,()=>w(4045498,0,xn(G)*.777*N,rn(G)*.726*N,.024*N,.432*N,.029*N,-G))}}a(b,T,I+.939*N,D,Math.sqrt(N))}g(0,1.495,0,1);for(let T of Ut){let I=T*.94,D=-.638;r(b,_n,I,1.092,D,.225,2.184,12,.768),r(b,Rc,I,1.945,D,.259,.077),r(b,_n,I,2.083,D,.232,.182),g(I,2.16,D,.32),C(T*.902,0,0,T*yt/2,0,()=>t(b,.34,.43,.714)),r(b,_n,T*.746,.611,.813,.11,1.221,10),r(b,jt,T*.746,1.15,.813,.144,.069,10),C(T*.944,0,.589,T*yt/2,0,()=>{w(y,0,.306,0,.484,.612,.389),g(0,.669,0,.35)})}for(let T of[0,yt])C(0,0,0,T,0,()=>{C(0,0,.801,0,0,()=>t(b,.156,.677,1.052,T===0)),w(_n,0,.089,1.012,.981,.165,.345),w(y,0,.046,1.207,1.035,.081,.134)})}function f(b){let{box:w,local:E}=b,C=[ju,955038,43959,1610929];function y(g,T,I,D){r(b,_n,g,I/2,T,D,I,18,.946),r(b,15119207,g,I-.128,T,1.11*D,.12,18),r(b,Di,g,I-.036,T,1.19*D,.124,18);for(let N=0;N<4;N++){let k=N*yt/2;E(g,0,T,k,0,()=>E(0,0,.938*D,0,0,()=>t(b,I-.851,D*.5,.451)))}o(b,g,I,T,D*1.363,D*1.926,16,C)}for(let g of Ut)y(.729*g,-.438,2.684,.557),y(1.139*g,.608,1.693,.408);w(_n,0,.877,0,1.973,1.754,1.785),w(14920787,0,1.73,0,2.033,.087,1.845),w(Di,0,1.809,0,2.091,.115,1.902),y(0,.333,2.161,.505);for(let g of[0,yt])E(0,0,0,g,0,()=>{E(0,0,.902,0,0,()=>t(b,.206,.696,1.257,g===0)),w(_n,0,.135,1.103,1.154,.152,.288),w(Di,0,.056,1.261,1.219,.112,.212);for(let T of Ut){r(b,Di,T*.581,.891,.957,.085,1.755,10);for(let I=0;I<3;I++)b.oval(I===1?5409300:8040230,T*(.57+I*.165),.23,1.085,.213,.19,.201),n(b,T*(.54+I*.171),.357,1.176,.078,16472982)}})}function m(b){let{box:w,stamp:E,dot:C,local:y}=b;w(_n,0,1.393,0,1.242,2.79,1.242);for(let g of[.166,1.348,2.654])w(14328163,0,g,0,1.347,.206,1.347),w(16772265,0,g+.087,0,1.408,.061,1.408);for(let g=0;g<4;g++)y(0,0,0,g*yt/2,0,()=>{y(0,0,.621,0,0,()=>t(b,.188,.466,.947,g===0));for(let T of Ut)w(16768418,T*.527,1.386,.621,.098,2.426,.096);E(i(28),rs,0,2.037,.629,.501,.09,.501,yt/2),E(i(28),jt,0,2.037,.672,.475,.076,.475,yt/2),E(i(28),16775388,0,2.037,.702,.432,.068,.432,yt/2);for(let T=0;T<12;T++){let I=T*yt/6;w(rs,.36*xn(I),2.037+.36*rn(I),.737,.028,T%3?.058:.103,.017,0,0,-I)}w(4531744,-.097,2.122,.756,.05,.286,.038,0,0,.83),w(4531744,.12,2.144,.756,.045,.353,.036,0,0,-.846),C(11159300,0,2.037,.781,.058)});y(0,0,0,yt/4,0,()=>o(b,0,2.777,0,1.151,1.083,4,[12141850,15626546,13127715])),w(jt,.194,4.174,0,.371,.172,.053,0,0,-.163)}function v(b){let{box:w,stamp:E}=b;w(9459253,0,.034,0,1.252,.072,1.056);for(let C=0;C<7;C++)for(let y=0;y<6;y++){let g=C*6+y,T=.572+.079*rn(g*1.25),I=(C-3)*.166+.031*xn(g*1.56),D=(y-2.5)*.173,N=.232*rn(C+y*2.416);E(i(5,.36),y%2?15048994:15250714,I,T*.51,D,.092,T,.088,0,0,N*.24),E(e,y%2?16758060:16764476,I,T,D,.076,.196,.072,0,0,N),E(i(4,0),16772458,I-xn(N)*.202,T+.18,D,.036,.148,.027,0,0,N)}for(let C of[0,yt])b.local(0,0,0,C,0,()=>{for(let y of Ut)w(rs,y*.574,.191,.55,.074,.383,.073);for(let y of[.117,.281])w(13072690,0,y,.592,1.284,.061,.041)})}function _(b){let{box:w,oval:E,local:C,stamp:y}=b;for(let g=0;g<=12;g++){let T=(g-6)*.188,I=.233*xn(2.61*T),D=.49-.075*rn(g*1.56);if(E(g%2?2808031:4381918,I,.028,T,D,.065,.438),E(g%2?1423315:2015188,I,.064,T,D*.773,.042,.346),g<4||g>8){for(let N of Ut){let k=I+N*D;y(e,g%2?14927518:16771511,k,.074,T,.132,.103,.173),g%3!==2&&E(6593566,k+N*.138,.109,T,.132,.133,.128)}g%2===0&&E(12320767,I+.096,.111,T,.046,.008,.107,0,.5)}}for(let g of Ut){let T=g*.11,I=1.18*g;r(b,7844394,T,.106,I,.143,.031,12),n(b,T,.166,I,.059,16739743)}for(let g=0;g<13;g++){let T=(g-6)*.159,I=Math.atan(-T*.551),D=.411-T*T*.281,N=.16/rn(I);C(T,D,0,0,I,()=>{w(g%2?13728296:15245890,0,0,0,N*.97,.09,.824);for(let k of Ut)w(rs,0,-.049,k*.35,N,.123,.089),g%2===0&&w(rs,0,.177,k*.386,.047,.372,.05)});for(let k of Ut)w(16102232,T,D+.324,k*.388,N*1.02,.076,.084,0,0,I)}for(let g of Ut)for(let T of Ut)w(_n,g*.986,.21,T*.393,.153,.42,.151),w(jt,g*.986,.422,T*.393,.186,.054,.183),s(b,g*.986,.612,T*.393,.424)}function p(b){let{box:w,local:E,dot:C}=b;r(b,_n,0,.061,0,1.455,.122,32),r(b,16760885,0,.136,0,1.351,.034,32),r(b,Di,0,.22,0,1.254,.149,32),r(b,16039249,0,.303,0,1.065,.044,32),r(b,11782739,0,.33,0,.967,.025,32);for(let y=0;y<8;y++){let g=(y-3.5)*yt/7+yt;E(1.265*xn(g),0,1.265*rn(g),g,0,()=>{r(b,Di,0,.726,0,.084,1.217,12);for(let T of[.202,1.264])r(b,jt,0,T,0,.129,.123,12);w(Di,0,1.368,0,.297,.131,.307),C(jt,0,1.504,0,.094)}),y<7&&E(1.231*xn(g+yt/14),1.269,1.231*rn(g+yt/14),g+yt/14,0,()=>{for(let T=0;T<5;T++){let I=(T-2)*.57;w(Di,.272*xn(I),.255*rn(I),0,.164,.116,.188,0,0,-I),w(jt,.333*xn(I),.326*rn(I),0,.203,.04,.192,0,0,-I)}})}}function d(b,w){r(b,4935520,0,.085,0,.723,.171,18,.928),r(b,w,0,.184,0,.675,.054,18),r(b,5199203,0,.273,0,.616,.146,18,.91),r(b,w,0,.347,0,.596,.052,18),b.box(w,0,.238,.646,.34,.202,.041)}function S(b){d(b,jt),r(b,13664517,0,.806,0,.149,.908,11,.609);for(let w=0;w<8;w++){let E=w*yt/4;b.local(0,.769,0,E,0,()=>{b.stamp(i(6,.486),15046149,.192,.231,0,.084,.643,.084,0,0,-.758),b.oval(w%2?16764474:16758544,.353,.568+xn(E*5)*.075,0,.38,.309,.362)})}b.oval(16768844,0,1.636,0,.5,.371,.484),a(b,0,1.948,0,.58)}function M(b){d(b,12439278);for(let E=0;E<3;E++){let C=.721-.184*E,y=.54+.42*E;if(r(b,8164803,0,y-.191,0,.122,.389,14),r(b,12439278,0,y-.037,0,C*.75,.167,20,1.299),r(b,15726847,0,y+.077,0,C,.069,20),r(b,6018815,0,y+.119,0,C*.925,.046,20),E>0)for(let g=0;g<10;g++){let T=g*yt/5;b.local(0,y,0,T,0,()=>{b.oval(12710911,C-.022,.09,0,.081,.071,.04),b.oval(g%2?8776703:6540779,C+.071,-.088,0,.061,.237,.039,0,0,.266)})}}b.dot(14678783,0,1.621,0,.169)}function x(b){let{oval:C,dot:y}=b;d(b,13663291),C(13663291,0,.819,-.073,.342,.523,.356);for(let g of Ut)C(13663291,g*.295,.604,-.128,.209,.283,.308),C(13663291,g*.202,.666,.215,.136,.287,.123),C(14787430,g*.201,.454,.297,.151,.083,.158);C(9719846,0,1.308,0,.521,.516,.393);for(let g=0;g<11;g++){let T=g*yt*2/11;C(g%2?9719846:12479785,.403*rn(T),1.321+.403*xn(T),.105,.195,.197,.206)}C(13663291,0,1.355,.321,.378,.348,.292);for(let g of Ut)y(13663291,.297*g,1.617,.286,.104),y(5650212,.165*g,1.413,.577,.042),C(15706722,.1*g,1.264,.556,.135,.104,.103);C(9719846,0,1.319,.641,.089,.048,.061)}return{lodge:c,snowman:l,gate:h,palace:u,castle:f,clock:m,wheat:v,brook:_,goldtree:p,trophy1:S,trophy2:M,trophy3:x}}var Ct=Math.PI,an=[-1,1],In=10310435,Xn=13928251,Wn=6829592,Jo=16772555,Zo=[13323811,14508071,15038005,12402974,14179370],tx=new Ti,ed=new ks(1,8,6),tr=new ks(1,5,4),Ic=new Map;function gt(i,e=1){let t=i+":"+e;return Ic.has(t)||Ic.set(t,new Nr(e,1,1,i)),Ic.get(t)}function nx(){let i=new Map,e=new O,t=new O,n=new Xe,s=new ht,r=new Qe,a=new ht,o="solid";function c(_,p,d,S,M,x){let b=a;a=new ht().makeRotationFromEuler(new $t(0,S,M)),a.setPosition(_,p,d).premultiply(b),x(),a=b}function l(_,p){let d=o;o=_,p(),o=d}function h(_,p,d,S,M,x,b,w,E=0,C=0,y=0){i.has(o)||i.set(o,{positions:[],normals:[],colors:[],faces:[]});let g=i.get(o),T=g.positions.length/3;s.makeRotationFromEuler(new $t(E,C,y)),s.scale(e.set(x,b,w)).setPosition(d,S,M).premultiply(a),r.getNormalMatrix(s),n.setHex(p);let I=_.attributes;for(let D=0;D<I.position.count;D++){e.fromBufferAttribute(I.position,D).applyMatrix4(s),t.fromBufferAttribute(I.normal,D).applyNormalMatrix(r),g.positions.push(e.x,e.y,e.z),g.normals.push(t.x,t.y,t.z);let N=o==="solid"?.78+Math.min(.22,Math.max(0,e.y*.85)):1;g.colors.push(n.r*N,n.g*N,n.b*N)}for(let D of _.index.array)g.faces.push(T+D)}function u(){let _=new At;for(let[p,d]of i){let S=new wt;S.setAttribute("position",new nt(d.positions,3)),S.setAttribute("normal",new nt(d.normals,3)),S.setAttribute("color",new nt(d.colors,3)),S.setIndex(d.faces);let M=new mn({vertexColors:!0});M.name=p,p==="glow"&&(M.emissive.setHex(16758340),M.emissiveIntensity=.15);let x=new Et(S,M);x.name=p,p==="rotor"&&x.position.set(0,2.05,.82),x.castShadow=x.receiveShadow=p!=="glow",_.add(x)}return _}return{stamp:h,box:(..._)=>h(tx,..._),oval:(..._)=>h(ed,..._),dot:(_,p,d,S,M)=>h(tr,_,p,d,S,M,M,M),local:c,part:l,finish:u}}function $o({stamp:i,dot:e},t,n,s,r,a){for(let o=0;o<5;o++){let c=o*2*Ct/5;i(tr,a,t+r*Math.cos(c),n+r*Math.sin(c)*.8,s-r*Math.sin(c)*.6,r*.86,r*.82,r*.7)}e(16761884,t,n+.25*r,s+.5*r,r*.8)}function ix(i){i.box(In,0,.46,.12,.78,.19,.21),i.box(Xn,0,.54,.12,.84,.05,.24);for(let e=0;e<9;e++){let t=(e-4)*.092;i.stamp(tr,e%2?8039212:4756258,t,.59,.17,.125,.113,.135),e%2===0&&$o(i,t,.64+.03*Math.cos(e),.267,.045,e%4?16748441:16775384)}}function er({box:i,stamp:e,dot:t,part:n},s,r,a,o=!1){let c=r/2,l=s+a-c;function h(u,f,m){i(m,0,(l+s)/2,f,2*u,l-s,.095),e(gt(16),m,0,l,f+.002,u,.096,u,Ct/2)}if(h(c+.075,0,o?14925192:Xn),h(c,.032,Wn),o){h(c*.887,.052,10835750);for(let u=-2;u<=2;u++){let f=u*.298*c,m=l-s+Math.sqrt(c*c*.78-f*f);i(Wn,f,s+m/2,.1,c*.035,m,.008)}for(let u of an)t(7881505,u*.57*c,l-c*.62,.106,.073),t(16758575,u*.57*c,l-c*.62,.15,.06)}else n("glow",()=>h(c*.84,.048,16764772)),i(In,0,s+a/2,.105,.045,a,.041),i(In,0,l-.04,.106,r,.045,.042),i(Xn,0,s,.074,r+.18,.065,.16)}function td(i,e,t,n,s,r,a){let o=Math.atan2(n,t),c=Math.hypot(t,n),l=s/a,h=c/r;for(let u of an){i.box(9649180,u*t/2,e-n/2,0,c,.11,s,0,0,-u*o);for(let f=0;f<r;f++){let m=(f+.5)/r;for(let v=0;v<a;v++){let _=Zo[(v*7+f*3+f*v)%Zo.length];i.stamp(gt(8,.86),_,u*t*m,e-m*n+.066,l*(v+.5)-s/2,l*.39,h*1.075,l*.54,0,0,u*(Ct/2-o))}}}for(let u=0;u<a;u++)i.stamp(gt(8,.92),Zo[(u+1)%3],0,e+.09,(u+.5)*l-s/2,l*.48,l*1.012,l*.48,Ct/2)}function sx(i){let{box:e,stamp:t,dot:n,local:s}=i;e(16773073,0,.732,0,2.04,1.465,1.56),t(gt(3),16773073,0,1.7,0,1.185,1.559,.536,-Ct/2),e(14599066,0,.095,0,2.13,.19,1.62);for(let r of an)for(let a of an)for(let o=0;o<6;o++)e(o%2?16046761:15189647,r*.939,.29+o*.2,a*.713,o%2?.25:.218,.186,o%2?.191:.224);s(0,0,.78,0,0,()=>{er(i,.22,.74,1.11,!0),e(14995380,0,.15,.145,1.02,.15,.29),e(16771789,0,.05,.245,1.13,.105,.38),t(gt(12),Xn,0,1.655,.026,.197,.091,.197,Ct/2),i.part("glow",()=>t(gt(12),16764518,0,1.655,.08,.137,.034,.137,Ct/2)),e(In,0,1.655,.101,.036,.28,.025),e(In,0,1.655,.102,.28,.036,.025),e(Wn,.731,1.236,.16,.032,.035,.304),Pc(i,.731,1,.28,.726);for(let r of an){e(5272358,r*.69,.77,.057,.033,1.13,.035,0,0,r*.222);for(let a=0;a<9;a++){let o=r*(.83-a*.034+Math.cos(a)*.056);t(tr,a%2?7252516:4621602,o,.2+a*.151,.072,.079,.125,.066,0,0,Math.sin(a)*.85)}n(4161308,r*.88,.13,.135,.23),n(7776558,r*.726,.1,.15,.163),$o(i,r*.81,.275,.256,.07,16745126)}});for(let r of an)s(r*1.02,0,0,r*Ct/2,0,()=>{er(i,.56,.62,.705);for(let a of an){e(Xn,.475*a,.847,.042,.17,.534,.068);for(let o=0;o<3;o++)e(In,.475*a,.664+o*.18,.078,.155,.03,.024)}ix(i)});s(0,0,-.78,Ct,0,()=>er(i,.55,.68,.72)),td(i,2.153,1.21,.826,1.915,4,7);for(let r=0;r<4;r++)e(r%2?Jo:15717541,-.61,1.859+r*.158,-.32,.29,.153,.302);e(14589538,-.61,2.446,-.32,.378,.134,.382),e(5649186,-.61,2.516,-.32,.206,.014,.221)}function rx(i){let{box:e,stamp:t,local:n}=i;t(gt(20,.656),Jo,0,.985,0,.75,1.97,.75),t(gt(20),13739894,0,.092,0,.768,.184,.768),n(0,0,.69,0,0,()=>er(i,.01,.464,.75,!0));for(let s=0;s<4;s++)n(0,0,0,s*Ct/2,0,()=>{n(0,0,.52,0,0,()=>er(i,1.084,.325,.47))});t(gt(20),Wn,0,1.88,0,.677,.15,.677);for(let s=0;s<4;s++){let r=.795-s*.184;t(gt(20,1-.19/r),Zo[s],0,2.006+s*.169,0,r,.182,r)}i.dot(14849331,0,2.644,0,.103),t(gt(10),Wn,0,2.05,.673,.099,.46,.099,Ct/2),i.part("rotor",()=>{for(let s=0;s<4;s++)n(0,0,0,0,s*Ct/2+Ct*.25,()=>{e(In,0,.67,0,.067,1.31,.079);for(let r of an)e(In,r*.14,.795,0,.037,1.061,.056,0,0,-r*.092);for(let r=0;r<5;r++)e(Xn,0,.279+r*.257,0,.215+r*.048,.046,.06)});t(gt(12),Wn,0,0,.068,.164,.132,.164,Ct/2),t(gt(12),16757569,0,0,.148,.086,.047,.086,Ct/2)});for(let s=0;s<44;s++){let r=s%22*.212-.57,a=s<22?.826:.995,o=Math.cos(r)*a,c=-Math.sin(r)*a,l=.346+.084*Math.cos(s*1.33);t(gt(4,.35),s%3===0?13798434:15117867,o,l/2,c,.073,l,.066),t(tr,s%3?16765764:16760118,o,l,c,.053,.142,.054,0,0,Math.cos(s)*.53)}}function ax({box:i,stamp:e}){for(let t of[.18,.496])i(15056782,0,t,-.045,1.45,.116,.096);for(let t=-2;t<=2;t++){let n=.315*t;i(Jo,n,.303,.039,.168,.606,.124),e(gt(3),Jo,n,.65,.039,.097,.124,.089,-Ct/2);for(let s of[.18,.496])e(gt(6),11898467,n,s,.103,.018,.012,.018,Ct/2)}}function ox({box:i,stamp:e}){for(let t=0;t<3;t++)i(t%2?Xn:15310412,0,.441,(t-1)*.193,1.602,.069,.174),i(t%2?Xn:15310412,0,.625+t*.172,-.26-t*.024,1.596,.139,.068,-.142);for(let t of an){let n=t*.613;i(Wn,n,.376,0,.154,.092,.592);for(let s of an)i(In,n,.183,s*.207,.124,.384,.134,-s*.117);i(Wn,n,.711,-.343,.125,.649,.087,-.142);for(let s=0;s<3;s++)e(gt(7),9391136,n,.625+s*.172,-.227-s*.024,.024,.02,.024,Ct/2)}}function lx({stamp:i}){i(gt(8),14332555,0,.025,0,.396,.05,.365,0,.36),i(gt(8,.923),16770750,0,.065,0,.397,.036,.365,0,.36)}function cx(i){let{stamp:e,oval:t}=i;e(gt(32),3196371,0,.044,0,1.009,.078,.934),e(gt(28),1881034,-.026,.081,-.019,.772,.012,.697);for(let n=0;n<21;n++){let s=n*2*Ct/21,r=1+.023*Math.cos(5*s),a=[14269337,15588278,13285282,14207405][n%4];e(ed,a,r*Math.sin(s),.059,r*.927*Math.cos(s),.182,.129+Math.sin(n*2.84)*.037,.151,0,s)}for(let[n,s]of[[.38,-.31],[.53,.029],[-.351,.385]])e(gt(12,.97),8436774,n,.108,s,.195,.033,.154),$o(i,n,.16,s,.084,16747205);for(let n=0;n<3;n++)t(12844537,-.453+.143*n,.091,-.405+.092*n,.139,.006,.018);for(let n=0;n<8;n++){let s=n*.148-.363;e(gt(4,0),n%2?6919715:10205993,Math.sin(s),.233,-.925*Math.cos(s),.089,.412+Math.sin(n)*.169,.063,-.193,0,Math.cos(n)*.48)}}function hx({oval:i,dot:e}){i(16775139,0,.213,-.059,.219,.235,.275),i(16776169,0,.438,.12,.197,.18,.181),i(16775139,0,.215,-.33,.093,.096,.091);for(let n of an)i(16775139,n*.151,.147,-.11,.118,.14,.166),i(16775139,n*.082,.053,.195,.062,.067,.104),i(16776694,n*.102,.665,.073,.071,.201,.049,-.21,0,-n*.246),i(16557732,n*.102,.676,.105,.041,.147,.024,-.21,0,-n*.246),i(2498074,n*.097,.468,.27,.035,.042,.034),e(16777215,n*.097-.009,.483,.299,.012),i(16775139,n*.045,.39,.283,.054,.043,.042);e(15957621,0,.422,.317,.028)}function Pc({box:i,stamp:e,part:t,dot:n},s,r,a,o){t("glow",()=>i(16767857,s,r,a,.249*o,.312*o,.249*o));for(let c of an)for(let l of an)i(5057318,s+c*o*.12,r,a+l*o*.12,.031*o,.32*o,.031*o);i(5318434,s,r-.176*o,a,.321*o,.067*o,.321*o),e(gt(4,.134),5582890,s,r+.224*o,a,.263*o,.154*o,.263*o,0,Ct/4),n(14258471,s,r-.222*o,a,.043*o)}function ux(i){let{box:e,dot:t}=i;e(In,-.186,.794,0,.112,1.588,.112),e(Wn,-.186,.126,0,.168,.252,.168),e(Xn,.005,1.515,0,.574,.081,.114,0,0,.183),e(Wn,.219,1.475,0,.045,.198,.045),t(16758093,-.186,1.482,.066,.036),Pc(i,.219,1.142,0,1)}function dx(i){let{stamp:e,box:t,local:n}=i;for(let s=0;s<3;s++)for(let r=0;r<12;r++){let a=(r+s/2)*Ct/6;n(Math.sin(a)*.464,.105+.199*s,Math.cos(a)*.464,a,0,()=>{t(s===2?16769455:r%2?14070936:15190694,0,0,0,.256,.192,s===2?.239:.191)})}e(gt(16),1745079,0,.231,0,.43,.036,.43);for(let s of an)t(In,s*.492,.887,0,.121,.82,.146);e(gt(8),Wn,0,.997,0,.061,1.328,.061,0,0,Ct/2),e(gt(12),14393960,0,.994,0,.097,.222,.097,0,0,Ct/2),t(Xn,0,.7,.086,.027,.565,.026),t(In,.673,.9,0,.063,.244,.062),e(gt(8),Xn,.756,.798,0,.038,.158,.038,0,0,Ct/2),td(i,1.51,.683,.353,1.033,2,5)}var fx={...Qu({round:gt,bud:tr,opening:er,blossoms:$o,lampGlass:Pc}),cottage:sx,mill:rx,fence:ax,path:lx,bench:ox,pond:cx,rabbit:hx,lantern:ux,well:dx};function nd(i){if(i==="maple"||i==="palm"||i==="dreamtree")return $r(i);let e=nx();fx[i](e);let t=e.finish();return i==="goldtree"&&t.add(...$r(i).children),i==="snowman"&&t.children[0].scale.setScalar(1.92),t}function Ko(i,e,t,n=!1){let s=[],r=[],a=[],o=new Xe;function c(u,f,m,v,_=1,p=1){return s.push(u,f,m),o.setHex(v),r.push(o.r*_,o.g*_,o.b*_),t.transparent&&r.push(p),s.length/3-1}function l(u,f,m,v){a.push(u,f,m,u,m,v)}function h(u,f=0,m=0){let v=new wt;v.setAttribute("position",new nt(s,3)),v.setAttribute("color",new nt(r,t.transparent?4:3)),v.setIndex(a),v.rotateY(u),v.translate(f,0,m),v.computeVertexNormals();let _=new Et(v,t);return _.name=e,_.castShadow=_.receiveShadow=n,i.add(_),_}return{vertex:c,face:l,end:h}}function px(i,e,t){let n=Ko(i,"bridge",new mn({vertexColors:!0}),!0),s=new mn({vertexColors:!0,emissive:16758340,emissiveIntensity:.15});s.name="glow";let r=Ko(i,"lamps",s);function a(E,C,y,g,T,I,D,N=0,k=1,X=n){let ie=Math.min(g*.14,T*.23,I*.14,.023),G=Math.cos(N),se=Math.sin(N);function fe(W,U,H,J){return X.vertex(E+W,C+G*U+se*H,y+G*H-se*U,D,J)}let Z=[[-1,-1],[-1,1],[1,1],[1,-1]];function le(W,U,H,J){return Z.map(([$,de])=>fe($*(g*U*.5-H),W,de*(I*U*.5-H),J))}let Y=le(-T*.5,1,0,.79),re=le(T*.5-ie,k,0,1),ue=le(T*.5,k,ie,1.08);for(let W=0;W<4;W++){let U=(W+1)%4;X.face(Y[W],Y[U],re[U],re[W]),X.face(re[W],re[U],ue[U],ue[W])}X.face(...ue),X.face(...Y.reverse())}function o(E,C){a(E,.02,C,.41,.22,.41,14528905);for(let y=0;y<3;y++)a(E,.22+y*.195,C,.347,.195,.347,[15846557,16769981,16772041][y]);a(E,.717,C,.42,.13,.42,16771778),a(E,.801,C,.34,.059,.34,16773071),a(E,.857,C,.215,.072,.215,7684644),a(E,.918,C,.118,.09,.118,5649188),a(E,.985,C,.273,.058,.273,9916699),a(E,1.132,C,.218,.25,.218,16770716,0,1,r);for(let y of[-1,1])for(let g of[-1,1])a(E+y*.11,1.132,C+g*.11,.025,.265,.025,7355418);a(E,1.28,C,.331,.044,.331,6501662),a(E,1.356,C,.337,.13,.337,9982754,0,.19),a(E,1.444,C,.066,.075,.066,15970630)}let c=Math.hypot(e.x,e.z),l=4.59*t,h=c-4.49*e.scale,u=h-l,f=Math.max(10,Math.min(45,Math.round(u/.32))),m=E=>.044+Math.min(3.2,.26*u)*E*(1-E);function v(E,C){let y=1/C,g=u*y,T=m(E+y*.5)-m(E-y*.5);return[l+E*u,m(E),Math.atan2(T,g),Math.hypot(T,g)]}let _=[15177540,16037996,15377236,16232547,16300393];for(let E=0;E<f;E++){let[C,y,g,T]=v((E+.5)/f,f);a(0,y,C,1.44,.106,T-.009,_[E%5],g),a(0,y-.083,C,1.22,.1,T+.026,10044181,g)}for(let E of[-1,1]){let C=E*.645;for(let y=0;y<8;y++){let[g,T,I,D]=v((y+.5)/8,8);a(C,T-.067,g,.179,.232,D+.035,11491611,I),a(C,T+.104,g,.098,.115,D+.026,13334053,I),a(C,T+.484,g,.156,.119,D+.024,16365143,I)}for(let y of[.24,.5,.76])a(C,m(y)+.283,l+y*u,.123,.394,.126,13071657);o(C,l+.075),o(C,h-.075)}let p=Math.atan2(e.x,e.z),d=n.end(p);r.end(p);let S=new O(0,1,0);i.userData.lamps=[];for(let E of[-.645,.645])for(let C of[l+.075,h-.075])i.userData.lamps.push(new O(E,1.132,C).applyAxisAngle(S,p));let M=d.geometry.getAttribute("position"),x=new O,b=[];for(let E=0;E<M.count;E++){x.fromBufferAttribute(M,E);let C=0;for(let g of i.userData.lamps)C+=Math.exp(-1.25*x.distanceToSquared(g));let y=Math.min(1,C*(x.y>.845?.045:.43));b.push(.25+y*.5,.5)}d.geometry.setAttribute("uv",new nt(b,2));let w=new Ai(new Uint8Array([0,0,0,255,255,255,255,255]),2,1);w.magFilter=w.minFilter=Zt,w.needsUpdate=!0,d.material.name="glow",d.material.emissive.copy(s.emissive),d.material.emissiveIntensity=s.emissiveIntensity,d.material.emissiveMap=w}function mx(i,e,t){let n=Ko(i,"stream bank",new mn({vertexColors:!0}),!0),s=Ko(i,"waterfall",new Or({vertexColors:!0,side:sn,transparent:!0,depthWrite:!1,shininess:35,specular:10284799,emissive:353146,emissiveIntensity:.64}));function r(l,h,u,f,m,v,_){let p;for(let d of[-1.56,-.49,.43,1.53]){let S=[];for(let M=0;M<8;M++){let x=M*Math.PI/4+h,b=Math.cos(d)*(1+.09*Math.cos(x*3+l));S.push(n.vertex(l+f*b*Math.sin(x),h+m*Math.sin(d),u+v*b*Math.cos(x),_,.89+.12*Math.sin(d)))}if(p)for(let M=0;M<8;M++){let x=(M+1)%8;n.face(p[M],p[x],S[x],S[M])}p=S}}for(let l of[-1,1])for(let h=0;h<5;h++){let u=l*(.64+.07*Math.sin(h*2)),f=1.71+h*.24,m=.156+.057*Math.cos(h*8+l);r(u,.052,f,.215,m,.212,h%2?15846302:16771527),h%2===0&&r(u*1.1,m+.032,f,.131,.065,.166,10999352)}let a,o=[[1.31,.042,.14,1416618,1],[1.59,.058,.51,1095868,1],[1.99,.071,.58,1627342,1],[2.58,.099,.55,3400166,1],[2.82,.134,.54,11927544,1],[2.93,.115,.53,7269119,1],[3.019,.055,.53,5494015,.99],[3.086,-.056,.515,1816045,.99],[3.132,-.212,.49,2144743,.99],[3.18,-.59,.46,3590389,.96],[3.219,-1.49,.444,5823225,.91],[3.252,-2.35,.448,9564927,.78],[3.3,-2.88,.481,14614527,.32],[3.342,-3.59,.505,15794175,0]];for(let[l,h,u,f,m]of o){let v=[];for(let _=0;_<=32;_++){let p=_/16-1,d=Math.sin(_*7.91),S=_%7===2||_===0||_===32||_===26,M=u*p+.012*Math.sin(4*h+_),x=l+(S?.021:0)+.024*d-.066*p*p,b=h+.011*d+(h<-2?.17*d:0);v.push(s.vertex(M,b,x,S?13828091:f,1+.23*d,m)),a&&_>0&&s.face(a[_-1],v[_-1],v[_],a[_])}a=v}for(let l=0;l<15;l++)r(.495*Math.cos(l*2.44),.124+.032*Math.sin(l*9.77),2.87+.105*Math.sin(l*4.94),.088,.043,.072,14286847);for(let l=0;l<23;l++){let h=l%13/13;r((l%2===0?-1:1)*(.487+.14*Math.sin(l*8.7)),-.35-h*2.79,3.18+.155*h,.021,.028+.044*h,.025,12320767)}let c=e.scale/.54;for(let l of[n.end(0),s.end(0)]){if(!t){l.position.set(e.x,0,e.z),l.rotation.y=.4,l.scale.set(c,Math.sqrt(c),c);continue}let h=-t.turn*Math.PI/4,u=Math.cos(h),f=Math.sin(h),m=t.x*f+t.z*u,v=t.x*u-t.z*f,_=l.geometry.attributes.position;for(let p=0;p<_.count;p++){let d=_.getX(p)*.94+.046,S=_.getY(p),M=_.getZ(p),x=Math.sqrt(Math.max(0,(5.32*e.scale)**2-(v+d)**2))-m,b=Math.min(1,(M-1.31)/1.51),w=1.24+b*(x-1.24)+Math.max(0,M-2.82);_.setXYZ(p,d,S<0?S*Math.sqrt(c):S+.048*(1-b),w)}l.geometry.computeVertexNormals(),l.position.set(e.x+t.x,0,e.z+t.z),l.rotation.y=h}}function id(i,e){let t=new At;return px(t,i,e),t}function Lc(i,e){let t=new At;mx(t,i,e);let n=t.getObjectByName("waterfall"),s=n.geometry.attributes.position,r=new O().fromBufferAttribute(s,s.count-17);return t.userData.tip=n.localToWorld(r),t}function gx(i,e){let{position:t,normal:n,color:s}=i.attributes;if(!i.index||!n||!s||s.itemSize!==3||i.index.count<3e3)return i;i.computeBoundingBox();let r=i.boundingBox.getSize(new O),a=e/Math.max(r.x,r.y,r.z);if(!Number.isFinite(a))return i;let o=i.boundingBox.min,c=new Map,l=[],h=[],u=[],f=[],m=new Uint32Array(t.count);for(let S=0;S<t.count;S++){let M=t.getX(S),x=t.getY(S),b=t.getZ(S),w=Math.round((M-o.x)*a)+64*Math.round((x-o.y)*a)+4096*Math.round((b-o.z)*a),E=c.get(w);E===void 0&&(E=l.length,c.set(w,E),l.push(0),h.push(0,0,0),u.push(0,0,0),f.push(0,0,0)),m[S]=E,l[E]++;for(let C=0;C<3;C++)h[E*3+C]+=t.array[S*3+C],u[E*3+C]+=s.array[S*3+C],f[E*3+C]+=n.array[S*3+C]}let v=[],_=new Set,p=i.index.array;for(let S=0;S<p.length;S+=3){let M=m[p[S]],x=m[p[S+1]],b=m[p[S+2]];if(M===x||x===b||M===b)continue;let w=Math.min(M,x,b),E=Math.max(M,x,b),C=(w*l.length+(M+x+b-w-E))*l.length+E;_.has(C)||(_.add(C),v.push(M,x,b))}if(v.length<30||v.length>p.length*.76)return i;for(let S=0;S<h.length;S++){let M=l[Math.floor(S/3)];h[S]/=M,u[S]/=M}let d=new wt;return d.setAttribute("position",new nt(h,3)),d.setAttribute("color",new nt(u,3)),d.setAttribute("normal",new nt(f,3)),d.normalizeNormals(),d.setIndex(v),d}function sd(i,e){let t=i.clone();return t.traverse(n=>{n.isMesh&&(n.geometry=gx(n.geometry,e))}),t}function rd(i){let e=new At;i.add(e);let t=new Map,n=new ht().makeScale(0,0,0);function s(){for(let o of e.children)o.dispose();e.clear(),t.clear()}function r(o){let c=t.get(o);if(c){o.visible&&o.updateMatrixWorld(!0);for(let{mesh:l,batch:h,index:u}of c)h.setMatrixAt(u,o.visible?l.matrixWorld:n),h.instanceMatrix.needsUpdate=!0}}function a(o,c){s();let l=new Map;for(let h of o.values()){h.updateMatrixWorld(!0);let u=c.some(f=>f.node===h);h.traverse(f=>{if(!f.isMesh||(f.visible=!0,u))return;let m=l.get(f.geometry);m||(m=[],l.set(f.geometry,m)),m.push({node:h,mesh:f})})}for(let h of l.values()){if(h.length<3)continue;let u=h[0].mesh,f=new $i(u.geometry,u.material,h.length);f.castShadow=u.castShadow,f.receiveShadow=u.receiveShadow;for(let m=0;m<h.length;m++){let{node:v,mesh:_}=h[m];f.setMatrixAt(m,_.matrixWorld),_.visible=!1,t.has(v)||t.set(v,[]),t.get(v).push({mesh:_,batch:f,index:m})}f.computeBoundingSphere(),e.add(f)}}return{clear:s,rebuild:a,sync:r}}var ad=[[11131685,15662946,5214733,16773070,16762427],[15377970,16768360,12471564,16768958,16744741],[15923967,16777215,8238030,13098991,6858195],[11198304,16773545,6522154,16770008,16738475],[16765042,16773543,8426518,16760703,16742481],[9952587,14942034,1480523,16771785,16742721],[7913104,11337678,1074270,11903948,16477183],[8017507,16751933,4467783,7626871,16739376],[8953568,11992575,5458822,11379163,7598847],[13493896,16777146,10327873,16772559,16762166]],nr=2*Math.PI,Dt=(i,e,t)=>new O(i,e,t),xx=Dt(0,1,0),vn=(i,e,t=0)=>Dt(Math.sin(i)*e,t,Math.cos(i)*e),jn=(i,e)=>i.clone().multiplyScalar(e),Pn=(i,e,t)=>i.clone().lerp(e,t),ir=i=>5.12+.18*Math.sin(3*i+.7)+.14*Math.sin(6*i-2)+.085*Math.sin(10*i+1)+.048*Math.sin(17*i);function _x(i,e){let n=new Uint8Array(1048576),s=Float32Array.from({length:1024},i),r=(o,c)=>s[(c&31)*32+(o&31)];for(let o=0;o<512;o++)for(let c=0;c<512;c++){let l=4*(c+o*512),h=c>>3,u=o>>3,f=c%8/8,m=o%8/8,v=(1-m)*((1-f)*r(h,u)+f*r(h+1,u))+m*((1-f)*r(h,u+1)+f*r(h+1,u+1)),_=c<64&&o<64?205+40*i():Math.min(255,Math.round(143+53*v+117*i()));n[l]=n[l+1]=n[l+2]=_,n[l+3]=255}for(let[o,c,l,h]of e){let u=(.5+o.x/11.4)*512,f=(.5+o.z/11.4)*512,m=c/11.4*512,v=l/11.4*512;for(let _=Math.max(0,Math.floor(f-v));_<Math.min(512,f+v);_++)for(let p=Math.max(0,Math.floor(u-m));p<Math.min(512,u+m);p++){let d=1-h*Math.max(0,1-((p-u)/m)**2-((_-f)/v)**2)**2,S=4*(p+_*512);n[S]*=d*.99,n[S+1]*=d,n[S+2]*=d}}let a=new Ai(n,512,512);return a.wrapS=a.wrapT=Cs,a.magFilter=Zt,a.minFilter=$n,a.generateMipmaps=!0,a.needsUpdate=!0,a}function od(i=0,e=!1,t){let n=e?54:144,s=4245,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,[a,o,c,l,h]=(ad[i]||ad[0]).map(Z=>new Xe(Z)),u=new Xe(16776946),f=new At,m=!0,v=[],_=[],p=[],d=[],S=[],M=[];function x(Z,le,Y=xx,re){return _.push(Z.x,Z.y,Z.z),d.push(le.r,le.g,le.b),p.push(Y.x,Y.y,Y.z),m?S.push(.5+Z.x/11.4,.5+Z.z/11.4):re?S.push(...re):S.push(.06+.009*(Z.x+.25*Z.y),.06+.009*Z.y+.004*Z.z),_.length/3-1}function b(Z,le,Y,re){M.push(Z,le,Y,Y,re,Z)}function w(Z,le){for(let Y=0;Y<Z.length;Y++){let re=(Y+1)%Z.length;b(Z[Y],le[Y],le[re],Z[re])}}let E;for(let[Z,le,Y,re]of[[.15,0,0,1.1],[.4,0,0,1.09],[.65,0,0,1.07],[.85,0,0,1],[.945,0,0,.95],[.985,-.015,.3,.94],[1,-.065,.9,.95],[1.003,-.155,1.42,.67],[1,-.23,1.75,.46],[.963,-.29,2.13,.29]]){let ue=Array.from({length:n},(W,U)=>{let H=nr*U/n,J=le+le*(r()-.5)*.44,$=Pn(a,c,Math.max(0,(Z-.84)*2));return x(vn(H,ir(H)*Z,J),jn($,re*(.975+.064*Math.cos(6*H+Z*6)+r()*.05)),vn(H,Math.sin(Y),Math.cos(Y)))});if(E)w(E,ue);else{let W=x(Dt(0,0,0),jn(a,1.16));for(let U=0;U<ue.length;U++)M.push(W,ue[U],ue[(U+1)%ue.length])}E=ue}m=!1;function C(Z,le,Y){let re=Z.reduce((H,J)=>H.add(J),Dt(0,0,0)).divideScalar(Z.length),ue=new Fn(Z[0],Z[1],Z[2]).getNormal(Dt()),W=Z.map((H,J)=>{let $=Z[(J+1)%Z.length];return Pn(H,$,.04+r()*.09)}),U;for(let[H,J,$]of[[0,.59,0],[.045,.92,.57],[.13,1,1]]){if(e&&H===.045)continue;let de=W.map((we,L)=>{let ke=H?Pn(we,re,H+r()*.06).addScaledVector(ue,Y*$):Z[L],Fe=Pn(ue,we.clone().sub(re).normalize(),H===.13?.073:.41).normalize(),Pe=.053*(1-H);return x(ke,jn(le,J*(.95+.09*r())),Fe,[.062+(L>1?Pe:-Pe),.062+(L===0||L===3?Pe:-Pe)])});U&&w(de,U),U=de}b(...U)}let y=20,g;for(let[Z,le,Y]of[[-.16,.986,.015],[-1.36,.91,.43],[-2.53,.72,.43],[-3.59,.47,.36],[-4.53,.222,.24],[-5.07,.025,.08]]){let re=Array.from({length:y},(ue,W)=>{let U=(W+(Z<-.2?(r()-.5)*.7:0))*nr/y;return vn(U,le*(ir(U)+(Z<-.2?(r()-.5)*.46:0)),Z+(r()-.5)*2*Y).add(Dt(Z*.105,0,-Z*.019))});if(g)for(let ue=0;ue<y;ue++){let W=(ue+1)%y;C([g[ue],re[ue],re[W],g[W]],jn(l,.85+.32*r()),.065+.14*r())}g=re}let T=x(Dt(-.54,-5.18,.1),jn(l,.68),Dt(0,-1,0)),I=g.map(Z=>x(Z,jn(l,.77),Dt(0,-1,0)));for(let Z=0;Z<y;Z++)M.push(I[Z],T,I[(Z+1)%y]);let D=new Ur(1,1);function N(Z,le,Y,re,ue,W){let U=D.attributes.position;for(let H=0;H<U.count;H+=3){let J=[0,1,2].map(we=>{let L=Dt().fromBufferAttribute(U,H+we);return Dt(L.x*re,L.y*ue,L.z*W).multiplyScalar(1+.11*Math.sin(6*L.x+3*L.z+L.y))}),$=new Fn(...J).getNormal(Dt()),de=jn(l,.97+.1*r());for(let we of J){let L=Pn($,we.clone().normalize(),.46).normalize();M.push(x(we.add(Dt(Z,le,Y)),de,L))}}}v.push([Dt(-3.16,0,-1.29),.94,.8,.83],[Dt(-2.7,0,-1.05),.59,.49,.7]),N(-3.22,.07,-1.29,.48,.34,.36),N(-2.72,.02,-1.05,.26,.21,.24),N(-2.3,-4.55,1.95,.3,.24,.24),N(-1.86,-4.9,1.83,.14,.12,.14),D.dispose();function k(Z,le,Y,re,ue,W,U,H){let J=vn(le,re,ue),$=vn(le+Math.PI/2,Y),de=Pn(Z,Z.clone().add(J),.51);de.y+=W;let we=vn(le,-ue*.34,Math.max(re,.13)).normalize(),L=Pn(U,H,.54),ke=x(Z,U,we),Fe=x(de.clone().sub($),L,we),Pe=x(de.clone().add($),L,we),Ae=x(Z.clone().add(J),H,we);if(Y<.036)M.push(ke,Fe,Ae,Ae,Pe,ke);else{let je=$.multiplyScalar(.78),Te=Z.clone().addScaledVector(J,.78);Te.y+=W*.85;let Ve=x(Te.clone().sub(je),Pn(L,H,.46),we),xt=x(Te.clone().add(je),Pn(L,H,.62),we),tt=x(de.add(Dt(0,.25*Y,0)),jn(L,1.31),we);M.push(ke,Fe,tt,tt,Pe,ke,Fe,Ve,tt,tt,xt,Pe,Ve,Ae,tt,tt,Ae,xt)}}let X=jn(c,.5);function ie(Z,le){v.push([Z,le*1.12,le*1.02,.57]);let Y=nr*r();for(let re=0;re<(e?4:10);re++){let ue=re/(e?4:10);k(Z,Y+re*2.4,le*(.125+.045*r()),le*(.27+ue*.66),le*(1-ue*.86),le*.22,X,Pn(o,a,ue))}}for(let Z=0;Z<(e?345:2450);Z++){let le=r()*nr,Y=r(),re=vn(le,ir(le)-Y*.3,-.07*(1-Y)),ue=.11+.16*r();k(re,le+(r()-.5)*3,.016+r()*.02,ue,ue*(Y-.56),ue*.43,c,Pn(c,o,.32+Y*.68))}for(let Z=0;Z<25;Z++){let le=nr*(Z+r())/25;ie(vn(le,ir(le)-.21,-.025),.17+r()*.33)}ie(Dt(-3.54,0,-1.17),.43),ie(Dt(-2.5,0,-1.1),.28);function G(Z){for(let le=0;le<(e?1:3);le++){let Y=Z.clone().add(vn(le*2.06,.16)),re=.115+r()*.07;ie(Y,re);let ue=Y.clone().add(Dt(0,re*1.46,0));k(Y,0,.02,.015,re*1.46,0,c,a);let W=x(ue.clone().add(Dt(0,re*.23,0)),h),U=[];for(let H=0;H<8;H++){let J=H*nr/8,$=ue.clone().add(vn(J,re*.32));U.push(x($,h)),k($,J,re*.27,re*.7,-re*.07,re*.17,u,u)}for(let H=0;H<8;H++)M.push(W,U[H],U[(H+1)%8])}}for(let Z of[-2.55,-1.91,-1.28,-.91,-.43,.12,.81,1.33,2.03,2.79])G(vn(Z,ir(Z)-.29));G(Dt(-3.58,0,-1.7));for(let Z of[-2.46,-1.16,-.64,.67,1.83,2.66]){let le=ir(Z);ie(vn(Z,le-.07,-.04),.37);let Y=1+r()*.45;for(let re=0;re<11;re++){let ue=re/11,W=vn(Z+Math.sin(ue*6)*.009,le+.045-.41*ue+.035*Math.sin(ue*3),-ue*Y-.095),U=Z+(re%2?1:-1)*1.27;k(W,Z,.024,-.04,-Y/10,0,c,c),k(W,U,.106-.05*ue,.22-.128*ue,-.22+.064*ue,.032,jn(c,.73),Pn(a,c,ue*.6))}}let se=new wt;for(let[Z,le,Y]of[["position",_,3],["color",d,3],["normal",p,3],["uv",S,2]])se.setAttribute(Z,new nt(le,Y));se.setIndex(M);let fe=new Et(se,new mn({vertexColors:!0,map:t||_x(r,v),side:sn}));return fe.receiveShadow=!0,f.add(fe),f}var as=(i,e,t)=>new O(i,e,t),vx=new Set(["sapling","oak","pine","sakura","daisy","butterfly","mushroom","rock"]),yx=Math.PI*2,bx={day:[16776174,15255728,1.85,16776175,2.15,-6,10,5],dawn:[16771830,15975090,1.69,16761228,2.5,-8,6,3],sunset:[16770271,15310248,1.28,16757094,2.86,8,5,2],night:[10732543,9017343,1.18,13162751,1.52,-4,8,3]};function Dc(...i){let e=new Set;for(let t of i)t?.traverse(n=>{n.geometry&&e.add(n.geometry);for(let s of[n.material].flat())s&&(s.map&&e.add(s.map),s.emissiveMap&&e.add(s.emissiveMap),e.add(s))});e.forEach(t=>t.dispose())}function Mx(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);for(let[n,s]of[[0,1],[.12,.83],[.32,.47],[.7,.12],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,64,64),new Pr(i)}function jo(i,e,t,n){let s=new Fs,r=new Pi(-6,6,6,-6,.1,480),a=new qo({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"});a.shadowMap.enabled=!0,a.shadowMap.type=Vr,a.shadowMap.autoUpdate=!1;let o=new zs,c=new Vs;s.add(o,c,c.target),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.2,far:57}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.028,c.shadow.bias=-25e-5;let l=new zr,h=new En(as(0,1,0),0),u=Mx(),f=new Et(new Ci(1,1),new ci({map:u,transparent:!0,color:4008211,opacity:.51,depthWrite:!1}));f.rotation.x=-Math.PI/2;let m=new Et(new Fr(.91,1,56),new ci({color:11665333,transparent:!0,depthWrite:!1,depthTest:!1,opacity:.95}));m.rotation.x=-Math.PI/2,m.renderOrder=6,m.visible=!1,s.add(m);let v=new $i(new Ci(1,1),new ci({map:u,transparent:!0,blending:Hs,depthWrite:!1,color:16755784,opacity:.78}),54),_=[],p=new ht,d=as(1,1,1);v.frustumCulled=!1;function S(){v.count=_.length;for(let te=0;te<_.length;te++){let{position:ce,size:Se}=_[te];p.compose(ce,r.quaternion,d.setScalar(Se)),v.setMatrixAt(te,p)}v.count&&(v.instanceMatrix.needsUpdate=!0)}let M=new Map,x=new Map,b=new Map,w=new At;s.add(w);let E=new At,C=new At,y,g=new Map,T=new Map,I=[];s.add(E,C);let D=rd(s),N=new At;s.add(N);let k=new wt;k.setAttribute("position",new nt(Array.from({length:28},(te,ce)=>{let Se=ce*2.4,_e=2+2.25*Math.sin(21*Se);return[_e*Math.sin(Se),.25+ce%8*.17,_e*Math.cos(Se)]}).flat(),3));let X=new Ir(k,new Bs({map:u,color:16770384,size:10,sizeAttenuation:!1,transparent:!0,depthWrite:!1,blending:Hs}));N.add(X,v);let ie=matchMedia("(prefers-reduced-motion: reduce)"),G,se,fe,Z=0,le=0,Y,re=0,ue,W,U,H=-1,J=[],$="",de=0,we=11,L,ke,Fe=!1,Pe,Ae=!1,je=[],Te=te=>[J[te.site].x+te.x,0,J[te.site].z+te.z],Ve=te=>H<0||te===H;function xt(te){if(clearTimeout(Pe),ie.matches||Ae||Y==="edit"||document.hidden)return;let ce=!1,Se=te/1e3;N.visible&&(X.rotation.y=Se*.062,X.position.y=.11*Math.sin(Se*.77),X.material.opacity=.82+.17*Math.cos(Se*1.28),ce=!0);let _e=as(0,0,0);for(let{node:Ge,rotor:q}of je)_e.copy(Ge.position).project(r),!(Math.abs(_e.x)>1.24||Math.abs(_e.y)>1.25)&&(q?q.rotation.z=.42*Math.cos(Ge.position.x)-Se*.56:Ge.children[0].position.y=.11+.1*Math.sin(Se*2.75+Ge.position.x),ce=!0);ce&&(Pe=setTimeout(Re,65))}function tt(te){Ae=te,clearTimeout(Pe),te||Re()}function P(te){return x.has(te)||x.set(te,vx.has(te)?$r(te):nd(te)),x.get(te)}function A(te,ce=0){let Se=te.kind+"-"+ce;ce&&!x.has(Se)&&x.set(Se,sd(P(te.kind),ce));let _e=(ce?x.get(Se):P(te.kind)).clone();_e.userData.detail=ce,_e.userData.site=te.site,_e.name=te.kind;let Ge=f.clone();Ge.position.y=.044;let q=Ht[te.kind].r;return Ge.scale.set(q*3.5,q*3.2,1),_e.add(Ge),_e.traverse(me=>me.userData.copy=te.id),_e}function z(te,ce){te.userData.site=ce.site,te.position.set(...Te(ce)),te.rotation.y=-ce.turn*yx/8}function ne(){I.length=0,w.clear(),Dc(E),E.clear();let te=J[Math.max(0,H)];we=0;for(let Se=0;Se<J.length;Se++){if(!Ve(Se))continue;let _e=J[Se],Ge=H<0&&U>=3&&Se>0,q=_e.theme+"-"+Ge;if(!g.has(q)){let ct=od(_e.theme,Ge,T.get(Ge));T.set(Ge,ct.children[0].material.map),g.set(q,ct)}let me=g.get(q).clone();me.position.set(_e.x,0,_e.z),me.scale.set(_e.scale,Math.sqrt(_e.scale),_e.scale),me.children[0].userData.site=Se,I.push(me),w.add(me),Se&&H<0&&E.add(id(_e,J[0].scale)),(Se===5||Se===2&&U===2&&_e.theme===0)&&E.add(Lc(_e)),we=Math.max(we,Math.hypot(_e.x-te.x,_e.z-te.z)+5.7*_e.scale+2)}let ce=we;Object.assign(c.shadow.camera,{left:-ce,right:ce,bottom:-ce,top:ce,far:ce*5+35}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=Math.min(.13,ce*.003),c.target.position.set(te.x,0,te.z),X.position.set(te.x,0,te.z)}function oe(te){let ce=new Map;for(let _e of te){if(_e.kind!=="brook"||ce.has(_e.site)||_e.site===5)continue;let Ge=-_e.turn*Math.PI/4,q=J[_e.site].scale*5;_e.x*Math.sin(Ge)+_e.z*Math.cos(Ge)>.3*q&&Math.hypot(_e.x,_e.z)>Math.max(q*.5,q-4.5)&&ce.set(_e.site,_e)}let Se=$+JSON.stringify([...ce.values()]);if(y!==Se){y=Se,Dc(C),C.clear();for(let[_e,Ge]of ce)C.add(Lc(J[_e],Ge))}}function ee(){let[te,ce,Se,_e,Ge,q,me,ct]=bx[fe];o.color.set(te),o.groundColor.set(ce),o.intensity=Se,c.color.set(_e),c.intensity=Ge,c.position.set(q,me,ct).normalize().multiplyScalar(we*2+12).add(c.target.position),je.length=0;for(let Ze of b.values()){if(je.length===5)break;(Ze.name==="butterfly"||Ze.name==="mill")&&je.push({node:Ze,rotor:Ze.getObjectByName("rotor")})}if(_.length=0,N.visible=fe==="night"||fe==="sunset",s.traverse(Ze=>{Ze.material?.name==="glow"&&Ze.material.emissive&&(Ze.material.emissive.set(16755778),Ze.material.emissiveIntensity=N.visible?2:.15)}),!!N.visible){for(let Ze of E.children)for(let st of Ze.userData.lamps||[])_.push({position:st,size:1.5});for(let Ze of b.values()){if(_.length>=v.instanceMatrix.count)break;if(!["cottage","lantern","mill","castle","clock","lodge","palace","gate"].includes(Ze.name))continue;let st=Ze.position.clone();st.y=Ze.name==="lantern"?1.28:.92,Ze.name!=="lantern"&&st.add(as(0,0,.98).applyQuaternion(Ze.quaternion)),_.push({position:st,size:2.25})}}}function Oe(){let te=Math.cos(G.angle),ce=Math.sin(G.angle),_e=H<0&&U>0?U>3?.704:.68:.558,Ge=Math.sqrt(1-_e*_e),q=1/0,me=-1/0,ct=-1/0,Ze=1/0;for(let mi=0;mi<J.length;mi++){if(!Ve(mi))continue;let cn=J[mi],Ln=cn.x*te-cn.z*ce,Oi=-(cn.x*ce+cn.z*te)*_e,R=5.76*cn.scale,B=5.38*cn.scale*_e,K=Math.max(B,4.95*Math.sqrt(cn.scale)*Ge+cn.scale*1.98*_e);q=Math.min(q,Ln-R),me=Math.max(me,Ln+R),ct=Math.max(ct,Oi+Math.max(B,2.3*cn.scale*_e+Ge*4.37)),Ze=Math.min(Ze,Oi-K)}if(Y==="photo")for(let mi of[E,C])for(let{userData:cn}of mi.children){let Ln=cn.tip;if(!Ln)continue;let Oi=Ln.x*te-Ln.z*ce;q=Math.min(q,Oi-.6),me=Math.max(me,Oi+.6),Ze=Math.min(Ze,Ln.y*Ge-(Ln.x*ce+Ln.z*te)*_e)}let st=Z/le,yn=Y==="photo"?.955:Y==="edit"&&st>1?.94:1,pt=Math.max((me-q)/st,ct-Ze)/G.zoom/yn,ln=(me+q)/2,jr=(ct+Ze)/2;r.position.set(ce*Ge*170,_e*170,te*Ge*170),r.lookAt(0,0,0),r.left=ln-pt*st/2,r.right=ln+pt*st/2,r.top=jr+pt/2,r.bottom=jr-pt/2,r.updateProjectionMatrix(),r.updateMatrixWorld(),S()}function ye(te){if(re=0,!(!Z||Fe||document.hidden)){if(xt(te),ue){let ce=Math.min(1,Math.max(0,(te-ue.start)/270)),Se=b.get(ue.id);Se&&(Se.scale.setScalar(1-.24*(1-ce)**2+.1*Math.sin(Math.PI*ce*1.75)*(1-ce)),Se.position.y=.38*(1-ce)**3,D.sync(Se)),ce===1||!Se?(ue=null,a.shadowMap.needsUpdate=!0):Re()}if(m.visible){let ce=m.position.clone().add(as(.88*m.scale.x,.45,0).applyQuaternion(r.quaternion)).project(r);t.style.transform="translate("+Math.round((ce.x+1)*Z/2-11)+"px,"+Math.round((1-ce.y)*le/2-11)+"px)"}a.render(s,r)}}function Re(){!re&&!Fe&&(re=requestAnimationFrame(ye))}function De(){if(!se||Fe)return;let te=i.getBoundingClientRect(),ce=te.width,Se=te.height;if(!ce||!Se)return;let _e=b.size>110||H<0&&U>4,Ge=Math.min(devicePixelRatio||1,_e?1.65:2,Math.sqrt((_e?99e4:15e5)/(ce*Se))),q=Math.round(ce*Ge),me=Math.round(Se*Ge);(Z!==ce||le!==Se||i.width!==q||i.height!==me)&&(Z=ce,le=Se,a.setSize(q,me,!1),Oe(),Re()),(e.width!==q||e.height!==me||e.dataset.id!==fe+W)&&(e.width=q,e.height=me,ea(e,fe,W),e.dataset.id=fe+W)}function xe(te){G=te,Oe(),Re()}function be(te,ce=!0){m.visible=!!te,t.hidden=!te,te&&(m.position.set(...Te(te)),m.position.y=.07,m.scale.setScalar(Ht[te.kind].r*1.14),m.material.color.set(ce?12255133:16732497),t.dataset.invalid=String(!ce),t.textContent=ce?"\u2713":"\xD7"),Re()}function He(){ke&&(s.remove(ke),ke=null);for(let te of b.values())te.visible||(te.visible=!0,D.sync(te));be(L)}function Le(te,ce){if(!ke){ke=A(te),ke.traverse(_e=>_e.castShadow=!1),s.add(ke);let Se=b.get(te.id);Se&&(Se.visible=!1,D.sync(Se))}z(ke,te),ke.position.y=.18,be(te,ce)}function Ee(te,ce,Se,_e){He();let Ge=xi(te),q=Number.isInteger(te.focus)&&Ge[te.focus]?te.focus:-1,me=q+"|"+Ge.map(st=>st.theme+","+st.scale).join("|"),ct=$!==me,Ze=ct||se?.items!==te.items||ce!==fe;if($=me,J=Ge,se=te,G=te.view,H=q,fe=ce,W=J[Math.max(0,H)].theme,U=te.sides,Y=Se,ct&&ne(),Ze){let st=se.items.filter(pt=>Ve(pt.site)),yn=new Map(st.map(pt=>[pt.id,pt.kind]));de=st.length>240?7:st.length>90?20:0;for(let[pt,ln]of b)(yn.get(pt)!==ln.name||ln.userData.detail!==de)&&(s.remove(ln),b.delete(pt));for(let pt of st){if(!b.has(pt.id)){let ln=A(pt,de);s.add(ln),b.set(pt.id,ln)}z(b.get(pt.id),pt)}oe(st),ee(),D.rebuild(b,je),a.shadowMap.needsUpdate=!0}L=se.items.find(st=>st.id===_e&&Ve(st.site)),be(L),De(),Z&&Oe(),Re()}function Je(te,ce){let Se=i.getBoundingClientRect();l.setFromCamera({x:2*(te-Se.left)/Se.width-1,y:1-2*(ce-Se.top)/Se.height},r)}function F(te,ce){Je(te,ce);let Se=l.ray.intersectPlane(h,as(0,0,0));if(H>=0){let _e=J[H];return{site:H,x:Math.round((Se.x-_e.x)*10)/10,z:Math.round((Se.z-_e.z)*10)/10}}return sa(Se.x,Se.z,se)}function ge(te,ce){Je(te,ce);let Se=l.intersectObjects([...b.values()],!0).find(Ge=>Ge.object.material!==f.material);if(Se)return Se.object.userData.copy;let _e=F(te,ce);return se.items.find(Ge=>Ve(Ge.site)&&Ge.site===_e.site&&Math.hypot(Ge.x-_e.x,Ge.z-_e.z)<Ht[Ge.kind].r+.09)?.id}function Me(te,ce){let Se=ge(te,ce);return b.has(Se)?b.get(Se).userData.site:l.intersectObjects(I,!0)[0]?.object.userData.site??-1}function Ne(te,ce){return b.get(ge(te,ce))?.name}function pe(te){if(!ie.matches){if(ue){let ce=b.get(ue.id);ce&&(ce.position.y=0,ce.scale.setScalar(1),D.sync(ce))}ue={id:te,start:performance.now()},Re()}}function ae(te){if(M.has(te))return M.get(te);let ce=new Fs,Se=P(te).clone(),_e=new Vs(16775399,2.05);_e.position.set(-4,9,5);let Ge=new At;Ge.add(Se),Ge.rotation.y=-.44,ce.add(Ge,_e,new zs(16776174,15255728,2));let q=new Tn().setFromObject(Ge),me=q.getSize(new O),ct=q.getCenter(new O),Ze=Math.max(me.x,me.y+.17*me.z,me.z*.7)*.56,st=new Pi(-Ze,Ze,Ze,-Ze,.1,40);st.position.copy(ct).add(as(0,5.5,13)),st.lookAt(ct);let yn=document.createElement("canvas"),pt=Math.min(156,i.width,i.height);yn.width=yn.height=pt;let ln=a.shadowMap.needsUpdate;return a.shadowMap.needsUpdate=!1,a.setViewport(0,0,pt,pt),a.render(ce,st),yn.getContext("2d").drawImage(i,0,i.height-pt,pt,pt,0,0,pt,pt),a.setViewport(0,0,i.width,i.height),a.shadowMap.needsUpdate=ln,M.set(te,yn),yn}function Ue(te){for(let ce of te){let Se=ae(ce.dataset.kind);ce.width=ce.height=Se.width,ce.getContext("2d").drawImage(Se,0,0)}a.render(s,r)}function $e(te,ce){let Se=document.createElement("canvas");Se.width=te,Se.height=ce;let _e=Se.getContext("2d");if(!_e)throw new Error("canvas");_e.drawImage(e,0,0,te,ce);let{width:Ge,height:q}=i;try{a.setSize(te,ce,!1),a.render(s,r),_e.drawImage(i,0,0,te,ce)}finally{a.setSize(Ge,q,!1),Re()}if(se.stamp||se.brand){_e.textAlign="center",_e.fillStyle="#fff",_e.shadowColor="#143539cc",_e.shadowBlur=te*.012;let me=Math.min(te,ce);_e.font="700 "+Math.round(.048*me)+"px Nunito, sans-serif",se.stamp&&_e.fillText(se.name,te/2,ce-me*(se.brand?.102:.055),te*.91),_e.font="700 "+Math.round(.028*me)+"px Nunito, sans-serif",se.brand&&_e.fillText("ADACIK",te/2,ce-me*.05)}return new Promise((me,ct)=>Se.toBlob(Ze=>{Se.width=Se.height=1,Ze?me(Ze):ct(new Error("export"))},"image/png"))}let ft=new ResizeObserver(De);ft.observe(i);function lt(){document.hidden||Re()}return document.addEventListener("visibilitychange",lt),i.addEventListener("webglcontextlost",n),{update:Ee,preview:Le,cancelGhost:He,setView:xe,ground:F,hit:ge,hitInfo:Ne,siteAt:Me,pop:pe,capture:$e,thumbnails:Ue,pause:tt,dispose(){Fe=!0,clearTimeout(Pe),cancelAnimationFrame(re),ft.disconnect(),document.removeEventListener("visibilitychange",lt),i.removeEventListener("webglcontextlost",n),D.clear(),Dc(s,...x.values(),...g.values(),f,v),g.clear(),T.clear(),c.shadow.dispose(),v.dispose(),M.clear(),a.dispose(),a.getContext().isContextLost()||a.forceContextLoss(),e.width=e.height=1}}}function ld(i,e,t){let n=new Map,s,r=0,a,o,c=()=>{let[d,S]=[...n.values()];return Math.max(1,Math.hypot(d.x-S.x,d.y-S.y))};function l(){o&&(t.current.camera(o),o=null,clearTimeout(a))}function h(d){let S=t.current;if(d.button!==0||S.blocked)return;let M=d.target.matches("[data-orbit]"),x=d.target.closest("[data-decor]");if(!M&&!x||x&&!S.rights.available.has(x.dataset.decor))return;l();let b=d.clientX,w=d.clientY,E={x:b,y:w};if(n.set(d.pointerId,E),(x||d.target).setPointerCapture(d.pointerId),n.size>1){e.cancelGhost();let T=s?.view||S.state.view;s={pinching:!0,dist:c(),base:T,view:T};return}let C=S.editing&&!x&&!S.tool&&e.hit(b,w),y=C&&S.state.items.find(T=>T.id===C),g=x?{id:0,kind:x.dataset.decor,turn:0}:S.tool||y;if(s={x:b,y:w,view:S.state.view,base:S.state.view,item:g,card:x,picked:C,object:y,touch:d.pointerType==="touch"},y){let T=e.ground(b,w);T.site===y.site&&(s.offset={x:y.x-T.x,z:y.z-T.z})}}function u(d,S){let M=s,x=e.ground(d,S-(M.touch&&!M.object?22:0));M.offset&&(x.x=+(x.x+M.offset.x).toFixed(1),x.z=+(x.z+M.offset.z).toFixed(1)),M.pending={...M.item,...x},e.preview(M.pending,dl(M.pending,t.current.state))}function f(d){if(!s||!n.has(d.pointerId))return;let S=d.clientX,M=d.clientY,x=s;if(n.set(d.pointerId,{x:S,y:M}),x.pinching){n.size===2&&(x.view={...x.base,zoom:na(x.base.zoom*c()/x.dist,.66,2.3)},e.setView(x.view));return}!x.moved&&Math.hypot(S-x.x,M-x.y)<6||(x.moved=!0,x.item?u(S,M):(x.view={...x.base,angle:x.base.angle-(S-x.x)*5/i.clientWidth},e.setView(x.view)))}function m(d){if(!s||!n.delete(d.pointerId))return;let S=t.current,M=s;if(!(M.pinching&&n.size)){if(s=null,d.type==="pointercancel"){e.cancelGhost(),e.setView(S.state.view);return}M.card&&(S.suppress.current=M.moved?performance.now()+360:0),M.pinching||M.moved&&!M.item?S.camera(M.view):M.moved&&M.item?(e.cancelGhost(),S.drop(M.pending)):M.card||(S.tool?S.drop({...S.tool,...e.ground(d.clientX,d.clientY)}):S.editing?S.select(M.picked||null):S.hidden?S.show():S.tap(d.clientX,d.clientY)?r=0:performance.now()-r<330&&r?(S.reset(),r=0):r=performance.now())}}function v(d){if(!d.target.matches("[data-orbit]")||t.current.blocked)return;d.preventDefault();let S=o||t.current.state.view;o={...S,zoom:na(S.zoom*Math.exp(-d.deltaY*.0013),.66,2.3)},e.setView(o),clearTimeout(a),a=setTimeout(l,130)}function _(){n.clear(),s=null,e.cancelGhost(),e.setView(t.current.state.view)}let p={pointerdown:h,pointermove:f,pointerup:m,pointercancel:m,wheel:v};for(let[d,S]of Object.entries(p))i.addEventListener(d,S,{passive:!1});return window.addEventListener("blur",_),()=>{clearTimeout(a),window.removeEventListener("blur",_);for(let[d,S]of Object.entries(p))i.removeEventListener(d,S)}}var Ni=gi(hs(),1),cd={compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.5 7.5l-3 6-6 3 3-6zM10.5 10.5l3 3",camera:"M2 9q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0",edit:"m15 5 4 4M4 16 17 3l4 4L8 20l-5 1z",close:"m5 5 14 14M5 19 19 5",eye:"M1 12Q12 -3 23 12Q12 27 1 12ZM15 12a3 3 0 1 0 -6 0 3 3 0 0 0 6 0",moon:"M20.5 14.2a9 9 0 0 1-10.7-10.7 9 9 0 1 0 10.7 10.7ZM18 3v5m-2.5-2.5h5",sun:"M18 12a6 6 0 1 0-12 0 6 6 0 0 0 12 0M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5",seed:"M12 21v-9q-1-9-10-9 0 10 10 10M12 17q0-11 10-11 0 10-10 10",hammer:"M9.5 4.5 13 2q2-1 4 1l5 5-4 4-1-1-2 2-4-4-1 1-3-3ZM12 10 2 20l2 2 10-10",copy:"M8 8h13v13H8ZM4 16H3V3h13v1",move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",trash:"M3 6h18m-13 0V3h8v3M5 6l1 15h12l1-15M10 10v7m4-7v7",share:"M12 14V2M8 6l4-4 4 4M5 10H3v11h18V10h-2",downfile:"M12 15V2M8 11l4 4 4-4M3 16v5h18v-5",center:"M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0"};function Tt({name:i}){return cd[i]?(0,Ni.jsx)("svg",{className:"gi gi-"+i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ni.jsx)("path",{d:cd[i]})}):(0,Ni.jsx)(Gc,{name:i})}function qn({icon:i,label:e,click:t,children:n}){return(0,Ni.jsx)("button",{className:"gr","aria-label":e,title:e,onClick:t,children:n||(0,Ni.jsx)(Tt,{name:i})})}function hd(){return(0,Ni.jsx)("svg",{"aria-hidden":"true",className:"g-swipe",viewBox:"0 0 108 52",fill:"none",stroke:"white",strokeWidth:"3.1",strokeLinecap:"round",strokeLinejoin:"round",children:(0,Ni.jsx)("path",{d:"M6 12q48-18 96 0M12 3l-6 9 11 2M96 3l6 9-11 2M49 32V16c0-5 7-5 7 0v10q3-5 6 0 4-4 7 2 6-1 5 6l-2 9q-2 6-11 6-9 1-14-7l-6-9q-2-5 3-4l5 6"})})}var bt=gi(Hc(),1);var sr=(i,...e)=>e.map(t=>[i,...t]),on=(...i)=>sr("daisy",...i),Ui=(...i)=>sr("lantern",...i),Bt=(...i)=>sr("path",...i);function ls(i,e,...t){let n=ds(),s={...ki(),name:i,time:e,sides:t.length-1,items:[],next:1};s.theme=t[0].theme;for(let[r,{theme:a,size:o=0}]of t.entries())s.themes[r]=a,s.sizes[r]=o;for(let[r,{layout:a}]of t.entries())for(let[o,c,l,h=0]of a)s=ia(s,{id:0,kind:o,x:c,z:l,turn:h,site:r},n)??s;return s}function Sx(){return ls("Bulutk\xF6y","day",{theme:0,size:1,layout:[["oak",-2.9,-4.5],["clock",1.65,-4.45],["sakura",4.5,-3.5],["sapling",-5.1,-3.25],["cottage",-.65,-3.45,7],["cottage",-4.35,-.95,7],["cottage",4.45,-.5,1],["cottage",.78,3.74,1],["brook",3.8,3.6],["well",-3.85,2.95],["bench",.85,5.95],["rabbit",-1.55,5.15,7],["rabbit",-.75,5.35,1],...on([0,0],[.76,-.26],[-.76,-.26],[.43,.66],[-.43,.66]),...Bt([-1.5,-.1],[-1.25,-.85],[-.7,-1.38],[0,-1.53],[.7,-1.38],[1.25,-.85],[1.5,-.1],[1.38,.6],[.83,1.31],[0,1.36],[-.83,1.31],[-1.38,.6]),...Bt([-2.2,.1],[-2.91,.28],[-3.48,.76],[-4.21,.8],[-4.95,.85],[-5.7,.7],[-6.4,.42]),...Bt([2.22,.14],[2.89,.45],[3.46,.95],[4.14,1.24],[4.92,1.28],[5.65,1.1],[6.32,.72]),...Bt([-.35,2],[-.98,2.4],[-1.55,2.87],[-2.05,3.44],[-2.59,3.93],[-3.1,4.48],[-3.71,4.9]),...Bt([.88,2.01],[1.59,1.94],[2.21,2.32]),...Bt([1.89,-1.32],[2.37,-1.9],[2.71,-2.55],[2.86,-3.27],[3.2,-3.92],[3.39,-4.65],[3.65,-5.35]),...Bt([-1.89,-1.3],[-2.43,-1.81],[-2.88,-2.41],[-3.35,-3],[-3.9,-3.49],[-4.1,-4.2],[-4.2,-4.93]),...Ui([-2.08,1.06],[2.09,1.1],[-2.67,-.74],[2.65,-.43],[-1.92,-2.25],[1.59,-2.12],[-2.61,2.48],[-1.05,3.51]),...on([-5.48,1.7],[-4.96,2.32],[-1.66,-4.92],[.89,-2.52],[3.51,-2.14],[5.7,-1.76],[6.18,-.11],[-2.58,5.3],[2.39,4.99],[2.91,5.62]),["butterfly",-4.9,3.9]]},{theme:1,layout:[["maple",-.4,-.48],["maple",1.43,-1.1,4],["bench",-1.57,.94,7],["bench",.55,1.26,1],["rock",1.9,.3],["rock",-1.83,-.55,2],...on([1.78,1.3],[-2.56,.14],[0,2.45])]},{theme:3,layout:[["sakura",.93,-1.24],["gate",-.77,.07],["lantern",1.43,.46],...Bt([-.63,1.63],[.11,1.84],[.57,2.41]),["rock",1.13,1.58],["rock",-1.41,-1.59],...on([-1.88,1.27],[-1.56,2.02],[2.17,1.12],[2.24,-.54])]},{theme:2,layout:[["lodge",0,.18],["pine",-1.94,-.9],["pine",1.78,-1.15,3],["pine",-.45,-1.95],["fence",-1.3,1.74,1],["lantern",-1.61,.75],["rock",1.32,1.53],["snowman",2.07,.48],...Bt([0,1.88],[0,2.6])]},{theme:0,layout:[["mill",.21,-1.35],["wheat",-1.12,.34],["wheat",.58,.7],["fence",-1.05,1.98],["fence",.36,2.23],["rock",-1.75,-1.06],["lantern",1.77,0],...on([-2.16,1.07],[1.88,1.57],[1.99,-1.15])]},{theme:5,layout:[["pond",.4,.85],["palm",-1.54,-.32,3],["palm",-.18,-1.52],["palm",1.43,-.74,6],["rock",-1.28,1.33],["rock",1.96,.51,2],["rock",-.41,2.22],...on([-1.99,.86],[1.86,1.58],[-1.36,2.17])]},{theme:6,layout:[["dreamtree",-.35,-1.02],["dreamtree",1.48,-.53,3],...sr("mushroom",[-1.84,-.9],[-1.36,.62],[-.8,1.69,6],[1.22,1.23,4],[2.3,.64]),["lantern",-.5,.42],["butterfly",-2.35,.1],...Bt([.3,.81],[.13,1.58],[.15,2.36]),...on([.97,2.19],[-1.89,1.51])]},{theme:4,layout:[["palace",.02,-1.21],["palm",-2.06,-.54,5],["palm",2.02,-.54],["pond",0,1.48],["rock",1.6,1.16],["rock",-1.91,.72],...on([-1.52,1.76],[2.33,.43])]},{theme:9,size:1,layout:[["goldtree",0,-.5],...Ui([-1,2.45],[1,2.45],[-2.43,-.53],[2.43,-.53]),...Bt([0,1.36],[0,2.11],[0,2.86],[-.74,1.36],[.74,1.36],[-1.42,1.04],[1.42,1.04],[-1.93,.48],[1.93,.48]),...on([-2.66,.93],[2.66,.93],[-2.07,1.85],[2.07,1.85],[-1.7,2.56],[1.7,2.56])]})}function wx(){return ls("\xC7i\xE7ekli","day",{theme:0,size:2,layout:[["mill",-2.83,-6.15],["wheat",-4.39,-4.61],["wheat",-2.78,-3.94],["fence",-4.54,-3.02],["fence",-3.16,-2.4],["oak",-6.57,-1.6],["butterfly",-5.22,-1.4],["sakura",4.53,-4.99],["pond",3.72,-3.11],["rock",2.07,-3.79],["cottage",-4.55,1.13,7],["cottage",-.11,-2.13,7],["cottage",5.91,.39],["cottage",.9,2.92,1],["well",-1.48,1.44],["brook",3.85,2.78],["fence",-4.86,3.2],["fence",-3.43,3.2],["rabbit",.49,5.59,7],["rabbit",1.29,5.74,1],["bench",2.55,6.19,1],["rock",4.63,4.68],...Bt([-1.93,-4.74],[-1.45,-4.16],[-1.34,-3.43],[-1.72,-2.83],[-2.01,-2.16],[-2.11,-1.4],[-1.94,-.69],[-1.35,-.24],[-.63,-.05],[.11,.06],[.88,.13],[1.62,.42],[2.13,.99],[2.33,1.68]),...Bt([-1.99,.09],[-2.58,.55],[-2.8,1.25],[-2.68,2.02],[-2.23,2.61],[-2.05,3.37],[-1.82,4.06],[-1.26,4.59],[-.48,4.71],[.26,4.62],[1.01,4.63]),...Bt([5.74,2.21],[6.33,2.7],[6.98,3.05]),...Ui([-1.04,-5.41],[-2.8,-1.02],[-.64,.64],[-2.75,4.03],[-.93,3.36],[2.95,.87],[5.29,3.99]),...on([-6.47,.12],[-6.01,-2.95],[-6.39,1.13],[-5.99,2.24],[-5.94,3.48],[-3.75,-.76],[-4,4.16],[-2.56,5.03],[1.68,-2.24],[1.49,-1.41],[.42,-4.07],[-.25,-4.68],[2.25,4.28],[2.98,4.62],[5.19,5.38],[5.5,-1.61],[6.81,-1.39],[7.26,1.57],[6.31,3.61],[-4.76,-5.76]),["sapling",-.65,-6.74],["rock",6.44,-2.67]]})}function Ex(){return ls("Kirazl\u0131","day",{theme:3,layout:[["sakura",1.71,-2.37],["sakura",-.9,-3.5,5],["sakura",3.82,-1,3],["gate",-1.64,-.12],["pond",.61,3.24],["rock",-2.05,-2.64],["rock",-1.12,3.53],["rock",3.21,2.65],["bench",2.84,.68,1],...Ui([-3.35,-.3],[.12,.12],[2.41,3.31],[-2.44,2.8]),...Bt([-1.35,-1.82],[-.62,-1.98],[.14,-1.86],[.72,-1.39],[-1.67,1.44],[-.97,1.83],[-.24,1.69],[.47,1.48],[1.15,1.15],[1.64,.57]),...on([-3.31,.75],[-4.12,.46],[-4.18,1.48],[-2.91,1.6],[-3.49,2.51],[-2.49,-1.76],[1.23,-.52],[2.38,-.84],[4.16,.45],[4.43,1.31],[3.59,1.82],[1.95,4.21],[-1.09,4.59],[-1.98,3.99]),["butterfly",.87,.33]]})}function Tx(){return ls("G\xF6kova","day",{theme:9,layout:[["castle",.64,-1.59],["well",-2.64,1.01,7],["brook",1.71,3.29],["oak",-2.66,-2.94],["bench",-4.07,-1.52,7],["sapling",3.52,-2.4],["rock",-.98,3.35],["rock",3.85,1.7,4],...Ui([-1.98,-.12],[-1.17,2.1],[2.56,.42],[3.61,2.82]),...Bt([.64,.45],[.13,1.02],[-.62,1.13],[-1.36,1.27],[-1.95,1.99],[-2.15,2.69],[-2.62,3.28],[-3.16,3.81]),...on([-3.77,.12],[-4.45,.82],[-4.03,1.61],[-3.72,2.41],[-1.84,-1.21],[-1.06,-.35],[1.65,.33],[1.83,1.21],[2.56,1.56],[3.32,.98],[4.16,.69],[3.52,-.25],[2.84,-1.24],[4.61,-1],[-1.56,4.16],[-.7,4.53]),["butterfly",4.57,-.07]]})}function Ax(){return ls("G\xFCz Yeli","day",{theme:1,layout:[["mill",-.8,-1.73],["cottage",2.35,.62,1],["maple",-3.58,-.65],["maple",1.85,-2.64,3],["maple",4.03,-1.56,6],["wheat",-2.78,1.31],["wheat",-4.33,1.84],["bench",-1.98,3.22,7],["fence",2.68,3.58,7],["fence",3.78,2.55,7],["rock",.52,4.27],...Ui([-1.78,.16],[.65,-.65],[2.2,2.65]),...Bt([-.84,-.04],[-.76,.71],[-.26,1.27],[.27,1.78],[.98,1.98],[.66,2.66],[.01,3.15],[-.69,3.45],[-.86,4.17]),...on([-3.67,2.9],[-2.61,-.01],[-2.62,-1.94],[-1.69,1.98],[.45,.33],[4.3,.56],[4.09,1.35],[1.54,3.81],[.76,5.13],[-1.55,4.59])]})}function Cx(){return ls("Papatya","sunset",{theme:0,layout:[["oak",-2.83,-2.23],["sapling",3.3,-2.64],["cottage",1.05,-2.94,1],["cottage",-.99,-.36,7],["cottage",-3.67,1.23,7],["well",3.52,.05,1],["brook",1.51,3.13],["fence",-3.28,3.27,1],["fence",-2.06,4.01],...Ui([-1.73,2.47],[2.28,.13],[.34,-1.4]),...Bt([1.26,-1.16],[1.48,-.45],[1.43,.27],[.94,.84],[.26,1.18],[-.41,1.49],[-.88,2.1],[-.91,2.85],[-.62,3.53]),...on([-4.43,-1.44],[-3.8,-.57],[-2.73,-.95],[2.81,-1.45],[4.58,-.92],[4.69,.65],[3.88,1.5],[3.25,2.11],[3.72,2.93],[3.32,3.86],[-.25,4.58],[-.93,5.08],[-4.66,2.84])]})}function Rx(){return ls("Ayaz","night",{theme:2,layout:[["lodge",.86,-1.02],["lodge",-2.62,.73,7],["snowman",2.47,2.51,1],...sr("pine",[-4.27,-1.14],[-3.01,-2.95,1],[-1.16,-3.57],[1.01,-3.86,7],[3.09,-3.01],[3.87,.33,3]),...sr("fence",[-3.56,3.05,1],[-2.49,4.01,1],[2.24,4.15,7],[3.4,3.32,7],[4.33,2.21,7]),...Ui([-1.41,-1.28],[2.72,.58],[-.65,1.04],[-1.66,3.34],[1.24,3.42]),...Bt([.84,.68],[.46,1.29],[-.19,1.66],[-.91,1.82],[-.05,2.37],[.18,3.08],[.1,3.82],[-.24,4.49],[-.89,4.87]),["rock",-4.42,1.81],["rock",3.18,1.52],["rabbit",1.94,1.56]]})}var os=(i,e)=>({id:i,name:e.name,world:e}),Qo=[os("legend",Sx()),os("village",wx()),os("kiraz",Ex()),os("gokova",Tx()),os("guz",Ax()),os("papatya",Cx()),os("ayaz",Rx())];function Kr(i){let e=new Date(i+108e5);return Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate())-(e.getUTCDay()+6)%7*864e5}function Nc(i){let e=new Date(i+2592e5).getUTCFullYear(),t=Kr(Date.UTC(e,0,4));return{week:1+Math.round((i-t)/(7*864e5)),year:e}}var el=7*864e5;var Ix="https://adacik-kesfet.theyasin522757.chatgpt.site/api/gallery",ud="adacik-gallery-device-v1",fd="adacik-gallery-prizes-v1",Px=ds(),tl;function Lx(){try{let i=localStorage.getItem(ud);if(/^[a-f0-9]{64}$/.test(i))return i;let e=Array.from(crypto.getRandomValues(new Uint8Array(32)),t=>t.toString(16).padStart(2,"0")).join("");return localStorage.setItem(ud,e),e}catch{return""}}function Fc(){if(tl)return tl;try{let i=JSON.parse(localStorage.getItem(fd));if(Array.isArray(i))return i.filter(e=>[1,2,3].includes(e))}catch{}return[]}function Uc(i){let e=pl(JSON.stringify(i.world),Px);return{...i,name:e.name,world:e}}function dd(i){let e=new Map((i.examples||[]).map(n=>[n.id,n])),t=Qo.map(n=>{let s=e.get(n.id);return{...n,example:!0,image:"./gallery-"+n.id+".webp",created:0,likes:s?.likes||0,total:s?.total||0,liked:!!s?.liked}});return{...i,entries:[...i.entries.map(Uc),...t].sort((n,s)=>s.likes-n.likes),winners:i.winners.map(Uc),archive:i.archive.map(n=>({...n,winners:n.winners.map(Uc)}))}}async function pd(i="list",e={}){let t=Lx();if(!t&&i!=="list")throw Error("Oylamak veya payla\u015Fmak i\xE7in cihaz kayd\u0131n\u0131 a\xE7.");if(i==="publish"){let{name:a,version:o,items:c,sizes:l,sides:h,themes:u,theme:f,time:m}=e.world;e={world:{name:a,version:o,items:c,sizes:l,sides:h,themes:u,theme:f,time:m}}}let n=new AbortController,s=setTimeout(()=>n.abort(),7500),r;try{let a=await fetch(Ix,{method:"POST",credentials:"omit",cache:"no-store",headers:{"Content-Type":"text/plain"},signal:n.signal,body:JSON.stringify({...e,action:i,device:t})});if(r=await a.json(),!a.ok||r.error||!Array.isArray(r.entries))throw Error();tl=r.awards;try{localStorage.setItem(fd,JSON.stringify(tl))}catch{}return dd(r)}catch{if(i!=="list")throw Error(r?.error||"\u0130\u015Flem kaydedilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip tekrar dene.");let a=Kr(Date.now());return dd({...Nc(a),prevWeek:Nc(a-el).week,entries:[],winners:[],archive:[],awards:Fc(),error:"Ba\u011Flant\u0131 yok. \xD6rnek adalar\u0131 gezebilirsin."})}finally{clearTimeout(s)}}var rr=new Map;function md(i,{image:e,x:t,y:n,span:s}){let r=i.getContext("2d");r&&(r.clearRect(0,0,i.width,i.height),r.drawImage(e,t,n,s,s,0,0,i.width,i.height))}function Dx(i){let e=document.createElement("canvas"),t=e.width=e.height=i.width,n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0);let s=n.getImageData(0,0,t,t).data,r=t,a=t,o=-1,c=-1;for(let h=0;h<t;h++)for(let u=0;u<t;u++)s[(h*t+u)*4+3]&&(r=Math.min(r,u),o=Math.max(o,u),a=Math.min(a,h),c=Math.max(c,h));if(o<r)return null;let l=Math.max(o-r+1,c-a+1)/.96;return{image:e,x:(r+o+1-l)/2,y:(a+c+1-l)/2,span:l}}function gd(i,e,t){let n=[];for(let[p,{world:d}]of i.slice(0,3).entries()){let S=e[p];if(!S||!d)continue;let M=ta(d.time),x=M+JSON.stringify(d);rr.has(x)?md(S,rr.get(x)):(t(S,d),n.push({canvas:S,world:d,time:M,key:x}))}if(!n.length)return;let s,r,a,o,c,l=!1,h=window.requestIdleCallback&&window.cancelIdleCallback,u=new Set,f=()=>n.find(p=>u.has(p.canvas));function m(){l||(l=!0,a?.disconnect(),document.removeEventListener("visibilitychange",v),o!=null&&(h?window.cancelIdleCallback(o):clearTimeout(o)),c!=null&&cancelAnimationFrame(c),s?.dispose(),r&&(r.remove(),r.width=r.height=1),s=r=null,n.length=0,u.clear())}function v(){l||document.hidden||c!=null||o!=null||!f()||(o=h?window.requestIdleCallback(_,{timeout:600}):setTimeout(_,65))}function _(){o=null;let p=f();if(!(l||document.hidden||!p))try{if(!s){if(r=document.createElement("canvas"),r.setAttribute("aria-hidden","true"),r.style.cssText="position:fixed;left:0;top:0;opacity:0;pointer-events:none",r.style.width=r.style.height=Math.ceil(240/Math.min(devicePixelRatio||1,2))+"px",!r.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return m();document.body.append(r),s=jo(r,document.createElement("canvas"),document.createElement("span"),m),s.pause(!0)}s.update({...p.world,focus:-1,view:{angle:0,zoom:1}},p.time,"photo",null),c=requestAnimationFrame(()=>{if(c=null,!(l||document.hidden)){try{let d=Dx(r);d&&(rr.size>=3&&rr.delete(rr.keys().next().value),rr.set(p.key,d),md(p.canvas,d))}catch{}n.splice(n.indexOf(p),1),n.length?v():m()}})}catch{m()}}if(document.addEventListener("visibilitychange",v),window.IntersectionObserver){a=new IntersectionObserver(p=>{for(let{target:d,isIntersecting:S}of p)S?u.add(d):u.delete(d);v()});for(let{canvas:p}of n)a.observe(p)}else{for(let{canvas:p}of n)u.add(p);v()}return m}var he=gi(hs(),1),Nx=["Pop\xFCler","Yeni","Favorilerim"],vd="adacik-discovery-stars-v1",Bc=new Set,Fi=null;function Ux(){try{let i=JSON.parse(localStorage.getItem(vd));Array.isArray(i)&&(Bc=new Set(i.filter(e=>typeof e=="string")))}catch{}return Bc}function pi({name:i,filled:e=!1}){let t={bookmark:"M7 3h10a2 2 0 0 1 2 2v16l-7-5-7 5V5a2 2 0 0 1 2-2Z",heart:"M12 21C9 18 2 13 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-7 10-10 13Z",trophy:"M7 3h10v5c0 4-2 7-5 7s-5-3-5-7ZM7 5H2q0 7 6 7m9-7h5q0 7-6 7m-4 3v5m-4 1h8"};return t[i]?(0,he.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:e?"currentColor":"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round",children:(0,he.jsx)("path",{d:t[i]})}):(0,he.jsx)(Tt,{name:i})}function xd(){return(0,he.jsxs)("svg",{className:"ex-laurel",viewBox:"0 0 30 46","aria-hidden":"true",children:[(0,he.jsx)("path",{d:"M26 44Q-2 27 13 6",stroke:"#c9860a",strokeWidth:"1.7",fill:"none"}),[[14,8,47],[7,14,-23],[13,17,42],[6,23,-37],[14,26,28],[9,32,-56],[17,34,10],[16,40,-72]].map(([i,e,t])=>(0,he.jsxs)("g",{transform:"translate("+i+" "+e+") rotate("+t+")",children:[(0,he.jsx)("path",{fill:"#eda211",d:"M0-7Q-5 0 0 6Q5 0 0-7"}),(0,he.jsx)("path",{fill:"#ffdb49",d:"M0-7Q-5 0 0 6Z"})]},e))]})}function Fx(){return(0,he.jsxs)("svg",{className:"ex-crown","aria-hidden":"true",viewBox:"0 0 64 44",children:[(0,he.jsx)("defs",{children:(0,he.jsxs)("linearGradient",{id:"ex-crown",x2:"0",y2:"1",children:[(0,he.jsx)("stop",{stopColor:"#ffe56c"}),(0,he.jsx)("stop",{offset:".52",stopColor:"#ffb200"}),(0,he.jsx)("stop",{offset:".84",stopColor:"#fff54f"}),(0,he.jsx)("stop",{offset:"1",stopColor:"#f78202"})]})}),(0,he.jsxs)("g",{fill:"url(#ex-crown)",stroke:"#eb8703",strokeWidth:"1.2",children:[(0,he.jsx)("path",{d:"M6 10 Q25 27 32 5Q41 27 58 10L52 35Q32 39 12 35Z"}),(0,he.jsx)("ellipse",{cx:"32",cy:"35.5",rx:"20.5",ry:"4.7"}),[6,32,58].map(i=>(0,he.jsx)("circle",{cx:i,cy:i===32?5:10,r:"4"},i))]}),(0,he.jsx)("path",{d:"M8 12l5 16m17-18q-5 12-15 8m1 16q16-5 32-.5",stroke:"#fffcbe",fill:"none",strokeWidth:"2.5"})]})}function kc(i,e){if(!e||!i)return;let t=i.getContext("2d");if(!t)return;let n=xi(e).map((v,_)=>({...v,r:v.scale*5,y:v.z*.71,i:_})),s=Math.min(...n.map(v=>v.x-v.r)),r=Math.max(...n.map(v=>v.x+v.r)),a=Math.min(...n.map(v=>v.y-v.r*.58-3.6)),o=Math.max(...n.map(v=>v.y+v.r*1.05)),c=304/Math.max(r-s,o-a);t.clearRect(0,0,320,320),t.save(),t.translate(160,165),t.scale(c,c),t.translate(-(s+r)/2,-(a+o)/2);let l=(v,_,p,d,S)=>{t.beginPath(),t.ellipse(v,_,p,d,0,0,Math.PI*2),t.fillStyle=S,t.fill()},h=(v,..._)=>{t.fillStyle=v,t.beginPath();for(let p=0;p<_.length;p+=2)t.lineTo(_[p],_[p+1]);t.closePath(),t.fill()},u=(v,_,p,...d)=>{let S=t.createLinearGradient(v,_,v+p*.21,_+p);return d.forEach((M,x)=>S.addColorStop(x/(d.length-1),M)),S},f=(v,_,p,d,S,M)=>{t.beginPath(),t.moveTo(v,_),t.lineTo(p,d),t.strokeStyle=S,t.lineWidth=M,t.stroke()},m="#76412c";for(let v of n.slice(1))f(0,0,v.x,v.y,m,1),f(0,0,v.x,v.y,"#f3b365",.74);for(let{x:v,y:_,r:p,i:d,theme:S}of n.sort((M,x)=>M.y-x.y)){t.save(),t.translate(v,_);let M=["#90cb26","#ffae33","#e6f4ff","#a9d45a","#f3c573","#89d64c","#9584d9","#64465c","#768be6","#d2eb82"][S]||"#94d336",x=u(0,0,p,"#ac8654","#ffe3bc","#b6a597");h(x,-p,0,-.85*p,.51*p,-.39*p,.81*p,.04*p,p,.39*p,.89*p,.82*p,.55*p,p,0),h("#77636133",-.87*p,.35*p,-.39*p,.81*p,.04*p,p,-.19*p,.45*p),l(0,.08*p,p,.54*p,"#5b881e"),l(0,0,p,.54*p,u(0,-.54*p,1.1*p,"#fff8bf",M,M));for(let b=0;b<21;b++){let w=b*2.4;l(Math.cos(w)*p*.96,Math.sin(w)*p*.51,.07*p,.046*p,M)}for(let b of e.items.filter(w=>w.site===d).sort((w,E)=>w.z-E.z)){if(t.save(),t.translate(b.x,b.z*.53),l(.11,0,.65,.24,"#32271735"),["oak","sakura","maple","pine","palm","sapling","goldtree","mushroom"].includes(b.kind)){t.fillStyle=m,t.fillRect(-.17,-2,.34,2);let w={sakura:"#ff7eb7",maple:"#fb7620",goldtree:"#ffba1b",mushroom:"#a570ff"}[b.kind]||"#7fbe0a";for(let[E,C]of[[-.6,-1.9],[.47,-2],[0,-2.61]])l(E,C,.97,.84,u(E,C-.87,1.6,"#ffffae",w,w,"#315b1b"))}else if(["cottage","lodge","palace","mill","castle","clock","gate","well"].includes(b.kind)){let w=["palace","castle"].includes(b.kind)?"#00a5b4":b.kind==="lodge"?"#abc8ef":"#d35524";if(t.fillStyle="#ffedc9",t.fillRect(-1,-1.6,2,1.6),h(u(0,-2.7,1.5,"#fffabb",w,w),-1.3,-1.22,0,-2.72,1.32,-1.22),t.fillStyle=m,t.fillRect(-.2,-.84,.42,.84),t.fillStyle="#ffe774",t.fillRect(.49,-.84,.34,.4),b.kind==="mill")for(let E of[-1,1])f(-1,-1.6-E,1,-1.6+E,m,.18)}else["brook","pond"].includes(b.kind)?(l(0,0,1.18,.6,"#fffbd0"),l(0,0,1,.48,"#39d9e0")):b.kind==="lantern"?(f(0,0,0,-1.2,m,.12),l(0,-1.2,.22,.27,"#ffdf67")):["bench","fence"].includes(b.kind)?(t.fillStyle=m,t.fillRect(-.72,-.36,1.44,.34)):l(0,-.16,.34,.27,b.kind==="path"?"#f4d89b":"#fff9dd");t.restore()}t.restore()}t.restore()}function yd({entry:i}){let[e,t]=(0,bt.useState)(!1),n=(0,bt.useRef)(null),s=!e&&i.image;return(0,bt.useEffect)(()=>{if(s)return;let r=n.current;if(!window.IntersectionObserver){kc(r,i.world);return}let a=new IntersectionObserver(o=>{o.some(c=>c.isIntersecting)&&(a.disconnect(),kc(r,i.world))},{rootMargin:"100px"});return a.observe(r),()=>a.disconnect()},[i.world,s]),s?(0,he.jsx)("img",{src:s,alt:"",loading:"lazy",draggable:"false",decoding:"async",onError:()=>t(!0)}):(0,he.jsx)("canvas",{"aria-hidden":"true",ref:n,width:"320",height:"320"})}function _d({entries:i,open:e,examples:t=!1,featured:n=!1}){let s=(0,bt.useRef)([]),r=n&&!t;(0,bt.useEffect)(()=>{if(r)return gd(i,s.current,kc)},[r,i]);let a=i.length===3?[1,0,2]:i.map((o,c)=>c);return(0,he.jsx)("div",{className:"ex-trio "+(t?"ex-samples":""),children:a.map(o=>{let c=i[o];return(0,he.jsxs)("button",{className:"ex-slot ex-rank"+(o+1),onClick:()=>e(c),"aria-label":c.name+" adas\u0131n\u0131 ziyaret et"+(t?"":" \xB7 "+(o+1)+". s\u0131ra"),children:[(0,he.jsxs)("span",{className:"ex-figure",children:[o===0&&(0,he.jsx)(Fx,{}),r&&!c.image?(0,he.jsx)("canvas",{ref:l=>{s.current[o]=l},width:"320",height:"320","aria-hidden":"true"}):(0,he.jsx)(yd,{entry:c}),!t&&(0,he.jsx)("span",{className:"ex-medal","aria-hidden":"true",children:(0,he.jsx)("b",{children:o+1})})]}),(0,he.jsx)("span",{className:"ex-truncate",children:c.name})]},c.id)})})}function Oc({title:i,close:e,children:t}){let n=(0,bt.useRef)();return(0,bt.useEffect)(()=>{let s=n.current;s.showModal?.();let r=a=>{a.key==="Escape"&&(a.stopImmediatePropagation(),a.preventDefault(),e())};return window.addEventListener("keydown",r,!0),()=>{window.removeEventListener("keydown",r,!0),s.close?.()}},[]),(0,he.jsx)("div",{className:"ex-dim",onClick:s=>{s.currentTarget===s.target&&e()},children:(0,he.jsxs)("dialog",{ref:n,className:"ex-dialog","aria-label":i,onCancel:s=>{s.preventDefault(),e()},onClick:s=>{let{left:r,top:a,bottom:o,right:c}=s.currentTarget.getBoundingClientRect();s.clientX&&(s.clientX<r||s.clientX>c||s.clientY<a||s.clientY>o)&&e()},children:[(0,he.jsxs)("header",{children:[(0,he.jsx)("h2",{children:i}),(0,he.jsx)("button",{"aria-label":"Kapat",className:"ex-icon",onClick:e,children:(0,he.jsx)(pi,{name:"close"})})]}),t]})})}function zc({exit:i,visit:e,owned:t,rights:n,trial:s}){let[r,a]=(0,bt.useState)(null),[o,c]=(0,bt.useState)(Ux),[l,h]=(0,bt.useState)(Fi?.tab||0),[u,f]=(0,bt.useState)(Fi?.limit||12),[m,v]=(0,bt.useState)(Fi?.panel||""),[_,p]=(0,bt.useState)("list"),[d,S]=(0,bt.useState)(""),[M,x]=(0,bt.useState)(""),[b,w]=(0,bt.useState)(()=>navigator.onLine!==!1),E=(0,bt.useRef)(),C=(0,bt.useRef)(),y=(0,bt.useRef)(0),g=r?.entries||[],T=r?.winners||[],I=g.find(Y=>Y.mine),D=["gokova","kiraz","guz"].map(Y=>g.find(re=>re.id===Y)).filter(Boolean),N=!b||!!r?.error||!!d&&!r,k=!T.length,X=l===2?g.filter(Y=>o.has(Y.id)):l===1?[...g].sort((Y,re)=>+!!Y.example-+!!re.example||re.created-Y.created):g;function ie(Y){Fi={panel:m,limit:u,tab:l,y:E.current.scrollTop},e(Y)}function G(Y,re=!1){h(Y),f(12),C.current&&(re||E.current.scrollTop>C.current.offsetTop)&&(E.current.scrollTop=C.current.offsetTop-6)}function se(Y){let re=new Set(o);re.has(Y)?re.delete(Y):re.add(Y),Bc=re,c(re);try{localStorage.setItem(vd,JSON.stringify([...re]))}catch{x("Favoriler bu oturum i\xE7in sakland\u0131.")}}async function fe(Y="list",re={}){let ue=++y.current;p(re.id||Y),S("");try{let W=await pd(Y,re);if(ue!==y.current)return;a(W),(Y==="publish"||Y==="remove")&&(v(""),x(Y==="publish"?"Adan ke\u015Ffe a\xE7\u0131ld\u0131.":"Adan yay\u0131ndan kald\u0131r\u0131ld\u0131."))}catch(W){ue===y.current&&S(W.message||"Ba\u011Flant\u0131 kurulamad\u0131.")}finally{ue===y.current&&p("")}}(0,bt.useEffect)(()=>{let Y=()=>{w(!0),fe()},re=()=>w(!1);return fe(),window.addEventListener("online",Y),window.addEventListener("offline",re),()=>{y.current++,window.removeEventListener("online",Y),window.removeEventListener("offline",re)}},[]),(0,bt.useEffect)(()=>{if(!b||_)return;let Y=Date.now(),re=Kr(Y)+el-3*36e5,ue=()=>{!document.hidden&&Date.now()>=re&&fe()},W=setTimeout(ue,Math.max(1e3,re-Y+1e3));return document.addEventListener("visibilitychange",ue),()=>{clearTimeout(W),document.removeEventListener("visibilitychange",ue)}},[b,_,r]),(0,bt.useEffect)(()=>{r&&Fi&&(E.current.scrollTop=Fi.y,Fi=null)},[r]),(0,bt.useEffect)(()=>{if(!M)return;let Y=setTimeout(()=>x(""),2300);return()=>clearTimeout(Y)},[M]);let Z=()=>{v(""),r&&S("")},le=d||r?.error||!b&&"Oylama ve yay\u0131n i\xE7in internete ba\u011Flan.";return(0,he.jsxs)("main",{className:"explore",ref:E,children:[(0,he.jsxs)("section",{className:"ex-sky",children:[(0,he.jsxs)("header",{className:"ex-head",children:[(0,he.jsx)("button",{className:"ex-icon",onClick:()=>{Fi=null,i()},"aria-label":"Benim D\xFCnyam\u2019a d\xF6n",children:(0,he.jsx)(pi,{name:"back"})}),(0,he.jsx)("h1",{children:"Adalar\u0131 Ke\u015Ffet"}),(0,he.jsx)("button",{className:"ex-icon",onClick:()=>G(2,!0),"aria-label":"Favorilerimi a\xE7",children:(0,he.jsx)(pi,{name:"bookmark",filled:l===2})})]}),r&&(0,he.jsxs)("div",{className:"ex-feature",children:[(0,he.jsxs)("h2",{children:[(0,he.jsx)(xd,{}),k?"Adac\u0131k \xF6rnekleri":r.prevWeek+(T.length===3?". Haftan\u0131n En \u0130yi \xDC\xE7\xFC":". Haftan\u0131n En \u0130yileri"),(0,he.jsx)(xd,{})]}),(0,he.jsx)(_d,{featured:!0,open:ie,entries:k?D:T,examples:k})]})]}),!r&&!d?(0,he.jsx)("div",{className:"ex-loading",role:"status",children:"Adalar y\xFCkleniyor\u2026"}):(0,he.jsxs)("section",{className:"ex-sheet",ref:C,children:[(0,he.jsxs)("header",{className:"ex-controls",children:[(0,he.jsx)("h2",{children:r?r.week+". Hafta Oylamas\u0131":"Adalar"}),(0,he.jsx)("button",{className:"ex-icon","aria-label":"\u015E\xF6hretler Salonu",onClick:()=>v("archive"),children:(0,he.jsx)(pi,{name:"trophy"})}),r&&(0,he.jsxs)("button",{className:"ex-share",onClick:()=>v("publish"),children:[(0,he.jsx)(pi,{name:I?"edit":"share"}),I?"Yay\u0131n\u0131m":"Yay\u0131mla"]})]}),(0,he.jsx)("nav",{className:"ex-tabs","aria-label":"Adalar\u0131 s\u0131rala",children:Nx.map((Y,re)=>(0,he.jsx)("button",{"aria-pressed":re===l,onClick:()=>G(re),children:Y},re))}),le&&(0,he.jsxs)("div",{className:"ex-error",role:"status",children:[le,(0,he.jsx)("button",{disabled:!!_,onClick:()=>fe(),children:"Yenile"})]}),r&&(0,he.jsx)("div",{className:"ex-cards",children:X.slice(0,u).map(Y=>{let re=o.has(Y.id),ue=Y.likes||0,W=Y.id==="papatya"?"sunset":Y.id==="ayaz"?"night":Y.world?.time;return(0,he.jsxs)("article",{className:"ex-card",children:[(0,he.jsxs)("button",{className:"ex-open","aria-label":Y.name+" adas\u0131n\u0131 ziyaret et",onClick:()=>ie(Y),children:[(0,he.jsxs)("span",{className:"ex-view","data-sky":W,children:[(0,he.jsx)(yd,{entry:Y}),(Y.example||Y.mine)&&(0,he.jsx)("small",{children:Y.mine?"Benim":"\xD6rnek"})]}),(0,he.jsx)("span",{className:"ex-truncate",children:Y.name})]}),(0,he.jsx)("button",{className:"ex-icon ex-bookmark","aria-label":Y.name+(re?" favorilerden \xE7\u0131kar":" favorilere ekle"),"aria-pressed":re,onClick:()=>se(Y.id),children:(0,he.jsx)(pi,{name:"bookmark",filled:re})}),(0,he.jsx)("button",{className:"ex-vote","aria-label":Y.name+(Y.mine?" benim adam":Y.liked?" be\u011Feniyi geri al":" be\u011Fen")+" \xB7 "+ue,title:"T\xFCm zamanlarda "+(Y.total||0)+" be\u011Feni","aria-pressed":!!Y.liked,disabled:!!_||N||!!Y.mine,onClick:()=>fe("vote",{id:Y.id,value:!Y.liked}),children:(0,he.jsxs)("span",{children:[(0,he.jsx)(pi,{name:"heart",filled:!!Y.liked}),_===Y.id?"\u2026":ue.toLocaleString("tr-TR")]})})]},Y.id)})}),!X.length&&r&&(0,he.jsx)("p",{className:"ex-empty",children:l===2?"Adalar\u0131n sa\u011F \xFCst\xFCndeki yer imiyle favorilerini buraya ekleyebilirsin.":"Bu hafta hen\xFCz payla\u015F\u0131lan ada yok."}),X.length>u&&(0,he.jsx)("button",{className:"ex-show",onClick:()=>f(Y=>Y+12),children:"Daha fazla g\xF6ster"}),(0,he.jsx)("p",{className:"ex-foot",children:"Yeni oylama her pazartesi ba\u015Flar. \xD6rnek adalar s\u0131ralamaya girmez."}),(0,he.jsxs)("button",{className:"ex-show",onClick:()=>v("archive"),children:[(0,he.jsx)(pi,{name:"trophy"})," \u015E\xF6hretler Salonu"]})]}),M&&(0,he.jsx)("aside",{className:"ex-message",role:"status",children:M}),m==="publish"&&(0,he.jsx)(Oc,{title:I?"Yay\u0131n\u0131m":"Adan\u0131 yay\u0131mla",close:Z,children:s?(0,he.jsx)("p",{children:"Deneme adalar\u0131 yay\u0131mlanamaz. Kendi adan\u0131 oyundaki Benim D\xFCnyam ekran\u0131ndan payla\u015Fabilirsin."}):n.unlocked?(0,he.jsxs)(he.Fragment,{children:[(0,he.jsxs)("p",{children:[(0,he.jsx)("strong",{children:t.name})," ad\u0131n\u0131 ve yerle\u015Ftirdi\u011Fin dekorlar\u0131 herkes g\xF6rebilir. Ada ad\u0131nda ki\u015Fisel bilgi kullanma. Taray\u0131c\u0131 verilerini silersen yay\u0131n\u0131 y\xF6netme eri\u015Fimini kaybedersin."]}),(0,he.jsx)("p",{children:"Yeni oylama her pazartesi ba\u015Flar. D\xFCzenlemelerini g\xF6stermek i\xE7in adan\u0131 tekrar yay\u0131mla."}),le&&(0,he.jsx)("p",{role:"alert",children:le}),(0,he.jsxs)("button",{className:"ex-action",disabled:!!_||N,onClick:()=>fe("publish",{world:t}),children:[(0,he.jsx)(pi,{name:"share"}),_==="publish"?"Yay\u0131mlan\u0131yor\u2026":I?"Yay\u0131n\u0131 g\xFCncelle":"Herkese a\xE7\u0131k yay\u0131mla"]}),I&&(0,he.jsx)("button",{disabled:!!_||N,className:"ex-delete",onClick:()=>v("remove"),children:"Yay\u0131ndan kald\u0131r"})]}):(0,he.jsx)("p",{children:"Adan\u0131 yay\u0131mlamak i\xE7in ilk 10 b\xF6l\xFCm\xFC tamamla."})}),m==="remove"&&(0,he.jsxs)(Oc,{title:"Yay\u0131ndan kald\u0131r",close:Z,children:[(0,he.jsx)("p",{children:"Adan ke\u015Fiften kalkacak. Cihaz\u0131ndaki d\xFCzenin korunacak."}),le&&(0,he.jsx)("p",{role:"alert",children:le}),(0,he.jsx)("button",{className:"ex-action ex-remove",disabled:!!_||N,onClick:()=>fe("remove"),children:"Yay\u0131ndan kald\u0131r"}),(0,he.jsx)("button",{className:"ex-delete",onClick:Z,children:"Vazge\xE7"})]}),m==="archive"&&(0,he.jsxs)(Oc,{title:"\u015E\xF6hretler Salonu",close:Z,children:[(0,he.jsx)("p",{children:"Her hafta en \xE7ok be\u011Fenilen \xFC\xE7 oyuncu adas\u0131 burada yer al\u0131r."}),!r?.archive?.length&&(0,he.jsx)("p",{className:"ex-empty",children:"\u0130lk sonu\xE7lar hen\xFCz a\xE7\u0131klanmad\u0131."}),r?.archive?.map(Y=>(0,he.jsxs)("section",{className:"ex-history",children:[(0,he.jsxs)("h3",{children:[Y.year," \xB7 ",Y.week,". Hafta"]}),(0,he.jsx)(_d,{open:ie,entries:Y.winners})]},Y.year+"-"+Y.week))]})]})}var j=gi(hs(),1),Vc={"9:16":[900,1600],"1:1":[1200,1200],"16:9":[1600,900]};function Ox(i){let[e,t]=(0,et.useState)(null),[n,s]=(0,et.useState)(null);return n?(0,j.jsx)(bd,{...i,visitor:n,exit:()=>s(null)},"visit"):e?(0,j.jsx)(zc,{exit:()=>t(null),visit:s,owned:e.world,rights:e.rights,trial:!!i.trial}):(0,j.jsx)(bd,{...i,discover:(r,a)=>t({world:r,rights:a})})}var Bx=[ur[0],"Adalar",...ur.slice(1,-1)],nl=i=>i?"Ada "+i:"Ana ada";function bd({visitor:i,discover:e,trial:t,save:n,feedback:s,exit:r,play:a,example:o,loading:c,notice:l}){let[h]=(0,et.useState)(()=>t||o?ds():hl(n,Fc())),u=t&&Qo.find(q=>q.id===t),[f,m]=(0,et.useState)(!1),v=t?cr+"-try-"+t:o?cr+"-preview-"+Number(f):cr,[_,p]=(0,et.useState)(()=>i?.world||ml(v,h,u?()=>u.world:void 0)),[d,S]=(0,et.useState)("watch"),[M,x]=(0,et.useState)(""),[b,w]=(0,et.useState)(ur[0]),[E,C]=(0,et.useState)(null),[y,g]=(0,et.useState)(null),[T,I]=(0,et.useState)(""),[D,N]=(0,et.useState)(!1),[k,X]=(0,et.useState)(!1),[ie,G]=(0,et.useState)(!0),[se,fe]=(0,et.useState)(!1),[Z,le]=(0,et.useState)(!1),[Y,re]=(0,et.useState)(0),[ue,W]=(0,et.useState)("9:16"),[U,H]=(0,et.useState)(null),[J,$]=(0,et.useState)(!1),[de,we]=(0,et.useState)(null),[L,ke]=(0,et.useState)(new Date().getHours()),Fe=(0,et.useRef)(),Pe=(0,et.useRef)(),Ae=(0,et.useRef)(),je=(0,et.useRef)(),Te=(0,et.useRef)(),Ve=(0,et.useRef)(),xt=(0,et.useRef)(0),tt=(0,et.useRef)([]),P=(0,et.useRef)(),A=d==="photo",z=d==="edit",ne=h.unlocked&&!i,oe=Math.max(0,_.focus),ee=_.sizes[oe],Oe=b==="Adalar",ye=ta(de||_.time,L),Re=ye==="night",De=_.items.find(q=>q.id===E),xe=Object.values(Ht).filter(q=>q.category===b).sort((q,me)=>Number(h.available.has(me.kind))-Number(h.available.has(q.kind)));function be(q,me=!1){me&&(tt.current=[...tt.current.slice(-19),{sides:_.sides,items:_.items,next:_.next,focus:_.focus,sizes:_.sizes,themes:_.themes,theme:_.theme,view:_.view}]),ne&&N(!nh(v,q)),p(q)}function He(q){G(!1),be({..._,view:q})}function Le(){C(null),g(null),I("")}function Ee(q="watch"){Le(),x(""),S(q),X(!1),G(!1),we(null)}function Je(){U?H(null):M?x(""):k?X(!1):y||De?Le():A||z?Ee():_.focus>=0?F(-1):r()}function F(q){Le(),G(!1),be({..._,focus:q,view:zi})}function ge(q,me){if(A||z&&!Oe)return!1;let ct=Te.current;if(_.focus<0&&_.sides>0){let Ze=ct.siteAt(q,me);if(Ze>=0)return F(Ze),!0}if(i){let Ze=ct.hitInfo(q,me),st=Ht[Ze];if(st)return I(st.name+" \xB7 "+(h.available.has(Ze)?"Envanterinde":ul(st,h))),!0}return!1}function Me(){let q=$c(_,oe,h);q&&(Le(),be({...q,focus:oe,view:zi},!0),s.touch(),s.preview())}function Ne(){let q=Kc(_,h);q&&(Le(),be({...q,focus:-1,view:zi},!0),I(nl(q.sides)+" k\xF6pr\xFCyle ba\u011Fland\u0131."),s.touch(),s.preview())}function pe(){let q=!f,me=cr+"-preview-"+Number(q),ct=ml(me,h,q?()=>o(h):void 0);Ee(),m(q),N(!1),tt.current=[],p(ct)}function ae(q){let me=ia(_,q,h);if(!me){I("Buraya s\u0131\u011Fm\u0131yor. \xC7imenlerde bo\u015F bir yer se\xE7.");return}be(me,!0),Le(),C(q.id||_.next),Te.current.pop(q.id||_.next),s.touch(),s.preview()}function Ue(q){g(q),C(null),G(!1),I("")}function $e(){let q=tt.current.pop();q&&(Le(),be({..._,...q}))}function ft({action:q}){q==="move"&&Ue(De),q==="copy"&&Ue({...De,id:0}),q==="reset"&&ae({...De,turn:(De.turn+1)%8}),q==="trash"&&(be({..._,items:_.items.filter(me=>me.id!==De.id)},!0),Le())}Ve.current={state:_,editing:z&&!Oe,tap:ge,blocked:!!M||!!U||J||Z,tool:y,rights:h,suppress:xt,drop:ae,select:C,hidden:k,show:()=>X(!1),camera:He,reset:()=>He(zi),back:Je},(0,et.useLayoutEffect)(()=>{if(Z)return;let q;try{if(!se&&!Ae.current.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"})){fe(!0);return}let me=Te.current=se?rh(Ae.current,Pe.current,je.current):jo(Ae.current,Pe.current,je.current,()=>fe(!0));q=ld(Fe.current,me,Ve)}catch(me){se?(console.error(me),le(!0)):fe(!0)}return()=>{q?.(),Te.current?.dispose(),Te.current=null}},[Y,Z,se]),(0,et.useLayoutEffect)(()=>{if(Te.current)try{Te.current.update(_,ye,d,E)}catch(q){se?(console.error(q),le(!0)):fe(!0)}},[_,ye,d,E,Y,ue,se]),(0,et.useLayoutEffect)(()=>{z&&P.current&&Te.current&&(P.current.scrollLeft=0,Te.current.thumbnails(P.current.querySelectorAll("[data-kind]")))},[b,z,Y,se]),(0,et.useLayoutEffect)(()=>{z&&Oe&&Fe.current?.querySelector('.g-locations [aria-pressed="true"]')?.scrollIntoView({block:"nearest",inline:"nearest"})},[z,Oe,_.focus,_.sides]),(0,et.useEffect)(()=>{Te.current?.pause(!!M||!!U||J)},[M,U,J,Y,se]),(0,et.useEffect)(()=>{if(!T)return;let q=setTimeout(()=>I(""),2550);return()=>clearTimeout(q)},[T]),(0,et.useEffect)(()=>{let q=Ze=>{Ze.key==="Escape"&&Ve.current.back()},me=()=>{document.hidden||ke(new Date().getHours())},ct=setInterval(me,6e4);return document.addEventListener("visibilitychange",me),window.addEventListener("keydown",q),()=>{clearInterval(ct),window.removeEventListener("keydown",q),document.removeEventListener("visibilitychange",me)}},[]),(0,et.useEffect)(()=>()=>{U&&URL.revokeObjectURL(U.href)},[U]),(0,et.useEffect)(()=>{let q=document.querySelector('meta[name="theme-color"]'),me=q?.content;return q&&(q.content=Re?"#102559":"#9bdafb"),()=>{q&&(q.content=me)}},[Re]);async function lt(){if(!J){$(!0);try{let[q,me]=Vc[ue],ct=await Te.current.capture(q,me),Ze=new File([ct],"Adacik-"+ue.replace(":","x")+".png",{type:"image/png"}),st=!1;try{st=!!navigator.share&&!!navigator.canShare?.({files:[Ze]})}catch{}H({href:URL.createObjectURL(ct),file:Ze,share:st})}catch{I("Foto\u011Fraf haz\u0131rlanamad\u0131. Tekrar dene.")}finally{$(!1)}}}if(Z)return(0,j.jsxs)("main",{className:"garden g-error",children:[(0,j.jsx)("h1",{children:"Benim D\xFCnyam"}),(0,j.jsx)("p",{children:"Ada g\xF6r\xFCn\xFCm\xFC y\xFCklenemedi. Tekrar deneyebilirsin."}),(0,j.jsx)("button",{className:"gp",onClick:()=>{le(!1),fe(!1),re(q=>q+1)},children:"Tekrar dene"}),(0,j.jsx)("button",{onClick:r,children:"Geri d\xF6n"})]});let[te,ce]=Vc[ue],Se=Math.abs(_.view.angle)>.02||Math.abs(_.view.zoom-1)>.01,_e=Re?"moon":"sun",Ge=T||l||(D?"Cihaz kayd\u0131 kapal\u0131. Bu d\xFCzen oturum boyunca saklan\u0131r.":"");return(0,j.jsxs)("main",{ref:Fe,className:["garden","g-"+d,Re?"g-dark":"",k?"g-hidden":""].join(" "),style:{"--frame":te/ce},onContextMenu:q=>q.preventDefault(),children:[(0,j.jsx)("section",{className:"g-window",children:(0,j.jsxs)("div",{className:"g-view",children:[(0,j.jsx)("canvas",{ref:Pe,"aria-hidden":"true",className:"g-sky"}),(0,j.jsx)("canvas",{ref:Ae,"data-renderer":se?"2d":"3d","data-orbit":"",className:"g-gl","aria-label":"Adan\u0131 s\xFCr\xFCkleyerek \xE7evir, iki parmakla yak\u0131nla\u015F. \xC7ift dokunarak ba\u015Flang\u0131\xE7 a\xE7\u0131s\u0131na d\xF6n."},Y+(se?"-2d":"-3d")),(0,j.jsx)("span",{ref:je,className:"g-mark",hidden:!0}),A&&(_.stamp||_.brand)&&(0,j.jsxs)("div",{className:"g-sign",children:[_.stamp&&_.name,_.brand&&(0,j.jsx)("small",{children:"ADACIK"})]})]})}),!k&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)("header",{className:"g-head",children:[(0,j.jsx)(qn,{icon:A?"close":o&&!z?"island":"back",label:A?"Foto\u011Fraf modundan \xE7\u0131k":o&&!z?"\xD6rnekler":"Geri",click:o&&!A&&!z?()=>x("examples"):Je}),(0,j.jsx)("h1",{children:A?"Foto\u011Fraf modu":i?"Ada ziyareti":"Benim D\xFCnyam"}),A?(0,j.jsx)(qn,{icon:"eye",label:"Ara\xE7lar\u0131 gizle",click:()=>X(!0)}):(0,j.jsx)(qn,{icon:"camera",label:"Foto\u011Fraf modu",click:()=>Ee("photo")})]}),!A&&(0,j.jsxs)("div",{className:"g-namebar",children:[_.focus>=0&&_.sides>0?(0,j.jsxs)("button",{className:"g-chip g-name g-all",onClick:()=>F(-1),children:[(0,j.jsx)(Tt,{name:"island"}),nl(oe)," \xB7 T\xFCm\xFC"]}):(0,j.jsxs)("button",{className:"g-chip g-name",disabled:!ne,onClick:()=>x("name"),children:[(0,j.jsx)("span",{children:_.name}),ne&&(0,j.jsx)(Tt,{name:"edit"})]}),Se&&(0,j.jsx)(qn,{icon:"center",label:"A\xE7\u0131y\u0131 s\u0131f\u0131rla",click:()=>He(zi)})]}),!z&&!A&&(0,j.jsxs)("footer",{className:"g-main",children:[ie&&ne&&!_.sides&&(0,j.jsx)(hd,{}),i?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("p",{className:"g-guide",children:_.sides&&_.focus<0?"Yak\u0131ndan g\xF6rmek i\xE7in bir adaya dokun.":"Bir dekora dokun, nas\u0131l kazan\u0131ld\u0131\u011F\u0131n\u0131 g\xF6r."}),i.example&&(0,j.jsx)("a",{className:"gp",href:"?deneme="+i.id,children:"D\xFCzenlemeyi dene"}),(0,j.jsxs)("button",{className:"g-discover g-chip",onClick:r,children:[(0,j.jsx)(Tt,{name:"compass"})," Ke\u015Ffet\u2019e d\xF6n"]})]}):ne?(0,j.jsxs)("div",{className:"g-nav",children:[(0,j.jsx)(qn,{label:"D\xFCnya temas\u0131",icon:"seed",click:()=>x("theme")}),(0,j.jsxs)("button",{className:"gp",onClick:()=>Ee("edit"),children:[(0,j.jsx)(Tt,{name:"hammer"})," D\xFCzenle"]}),(0,j.jsx)(qn,{label:"G\xFCn\xFCn saati",icon:_e,click:()=>x("time")})]}):(0,j.jsxs)("div",{className:"g-gate",children:[(0,j.jsxs)("p",{children:[(0,j.jsx)(Tt,{name:"lock"})," \u0130lk 10 b\xF6l\xFCm\xFC bitir, adan\u0131 d\xFCzenle."]}),(0,j.jsxs)("button",{className:"gp",disabled:c,onClick:a,children:[c?"A\xE7\u0131l\u0131yor\u2026":"Oyna \xB7 "+h.done+" / 10"," ",(0,j.jsx)(Tt,{name:"next"})]})]}),!o&&!i&&(0,j.jsxs)("button",{className:"g-discover g-chip",onClick:()=>e(_,h),children:[(0,j.jsx)(Tt,{name:"compass"})," Ke\u015Ffet"]}),t&&!i&&(0,j.jsxs)("button",{className:"g-trial",onClick:()=>x("trial"),children:["Deneme alan\u0131 \xB7 \xD6rnekleri de\u011Fi\u015Ftir ",(0,j.jsx)(Tt,{name:"next"})]}),o&&(0,j.jsxs)("button",{className:"g-switch",onClick:pe,children:[f?"Ba\u015Flang\u0131\xE7 adas\u0131na d\xF6n":"\xD6rnek k\xF6y\xFC a\xE7",(0,j.jsx)(Tt,{name:"next"})]})]}),z&&(0,j.jsxs)("section",{className:"g-sheet","aria-label":"Dekorasyon paneli",children:[(0,j.jsxs)("header",{children:[(0,j.jsx)("h2",{children:"Dekorasyonlar"}),(0,j.jsx)("button",{"aria-label":"D\xFCzenlemeyi geri al",className:"g-revert",disabled:!tt.current.length,onClick:$e,children:(0,j.jsx)(Tt,{name:"undo"})}),(0,j.jsx)("button",{className:"gp",onClick:()=>Ee(),children:"Bitti"})]}),(0,j.jsx)("div",{className:"g-cats",children:Bx.map(q=>(0,j.jsxs)("button",{"aria-pressed":b===q,onClick:me=>{Le(),w(q),me.currentTarget.scrollIntoView({block:"nearest",inline:"nearest"})},children:[q===ur[0]&&(0,j.jsx)(Tt,{name:"seed"}),q]},q))}),b==="Adalar"?(0,j.jsxs)("div",{className:"g-land",children:[(0,j.jsxs)("div",{className:"g-locations",children:[_.sides>0&&(0,j.jsx)("button",{"aria-pressed":_.focus<0,onClick:()=>F(-1),children:"T\xFCm\xFC"}),Array.from({length:_.sides+1},(q,me)=>(0,j.jsxs)("button",{"aria-pressed":_.focus===me||!_.sides,onClick:()=>F(me),children:[(0,j.jsx)("i",{style:{background:Qn[_.themes[me]].sky}}),nl(me)]},me))]}),(0,j.jsxs)("div",{className:"g-growth",children:[(0,j.jsxs)("div",{children:[(0,j.jsxs)("b",{children:[nl(oe)," \xB7 ",hr[ee].toLocaleString("tr-TR"),"\xD7"]}),(0,j.jsx)("small",{children:ee===hr.length-1?"En geni\u015F alan":ee<h.maxSize?"Yeni alan \xB7 "+hr[ee+1].toLocaleString("tr-TR")+"\xD7":h.total.toLocaleString("tr-TR")+" / "+cl[ee+1].toLocaleString("tr-TR")+" y\u0131ld\u0131z"})]}),(0,j.jsx)("button",{className:"g-theme-btn",onClick:()=>x("theme"),children:"Tema"}),(0,j.jsx)("button",{className:"gp",disabled:ee>=h.maxSize,onClick:Me,children:"B\xFCy\xFCt"})]})]}):(0,j.jsx)("div",{ref:P,className:"g-items "+(xe.length>4?"g-more":""),children:xe.map(q=>{let me=h.available.has(q.kind);return(0,j.jsxs)("button",{"data-decor":q.kind,className:"g-tile "+(me?"":"g-locked"),"aria-pressed":y?.kind===q.kind||De?.kind===q.kind,onClick:ct=>{if(!(ct.detail&&performance.now()<xt.current)){if(!me){I(ul(q,h));return}Ue({id:0,kind:q.kind,turn:0})}},children:[(0,j.jsx)("canvas",{"data-kind":q.kind,"aria-hidden":"true"}),q.name,!me&&(0,j.jsx)("span",{children:(0,j.jsx)(Tt,{name:"lock"})})]},q.kind)})}),(0,j.jsx)("div",{className:"g-actions",children:De?[["move","Ta\u015F\u0131"],["reset","D\xF6nd\xFCr"],["copy","\xC7o\u011Falt"],["trash","Kald\u0131r"]].map(([q,me])=>(0,j.jsxs)("button",{onClick:()=>ft({action:q}),children:[(0,j.jsx)(Tt,{name:q}),me]},q)):y?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)("span",{children:[Ht[y.kind].name," i\xE7in bir yer se\xE7"]}),(0,j.jsx)("button",{onClick:Le,children:"Vazge\xE7"})]}):b!=="Adalar"?(0,j.jsx)("span",{children:"Dekoru adaya s\xFCr\xFCkle veya se\xE7ip bir yere dokun."}):h.maxSides===0?(0,j.jsxs)("span",{children:["Yan adalar \xB7 Bahar\u2019da ",h.stars," / 1.000 y\u0131ld\u0131z"]}):_.sides<h.maxSides?(0,j.jsxs)("button",{className:"g-add",onClick:Ne,children:["+ Yan ada ekle \xB7 ",_.sides," / 8"]}):(0,j.jsx)("span",{children:"8 yan ada ba\u011Fl\u0131 \xB7 D\xFCzenlemek i\xE7in birini se\xE7."})})]}),A&&(0,j.jsxs)("footer",{className:"g-camera",children:[(0,j.jsx)("div",{children:Object.keys(Vc).map(q=>(0,j.jsx)("button",{"aria-pressed":q===ue,onClick:()=>W(q),children:q},q))}),(0,j.jsxs)("section",{children:[(0,j.jsx)(qn,{label:"Foto\u011Fraf \u0131\u015F\u0131\u011F\u0131",icon:_e,click:()=>x("time")}),(0,j.jsx)("button",{className:"g-shutter",onClick:lt,"aria-label":"Foto\u011Fraf \xE7ek",disabled:J}),(0,j.jsx)(qn,{label:"Foto\u011Fraf imzas\u0131",click:()=>x("sign"),children:"Aa"})]})]})]}),M&&(0,j.jsx)("div",{className:"g-dim",onClick:q=>{q.target===q.currentTarget&&x("")},children:(0,j.jsxs)("section",{role:"dialog","aria-modal":"true",className:"g-panel",children:[(0,j.jsxs)("header",{children:[(0,j.jsx)("h2",{children:{name:"Adan\u0131n ad\u0131",theme:"D\xFCnya temas\u0131",time:"G\xFCn\xFCn saati",sign:"Foto\u011Fraf imzas\u0131",examples:"\xD6rnek adalar",trial:"Deneme alan\u0131",resetTrial:"\xD6rnek s\u0131f\u0131rlans\u0131n m\u0131?"}[M]}),(0,j.jsx)(qn,{icon:"close",label:"Kapat",click:()=>x("")})]}),M==="name"&&(0,j.jsxs)("form",{onSubmit:q=>{q.preventDefault();let me=fl(q.target.elements.title.value);if(!me){I("Adana bir isim ver.");return}be({..._,name:me}),x("")},children:[(0,j.jsx)("input",{autoFocus:!0,onFocus:q=>q.target.select(),"aria-label":"Adan\u0131n ad\u0131",name:"title",required:!0,maxLength:22,defaultValue:_.name}),(0,j.jsx)("button",{className:"gp",children:"Kaydet"})]}),M==="theme"&&(0,j.jsx)("div",{className:"g-themes",children:Qn.map((q,me)=>(0,j.jsxs)("button",{"aria-pressed":me===_.themes[oe],onClick:()=>{if(!h.themes[me]){I(Qn[me-1].name+" \xB7 500 y\u0131ld\u0131z gerekli.");return}be(jc(_,oe,me,h),z),x("")},children:[(0,j.jsx)("i",{style:{background:q.sky}}),q.name,!h.themes[me]&&(0,j.jsx)(Tt,{name:"lock"})]},me))}),M==="time"&&ll.map(([q,me])=>(0,j.jsxs)("button",{className:"g-option","aria-pressed":(de||_.time)===q,onClick:()=>{A?we(q):be({..._,time:q}),x("")},children:[me,(de||_.time)===q&&(0,j.jsx)(Tt,{name:"check"})]},q)),M==="sign"&&[["stamp","Ada ad\u0131"],["brand","Adac\u0131k logosu"]].map(([q,me])=>(0,j.jsxs)("button",{className:"g-option","aria-pressed":_[q],onClick:()=>be({..._,[q]:!_[q]}),children:[me,_[q]&&(0,j.jsx)(Tt,{name:"check"})]},q)),M==="trial"&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("p",{children:"Her \xF6rne\u011Fi ayr\u0131 d\xFCzenleyebilirsin. Bu de\u011Fi\u015Fiklikler kendi adan\u0131 etkilemez."}),[["start","Ba\u015Flang\u0131\xE7 adas\u0131"],["village","\xC7i\xE7ekli \xB7 Geli\u015Fmi\u015F k\xF6y"],["legend","Bulutk\xF6y \xB7 8 yan ada"],["ayaz","Ayaz \xB7 Gece"]].map(([q,me])=>(0,j.jsxs)("a",{className:"g-option",href:"?deneme="+q,children:[me,(0,j.jsx)(Tt,{name:t===q?"check":"next"})]},q)),(0,j.jsx)("button",{className:"g-option",onClick:()=>x("resetTrial"),children:"Bu \xF6rne\u011Fi s\u0131f\u0131rla"}),(0,j.jsxs)("a",{className:"g-option",href:"./",children:["Oyuna d\xF6n",(0,j.jsx)(Tt,{name:"next"})]})]}),M==="resetTrial"&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("p",{children:"Bu \xF6rnekte yapt\u0131\u011F\u0131n de\u011Fi\u015Fiklikler silinecek."}),(0,j.jsx)("button",{className:"g-option",onClick:()=>{be(u?.world||ki()),tt.current=[],x("")},children:"S\u0131f\u0131rla"})]}),M==="examples"&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("p",{children:"Bu denemede t\xFCm dekorlar a\xE7\u0131k. \u0130ki adadaki de\u011Fi\u015Fiklikler ayr\u0131 saklan\u0131r."}),(0,j.jsxs)("button",{className:"g-option",onClick:pe,children:[f?"Ba\u015Flang\u0131\xE7 adas\u0131na d\xF6n":"\xD6rnek k\xF6y\xFC a\xE7",(0,j.jsx)(Tt,{name:"next"})]})]})]})}),U&&(0,j.jsxs)("div",{className:"g-dim g-shot",children:[(0,j.jsx)("img",{src:U.href,alt:"Adan\u0131n kaydedilecek foto\u011Fraf\u0131"}),(0,j.jsxs)("div",{children:[(0,j.jsx)(qn,{icon:"close",label:"Foto\u011Fraf\u0131 kapat",click:()=>H(null)}),(0,j.jsxs)("a",{href:U.href,className:"gp",download:U.file.name,children:[(0,j.jsx)(Tt,{name:"downfile"})," Kaydet"]}),U.share&&(0,j.jsxs)("button",{className:"gp",onClick:async()=>{try{await navigator.share({files:[U.file]})}catch(q){q.name!=="AbortError"&&I("Payla\u015F\u0131m a\xE7\u0131lamad\u0131. Foto\u011Fraf\u0131 kaydedebilirsin.")}},children:[(0,j.jsx)(Tt,{name:"share"})," Payla\u015F"]})]})]}),Ge&&(0,j.jsx)("p",{role:"status",className:"g-notice",children:Ge})]})}export{Ox as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
