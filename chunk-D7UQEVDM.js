import{a as Hc,b as hs,c as Gc}from"./chunk-Z62LN4UP.js";import{b as gi,e as Qn}from"./chunk-QPMGLWFI.js";var Ke=gi(Hc(),1);var Wc={day:["#80cdf6","#a1e6ff","#8eddf2","#b6eff9"],dawn:["#a6b7ed","#ffdfce","#ffc6a4","#ffe6c6"],sunset:["#776fc5","#f098a8","#ffbd7e","#fedca1"],night:["#001033","#0c2f7a","#2546a5","#4c56ae"]},Xc=["","#fac381","#c3d9fb","#ffadd8","#ffd88d","#36e7d6","#9877ea","#ff7654","#4e65c7","#ffedab"];function qc(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var or=(i,e,t)=>i+t*(e-i),lr=i=>i<=0?0:i>=1?1:i*i*(3-i*2),sl=new Map;function Md(i){let e=i==="dawn"?"sunset":i;if(sl.has(e))return sl.get(e);let t=qc(138),n=Float32Array.from({length:4096},()=>t()-.5);function s(u,f){let m=Math.floor(u),_=Math.floor(f),M=m+64*_&4095,p=lr(u-m),h=lr(f-_);return or(or(n[M],n[M+1&4095],p),or(n[M+64&4095],n[M+65&4095],p),h)}let r=document.createElement("canvas");r.width=256,r.height=144;let a=r.getContext("2d"),o=a.createImageData(r.width,r.height),c=[[129,91,91,21],[154,86,43,29],[92,77,42,37],[115,69,39,41],[137,66,29,28],[56,86,27,25],[76,87,33,26],[179,82,27,23],[202,90,27,14],[114,94,29,19],[148,87,19,18]],[l,d]=i==="night"?[[35,62,136],[173,173,254]]:i==="day"?[[155,182,222],[255,254,249]]:[[137,122,182],[255,234,204]];for(let u=0;u<r.height;u++)for(let f=0;f<r.width;f++){let m=12*s(f/21,u/20)+6*s(f/9,u/10)+2*s(f/4,u/4),_=f+m,M=u+7*s(u/10,f/7)+.55*m,p=0,h=.55;for(let x=0;x<c.length;x++){let y=c[x],b=(_-y[0])/y[2],E=(M-y[1])/y[3],C=b*b+E*E;if(C>2.4)continue;let v=lr(1.21-.81*C);p+=(1-p)*(.12*lr(1-C*.42)+v*.9);let g=.56-.54*E-.22*b+m*.028;h=or(h,g,v*.88)}let S=lr(h+(78-u)/94),w=(u*r.width+f)*4;for(let x=0;x<3;x++)o.data[w+x]=or(l[x],d[x],S);o.data[w+3]=255*p*(.56+.44*S)}return a.putImageData(o,0,0),sl.set(e,r),r}function Qr(i,e,t,n,s,r){let a=i.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,s),a.addColorStop(.4,s+"70"),a.addColorStop(1,s+"00"),i.globalAlpha=r,i.fillStyle=a,i.fillRect(e-n,t-n,n*2,n*2),i.globalAlpha=1}function Sd(i,e,t,n){let s=qc(1479),r=e*.52,a=t*.128,o=n*.055,c=Math.min(750,Math.round(280*e*t/(n*n)));i.fillStyle="#fff";for(let d=0;d<c;d++){let u=e*s(),f=t*s();if((r-u)**2+(a-f)**2<o*o*1.16)continue;let m=n*(78e-5+.0012*s()**3);if(i.globalAlpha=(.42+.58*s())*(1-f/t*.72),i.beginPath(),i.arc(u,f,m,0,2*Math.PI),i.fill(),m>n*.00181){i.save(),i.translate(u,f),i.scale(m,m),Qr(i,0,0,11,"#afc9ff",.32*(1-f/t)),i.fillStyle="#fff",i.globalAlpha=1-f/t,i.beginPath();for(let _=0;_<4;_++)i.lineTo(0,-5),i.lineTo(.6,-.6),i.rotate(Math.PI/2);i.fill(),i.restore()}}Qr(i,r,a,o*4.8,"#abc3ff",.3),i.save(),i.translate(r,a),i.rotate(.73),i.scale(o,o);let l=Math.acos(.17);i.beginPath(),i.arc(0,0,1,l-Math.PI,Math.PI-l),i.arc(-.34,0,1,l,-l,!0),i.fillStyle="#fffef4",i.shadowColor="#e8efff",i.shadowBlur=o*.37,i.fill(),i.restore()}function wd(i,e,t,n,s){let r=-.08*n,a=t*.048;Qr(i,r,a,n*.8,"#fff2d5",.91),Qr(i,r,a,n*.35,"#fffbea",.95),i.save(),i.translate(r,a),i.globalCompositeOperation="screen";for(let[o,c]of[[.38,.045],[.56,.085],[.7,.027],[.94,.12],[1.18,.03]]){i.save(),i.rotate(o);let l=i.createLinearGradient(0,0,.66*n,0);l.addColorStop(0,"#fff4ce"),l.addColorStop(1,"#fff4ce00"),i.fillStyle=l,i.globalAlpha=.065;for(let d=1;d<=6;d++)i.beginPath(),i.moveTo(0,0),i.lineTo(.79*n,-c*n*d*.17),i.lineTo(.79*n,c*n*d*.17),i.fill();i.restore()}if(i.restore(),s!=="sunset")for(let[o,c,l,d]of[[.738,.225,.045,-.2],[.797,.244,.038,.06]])i.save(),i.translate(e*o,t*c),i.rotate(d),i.scale(l*n,l*n),i.fillStyle="#fffef4",i.beginPath(),i.moveTo(-.54,.05),i.quadraticCurveTo(-.27,-.12,0,.05),i.quadraticCurveTo(.23,-.14,.54,.03),i.quadraticCurveTo(.2,-.01,.05,.16),i.lineTo(-.07,.16),i.quadraticCurveTo(-.22,0,-.54,.05),i.fill(),i.restore()}function ea(i,e,t=0){let n=i.getContext("2d"),{width:s,height:r}=i;if(!s||!r)return;n.save();let a=Math.min(s,r),o=n.createLinearGradient(0,0,0,r);(Wc[e]||Wc.day).forEach((f,m)=>o.addColorStop([0,.47,.78,1][m],f)),n.fillStyle=o,n.fillRect(0,0,s,r);let l=e==="night";Xc[t]&&(n.globalAlpha=l?.13:.32,n.fillStyle=Xc[t],n.fillRect(0,0,s,r),n.globalAlpha=1),l?Sd(n,s,r,a):wd(n,s,r,a,e);let d=Md(e);function u(f,m,_,M,p=1,h=1){n.save(),n.globalAlpha=M;let S=a*_;n.translate(f*s,m*r),n.scale(p,h),n.drawImage(d,-S*.5,-S*.282,S,S*.563),n.restore()}l||(u(.025,.206,.61,.28,-1,.62),u(0,.18,.52,.97),u(1,.18,.42,.54,-1)),u(.943,.316,.45,.45,-1,.62),u(1.015,.31,.52,.66,-1),u(-.06,.52,.43,.48),u(.922,.766,.67,.4,1,.6),u(1.02,.73,.68,.95,-1),u(.103,.853,.59,.31,-1,.6),u(-.03,.815,.73,.92),u(1,.865,.49,.44),u(.01,1.014,.82,.84,-1),u(1,1.015,.76,.87),n.restore()}var rl={sapling:[[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29],[0,0,63.79,96.12,20.29]],daisy:[[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4],[128,0,64.53,75.03,50.4]],oak:[[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48],[256,0,63.81,96.15,18.48]],pine:[[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3],[384,0,63.49,95.38,24.3]],sakura:[[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62],[512,0,63.76,95.57,22.62]],mushroom:[[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4],[640,0,65.05,82.9,50.4]],rock:[[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4],[768,0,62.43,72.4,50.4]],cottage:[[896,0,64,83.05,21.02],[1024,0,64,81.26,19.49],[1152,0,66.66,84.63,21.3],[1280,0,64,81.2,21.44],[1408,0,64,87.12,22.65],[0,128,64,81.2,21.44],[128,128,60.78,81.96,25.73],[256,128,64,79.98,21.02]],well:[[384,128,62.62,87.14,33.15],[512,128,64,86.69,34.58],[640,128,64,85.81,37.4],[768,128,64,86.69,34.58],[384,128,62.62,87.14,33.15],[512,128,64,86.69,34.58],[640,128,64,85.81,37.4],[768,128,64,86.69,34.58]],mill:[[896,128,64,86.76,24.55],[1024,128,67.28,85.24,21.02],[1152,128,63.43,86.46,18.27],[1280,128,66.73,87.3,17.48],[1408,128,64,86.52,18.17],[0,256,61.27,87.3,17.48],[128,256,64.57,86.46,18.27],[256,256,60.72,85.24,21.02]],butterfly:[[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4],[384,256,64,95.5,50.4]],rabbit:[[512,256,64,77.65,50.4],[640,256,63.48,79.22,50.4],[768,256,61.9,81.33,50.4],[896,256,62.95,80.8,50.4],[1024,256,64,79.75,50.4],[1152,256,65.05,80.8,50.4],[1280,256,66.1,81.33,50.4],[1408,256,65.05,79.75,50.4]],fence:[[0,384,64,76.92,45.94],[128,384,64,77.65,50.4],[256,384,64.5,77.5,48],[384,384,64,79.22,50.4],[0,384,64,76.92,45.94],[128,384,64,77.65,50.4],[256,384,64.5,77.5,48],[384,384,64,79.22,50.4]],path:[[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4],[512,384,64,65.05,50.4]],bench:[[640,384,64,83.33,41.23],[768,384,63.18,81.98,39.22],[896,384,61.55,81.98,39.22],[1024,384,63.12,78.11,42.32],[1152,384,64,75.17,41.23],[1280,384,64.88,78.55,42.32],[1408,384,66.45,81.98,39.22],[0,512,64.82,81.98,39.22]],pond:[[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14],[128,512,64,69.86,35.14]],lantern:[[256,512,61.09,94.59,46.61],[384,512,60.12,97.5,46.61],[512,512,64,99.47,47.29],[640,512,67.88,97.5,46.61],[768,512,66.91,94.59,46.61],[896,512,67.44,91.49,41.23],[1024,512,64,90.8,40.2],[1152,512,60.56,91.49,41.23]],maple:[[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15],[1280,512,63.75,95.44,24.15]],dreamtree:[[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75],[1408,512,63.77,95.94,21.75]],snowman:[[0,640,64,93.03,42.88],[128,640,64,92.21,42.32],[256,640,66.2,92.21,42.32],[384,640,64.44,92.21,42.32],[512,640,64,93.03,42.88],[640,640,64,92.21,42.32],[768,640,61.8,92.21,42.32],[896,640,64,92.21,42.32]],gate:[[1024,640,64,85.11,22.03],[1152,640,64,87.09,21.73],[1280,640,64,85.17,19.73],[1408,640,64,87.09,21.73],[1024,640,64,85.11,22.03],[1152,640,64,87.09,21.73],[1280,640,64,85.17,19.73],[1408,640,64,87.09,21.73]],lodge:[[0,768,64,83.54,19.14],[128,768,64,82.52,19.98],[256,768,65.44,81.71,22.97],[384,768,64,83.59,20.23],[512,768,64,85.17,19.73],[640,768,64,83.51,20.35],[768,768,62.77,84.43,19.61],[896,768,64,83.48,18.7]],palm:[[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23],[1024,768,55.06,101.85,25.23]],palace:[[1152,768,64,83.08,20.35],[1280,768,64.19,82.95,18.38],[1408,768,64.2,84.43,19.61],[0,896,64.22,81.31,21.58],[128,896,64,81.9,22.03],[256,896,63.78,81.31,21.58],[384,896,64.2,84.43,19.61],[512,896,63.81,82.95,18.38]],goldtree:[[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39],[640,896,63.8,89.25,19.39]],clock:[[768,896,64,91.47,17.02],[896,896,64.17,89.25,16.49],[1024,896,64,91.44,17.11],[1152,896,64.17,89.25,16.49],[768,896,64,91.47,17.02],[896,896,64.17,89.25,16.49],[1024,896,64,91.44,17.11],[1152,896,64.17,89.25,16.49]],castle:[[1280,896,64,85.7,15.31],[1408,896,65.18,84.57,14.11],[0,1024,64,84.88,14.42],[128,1024,65.31,85.08,15.69],[256,1024,64,84.24,17.2],[384,1024,62.7,85.14,15.61],[512,1024,64,84.88,14.42],[640,1024,62.82,84.57,14.11]],wheat:[[768,1024,64,80.28,50.4],[896,1024,64,76.08,37.4],[1024,1024,64,80.5,48],[1152,1024,64,76.08,37.4],[768,1024,64,80.28,50.4],[896,1024,64,76.08,37.4],[1024,1024,64,80.5,48],[1152,1024,64,76.08,37.4]],brook:[[1280,1024,64,64.61,29.24],[1408,1024,64,69.67,25.94],[0,1152,64,70.03,21.44],[128,1152,64,69.93,24.74],[1280,1024,64,64.61,29.24],[1408,1024,64,69.67,25.94],[0,1152,64,70.03,21.44],[128,1152,64,69.93,24.74]],trophy1:[[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79],[256,1152,64.38,89.67,36.79]],trophy2:[[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32],[384,1152,64,87.37,42.32]],trophy3:[[512,1152,64,83.54,33.5],[640,1152,64,83.83,32.82],[768,1152,64,84.9,31.84],[896,1152,64,84.36,31.53],[1024,1152,64,84.23,31.84],[1152,1152,64,84.36,31.53],[1280,1152,64,84.77,32.16],[1408,1152,64,83.83,32.82]]};var cr="adacik-island-v1",ll=[["dawn","G\xFCn do\u011Fumu"],["day","\xD6\u011Fle"],["sunset","G\xFCn bat\u0131m\u0131"],["night","Gece"],["auto","Otomatik"]],hr=[1,1.5,2,3,4,6,9,12,16],cl=[0,100,300,750,1500,3e3,7500,15e3,3e4],us=[[0,0],[-.765,-1.025],[.765,-1.025],[0,-1.47],[-1,0],[1,0],[-.765,1.025],[.765,1.025],[0,1.47]],Ed=[0,1,3,2,0,5,6,4,9],Yc=()=>Array(us.length).fill(0),Sn=(i,e)=>Number.isInteger(i)&&i>=0&&i<=e,al=(i,e)=>(e===0?1.25:.64)*Math.sqrt(hr[i.sizes?.[e]]??1);function xi(i){let e=al(i,0);return us.slice(0,i.sides+1).map(([t,n],s)=>{let r=al(i,s),a=5.45*Math.max(e+r,2.55*r)+1.8,o=s===0?i.theme:i.themes?.[s]??i.theme;return{x:t*a,z:n*a,scale:r,theme:o}})}var Jc=xi({sides:us.length-1,theme:0});function $c(i,e,t){if(!t.unlocked||!Sn(e,i.sides)||e>t.maxSides||!Sn(i.sizes[e],t.maxSize-1))return null;let n=i.sizes.slice();return n[e]++,{...i,sizes:n}}function Kc(i,e){let t=i.sides+1;if(!e.unlocked||t>e.maxSides||!Sn(t,us.length-1))return null;let n=i.themes.slice(),s=i.sizes.slice(),r=Ed[t];return n[t]=e.themes[r]?r:i.theme,s[t]=0,{...i,sides:t,themes:n,sizes:s}}function jc(i,e,t,n){if(!n.unlocked||!Sn(e,i.sides)||e>n.maxSides||!Sn(t,Qn.length-1)||!n.themes[t])return null;let s=i.themes.slice();return s[e]=t,{...i,themes:s,theme:s[0]}}var Qc=[["sapling","Fidan","Do\u011Fa",.68],["daisy","Papatya","Do\u011Fa",.39,25],["oak","Me\u015Fe","Do\u011Fa",.86,100],["pine","\xC7am","Do\u011Fa",.78,0,2],["sakura","Sakura","Do\u011Fa",.77,0,3],["mushroom","Mantar","Do\u011Fa",.55,0,6],["rock","Kaya","Do\u011Fa",.45],["cottage","K\u0131r evi","Yap\u0131lar",1.35,600],["well","Kuyu","Yap\u0131lar",.82,900],["mill","De\u011Firmen","Yap\u0131lar",1.21,1200],["butterfly","Kelebek","Hayvanlar",.45,0,0,1],["rabbit","Tav\u015Fan","Hayvanlar",.36,400],["fence","\xC7it","Bah\xE7e",.7,50],["path","Patika","Bah\xE7e",.35,150],["bench","Bank","Bah\xE7e",.84,200],["pond","G\xF6let","Bah\xE7e",1.13,300],["lantern","Fener","Bah\xE7e",.3,0,1],["maple","Ak\xE7aa\u011Fa\xE7","Do\u011Fa",.75,0,1],["dreamtree","R\xFCya a\u011Fac\u0131","Do\u011Fa",.84,0,6],["snowman","Kardan adam","Bah\xE7e",.48,0,2],["gate","Torii","Yap\u0131lar",1.2,0,3],["lodge","Da\u011F evi","Yap\u0131lar",1.32,0,2],["palm","Palmiye","Do\u011Fa",.62,0,5],["palace","Saray","Yap\u0131lar",1.45,0,4],["goldtree","Hayat A\u011Fac\u0131","Do\u011Fa",1.45,3e3],["clock","Saat kulesi","Yap\u0131lar",.9,1500],["castle","\u015Eato","Yap\u0131lar",1.65,0,9],["wheat","Bu\u011Fday","Bah\xE7e",.8,200],["brook","Dere","Bah\xE7e",1.5,300],["trophy1","Alt\u0131n a\u011Fa\xE7","\xD6d\xFCller",.75,0,0,0,1],["trophy2","G\xFCm\xFC\u015F \u015Felale","\xD6d\xFCller",.75,0,0,0,2],["trophy3","Bronz aslan","\xD6d\xFCller",.75,0,0,0,3]],Wt=Object.fromEntries(Qc.map(([i,e,t,n,s=0,r=0,a=0,o=0])=>[i,{kind:i,name:e,category:t,r:n,stars:s,world:r,badges:a,trophy:o}])),ur=[...new Set(Qc.map(i=>i[2])),"Adalar"];function hl(i,e=[]){let t=Qn.map((f,m)=>i.stats(m)),n=Array.from({length:10},(f,m)=>i.record(m+1)).filter(Boolean).length,{stars:s,badges:r}=t[0],a=t.map(f=>f.open),o=t.reduce((f,m)=>f+(m.open?m.stars:0),0),c=cl.filter(f=>o>=f).length-1,l=s>=1e3?us.length-1:0,d=new Set(e),u=new Set(Object.values(Wt).filter(f=>a[f.world]&&s>=f.stars&&r>=f.badges&&(!f.trophy||d.has(f.trophy))).map(f=>f.kind));return{done:n,unlocked:n===10,stars:s,badges:r,themes:a,available:u,sides:l>0,total:o,maxSize:c,maxSides:l}}function ds(){return hl({record:()=>({stars:3}),stats:()=>({open:!0,stars:3e3,badges:100})},[1,2,3])}function ul(i,e){return i.trophy?"Haftal\u0131k oylamada "+i.trophy+". ol.":i.world?Qn[i.world].name+" d\xFCnyas\u0131n\u0131 a\xE7.":i.badges?"Bahar \xB7 "+e.badges+" / "+i.badges+" ustal\u0131k rozeti":"Bahar \xB7 "+e.stars+" / "+i.stars+" y\u0131ld\u0131z"}function ta(i,e=new Date().getHours()){return i!=="auto"?i:e<6||e>=20?"night":e<9?"dawn":e<17?"day":"sunset"}var zi={angle:0,zoom:1},na=(i,e,t)=>Math.min(t,Math.max(e,i));function ki(){return{version:2,sizes:Yc(),themes:Yc(),focus:-1,name:"Bulutk\xF6y",theme:0,time:"day",view:{...zi},sides:0,next:2,items:[{id:1,kind:"sapling",x:-3.5,z:-2.2,site:0,turn:0}],stamp:!1,brand:!1}}var Zc=2*Math.max(...Object.values(Wt).map(i=>i.r));function eh(i,e){let t=Wt[i.kind].r;for(let n of e){if(n.site!==i.site||n.id===i.id)continue;let s=i.x-n.x,r=i.z-n.z,a=t+Wt[n.kind].r-.001;if(s*s+r*r<a*a)return!0}return!1}function th(i,e){return Object.prototype.hasOwnProperty.call(Wt,i.kind)&&Sn(i.site,e.sides)&&!!Jc[i.site]&&Number.isFinite(i.x)&&Number.isFinite(i.z)&&Sn(i.turn,7)&&Math.hypot(i.x,i.z)+Wt[i.kind].r<=al(e,i.site)*4.68}function dl(i,e){return th(i,e)&&!eh(i,e.items)}function Td(i,e){let t=Math.floor(e.x/Zc),n=Math.floor(e.z/Zc);for(let r=t-1;r<=t+1;r++)for(let a=n-1;a<=n+1;a++){let o=i.get(r+","+a);if(o&&eh(e,o))return!1}let s=t+","+n;return i.has(s)||i.set(s,[]),i.get(s).push(e),!0}function ia(i,e,t){if(!t.unlocked||e.site!==0&&!t.sides||!t.available.has(e.kind)||!dl(e,i))return null;if(e.id)return i.items.some(s=>s.id===e.id&&s.kind===e.kind)?{...i,items:i.items.map(s=>s.id===e.id?e:s)}:null;let n=i.next;for(n>=1e9&&(n=1);i.items.some(s=>s.id===n);)n++;return{...i,next:n+1,items:[...i.items,{...e,id:n}]}}function sa(i,e,t){let n=typeof t=="number"?Jc.slice(0,t+1):xi(t),s=0,r=1/0;for(let o=0;o<n.length;o++){let c=n[o],l=Math.hypot(i-c.x,e-c.z)-5*c.scale;l<r&&(s=o,r=l)}let a=o=>Math.round(o*10)/10;return{site:s,x:a(i-n[s].x),z:a(e-n[s].z)}}var fl=i=>Array.from(String(i).replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim()).slice(0,22).join("");function pl(i,e){let t=ki(),n;try{n=JSON.parse(i)}catch{return t}if(!e.unlocked||![1,2].includes(n?.version)||!Array.isArray(n.items))return t;let s=n.version===1;if(!s&&(!Array.isArray(n.sizes)||!Array.isArray(n.themes)))return t;typeof n.name=="string"&&(t.name=fl(n.name)||t.name),ll.some(([o])=>o===n.time)&&(t.time=n.time),Number.isInteger(n.theme)&&e.themes[n.theme]===!0&&(t.theme=n.theme),Number.isFinite(n.view?.angle)&&(t.view.angle=n.view.angle%(Math.PI*2)),Number.isFinite(n.view?.zoom)&&(t.view.zoom=na(n.view.zoom,.66,2.3)),t.sides=Sn(n.sides,Math.min(e.maxSides,s?2:us.length-1))?n.sides:0,t.focus=!s&&Sn(n.focus,t.sides)?n.focus:-1,t.themes[0]=t.theme;for(let o=0;o<=t.sides;o++){if(!s&&Sn(n.sizes[o],e.maxSize)&&(t.sizes[o]=n.sizes[o]),o===0)continue;let c=s?t.theme:n.themes[o];t.themes[o]=Sn(c,Qn.length-1)&&e.themes[c]?c:t.theme}t.stamp=n.stamp===!0,t.brand=n.brand===!0;let r=new Set,a=Array.from({length:t.sides+1},()=>new Map);t.items=[];for(let o of n.items){if(!Number.isSafeInteger(o?.id)||o.id<=0||o.id>=1e9||r.has(o.id)||!e.available.has(o.kind)||!th(o,t)||!Td(a[o.site],o))continue;r.add(o.id);let{id:c,kind:l,x:d,z:u,site:f,turn:m}=o;t.items.push({id:c,kind:l,x:d,z:u,site:f,turn:m}),t.next=Math.max(t.next,c+1)}return Sn(n.next,999999999)&&(t.next=Math.max(t.next,n.next)),!t.items.length&&n.items.length&&(t.items=ki().items),t}var ol=new Map;function ml(i,e,t=ki){let n=ol.get(i);try{n??(n=window.localStorage.getItem(i))}catch{}return n==null?t():pl(n,e)}function nh(i,e){let t=JSON.stringify(e);try{return window.localStorage.setItem(i,t),ol.delete(i),!0}catch{return ol.set(i,t),!1}}var Ad="./garden-land.webp",Cd="./garden-props.webp",sh=Math.PI*2,Rd=new Set(["lantern","cottage","lodge","mill","clock","castle","palace","gate","goldtree"]);function ih(i,e){let t=new Image;return t.onload=e,t.src=i,t}function Vi(i,e,t,n,s,r){i.fillStyle=r,i.beginPath(),i.ellipse(e,t,n,s,0,0,sh),i.fill()}function Id(i,e,t,n,s){let r=t.x-e.x,a=t.y-e.y,o=Math.hypot(r,a),c=o/Math.hypot(t.site.x-e.site.x,t.site.z-e.site.z),l=e.site.scale*4.65*c,d=o-t.site.scale*4.65*c,u=n*1.33,f=Math.max(4,Math.round((d-l)/c*3));i.save(),i.translate(e.x,e.y),i.rotate(Math.atan2(a,r)),i.fillStyle="#98512b",i.fillRect(l,-u*.53,d-l,u*1.12);let m=(d-l)/f;for(let _=0;_<f;_++)i.fillStyle=_%2?"#efae66":"#f7b875",i.fillRect(l+m*_,-u*.4,m*.92,u*.8);for(let _ of[-1,1]){i.fillStyle="#ffd79a",i.fillRect(l,_*u*.43-u*.04,d-l,u*.08);for(let M of[l,d])Vi(i,M,_*u*.47,u*.135,u*.135,s?"#ffcb63":"#fff0c7")}i.restore()}function rh(i,e,t){let n=i.getContext("2d",{alpha:!0}),s,r,a,o,c,l,d=0,u=0,f=1,m=0,_=[],M=[],p=-1,h=null,S=!0,w=[],x=!1,y="",b=1,E=0,C=0,v=1,g=0,T=.558,I=!1,D=ih(Ad,k),N=ih(Cd,()=>{k(),V(M)});function k(){!m&&!x&&!I&&!document.hidden&&(m=requestAnimationFrame(()=>{m=0,fe()}))}function Y(){if(x||!s)return;let F=i.getBoundingClientRect();if(d=F.width,u=F.height,!d||!u)return;f=Math.min(2,devicePixelRatio||1,Math.sqrt(99e4/d/u));let H=Math.round(d*f),J=Math.round(u*f);(i.width!==H||i.height!==J)&&(i.width=H,i.height=J);let $=l[Math.max(0,p)].theme,ue=[H,J,$,r].join("-");ue!==y&&(e.width=H,e.height=J,ea(e,r,$),y=ue),oe(),k()}function ie(F,H){return E+(F*v-H*g)*b}function W(F,H){return C+(F*g+H*v)*b*T}function oe(){if(!c||!d||!u)return;v=Math.cos(c.angle),g=Math.sin(c.angle),T=s.sides>0&&p<0?.695:.558,_=l.map((ue,we)=>({site:ue,i:we,u:ue.x*v-ue.z*g,v:(ue.x*g+ue.z*v)*T})).filter(ue=>p<0||ue.i===p);let F=1/0,H=-1/0,J=1/0,$=-1/0;for(let{site:ue,u:we,v:L}of _){let Oe=ue.scale;F=Math.min(F,we-5.8*Oe),H=Math.max(H,we+5.8*Oe),J=Math.min(J,L-Math.max(5.5*Oe*T,2.1*Oe*T+4)),$=Math.max($,L+(3.4*T+2.55)*Oe)}b=Math.min(d/(H-F),u/($-J))*c.zoom*(a==="photo"?.92:1),E=d/2-b*(F+H)/2,C=u/2-b*(J+$)/2;for(let ue of _)ue.x=E+ue.u*b,ue.y=C+ue.v*b;_.sort((ue,we)=>ue.v-we.v)}function fe(){if(x||!s||!d||!u)return;w=[],n.setTransform(f,0,0,f,0,0),n.clearRect(0,0,d,u);let F=r==="night";for(let J of _){let{site:$,i:ue,x:we,y:L}=J,Oe=b*$.scale/35,Be=Oe*(T/.558);if(D.naturalWidth?n.drawImage(D,$.theme%5*400,Math.floor($.theme/5)*360,400,360,we-200*Oe,L-134*Be,400*Oe,360*Be):(Vi(n,we,L+b*$.scale,5*b*$.scale,5*b*T*$.scale,"#cfb798"),Vi(n,we,L,5*b*$.scale,5*b*T*$.scale,"#9ed64b")),ue===5){let De=b*.7,Te=L+b*$.scale*T*4.8,je=n.createLinearGradient(0,Te,0,Te+b*4);je.addColorStop(0,"#b4ffff"),je.addColorStop(.25,"#56dffa"),je.addColorStop(1,"#49aff000"),n.fillStyle=je,n.fillRect(we-De/2,Te,De,b*4)}}if(p<0&&s.sides){let J=_.find($=>!$.i);for(let $ of _)$.i&&Id(n,J,$,b,F)}t.hidden=!0;let H=[];for(let J of s.items){if(p>=0&&p!==J.site||h?.id===J.id)continue;let $=l[J.site],ue=ie($.x+J.x,$.z+J.z),we=W($.x+J.x,$.z+J.z);H.push({p:J,x:ue,y:we})}if(H.sort((J,$)=>J.y-$.y),h){let J=l[h.site];H.push({p:h,x:ie(J.x+h.x,J.z+h.z),y:W(J.x+h.x,J.z+h.z)})}for(let{p:J,x:$,y:ue}of H){let we=Wt[J.kind].r*b,L=h?J===h:J.id===o;Vi(n,$+we*.1,ue+we*.05,we*1.1,we*T,"#34421138"),L&&(Vi(n,$,ue,we*1.25,we*T*1.25,S?"#c2ff8ecc":"#ff5949dd"),t.dataset.invalid=String(!S),t.textContent=S?"\u2713":"\xD7",t.hidden=!1,t.style.transform="translate("+Math.round($+we-11)+"px,"+Math.round(ue-we-11)+"px)");let Oe=rl[J.kind],Be=Oe.length,De=(Math.round((J.turn/8+c.angle/sh)*Be)%Be+Be)%Be,[Te,je,Ce,He,ot]=Oe[De],it=b/ot;N.naturalWidth?n.drawImage(N,Te,je,128,128,$-Ce*it,ue-He*it,128*it,128*it):Vi(n,$,ue-we*.45,we*.75,we*.75,"#659b47"),w.push({p:J,x:$,y:ue,r:Math.max(7,Math.min(we*1.3,60)),above:He*it})}if(r!=="day"&&(n.save(),n.globalCompositeOperation="source-atop",n.fillStyle=F?"#091f6590":r==="sunset"?"#fa82492e":"#ffbf8030",n.fillRect(0,0,d,u),n.restore(),F))for(let J of w){if(!Rd.has(J.p.kind))continue;let $=J.y-b*.72,ue=n.createRadialGradient(J.x,$,0,J.x,$,b);ue.addColorStop(0,"#fff9a7"),ue.addColorStop(.28,"#ffbd4877"),ue.addColorStop(1,"#ffab2f00"),Vi(n,J.x,$,b,b,ue)}}function V(F){if(M=Array.from(F),!(!N.naturalWidth||x))for(let H of M){let[J,$]=rl[H.dataset.kind][0];H.width=H.height=128,H.getContext("2d").drawImage(N,J,$,128,128,0,0,128,128)}}function le(F,H){let J=i.getBoundingClientRect();return[F-J.left,H-J.top]}function Z(F,H){let[J,$]=le(F,H),ue=(J-E)/b,we=($-C)/(T*b),L=ue*v+we*g,Oe=we*v-ue*g;return p<0?sa(L,Oe,s):{site:p,x:Math.round((L-l[p].x)*10)/10,z:Math.round((Oe-l[p].z)*10)/10}}function se(F,H){let[J,$]=le(F,H);for(let ue=w.length-1;ue>=0;ue--){let we=w[ue];if(Math.abs(J-we.x)<we.r&&$>we.y-we.above*.9&&$<we.y+we.r*T)return we.p}}async function de(F,H){await Promise.all([N.decode(),D.decode()]),fe();let J=document.createElement("canvas");J.width=F,J.height=H;let $=J.getContext("2d");$.drawImage(e,0,0,F,H),$.drawImage(i,0,0,F,H);let ue=Math.min(F,H);return $.fillStyle="#fff",$.textAlign="center",$.shadowColor="#123456bb",$.shadowBlur=8,s.stamp&&($.font="700 "+Math.round(.048*ue)+"px Nunito,sans-serif",$.fillText(s.name,F/2,H-ue*(s.brand?.102:.055),F*.9)),s.brand&&($.font="700 "+Math.round(.028*ue)+"px Nunito,sans-serif",$.fillText("ADACIK",F/2,H-ue*.045)),new Promise((we,L)=>J.toBlob(Oe=>Oe?we(Oe):L(Error("export")),"image/png"))}let X=new ResizeObserver(Y);return X.observe(i),document.addEventListener("visibilitychange",k),{update(F,H,J,$){s=F,l=xi(F),c=F.view,r=H,a=J,o=$,p=F.focus,h=null,S=!0,Y()},hit:(F,H)=>se(F,H)?.id,hitInfo:(F,H)=>se(F,H)?.kind,siteAt(F,H){let J=se(F,H);if(J)return J.site;let $=Z(F,H);return Math.hypot($.x,$.z)<l[$.site].scale*5.4?$.site:-1},ground:Z,thumbnails:V,capture:de,setView(F){c=F,oe(),k()},preview(F,H){h=F,S=H,k()},cancelGhost(){h=null,S=!0,k()},pause(F){I=F,F||k()},pop(){matchMedia("(prefers-reduced-motion: reduce)").matches||i.animate?.([{opacity:.9},{opacity:1}],{duration:130})},dispose(){x=!0,cancelAnimationFrame(m),X.disconnect(),M=[],D.onload=N.onload=null,document.removeEventListener("visibilitychange",k),i.width=i.height=e.width=e.height=1}}}var Lh=0,Zl=1,Dh=2;var Vr=1,Nh=2,Jn=3,ai=0,Qt=1,an=2,hi=0,Yi=1,Hs=2,Jl=3,$l=4,Uh=5,Ei=100,Fh=101,Oh=102,Bh=103,kh=104,zh=200,Vh=201,Hh=202,Gh=203,Aa=204,Ca=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,jh=214,Ja=0,$a=1,Ka=2,Zi=3,ja=4,Qa=5,eo=6,to=7,Hr=0,Qh=1,eu=2,ui=0,tu=1,nu=2,iu=3,su=4,ru=5,au=6,ou=7;var Kl=300,ji=301,Qi=302,no=303,io=304,Gr=306,Cs=1e3,wi=1001,Ra=1002,rn=1003,lu=1004;var Wr=1005;var $t=1006,so=1007;var $n=1008;var zn=1009,jl=1010,Ql=1011,Gs=1012,ro=1013,Li=1014,Vn=1015,Ws=1016,ao=1017,oo=1018,Xs=1020,ec=35902,tc=35899,nc=1021,ic=1022,An=1023,Rs=1026,qs=1027,lo=1028,co=1029,sc=1030,ho=1031;var uo=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,fo=35840,po=35841,mo=35842,go=35843,xo=36196,_o=37492,vo=37496,yo=37808,bo=37809,Mo=37810,So=37811,wo=37812,Eo=37813,To=37814,Ao=37815,Co=37816,Ro=37817,Io=37818,Po=37819,Lo=37820,Do=37821,No=36492,Uo=36494,Fo=36495,Oo=36283,Bo=36284,ko=36285,zo=36286;var yr=2300,Ia=2301,Ta=2302,Bl=2400,kl=2401,zl=2402;var cu=3200,hu=3201;var Vo=0,uu=1,di="",mn="srgb",Ji="srgb-linear",br="linear",mt="srgb";var qi=7680;var Vl=519,du=512,fu=513,pu=514,rc=515,mu=516,gu=517,xu=518,_u=519,Hl=35044;var ac="300 es",On=2e3,Mr=2001;var oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ah=1234567,_r=Math.PI/180,Is=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function oc(i,e){return(i%e+e)%e}function Pd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ld(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function Nd(i,e=1){return e-Math.abs(oc(i,e*2)-e)}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Od(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bd(i,e){return i+Math.random()*(e-i)}function kd(i){return i*(.5-Math.random())}function zd(i){i!==void 0&&(ah=i);let e=ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vd(i){return i*_r}function Hd(i){return i*Is}function Gd(i){return(i&i-1)===0&&i!==0}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*d,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*d,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*d,o*l);break;case"XZX":i.set(o*d,c*_,c*m,o*l);break;case"YXY":i.set(c*m,o*d,c*_,o*l);break;case"ZYZ":i.set(c*_,c*m,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ts(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lc={DEG2RAD:_r,RAD2DEG:Is,generateUUID:Ys,clamp:ht,euclideanModulo:oc,mapLinear:Pd,inverseLerp:Ld,lerp:vr,damp:Dd,pingpong:Nd,smoothstep:Ud,smootherstep:Fd,randInt:Od,randFloat:Bd,randFloatSpread:kd,seededRandom:zd,degToRad:Vd,radToDeg:Hd,isPowerOfTwo:Gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:qd,normalize:Jt,denormalize:Ts},at=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=M;return}if(u!==M||c!==f||l!==m||d!==_){let p=1-o,h=c*f+l*m+d*_+u*M,S=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let y=Math.sqrt(w),b=Math.atan2(y,h*S);p=Math.sin(p*b)/y,o=Math.sin(o*b)/y}let x=o*S;if(c=c*p+f*x,l=l*p+m*x,d=d*p+_*x,u=u*p+M*x,p===1-o){let y=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=y,l*=y,d*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+d*u+c*m-l*f,e[t+1]=c*_+d*f+l*u-o*m,e[t+2]=l*_+d*m+o*f-c*u,e[t+3]=d*_-o*u-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),u=o(r/2),f=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*d*u+l*m*_,this._y=l*m*u-f*d*_,this._z=l*d*_+f*m*u,this._w=l*d*u-f*m*_;break;case"YXZ":this._x=f*d*u+l*m*_,this._y=l*m*u-f*d*_,this._z=l*d*_-f*m*u,this._w=l*d*u+f*m*_;break;case"ZXY":this._x=f*d*u-l*m*_,this._y=l*m*u+f*d*_,this._z=l*d*_+f*m*u,this._w=l*d*u-f*m*_;break;case"ZYX":this._x=f*d*u-l*m*_,this._y=l*m*u+f*d*_,this._z=l*d*_-f*m*u,this._w=l*d*u+f*m*_;break;case"YZX":this._x=f*d*u+l*m*_,this._y=l*m*u+f*d*_,this._z=l*d*_-f*m*u,this._w=l*d*u-f*m*_;break;case"XZY":this._x=f*d*u-l*m*_,this._y=l*m*u-f*d*_,this._z=l*d*_+f*m*u,this._w=l*d*u+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(d-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,o),u=Math.sin((1-t)*d)/l,f=Math.sin(t*d)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*d,this.y=n+c*d+o*l-r*u,this.z=s+c*u+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new O,oh=new Bn,Qe=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],u=n[7],f=n[2],m=n[5],_=n[8],M=s[0],p=s[3],h=s[6],S=s[1],w=s[4],x=s[7],y=s[2],b=s[5],E=s[8];return r[0]=a*M+o*S+c*y,r[3]=a*p+o*w+c*b,r[6]=a*h+o*x+c*E,r[1]=l*M+d*S+u*y,r[4]=l*p+d*w+u*b,r[7]=l*h+d*x+u*E,r[2]=f*M+m*S+_*y,r[5]=f*p+m*w+_*b,r[8]=f*h+m*x+_*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,f=o*c-d*r,m=l*r-a*c,_=t*u+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=u*M,e[1]=(s*l-d*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(d*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xl=new Qe;function cc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){let i=Sr("canvas");return i.style.display="block",i}var lh={};function Ps(i){i in lh||(lh[i]=!0,console.warn(i))}function yu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ch=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:e,whitePoint:n,transfer:br,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var dt=Yd();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,Pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Sr("canvas")),fs.width=e.width,fs.height=e.height;let s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zd=0,Ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jd=0,vl=new O,Kt=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=$t,a=$n,o=An,c=zn,l=i.DEFAULT_ANISOTROPY,d=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ys(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Kl;Kt.DEFAULT_ANISOTROPY=1;var Lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],u=c[8],f=c[1],m=c[5],_=c[9],M=c[2],p=c[6],h=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+M)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(m+1)/2,y=(h+1)/2,b=(d+f)/4,E=(u+M)/4,C=(_+p)/4;return w>x&&w>y?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=E/n):x>y?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=C/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=E/r,s=C/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-_)*(p-_)+(u-M)*(u-M)+(f-d)*(f-d));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(u-M)/S,this.z=(f-d)/S,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),aa.subVectors(this.max,dr),ps.subVectors(e.a,dr),ms.subVectors(e.b,dr),gs.subVectors(e.c,dr),_i.subVectors(ms,ps),vi.subVectors(gs,ms),Hi.subVectors(ps,gs);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Hi.z,Hi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Hi.z,0,-Hi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Hi.y,Hi.x,0];return!yl(t,ps,ms,gs,aa)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,ps,ms,gs,aa))?!1:(oa.crossVectors(_i,vi),t=[oa.x,oa.y,oa.z],yl(t,ps,ms,gs,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new O,new O,new O,new O,new O,new O,new O,new O],Dn=new O,ra=new Tn,ps=new O,ms=new O,gs=new O,_i=new O,vi=new O,Hi=new O,dr=new O,aa=new O,oa=new O,Gi=new O;function yl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=e.dot(Gi),l=t.dot(Gi),d=n.dot(Gi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var $d=new Tn,fr=new O,bl=new O,li=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(bl)),this.expandByPoint(fr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ti=new O,Ml=new O,la=new O,yi=new O,Sl=new O,ca=new O,wl=new O,Ds=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ml.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(Ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(la),o=yi.dot(this.direction),c=-yi.dot(la),l=yi.lengthSq(),d=Math.abs(1-a*a),u,f,m,_;if(d>0)if(u=a*c-o,f=a*o-c,_=r*d,u>=0)if(f>=-_)if(f<=_){let M=1/d;u*=M,f*=M,m=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ml).addScaledVector(la,f),m}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){Sl.subVectors(t,e),ca.subVectors(n,e),wl.crossVectors(Sl,ca);let a=this.direction.dot(wl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);let c=o*this.direction.dot(ca.crossVectors(yi,ca));if(c<0)return null;let l=o*this.direction.dot(Sl.cross(yi));if(l<0||c+l>a)return null;let d=-o*yi.dot(wl);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,a,o,c,l,d,u,f,m,_,M,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,u,f,m,_,M,p)}set(e,t,n,s,r,a,o,c,l,d,u,f,m,_,M,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=u,h[14]=f,h[3]=m,h[7]=_,h[11]=M,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*d,m=a*u,_=o*d,M=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=m+_*l,t[5]=f-M*l,t[9]=-o*c,t[2]=M-f*l,t[6]=_+m*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*d,m=c*u,_=l*d,M=l*u;t[0]=f+M*o,t[4]=_*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=m*o-_,t[6]=M+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*d,m=c*u,_=l*d,M=l*u;t[0]=f-M*o,t[4]=-a*u,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*d,t[9]=M-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*d,m=a*u,_=o*d,M=o*u;t[0]=c*d,t[4]=_*l-m,t[8]=f*l+M,t[1]=c*u,t[5]=M*l+f,t[9]=m*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*l,_=o*c,M=o*l;t[0]=c*d,t[4]=M-f*u,t[8]=_*u+m,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=m*u+_,t[10]=f-M*u}else if(e.order==="XZY"){let f=a*c,m=a*l,_=o*c,M=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=f*u+M,t[5]=a*d,t[9]=m*u-_,t[2]=_*u-m,t[6]=o*d,t[10]=M*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,jd)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),bi.crossVectors(n,fn),bi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),bi.crossVectors(n,fn)),bi.normalize(),ha.crossVectors(fn,bi),s[0]=bi.x,s[4]=ha.x,s[8]=fn.x,s[1]=bi.y,s[5]=ha.y,s[9]=fn.y,s[2]=bi.z,s[6]=ha.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],u=n[5],f=n[9],m=n[13],_=n[2],M=n[6],p=n[10],h=n[14],S=n[3],w=n[7],x=n[11],y=n[15],b=s[0],E=s[4],C=s[8],v=s[12],g=s[1],T=s[5],I=s[9],D=s[13],N=s[2],k=s[6],Y=s[10],ie=s[14],W=s[3],oe=s[7],fe=s[11],V=s[15];return r[0]=a*b+o*g+c*N+l*W,r[4]=a*E+o*T+c*k+l*oe,r[8]=a*C+o*I+c*Y+l*fe,r[12]=a*v+o*D+c*ie+l*V,r[1]=d*b+u*g+f*N+m*W,r[5]=d*E+u*T+f*k+m*oe,r[9]=d*C+u*I+f*Y+m*fe,r[13]=d*v+u*D+f*ie+m*V,r[2]=_*b+M*g+p*N+h*W,r[6]=_*E+M*T+p*k+h*oe,r[10]=_*C+M*I+p*Y+h*fe,r[14]=_*v+M*D+p*ie+h*V,r[3]=S*b+w*g+x*N+y*W,r[7]=S*E+w*T+x*k+y*oe,r[11]=S*C+w*I+x*Y+y*fe,r[15]=S*v+w*D+x*ie+y*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],f=e[10],m=e[14],_=e[3],M=e[7],p=e[11],h=e[15];return _*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*m-n*c*m)+M*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*d-r*c*d)+p*(+t*l*u-t*o*m-r*a*u+n*a*m+r*o*d-n*l*d)+h*(-s*o*d-t*c*u+t*o*f+s*a*u-n*a*f+n*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],f=e[10],m=e[11],_=e[12],M=e[13],p=e[14],h=e[15],S=u*p*l-M*f*l+M*c*m-o*p*m-u*c*h+o*f*h,w=_*f*l-d*p*l-_*c*m+a*p*m+d*c*h-a*f*h,x=d*M*l-_*u*l+_*o*m-a*M*m-d*o*h+a*u*h,y=_*u*c-d*M*c-_*o*f+a*M*f+d*o*p-a*u*p,b=t*S+n*w+s*x+r*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=S*E,e[1]=(M*f*r-u*p*r-M*s*m+n*p*m+u*s*h-n*f*h)*E,e[2]=(o*p*r-M*c*r+M*s*l-n*p*l-o*s*h+n*c*h)*E,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*m-n*c*m)*E,e[4]=w*E,e[5]=(d*p*r-_*f*r+_*s*m-t*p*m-d*s*h+t*f*h)*E,e[6]=(_*c*r-a*p*r-_*s*l+t*p*l+a*s*h-t*c*h)*E,e[7]=(a*f*r-d*c*r+d*s*l-t*f*l-a*s*m+t*c*m)*E,e[8]=x*E,e[9]=(_*u*r-d*M*r-_*n*m+t*M*m+d*n*h-t*u*h)*E,e[10]=(a*M*r-_*o*r+_*n*l-t*M*l-a*n*h+t*o*h)*E,e[11]=(d*o*r-a*u*r-d*n*l+t*u*l+a*n*m-t*o*m)*E,e[12]=y*E,e[13]=(d*M*s-_*u*s+_*n*f-t*M*f-d*n*p+t*u*p)*E,e[14]=(_*o*s-a*M*s-_*n*c+t*M*c+a*n*p-t*o*p)*E,e[15]=(a*u*s-d*o*s+d*n*c-t*u*c-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,u=o+o,f=r*l,m=r*d,_=r*u,M=a*d,p=a*u,h=o*u,S=c*l,w=c*d,x=c*u,y=n.x,b=n.y,E=n.z;return s[0]=(1-(M+h))*y,s[1]=(m+x)*y,s[2]=(_-w)*y,s[3]=0,s[4]=(m-x)*b,s[5]=(1-(f+h))*b,s[6]=(p+S)*b,s[7]=0,s[8]=(_+w)*E,s[9]=(p-S)*E,s[10]=(1-(f+M))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),a=xs.set(s[4],s[5],s[6]).length(),o=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let l=1/r,d=1/a,u=1/o;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=d,Nn.elements[5]*=d,Nn.elements[6]*=d,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=On,c=!1){let l=this.elements,d=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),_,M;if(c)_=r/(a-r),M=a*r/(a-r);else if(o===On)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Mr)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On,c=!1){let l=this.elements,d=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),_,M;if(c)_=1/(a-r),M=a/(a-r);else if(o===On)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Mr)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new O,Nn=new ut,Kd=new O(0,0,0),jd=new O(1,1,1),bi=new O,ha=new O,fn=new O,uh=new ut,dh=new Bn,jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qd=0,fh=new O,_s=new Bn,ni=new ut,ua=new O,pr=new O,ef=new O,tf=new Bn,ph=new O(1,0,0),mh=new O(0,1,0),gh=new O(0,0,1),xh={type:"added"},nf={type:"removed"},vs={type:"childadded",child:null},El={type:"childremoved",child:null},Ht=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new jt,n=new Bn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(pr,ua,this.up):ni.lookAt(ua,pr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ni),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nf),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new O(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new O,ii=new O,Tl=new O,si=new O,ys=new O,bs=new O,_h=new O,Al=new O,Cl=new O,Rl=new O,Il=new Lt,Pl=new Lt,Ll=new Lt,Fn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),ii.subVectors(n,t),Tl.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(ii),c=Un.dot(Tl),l=ii.dot(ii),d=ii.dot(Tl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-o*d)*f,_=(a*d-o*c)*f;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),ii.subVectors(e,t),Un.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Un.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),bs.subVectors(r,n),Al.subVectors(e,n);let c=ys.dot(Al),l=bs.dot(Al);if(c<=0&&l<=0)return t.copy(n);Cl.subVectors(e,s);let d=ys.dot(Cl),u=bs.dot(Cl);if(d>=0&&u<=d)return t.copy(s);let f=c*u-d*l;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(ys,a);Rl.subVectors(e,r);let m=ys.dot(Rl),_=bs.dot(Rl);if(_>=0&&m<=_)return t.copy(r);let M=m*l-c*_;if(M<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(bs,o);let p=d*_-m*u;if(p<=0&&u-d>=0&&m-_>=0)return _h.subVectors(r,s),o=(u-d)/(u-d+(m-_)),t.copy(s).addScaledVector(_h,o);let h=1/(p+M+f);return a=M*h,o=f*h,t.copy(n).addScaledVector(ys,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},da={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=oc(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dl(a,r,e+1/3),this.g=Dl(a,r,e),this.b=Dl(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return dt.workingToColorSpace(qt.copy(this),e),Math.round(ht(qt.r*255,0,255))*65536+Math.round(ht(qt.g*255,0,255))*256+Math.round(ht(qt.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=mn){dt.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(da);let n=vr(Mi.h,da.h,t),s=vr(Mi.s,da.s,t),r=vr(Mi.l,da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Xe;Xe.NAMES=bu;var sf=0,Zn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Yi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Hr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new O,fa=new at,rf=0,sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ts(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var Er=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},af=0,wn=new ut,Nl=new Ht,Ms=new O,pn=new Tn,mr=new Tn,Vt=new O,Et=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cc(e)?Tr:Er)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(pn.min,mr.min),pn.expandByPoint(Vt),Vt.addVectors(pn.max,mr.max),pn.expandByPoint(Vt)):(pn.expandByPoint(mr.min),pn.expandByPoint(mr.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Vt.fromBufferAttribute(o,l),c&&(Ms.fromBufferAttribute(e,l),Vt.add(Ms)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new O,c[C]=new O;let l=new O,d=new O,u=new O,f=new at,m=new at,_=new at,M=new O,p=new O;function h(C,v,g){l.fromBufferAttribute(n,C),d.fromBufferAttribute(n,v),u.fromBufferAttribute(n,g),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,v),_.fromBufferAttribute(r,g),d.sub(l),u.sub(l),m.sub(f),_.sub(f);let T=1/(m.x*_.y-_.x*m.y);isFinite(T)&&(M.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(T),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(T),o[C].add(M),o[v].add(M),o[g].add(M),c[C].add(p),c[v].add(p),c[g].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,v=S.length;C<v;++C){let g=S[C],T=g.start,I=g.count;for(let D=T,N=T+I;D<N;D+=3)h(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let w=new O,x=new O,y=new O,b=new O;function E(C){y.fromBufferAttribute(s,C),b.copy(y);let v=o[C];w.copy(v),w.sub(y.multiplyScalar(y.dot(v))).normalize(),x.crossVectors(b,v);let T=x.dot(c[C])<0?-1:1;a.setXYZW(C,w.x,w.y,w.z,T)}for(let C=0,v=S.length;C<v;++C){let g=S[C],T=g.start,I=g.count;for(let D=T,N=T+I;D<N;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,d=new O,u=new O;if(e)for(let f=0,m=e.count;f<m;f+=3){let _=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),o.add(d),c.add(d),l.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,u=o.normalized,f=new l.constructor(c.length*d),m=0,_=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*d;for(let h=0;h<d;h++)f[_++]=l[m++]}return new sn(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){let f=l[d],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];d.push(m.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],u=r[l];for(let f=0,m=u.length;f<m;f++)d.push(u[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new ut,Wi=new Ds,pa=new li,yh=new O,ma=new O,ga=new O,xa=new O,Ul=new O,_a=new O,bh=new O,va=new O,Tt=class extends Ht{constructor(e=new Et,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],u=r[c];d!==0&&(Ul.fromBufferAttribute(u,e),a?_a.addScaledVector(Ul,d):_a.addScaledVector(Ul.sub(t),d))}t.add(_a)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(pa.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(pa,yh)===null||Wi.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(vh.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){let p=f[_],h=a[p.materialIndex],S=Math.max(p.start,m.start),w=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=S,y=w;x<y;x+=3){let b=o.getX(x),E=o.getX(x+1),C=o.getX(x+2);s=ya(this,h,e,n,l,d,u,b,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=_,h=M;p<h;p+=3){let S=o.getX(p),w=o.getX(p+1),x=o.getX(p+2);s=ya(this,a,e,n,l,d,u,S,w,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){let p=f[_],h=a[p.materialIndex],S=Math.max(p.start,m.start),w=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=S,y=w;x<y;x+=3){let b=x,E=x+1,C=x+2;s=ya(this,h,e,n,l,d,u,b,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let p=_,h=M;p<h;p+=3){let S=p,w=p+1,x=p+2;s=ya(this,a,e,n,l,d,u,S,w,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function of(i,e,t,n,s,r,a,o){let c;if(e.side===Qt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ai,o),c===null)return null;va.copy(o),va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:i}}function ya(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ma),i.getVertexPosition(c,ga),i.getVertexPosition(l,xa);let d=of(i,e,t,n,ma,ga,xa,bh);if(d){let u=new O;Fn.getBarycoord(bh,ma,ga,xa,u),s&&(d.uv=Fn.getInterpolatedAttribute(s,o,c,l,u,new at)),r&&(d.uv1=Fn.getInterpolatedAttribute(r,o,c,l,u,new at)),a&&(d.normal=Fn.getInterpolatedAttribute(a,o,c,l,u,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};Fn.getNormal(ma,ga,xa,f.normal),d.face=f,d.barycoord=u}return d}var Ti=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],u=[],f=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(u,2));function _(M,p,h,S,w,x,y,b,E,C,v){let g=x/E,T=y/C,I=x/2,D=y/2,N=b/2,k=E+1,Y=C+1,ie=0,W=0,oe=new O;for(let fe=0;fe<Y;fe++){let V=fe*T-D;for(let le=0;le<k;le++){let Z=le*g-I;oe[M]=Z*S,oe[p]=V*w,oe[h]=N,l.push(oe.x,oe.y,oe.z),oe[M]=0,oe[p]=0,oe[h]=b>0?1:-1,d.push(oe.x,oe.y,oe.z),u.push(le/E),u.push(1-fe/C),ie+=1}}for(let fe=0;fe<C;fe++)for(let V=0;V<E;V++){let le=f+V+k*fe,Z=f+V+k*(fe+1),se=f+(V+1)+k*(fe+1),de=f+(V+1)+k*fe;c.push(le,Z,de),c.push(Z,se,de),W+=6}o.addGroup(m,W,v),m+=W,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let s in n)e[s]=n[s]}return e}function lf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Mu={clone:es,merge:Yt},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ar=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new O,Mh=new at,Sh=new at,nn=class extends Ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,Sh),t.subVectors(Sh,Mh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=-90,ws=1,Na=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ss,ws,e,t);s.layers=this.layers,this.add(s);let r=new nn(Ss,ws,e,t);r.layers=this.layers,this.add(r);let a=new nn(Ss,ws,e,t);a.layers=this.layers,this.add(a);let o=new nn(Ss,ws,e,t);o.layers=this.layers,this.add(o);let c=new nn(Ss,ws,e,t);c.layers=this.layers,this.add(c);let l=new nn(Ss,ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(u,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Cr=class extends Kt{constructor(e=[],t=ji,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:hi});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=$t),new Na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ct=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},uf={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),h=this._getHandJoint(l,M);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=d.position.distanceTo(u.position),m=.02,_=.005;l.inputState.pinching&&f>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fs=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ai=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=rn,d=rn,u,f){super(null,a,o,c,l,d,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new ut,wh=new ut,ba=[],Eh=new Tn,df=new ut,gr=new Tt,xr=new li,$i=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,df)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Eh.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),xr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),wh.multiplyMatrices(n,Es),gr.matrixWorld=wh,gr.raycast(e,ba);for(let a=0,o=ba.length;a<o;a++){let c=ba[a];c.instanceId=r,c.object=this,t.push(c)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(s*this.count),s,this.count,lo,Vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fl=new O,ff=new O,pf=new Qe,En=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new li,mf=new at(.5,.5),Ma=new O,Os=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],f=r[6],m=r[7],_=r[8],M=r[9],p=r[10],h=r[11],S=r[12],w=r[13],x=r[14],y=r[15];if(s[0].setComponents(l-a,m-d,h-_,y-S).normalize(),s[1].setComponents(l+a,m+d,h+_,y+S).normalize(),s[2].setComponents(l+o,m+u,h+M,y+w).normalize(),s[3].setComponents(l-o,m-u,h-M,y-w).normalize(),n)s[4].setComponents(c,f,p,x).normalize(),s[5].setComponents(l-c,m-f,h-p,y-x).normalize();else if(s[4].setComponents(l-c,m-f,h-p,y-x).normalize(),t===On)s[5].setComponents(l+c,m+f,h+p,y+x).normalize();else if(t===Mr)s[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=mf.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bs=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new ut,Gl=new Ds,Sa=new li,wa=new O,Ir=class extends Ht{constructor(e=new Et,t=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;Th.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(Th);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let _=f,M=m;_<M;_++){let p=l.getX(_);wa.fromBufferAttribute(u,p),Ah(wa,p,c,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,M=m;_<M;_++)wa.fromBufferAttribute(u,_),Ah(wa,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ah(i,e,t,n,s,r,a){let o=Gl.distanceSqToPoint(i);if(o<t){let c=new O;Gl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pr=class extends Kt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lr=class extends Kt{constructor(e,t,n=Li,s,r,a,o=rn,c=rn,l,d=Rs,u=1){if(d!==Rs&&d!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nr=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],f=[],m=[],_=0,M=[],p=n/2,h=0;S(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(m,2));function S(){let x=new O,y=new O,b=0,E=(t-e)/n;for(let C=0;C<=r;C++){let v=[],g=C/r,T=g*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,N=D*c+o,k=Math.sin(N),Y=Math.cos(N);y.x=T*k,y.y=-g*n+p,y.z=T*Y,u.push(y.x,y.y,y.z),x.set(k,E,Y).normalize(),f.push(x.x,x.y,x.z),m.push(D,1-g),v.push(_++)}M.push(v)}for(let C=0;C<s;C++)for(let v=0;v<r;v++){let g=M[v][C],T=M[v+1][C],I=M[v+1][C+1],D=M[v][C+1];(e>0||v!==0)&&(d.push(g,T,D),b+=3),(t>0||v!==r-1)&&(d.push(T,I,D),b+=3)}l.addGroup(h,b,0),h+=b}function w(x){let y=_,b=new at,E=new O,C=0,v=x===!0?e:t,g=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*g,0),f.push(0,g,0),m.push(.5,.5),_++;let T=_;for(let I=0;I<=s;I++){let N=I/s*c+o,k=Math.cos(N),Y=Math.sin(N);E.x=v*Y,E.y=p*g,E.z=v*k,u.push(E.x,E.y,E.z),f.push(0,g,0),b.x=k*.5+.5,b.y=Y*.5*g+.5,m.push(b.x,b.y),_++}for(let I=0;I<s;I++){let D=y+I,N=T+I;x===!0?d.push(N,N+1,D):d.push(N+1,N,D),C+=3}l.addGroup(h,C,x===!0?1:2),h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fa=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),d(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let w=new O,x=new O,y=new O;for(let b=0;b<t.length;b+=3)m(t[b+0],w),m(t[b+1],x),m(t[b+2],y),c(w,x,y,S)}function c(S,w,x,y){let b=y+1,E=[];for(let C=0;C<=b;C++){E[C]=[];let v=S.clone().lerp(x,C/b),g=w.clone().lerp(x,C/b),T=b-C;for(let I=0;I<=T;I++)I===0&&C===b?E[C][I]=v:E[C][I]=v.clone().lerp(g,I/T)}for(let C=0;C<b;C++)for(let v=0;v<2*(b-C)-1;v++){let g=Math.floor(v/2);v%2===0?(f(E[C][g+1]),f(E[C+1][g]),f(E[C][g])):(f(E[C][g+1]),f(E[C+1][g+1]),f(E[C+1][g]))}}function l(S){let w=new O;for(let x=0;x<r.length;x+=3)w.x=r[x+0],w.y=r[x+1],w.z=r[x+2],w.normalize().multiplyScalar(S),r[x+0]=w.x,r[x+1]=w.y,r[x+2]=w.z}function d(){let S=new O;for(let w=0;w<r.length;w+=3){S.x=r[w+0],S.y=r[w+1],S.z=r[w+2];let x=p(S)/2/Math.PI+.5,y=h(S)/Math.PI+.5;a.push(x,1-y)}_(),u()}function u(){for(let S=0;S<a.length;S+=6){let w=a[S+0],x=a[S+2],y=a[S+4],b=Math.max(w,x,y),E=Math.min(w,x,y);b>.9&&E<.1&&(w<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),y<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function m(S,w){let x=S*3;w.x=e[x+0],w.y=e[x+1],w.z=e[x+2]}function _(){let S=new O,w=new O,x=new O,y=new O,b=new at,E=new at,C=new at;for(let v=0,g=0;v<r.length;v+=9,g+=6){S.set(r[v+0],r[v+1],r[v+2]),w.set(r[v+3],r[v+4],r[v+5]),x.set(r[v+6],r[v+7],r[v+8]),b.set(a[g+0],a[g+1]),E.set(a[g+2],a[g+3]),C.set(a[g+4],a[g+5]),y.copy(S).add(w).add(x).divideScalar(3);let T=p(y);M(b,g+0,S,T),M(E,g+2,w,T),M(C,g+4,x,T)}}function M(S,w,x,y){y<0&&S.x===1&&(a[w]=S.x-1),x.x===0&&x.z===0&&(a[w]=y/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function h(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ur=class i extends Fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ci=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,u=e/o,f=t/c,m=[],_=[],M=[],p=[];for(let h=0;h<d;h++){let S=h*f-a;for(let w=0;w<l;w++){let x=w*u-r;_.push(x,-S,0),M.push(0,0,1),p.push(w/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let S=0;S<o;S++){let w=S+l*h,x=S+l*(h+1),y=S+1+l*(h+1),b=S+1+l*h;m.push(w,x,b),m.push(x,y,b)}this.setIndex(m),this.setAttribute("position",new nt(_,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fr=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],d=[],u=e,f=(t-e)/s,m=new O,_=new at;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){let h=r+p/n*a;m.x=u*Math.cos(h),m.y=u*Math.sin(h),c.push(m.x,m.y,m.z),l.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,d.push(_.x,_.y)}u+=f}for(let M=0;M<s;M++){let p=M*(n+1);for(let h=0;h<n;h++){let S=h+p,w=S,x=S+n+1,y=S+n+2,b=S+1;o.push(w,x,b),o.push(x,y,b)}}this.setIndex(o),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ks=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,d=[],u=new O,f=new O,m=[],_=[],M=[],p=[];for(let h=0;h<=n;h++){let S=[],w=h/n,x=0;h===0&&a===0?x=.5/t:h===n&&c===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let b=y/t;u.x=-e*Math.cos(s+b*r)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(s+b*r)*Math.sin(a+w*o),_.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),p.push(b+x,1-w),S.push(l++)}d.push(S)}for(let h=0;h<n;h++)for(let S=0;S<t;S++){let w=d[h][S+1],x=d[h][S],y=d[h+1][S],b=d[h+1][S+1];(h!==0||a>0)&&m.push(w,x,b),(h!==n-1||c<Math.PI)&&m.push(x,y,b)}this.setIndex(m),this.setAttribute("position",new nt(_,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class extends Zn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Hr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gn=class extends Zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Hr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oa=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ba=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ea(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ka=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:r=e,o=2*t-n;break;case zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=e,c=2*n-t;break;case zl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),M=_*_,p=M*_,h=-f*p+2*f*M-f*_,S=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*_+1,w=(-1-m)*p+(1.5+m)*M+.5*_,x=m*p-m*M;for(let y=0;y!==o;++y)r[y]=h*a[d+y]+S*a[l+y]+w*a[c+y]+x*a[u+y];return r}},za=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),u=1-d;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*d;return r}},Va=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ka(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&gf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,m=u+n;for(let _=0;_!==n;++_){let M=t[u+_];if(M!==t[f+_]||M!==t[m+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ia;var Ri=class extends xn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=yr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var Ga=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="number";var Wa=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)Bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Br=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends xn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=yr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="vector";var qa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){let u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],_=l[u+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Su=new qa,Ya=class{constructor(e){this.manager=e!==void 0?e:Su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zs=class extends kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ol=new ut,Ch=new O,Rh=new O,Wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Pi=class extends Ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xl=class extends Wl{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Za=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var uc="\\[\\]\\.:\\/",xf=new RegExp("["+uc+"]","g"),dc="[^"+uc+"]",_f="[^"+uc.replace("\\.","")+"]",vf=/((?:WC+[\/:])*)/.source.replace("WC",dc),yf=/(WCOD+)?/.source.replace("WCOD",_f),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Sf=new RegExp("^"+vf+yf+bf+Mf+"$"),wf=["material","materials","bones","map"],ql=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(e){let t=Sf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=ql;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var Ih=new ut,zr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(e,t=!0,n=[]){return Yl(e,this,n,t),n.sort(Ph),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yl(e[s],this,n,t);return n.sort(Ph),n}};function Ph(i,e){return i.distance-e.distance}function Yl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yl(r[a],e,t,!0)}}function fc(i,e,t,n){let s=Ef(n);switch(t){case nc:return i*e;case lo:return i*e/s.components*s.byteLength;case co:return i*e/s.components*s.byteLength;case sc:return i*e*2/s.components*s.byteLength;case ho:return i*e*2/s.components*s.byteLength;case ic:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case uo:return i*e*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case No:case Uo:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ko:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ef(i){switch(i){case zn:case jl:return{byteLength:1,components:1};case Gs:case Ql:case Ws:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Li:case ro:case Vn:return{byteLength:4,components:1};case ec:case tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Af(i){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,d),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let d=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,d);else{u.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<u.length;m++){let _=u[f],M=u[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,u[f]=M)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){let M=u[m];i.bufferSubData(l,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Cf=`#ifdef USE_ALPHAHASH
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
}`,rt={alphahash_fragment:Cf,alphahash_pars_fragment:Rf,alphamap_fragment:If,alphamap_pars_fragment:Pf,alphatest_fragment:Lf,alphatest_pars_fragment:Df,aomap_fragment:Nf,aomap_pars_fragment:Uf,batching_pars_vertex:Ff,batching_vertex:Of,begin_vertex:Bf,beginnormal_vertex:kf,bsdfs:zf,iridescence_fragment:Vf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:Zf,color_pars_vertex:Jf,color_vertex:$f,common:Kf,cube_uv_reflection_fragment:jf,defaultnormal_vertex:Qf,displacementmap_pars_vertex:ep,displacementmap_vertex:tp,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:ap,envmap_common_pars_fragment:op,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:yp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:dp,fog_fragment:fp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:_p,lights_pars_begin:vp,lights_toon_fragment:bp,lights_toon_pars_fragment:Mp,lights_phong_fragment:Sp,lights_phong_pars_fragment:wp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ap,lights_fragment_maps:Cp,lights_fragment_end:Rp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Dp,map_fragment:Np,map_pars_fragment:Up,map_particle_fragment:Fp,map_particle_pars_fragment:Op,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:kp,morphinstance_vertex:zp,morphcolor_vertex:Vp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:Zp,normal_vertex:Jp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:e0,opaque_fragment:t0,packing:n0,premultiplied_alpha_fragment:i0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:a0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:h0,shadowmap_vertex:u0,shadowmask_pars_fragment:d0,skinbase_vertex:f0,skinning_pars_vertex:p0,skinning_vertex:m0,skinnormal_vertex:g0,specularmap_fragment:x0,specularmap_pars_fragment:_0,tonemapping_fragment:v0,tonemapping_pars_fragment:y0,transmission_fragment:b0,transmission_pars_fragment:M0,uv_pars_fragment:S0,uv_pars_vertex:w0,uv_vertex:E0,worldpos_vertex:T0,background_vert:A0,background_frag:C0,backgroundCube_vert:R0,backgroundCube_frag:I0,cube_vert:P0,cube_frag:L0,depth_vert:D0,depth_frag:N0,distanceRGBA_vert:U0,distanceRGBA_frag:F0,equirect_vert:O0,equirect_frag:B0,linedashed_vert:k0,linedashed_frag:z0,meshbasic_vert:V0,meshbasic_frag:H0,meshlambert_vert:G0,meshlambert_frag:W0,meshmatcap_vert:X0,meshmatcap_frag:q0,meshnormal_vert:Y0,meshnormal_frag:Z0,meshphong_vert:J0,meshphong_frag:$0,meshphysical_vert:K0,meshphysical_frag:j0,meshtoon_vert:Q0,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:am},Ae={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Kn={basic:{uniforms:Yt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Yt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Xe(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Yt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Yt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Yt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Xe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Yt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Yt([Ae.points,Ae.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Yt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Yt([Ae.common,Ae.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Yt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Yt([Ae.sprite,Ae.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Yt([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Yt([Ae.lights,Ae.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Kn.physical={uniforms:Yt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Ho={r:0,b:0,g:0},ts=new jt,om=new ut;function lm(i,e,t,n,s,r,a){let o=new Xe(0),c=r===!0?0:1,l,d,u=null,f=0,m=null;function _(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function M(w){let x=!1,y=_(w);y===null?h(o,c):y&&y.isColor&&(h(y,1),x=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,x){let y=_(x);y&&(y.isCubeTexture||y.mapping===Gr)?(d===void 0&&(d=new Tt(new Ti(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:es(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ts.copy(x.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(ts)),d.material.toneMapped=dt.getTransfer(y.colorSpace)!==mt,(u!==y||f!==y.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,u=y,f=y.version,m=i.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Tt(new Ci(2,2),new kn({name:"BackgroundMaterial",uniforms:es(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=dt.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,m=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function h(w,x){w.getRGB(Ho,hc(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,x,a)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,x=1){o.set(w),c=x,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,h(o,c)},render:M,addToRenderList:p,dispose:S}}function cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(g,T,I,D,N){let k=!1,Y=u(D,I,T);r!==Y&&(r=Y,l(r.object)),k=m(g,D,I,N),k&&_(g,D,I,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(g,T,I,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function d(g){return i.deleteVertexArray(g)}function u(g,T,I){let D=I.wireframe===!0,N=n[g.id];N===void 0&&(N={},n[g.id]=N);let k=N[T.id];k===void 0&&(k={},N[T.id]=k);let Y=k[D];return Y===void 0&&(Y=f(c()),k[D]=Y),Y}function f(g){let T=[],I=[],D=[];for(let N=0;N<t;N++)T[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:D,object:g,attributes:{},index:null}}function m(g,T,I,D){let N=r.attributes,k=T.attributes,Y=0,ie=I.getAttributes();for(let W in ie)if(ie[W].location>=0){let fe=N[W],V=k[W];if(V===void 0&&(W==="instanceMatrix"&&g.instanceMatrix&&(V=g.instanceMatrix),W==="instanceColor"&&g.instanceColor&&(V=g.instanceColor)),fe===void 0||fe.attribute!==V||V&&fe.data!==V.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function _(g,T,I,D){let N={},k=T.attributes,Y=0,ie=I.getAttributes();for(let W in ie)if(ie[W].location>=0){let fe=k[W];fe===void 0&&(W==="instanceMatrix"&&g.instanceMatrix&&(fe=g.instanceMatrix),W==="instanceColor"&&g.instanceColor&&(fe=g.instanceColor));let V={};V.attribute=fe,fe&&fe.data&&(V.data=fe.data),N[W]=V,Y++}r.attributes=N,r.attributesNum=Y,r.index=D}function M(){let g=r.newAttributes;for(let T=0,I=g.length;T<I;T++)g[T]=0}function p(g){h(g,0)}function h(g,T){let I=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;I[g]=1,D[g]===0&&(i.enableVertexAttribArray(g),D[g]=1),N[g]!==T&&(i.vertexAttribDivisor(g,T),N[g]=T)}function S(){let g=r.newAttributes,T=r.enabledAttributes;for(let I=0,D=T.length;I<D;I++)T[I]!==g[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function w(g,T,I,D,N,k,Y){Y===!0?i.vertexAttribIPointer(g,T,I,N,k):i.vertexAttribPointer(g,T,I,D,N,k)}function x(g,T,I,D){M();let N=D.attributes,k=I.getAttributes(),Y=T.defaultAttributeValues;for(let ie in k){let W=k[ie];if(W.location>=0){let oe=N[ie];if(oe===void 0&&(ie==="instanceMatrix"&&g.instanceMatrix&&(oe=g.instanceMatrix),ie==="instanceColor"&&g.instanceColor&&(oe=g.instanceColor)),oe!==void 0){let fe=oe.normalized,V=oe.itemSize,le=e.get(oe);if(le===void 0)continue;let Z=le.buffer,se=le.type,de=le.bytesPerElement,X=se===i.INT||se===i.UNSIGNED_INT||oe.gpuType===ro;if(oe.isInterleavedBufferAttribute){let F=oe.data,H=F.stride,J=oe.offset;if(F.isInstancedInterleavedBuffer){for(let $=0;$<W.locationSize;$++)h(W.location+$,F.meshPerAttribute);g.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let $=0;$<W.locationSize;$++)p(W.location+$);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let $=0;$<W.locationSize;$++)w(W.location+$,V/W.locationSize,se,fe,H*de,(J+V/W.locationSize*$)*de,X)}else{if(oe.isInstancedBufferAttribute){for(let F=0;F<W.locationSize;F++)h(W.location+F,oe.meshPerAttribute);g.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let F=0;F<W.locationSize;F++)p(W.location+F);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let F=0;F<W.locationSize;F++)w(W.location+F,V/W.locationSize,se,fe,V*de,V/W.locationSize*F*de,X)}}else if(Y!==void 0){let fe=Y[ie];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(W.location,fe);break;case 3:i.vertexAttrib3fv(W.location,fe);break;case 4:i.vertexAttrib4fv(W.location,fe);break;default:i.vertexAttrib1fv(W.location,fe)}}}}S()}function y(){C();for(let g in n){let T=n[g];for(let I in T){let D=T[I];for(let N in D)d(D[N].object),delete D[N];delete T[I]}delete n[g]}}function b(g){if(n[g.id]===void 0)return;let T=n[g.id];for(let I in T){let D=T[I];for(let N in D)d(D[N].object),delete D[N];delete T[I]}delete n[g.id]}function E(g){for(let T in n){let I=n[T];if(I[g.id]===void 0)continue;let D=I[g.id];for(let N in D)d(D[N].object),delete D[N];delete I[g.id]}}function C(){v(),a=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:v,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:p,disableUnusedAttributes:S}}function hm(i,e,t){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function a(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),t.update(d,n,u))}function o(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=d[_];t.update(m,n,1)}function c(l,d,u,f){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)a(l[_],d[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,d,0,f,0,u);let _=0;for(let M=0;M<u;M++)_+=d[M]*f[M];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==An&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let C=E===Ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Vn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=_>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:y,maxSamples:b}}function dm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,m){let _=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,h=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?d(null):l();else{let S=r?0:n,w=S*4,x=h.clippingState||null;c.value=x,x=d(_,f,w,m);for(let y=0;y!==w;++y)x[y]=t[y];h.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,f,m,_){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=c.value,_!==!0||p===null){let h=m+M*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<h)&&(p=new Float32Array(h));for(let w=0,x=m;w!==M;++w,x+=4)a.copy(u[w]).applyMatrix4(S,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}function fm(i){let e=new WeakMap;function t(a,o){return o===no?a.mapping=ji:o===io&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===no||o===io)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ua(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Js=4,wu=[.125,.215,.35,.446,.526,.582],ss=20,pc=new Pi,Eu=new Xe,mc=null,gc=0,xc=0,_c=!1,is=(1+Math.sqrt(5))/2,Zs=1/is,Tu=[new O(-is,Zs,0),new O(is,Zs,0),new O(-Zs,0,is),new O(Zs,0,is),new O(0,is,-Zs),new O(0,is,Zs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],pm=new O,Xo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=pm}=r;mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mc,gc,xc),this._renderer.xr.enabled=_c,e.scissorTest=!1,Go(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Ws,format:An,colorSpace:Ji,depthBuffer:!1},s=Au(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Au(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(r)),this._blurMaterial=gm(r,e,t)}return s}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,pc)}_sceneToCubeUV(e,t,n,s,r){let c=new nn(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(Eu),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let M=new ci({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),p=new Tt(new Ti,M),h=!1,S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,h=!0):(M.color.copy(Eu),h=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[w],r.y,r.z)):x===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[w]));let y=this._cubeSize;Go(s,x*y,w>2?y:0,y,y),u.setRenderTarget(s),h&&u.render(p,c),u.render(e,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ji||e.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Go(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,pc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tu[(s-r-1)%Tu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Tt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ss-1),M=r/_,p=isFinite(r)?1+Math.floor(d*M):ss;p>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ss}`);let h=[],S=0;for(let E=0;E<ss;++E){let C=E/M,v=Math.exp(-C*C/2);h.push(v),E===0?S+=v:E<p&&(S+=2*v)}for(let E=0;E<h.length;E++)h[E]=h[E]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-n;let x=this._sizeLods[s],y=3*x*(s>w-Js?s-w+Js:0),b=4*(this._cubeSize-x);Go(t,y,b,3*x,2*x),c.setRenderTarget(t),c.render(u,pc)}};function mm(i){let e=[],t=[],n=[],s=i,r=i-Js+1+wu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Js?c=wu[a-i+Js-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),d=-l,u=1+l,f=[d,d,u,d,u,u,d,d,u,u,d,u],m=6,_=6,M=3,p=2,h=1,S=new Float32Array(M*_*m),w=new Float32Array(p*_*m),x=new Float32Array(h*_*m);for(let b=0;b<m;b++){let E=b%3*2/3-1,C=b>2?0:-1,v=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];S.set(v,M*_*b),w.set(f,p*_*b);let g=[b,b,b,b,b,b];x.set(g,h*_*b)}let y=new Et;y.setAttribute("position",new sn(S,M)),y.setAttribute("uv",new sn(w,p)),y.setAttribute("faceIndex",new sn(x,h)),e.push(y),s>Js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Au(i,e,t){let n=new Yn(i,e,t);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function gm(i,e,t){let n=new Float32Array(ss),s=new O(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cc(),fragmentShader:`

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
	`}function xm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===no||c===io,d=c===ji||c===Qi;if(l||d){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Xo(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return l&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new Xo(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _m(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function l(u){let f=[],m=u.index,_=u.attributes.position,M=0;if(m!==null){let S=m.array;M=m.version;for(let w=0,x=S.length;w<x;w+=3){let y=S[w+0],b=S[w+1],E=S[w+2];f.push(y,b,b,E,E,y)}}else if(_!==void 0){let S=_.array;M=_.version;for(let w=0,x=S.length/3-1;w<x;w+=3){let y=w+0,b=w+1,E=w+2;f.push(y,b,b,E,E,y)}}else return;let p=new(cc(f)?Tr:Er)(f,1);p.version=M;let h=r.get(u);h&&e.remove(h),r.set(u,p)}function d(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function ym(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function l(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*a,_),t.update(m,n,_))}function d(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let p=0;for(let h=0;h<_;h++)p+=m[h];t.update(p,n,1)}function u(f,m,_,M){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)l(f[h]/a,m[h],M[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,M,0,_);let h=0;for(let S=0;S<_;S++)h+=m[S]*M[S];t.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function bm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,e,t){let n=new WeakMap,s=new Lt;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==u){let v=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;m===!0&&(w=1),_===!0&&(w=2),M===!0&&(w=3);let x=o.attributes.position.count*w,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*y*4*u),E=new wr(b,x,y,u);E.type=Vn,E.needsUpdate=!0;let C=w*4;for(let g=0;g<u;g++){let T=p[g],I=h[g],D=S[g],N=x*y*4*g;for(let k=0;k<T.count;k++){let Y=k*C;m===!0&&(s.fromBufferAttribute(T,k),b[N+Y+0]=s.x,b[N+Y+1]=s.y,b[N+Y+2]=s.z,b[N+Y+3]=0),_===!0&&(s.fromBufferAttribute(I,k),b[N+Y+4]=s.x,b[N+Y+5]=s.y,b[N+Y+6]=s.z,b[N+Y+7]=0),M===!0&&(s.fromBufferAttribute(D,k),b[N+Y+8]=s.x,b[N+Y+9]=s.y,b[N+Y+10]=s.z,b[N+Y+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new at(x,y)},n.set(o,f),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Sm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Zu=new Kt,Iu=new Lr(1,1),Ju=new wr,$u=new Da,Ku=new Cr,Pu=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function Ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yo(i,e){let t=Lu[e];t===void 0&&(t=new Int32Array(e),Lu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),kt(t,n)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),kt(t,n)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),kt(t,n)}}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Iu.compareFunction=rc,r=Iu):r=Zu,t.setTexture2D(e||r,s)}function zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$u,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ku,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ju,s)}function Gm(i){switch(i){case 5126:return wm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Cm;case 35675:return Rm;case 35676:return Im;case 5124:case 35670:return Pm;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Hm}}function Wm(i,e){i.uniform1fv(this.addr,e)}function Xm(i,e){let t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function qm(i,e){let t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Ym(i,e){let t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function Zm(i,e){let t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jm(i,e){let t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $m(i,e){let t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Km(i,e){i.uniform1iv(this.addr,e)}function jm(i,e){i.uniform2iv(this.addr,e)}function Qm(i,e){i.uniform3iv(this.addr,e)}function eg(i,e){i.uniform4iv(this.addr,e)}function tg(i,e){i.uniform1uiv(this.addr,e)}function ng(i,e){i.uniform2uiv(this.addr,e)}function ig(i,e){i.uniform3uiv(this.addr,e)}function sg(i,e){i.uniform4uiv(this.addr,e)}function rg(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zu,r[a])}function ag(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$u,r[a])}function og(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ku,r[a])}function lg(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ju,r[a])}function cg(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return Jm;case 35676:return $m;case 5124:case 35670:return Km;case 35667:case 35671:return jm;case 35668:case 35672:return Qm;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}var yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gm(t.type)}},bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cg(t.type)}},Mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Fu(i,e){i.seq.push(e),i.map[e.id]=e}function hg(i,e,t){let n=i.name,s=n.length;for(vc.lastIndex=0;;){let r=vc.exec(n),a=vc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Fu(t,l===void 0?new yc(o,i,e):new bc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Mc(o),Fu(t,u)),t=u}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);hg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ou(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ug=37297,dg=0;function fg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bu=new Qe;function pg(i){dt._getMatrix(Bu,dt.workingColorSpace,i);let e=`mat3( ${Bu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ku(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fg(i.getShaderSource(e),o)}else return r}function mg(i,e){let t=pg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,e){let t;switch(e){case tu:t="Linear";break;case nu:t="Reinhard";break;case iu:t="Cineon";break;case su:t="ACESFilmic";break;case au:t="AgX";break;case ou:t="Neutral";break;case ru:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wo=new O;function xg(){dt.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),e=Wo.y.toFixed(4),t=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Jr(i){return i!==""}function zu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(bg,Sg)}var Mg=new Map;function Sg(i,e){let t=rt[e];if(t===void 0){let n=Mg.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sc(t)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(i){return i.replace(wg,Eg)}function Eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Tg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ag(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Qi:e="ENVMAP_TYPE_CUBE";break;case Gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qi&&(e="ENVMAP_MODE_REFRACTION"),e}function Rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hr:e="ENVMAP_BLENDING_MULTIPLY";break;case Qh:e="ENVMAP_BLENDING_MIX";break;case eu:e="ENVMAP_BLENDING_ADD";break}return e}function Ig(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Tg(t),l=Ag(t),d=Cg(t),u=Rg(t),f=Ig(t),m=_g(t),_=vg(r),M=s.createProgram(),p,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Jr).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Jr).join(`
`),h.length>0&&(h+=`
`)):(p=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),h=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?rt.tonemapping_pars_fragment:"",t.toneMapping!==ui?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,mg("linearToOutputTexel",t.outputColorSpace),xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),a=Sc(a),a=zu(a,t),a=Vu(a,t),o=Sc(o),o=zu(o,t),o=Vu(o,t),a=Hu(a),o=Hu(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=S+p+a,x=S+h+o,y=Ou(s,s.VERTEX_SHADER,w),b=Ou(s,s.FRAGMENT_SHADER,x);s.attachShader(M,y),s.attachShader(M,b),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function E(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(M)||"",D=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(b)||"",k=I.trim(),Y=D.trim(),ie=N.trim(),W=!0,oe=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,y,b);else{let fe=ku(s,y,"vertex"),V=ku(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+fe+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(Y===""||ie==="")&&(oe=!1);oe&&(T.diagnostics={runnable:W,programLog:k,vertexShader:{log:Y,prefix:p},fragmentShader:{log:ie,prefix:h}})}s.deleteShader(y),s.deleteShader(b),C=new $s(s,M),v=yg(s,M)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(M,ug)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dg++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=y,this.fragmentShader=b,this}var Lg=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ec(e),t.set(e,n)),n}},Ec=class{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}};function Dg(i,e,t,n,s,r,a){let o=new Ns,c=new wc,l=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,g,T,I,D){let N=I.fog,k=D.geometry,Y=v.isMeshStandardMaterial?I.environment:null,ie=(v.isMeshStandardMaterial?t:e).get(v.envMap||Y),W=ie&&ie.mapping===Gr?ie.image.height:null,oe=_[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let fe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,V=fe!==void 0?fe.length:0,le=0;k.morphAttributes.position!==void 0&&(le=1),k.morphAttributes.normal!==void 0&&(le=2),k.morphAttributes.color!==void 0&&(le=3);let Z,se,de,X;if(oe){let lt=Kn[oe];Z=lt.vertexShader,se=lt.fragmentShader}else Z=v.vertexShader,se=v.fragmentShader,c.update(v),de=c.getVertexShaderID(v),X=c.getFragmentShaderID(v);let F=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),J=D.isInstancedMesh===!0,$=D.isBatchedMesh===!0,ue=!!v.map,we=!!v.matcap,L=!!ie,Oe=!!v.aoMap,Be=!!v.lightMap,De=!!v.bumpMap,Te=!!v.normalMap,je=!!v.displacementMap,Ce=!!v.emissiveMap,He=!!v.metalnessMap,ot=!!v.roughnessMap,it=v.anisotropy>0,P=v.clearcoat>0,A=v.dispersion>0,G=v.iridescence>0,ee=v.sheen>0,re=v.transmission>0,te=it&&!!v.anisotropyMap,Le=P&&!!v.clearcoatMap,_e=P&&!!v.clearcoatNormalMap,Re=P&&!!v.clearcoatRoughnessMap,Ne=G&&!!v.iridescenceMap,ge=G&&!!v.iridescenceThicknessMap,Ee=ee&&!!v.sheenColorMap,Ve=ee&&!!v.sheenRoughnessMap,ke=!!v.specularMap,ye=!!v.specularColorMap,Ze=!!v.specularIntensityMap,U=re&&!!v.transmissionMap,pe=re&&!!v.thicknessMap,Me=!!v.gradientMap,Pe=!!v.alphaMap,me=v.alphaTest>0,ae=!!v.alphaHash,Fe=!!v.extensions,Je=ui;v.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Je=i.toneMapping);let ft={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:se,defines:v.defines,customVertexShaderID:de,customFragmentShaderID:X,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:$,batchingColor:$&&D._colorsTexture!==null,instancing:J,instancingColor:J&&D.instanceColor!==null,instancingMorph:J&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ji,alphaToCoverage:!!v.alphaToCoverage,map:ue,matcap:we,envMap:L,envMapMode:L&&ie.mapping,envMapCubeUVHeight:W,aoMap:Oe,lightMap:Be,bumpMap:De,normalMap:Te,displacementMap:f&&je,emissiveMap:Ce,normalMapObjectSpace:Te&&v.normalMapType===uu,normalMapTangentSpace:Te&&v.normalMapType===Vo,metalnessMap:He,roughnessMap:ot,anisotropy:it,anisotropyMap:te,clearcoat:P,clearcoatMap:Le,clearcoatNormalMap:_e,clearcoatRoughnessMap:Re,dispersion:A,iridescence:G,iridescenceMap:Ne,iridescenceThicknessMap:ge,sheen:ee,sheenColorMap:Ee,sheenRoughnessMap:Ve,specularMap:ke,specularColorMap:ye,specularIntensityMap:Ze,transmission:re,transmissionMap:U,thicknessMap:pe,gradientMap:Me,opaque:v.transparent===!1&&v.blending===Yi&&v.alphaToCoverage===!1,alphaMap:Pe,alphaTest:me,alphaHash:ae,combine:v.combine,mapUv:ue&&M(v.map.channel),aoMapUv:Oe&&M(v.aoMap.channel),lightMapUv:Be&&M(v.lightMap.channel),bumpMapUv:De&&M(v.bumpMap.channel),normalMapUv:Te&&M(v.normalMap.channel),displacementMapUv:je&&M(v.displacementMap.channel),emissiveMapUv:Ce&&M(v.emissiveMap.channel),metalnessMapUv:He&&M(v.metalnessMap.channel),roughnessMapUv:ot&&M(v.roughnessMap.channel),anisotropyMapUv:te&&M(v.anisotropyMap.channel),clearcoatMapUv:Le&&M(v.clearcoatMap.channel),clearcoatNormalMapUv:_e&&M(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&M(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&M(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&M(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&M(v.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&M(v.sheenRoughnessMap.channel),specularMapUv:ke&&M(v.specularMap.channel),specularColorMapUv:ye&&M(v.specularColorMap.channel),specularIntensityMapUv:Ze&&M(v.specularIntensityMap.channel),transmissionMapUv:U&&M(v.transmissionMap.channel),thicknessMapUv:pe&&M(v.thicknessMap.channel),alphaMapUv:Pe&&M(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Te||it),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(ue||Pe),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:D.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:le,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:ue&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:Ce&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===an,flipSided:v.side===Qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Fe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&v.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function h(v){let g=[];if(v.shaderID?g.push(v.shaderID):(g.push(v.customVertexShaderID),g.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)g.push(T),g.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(S(g,v),w(g,v),g.push(i.outputColorSpace)),g.push(v.customProgramCacheKey),g.join()}function S(v,g){v.push(g.precision),v.push(g.outputColorSpace),v.push(g.envMapMode),v.push(g.envMapCubeUVHeight),v.push(g.mapUv),v.push(g.alphaMapUv),v.push(g.lightMapUv),v.push(g.aoMapUv),v.push(g.bumpMapUv),v.push(g.normalMapUv),v.push(g.displacementMapUv),v.push(g.emissiveMapUv),v.push(g.metalnessMapUv),v.push(g.roughnessMapUv),v.push(g.anisotropyMapUv),v.push(g.clearcoatMapUv),v.push(g.clearcoatNormalMapUv),v.push(g.clearcoatRoughnessMapUv),v.push(g.iridescenceMapUv),v.push(g.iridescenceThicknessMapUv),v.push(g.sheenColorMapUv),v.push(g.sheenRoughnessMapUv),v.push(g.specularMapUv),v.push(g.specularColorMapUv),v.push(g.specularIntensityMapUv),v.push(g.transmissionMapUv),v.push(g.thicknessMapUv),v.push(g.combine),v.push(g.fogExp2),v.push(g.sizeAttenuation),v.push(g.morphTargetsCount),v.push(g.morphAttributeCount),v.push(g.numDirLights),v.push(g.numPointLights),v.push(g.numSpotLights),v.push(g.numSpotLightMaps),v.push(g.numHemiLights),v.push(g.numRectAreaLights),v.push(g.numDirLightShadows),v.push(g.numPointLightShadows),v.push(g.numSpotLightShadows),v.push(g.numSpotLightShadowsWithMaps),v.push(g.numLightProbes),v.push(g.shadowMapType),v.push(g.toneMapping),v.push(g.numClippingPlanes),v.push(g.numClipIntersection),v.push(g.depthPacking)}function w(v,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),v.push(o.mask)}function x(v){let g=_[v.type],T;if(g){let I=Kn[g];T=Mu.clone(I.uniforms)}else T=v.uniforms;return T}function y(v,g){let T;for(let I=0,D=d.length;I<D;I++){let N=d[I];if(N.cacheKey===g){T=N,++T.usedTimes;break}}return T===void 0&&(T=new Pg(i,g,v,r),d.push(T)),T}function b(v){if(--v.usedTimes===0){let g=d.indexOf(v);d[g]=d[d.length-1],d.pop(),v.destroy()}}function E(v){c.remove(v)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:d,dispose:C}}function Ng(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,_,M,p){let h=i[e];return h===void 0?(h={id:u.id,object:u,geometry:f,material:m,groupOrder:_,renderOrder:u.renderOrder,z:M,group:p},i[e]=h):(h.id=u.id,h.object=u,h.geometry=f,h.material=m,h.groupOrder=_,h.renderOrder=u.renderOrder,h.z=M,h.group=p),e++,h}function o(u,f,m,_,M,p){let h=a(u,f,m,_,M,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):t.push(h)}function c(u,f,m,_,M,p){let h=a(u,f,m,_,M,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function l(u,f){t.length>1&&t.sort(u||Ug),n.length>1&&n.sort(f||Wu),s.length>1&&s.sort(f||Wu)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:l}}function Fg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xu,i.set(n,[a])):s>=r.length?(a=new Xu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Xe};break;case"SpotLight":t={position:new O,direction:new O,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kg=0;function zg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vg(i){let e=new Og,t=Bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new ut,a=new ut;function o(l){let d=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let m=0,_=0,M=0,p=0,h=0,S=0,w=0,x=0,y=0,b=0,E=0;l.sort(zg);for(let v=0,g=l.length;v<g;v++){let T=l[v],I=T.color,D=T.intensity,N=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=I.r*D,u+=I.g*D,f+=I.b*D;else if(T.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(T.sh.coefficients[Y],D);E++}else if(T.isDirectionalLight){let Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ie=T.shadow,W=t.get(T);W.shadowIntensity=ie.intensity,W.shadowBias=ie.bias,W.shadowNormalBias=ie.normalBias,W.shadowRadius=ie.radius,W.shadowMapSize=ie.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=T.shadow.matrix,S++}n.directional[m]=Y,m++}else if(T.isSpotLight){let Y=e.get(T);Y.position.setFromMatrixPosition(T.matrixWorld),Y.color.copy(I).multiplyScalar(D),Y.distance=N,Y.coneCos=Math.cos(T.angle),Y.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Y.decay=T.decay,n.spot[M]=Y;let ie=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,ie.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[M]=ie.matrix,T.castShadow){let W=t.get(T);W.shadowIntensity=ie.intensity,W.shadowBias=ie.bias,W.shadowNormalBias=ie.normalBias,W.shadowRadius=ie.radius,W.shadowMapSize=ie.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=k,x++}M++}else if(T.isRectAreaLight){let Y=e.get(T);Y.color.copy(I).multiplyScalar(D),Y.halfWidth.set(T.width*.5,0,0),Y.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=Y,p++}else if(T.isPointLight){let Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),Y.distance=T.distance,Y.decay=T.decay,T.castShadow){let ie=T.shadow,W=t.get(T);W.shadowIntensity=ie.intensity,W.shadowBias=ie.bias,W.shadowNormalBias=ie.normalBias,W.shadowRadius=ie.radius,W.shadowMapSize=ie.mapSize,W.shadowCameraNear=ie.camera.near,W.shadowCameraFar=ie.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=T.shadow.matrix,w++}n.point[_]=Y,_++}else if(T.isHemisphereLight){let Y=e.get(T);Y.skyColor.copy(T.color).multiplyScalar(D),Y.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[h]=Y,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==m||C.pointLength!==_||C.spotLength!==M||C.rectAreaLength!==p||C.hemiLength!==h||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==y||C.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=p,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,C.directionalLength=m,C.pointLength=_,C.spotLength=M,C.rectAreaLength=p,C.hemiLength=h,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=y,C.numLightProbes=E,n.version=kg++)}function c(l,d){let u=0,f=0,m=0,_=0,M=0,p=d.matrixWorldInverse;for(let h=0,S=l.length;h<S;h++){let w=l[h];if(w.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(w.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(w.isRectAreaLight){let x=n.rectArea[_];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let x=n.hemi[M];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(p),M++}}}return{setup:o,setupView:c,state:n}}function qu(i){let e=new Vg(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Hg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qu(i),e.set(s,[o])):r>=a.length?(o=new qu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gg=`void main() {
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
}`;function Xg(i,e,t){let n=new Os,s=new at,r=new at,a=new Lt,o=new Oa({depthPacking:hu}),c=new Ba,l={},d=t.maxTextureSize,u={[ai]:Qt,[Qt]:ai,[an]:an},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Gg,fragmentShader:Wg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new Et;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Tt(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let h=this.type;this.render=function(b,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let v=i.getRenderTarget(),g=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(hi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=h!==Jn&&this.type===Jn,N=h===Jn&&this.type!==Jn;for(let k=0,Y=b.length;k<Y;k++){let ie=b[k],W=ie.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let oe=W.getFrameExtents();if(s.multiply(oe),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/oe.x),s.x=r.x*oe.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/oe.y),s.y=r.y*oe.y,W.mapSize.y=r.y)),W.map===null||D===!0||N===!0){let V=this.type!==Jn?{minFilter:rn,magFilter:rn}:{};W.map!==null&&W.map.dispose(),W.map=new Yn(s.x,s.y,V),W.map.texture.name=ie.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let fe=W.getViewportCount();for(let V=0;V<fe;V++){let le=W.getViewport(V);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),I.viewport(a),W.updateMatrices(ie,V),n=W.getFrustum(),x(E,C,W.camera,ie,this.type)}W.isPointLightShadow!==!0&&this.type===Jn&&S(W,C),W.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(v,g,T)};function S(b,E){let C=e.update(M);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Yn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,M,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,C,m,M,null)}function w(b,E,C,v){let g=null,T=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)g=T;else if(g=C.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=g.uuid,D=E.uuid,N=l[I];N===void 0&&(N={},l[I]=N);let k=N[D];k===void 0&&(k=g.clone(),N[D]=k,E.addEventListener("dispose",y)),g=k}if(g.visible=E.visible,g.wireframe=E.wireframe,v===Jn?g.side=E.shadowSide!==null?E.shadowSide:E.side:g.side=E.shadowSide!==null?E.shadowSide:u[E.side],g.alphaMap=E.alphaMap,g.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,g.map=E.map,g.clipShadows=E.clipShadows,g.clippingPlanes=E.clippingPlanes,g.clipIntersection=E.clipIntersection,g.displacementMap=E.displacementMap,g.displacementScale=E.displacementScale,g.displacementBias=E.displacementBias,g.wireframeLinewidth=E.wireframeLinewidth,g.linewidth=E.linewidth,C.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let I=i.properties.get(g);I.light=C}return g}function x(b,E,C,v,g){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&g===Jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let D=e.update(b),N=b.material;if(Array.isArray(N)){let k=D.groups;for(let Y=0,ie=k.length;Y<ie;Y++){let W=k[Y],oe=N[W.materialIndex];if(oe&&oe.visible){let fe=w(b,oe,v,g);b.onBeforeShadow(i,b,E,C,D,fe,W),i.renderBufferDirect(C,null,D,fe,b,W),b.onAfterShadow(i,b,E,C,D,fe,W)}}}else if(N.visible){let k=w(b,N,v,g);b.onBeforeShadow(i,b,E,C,D,k,null),i.renderBufferDirect(C,null,D,k,b,null),b.onAfterShadow(i,b,E,C,D,k,null)}}let I=b.children;for(let D=0,N=I.length;D<N;D++)x(I[D],E,C,v,g)}function y(b){b.target.removeEventListener("dispose",y);for(let C in l){let v=l[C],g=b.target.uuid;g in v&&(v[g].dispose(),delete v[g])}}}var qg={[Ja]:$a,[Ka]:eo,[ja]:to,[Zi]:Qa,[$a]:Ja,[eo]:Ka,[to]:ja,[Qa]:Zi};function Yg(i,e){function t(){let U=!1,pe=new Lt,Me=null,Pe=new Lt(0,0,0,0);return{setMask:function(me){Me!==me&&!U&&(i.colorMask(me,me,me,me),Me=me)},setLocked:function(me){U=me},setClear:function(me,ae,Fe,Je,ft){ft===!0&&(me*=Je,ae*=Je,Fe*=Je),pe.set(me,ae,Fe,Je),Pe.equals(pe)===!1&&(i.clearColor(me,ae,Fe,Je),Pe.copy(pe))},reset:function(){U=!1,Me=null,Pe.set(-1,0,0,0)}}}function n(){let U=!1,pe=!1,Me=null,Pe=null,me=null;return{setReversed:function(ae){if(pe!==ae){let Fe=e.get("EXT_clip_control");ae?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),pe=ae;let Je=me;me=null,this.setClear(Je)}},getReversed:function(){return pe},setTest:function(ae){ae?F(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(ae){Me!==ae&&!U&&(i.depthMask(ae),Me=ae)},setFunc:function(ae){if(pe&&(ae=qg[ae]),Pe!==ae){switch(ae){case Ja:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case to:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=ae}},setLocked:function(ae){U=ae},setClear:function(ae){me!==ae&&(pe&&(ae=1-ae),i.clearDepth(ae),me=ae)},reset:function(){U=!1,Me=null,Pe=null,me=null,pe=!1}}}function s(){let U=!1,pe=null,Me=null,Pe=null,me=null,ae=null,Fe=null,Je=null,ft=null;return{setTest:function(lt){U||(lt?F(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!U&&(i.stencilMask(lt),pe=lt)},setFunc:function(lt,ne,ce){(Me!==lt||Pe!==ne||me!==ce)&&(i.stencilFunc(lt,ne,ce),Me=lt,Pe=ne,me=ce)},setOp:function(lt,ne,ce){(ae!==lt||Fe!==ne||Je!==ce)&&(i.stencilOp(lt,ne,ce),ae=lt,Fe=ne,Je=ce)},setLocked:function(lt){U=lt},setClear:function(lt){ft!==lt&&(i.clearStencil(lt),ft=lt)},reset:function(){U=!1,pe=null,Me=null,Pe=null,me=null,ae=null,Fe=null,Je=null,ft=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,d={},u={},f=new WeakMap,m=[],_=null,M=!1,p=null,h=null,S=null,w=null,x=null,y=null,b=null,E=new Xe(0,0,0),C=0,v=!1,g=null,T=null,I=null,D=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ie=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=ie>=1):W.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=ie>=2);let oe=null,fe={},V=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Z=new Lt().fromArray(V),se=new Lt().fromArray(le);function de(U,pe,Me,Pe){let me=new Uint8Array(4),ae=i.createTexture();i.bindTexture(U,ae),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Me;Fe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(pe+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ae}let X={};X[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(i.DEPTH_TEST),a.setFunc(Zi),De(!1),Te(Zl),F(i.CULL_FACE),Oe(hi);function F(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function H(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function J(U,pe){return u[U]!==pe?(i.bindFramebuffer(U,pe),u[U]=pe,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function $(U,pe){let Me=m,Pe=!1;if(U){Me=f.get(pe),Me===void 0&&(Me=[],f.set(pe,Me));let me=U.textures;if(Me.length!==me.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Fe=me.length;ae<Fe;ae++)Me[ae]=i.COLOR_ATTACHMENT0+ae;Me.length=me.length,Pe=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(Me)}function ue(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let we={[Ei]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Oh]:i.FUNC_REVERSE_SUBTRACT};we[Bh]=i.MIN,we[kh]=i.MAX;let L={[zh]:i.ZERO,[Vh]:i.ONE,[Hh]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[jh]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(U,pe,Me,Pe,me,ae,Fe,Je,ft,lt){if(U===hi){M===!0&&(H(i.BLEND),M=!1);return}if(M===!1&&(F(i.BLEND),M=!0),U!==Uh){if(U!==p||lt!==v){if((h!==Ei||x!==Ei)&&(i.blendEquation(i.FUNC_ADD),h=Ei,x=Ei),lt)switch(U){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,w=null,y=null,b=null,E.set(0,0,0),C=0,p=U,v=lt}return}me=me||pe,ae=ae||Me,Fe=Fe||Pe,(pe!==h||me!==x)&&(i.blendEquationSeparate(we[pe],we[me]),h=pe,x=me),(Me!==S||Pe!==w||ae!==y||Fe!==b)&&(i.blendFuncSeparate(L[Me],L[Pe],L[ae],L[Fe]),S=Me,w=Pe,y=ae,b=Fe),(Je.equals(E)===!1||ft!==C)&&(i.blendColor(Je.r,Je.g,Je.b,ft),E.copy(Je),C=ft),p=U,v=!1}function Be(U,pe){U.side===an?H(i.CULL_FACE):F(i.CULL_FACE);let Me=U.side===Qt;pe&&(Me=!Me),De(Me),U.blending===Yi&&U.transparent===!1?Oe(hi):Oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Pe=U.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(U){g!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),g=U)}function Te(U){U!==Lh?(F(i.CULL_FACE),U!==T&&(U===Zl?i.cullFace(i.BACK):U===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),T=U}function je(U){U!==I&&(Y&&i.lineWidth(U),I=U)}function Ce(U,pe,Me){U?(F(i.POLYGON_OFFSET_FILL),(D!==pe||N!==Me)&&(i.polygonOffset(pe,Me),D=pe,N=Me)):H(i.POLYGON_OFFSET_FILL)}function He(U){U?F(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function ot(U){U===void 0&&(U=i.TEXTURE0+k-1),oe!==U&&(i.activeTexture(U),oe=U)}function it(U,pe,Me){Me===void 0&&(oe===null?Me=i.TEXTURE0+k-1:Me=oe);let Pe=fe[Me];Pe===void 0&&(Pe={type:void 0,texture:void 0},fe[Me]=Pe),(Pe.type!==U||Pe.texture!==pe)&&(oe!==Me&&(i.activeTexture(Me),oe=Me),i.bindTexture(U,pe||X[U]),Pe.type=U,Pe.texture=pe)}function P(){let U=fe[oe];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function Ve(U){se.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),se.copy(U))}function ke(U,pe){let Me=l.get(pe);Me===void 0&&(Me=new WeakMap,l.set(pe,Me));let Pe=Me.get(U);Pe===void 0&&(Pe=i.getUniformBlockIndex(pe,U.name),Me.set(U,Pe))}function ye(U,pe){let Pe=l.get(pe).get(U);c.get(pe)!==Pe&&(i.uniformBlockBinding(pe,Pe,U.__bindingPointIndex),c.set(pe,Pe))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},oe=null,fe={},u={},f=new WeakMap,m=[],_=null,M=!1,p=null,h=null,S=null,w=null,x=null,y=null,b=null,E=new Xe(0,0,0),C=0,v=!1,g=null,T=null,I=null,D=null,N=null,Z.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:F,disable:H,bindFramebuffer:J,drawBuffers:$,useProgram:ue,setBlending:Oe,setMaterial:Be,setFlipSided:De,setCullFace:Te,setLineWidth:je,setPolygonOffset:Ce,setScissorTest:He,activeTexture:ot,bindTexture:it,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:Ne,texImage3D:ge,updateUBOMapping:ke,uniformBlockBinding:ye,texStorage2D:_e,texStorage3D:Re,texSubImage2D:ee,texSubImage3D:re,compressedTexSubImage2D:te,compressedTexSubImage3D:Le,scissor:Ee,viewport:Ve,reset:Ze}}function Zg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,d=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,A){return m?new OffscreenCanvas(P,A):Sr("canvas")}function M(P,A,G){let ee=1,re=it(P);if((re.width>G||re.height>G)&&(ee=G/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let te=Math.floor(ee*re.width),Le=Math.floor(ee*re.height);u===void 0&&(u=_(te,Le));let _e=A?_(te,Le):u;return _e.width=te,_e.height=Le,_e.getContext("2d").drawImage(P,0,0,te,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+Le+")."),_e}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function p(P){return P.generateMipmaps}function h(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,A,G,ee,re=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let te=A;if(A===i.RED&&(G===i.FLOAT&&(te=i.R32F),G===i.HALF_FLOAT&&(te=i.R16F),G===i.UNSIGNED_BYTE&&(te=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.R8UI),G===i.UNSIGNED_SHORT&&(te=i.R16UI),G===i.UNSIGNED_INT&&(te=i.R32UI),G===i.BYTE&&(te=i.R8I),G===i.SHORT&&(te=i.R16I),G===i.INT&&(te=i.R32I)),A===i.RG&&(G===i.FLOAT&&(te=i.RG32F),G===i.HALF_FLOAT&&(te=i.RG16F),G===i.UNSIGNED_BYTE&&(te=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RG8UI),G===i.UNSIGNED_SHORT&&(te=i.RG16UI),G===i.UNSIGNED_INT&&(te=i.RG32UI),G===i.BYTE&&(te=i.RG8I),G===i.SHORT&&(te=i.RG16I),G===i.INT&&(te=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RGB8UI),G===i.UNSIGNED_SHORT&&(te=i.RGB16UI),G===i.UNSIGNED_INT&&(te=i.RGB32UI),G===i.BYTE&&(te=i.RGB8I),G===i.SHORT&&(te=i.RGB16I),G===i.INT&&(te=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),G===i.UNSIGNED_INT&&(te=i.RGBA32UI),G===i.BYTE&&(te=i.RGBA8I),G===i.SHORT&&(te=i.RGBA16I),G===i.INT&&(te=i.RGBA32I)),A===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),A===i.RGBA){let Le=re?br:dt.getTransfer(ee);G===i.FLOAT&&(te=i.RGBA32F),G===i.HALF_FLOAT&&(te=i.RGBA16F),G===i.UNSIGNED_BYTE&&(te=Le===mt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(P,A){let G;return P?A===null||A===Li||A===Xs?G=i.DEPTH24_STENCIL8:A===Vn?G=i.DEPTH32F_STENCIL8:A===Gs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Li||A===Xs?G=i.DEPTH_COMPONENT24:A===Vn?G=i.DEPTH_COMPONENT32F:A===Gs&&(G=i.DEPTH_COMPONENT16),G}function y(P,A){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==$t?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function b(P){let A=P.target;A.removeEventListener("dispose",b),C(A),A.isVideoTexture&&d.delete(A)}function E(P){let A=P.target;A.removeEventListener("dispose",E),g(A)}function C(P){let A=n.get(P);if(A.__webglInit===void 0)return;let G=P.source,ee=f.get(G);if(ee){let re=ee[A.__cacheKey];re.usedTimes--,re.usedTimes===0&&v(P),Object.keys(ee).length===0&&f.delete(G)}n.remove(P)}function v(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let G=P.source,ee=f.get(G);delete ee[A.__cacheKey],a.memory.textures--}function g(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let re=0;re<A.__webglFramebuffer[ee].length;re++)i.deleteFramebuffer(A.__webglFramebuffer[ee][re]);else i.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)i.deleteFramebuffer(A.__webglFramebuffer[ee]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=P.textures;for(let ee=0,re=G.length;ee<re;ee++){let te=n.get(G[ee]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(G[ee])}n.remove(P)}let T=0;function I(){T=0}function D(){let P=T;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),T+=1,P}function N(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function k(P,A){let G=n.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,P,A);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function Y(P,A){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){X(G,P,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function ie(P,A){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){X(G,P,A);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function W(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){F(G,P,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let oe={[Cs]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},fe={[rn]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},V={[du]:i.NEVER,[_u]:i.ALWAYS,[fu]:i.LESS,[rc]:i.LEQUAL,[pu]:i.EQUAL,[xu]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function le(P,A){if(A.type===Vn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===$t||A.magFilter===so||A.magFilter===Wr||A.magFilter===$n||A.minFilter===$t||A.minFilter===so||A.minFilter===Wr||A.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,oe[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,oe[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,oe[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,fe[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,fe[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,V[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===rn||A.minFilter!==Wr&&A.minFilter!==$n||A.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Z(P,A){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",b));let ee=A.source,re=f.get(ee);re===void 0&&(re={},f.set(ee,re));let te=N(A);if(te!==P.__cacheKey){re[te]===void 0&&(re[te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),re[te].usedTimes++;let Le=re[P.__cacheKey];Le!==void 0&&(re[P.__cacheKey].usedTimes--,Le.usedTimes===0&&v(A)),P.__cacheKey=te,P.__webglTexture=re[te].texture}return G}function se(P,A,G){return Math.floor(Math.floor(P/G)/A)}function de(P,A,G,ee){let te=P.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,G,ee,A.data);else{te.sort((ge,Ee)=>ge.start-Ee.start);let Le=0;for(let ge=1;ge<te.length;ge++){let Ee=te[Le],Ve=te[ge],ke=Ee.start+Ee.count,ye=se(Ve.start,A.width,4),Ze=se(Ee.start,A.width,4);Ve.start<=ke+1&&ye===Ze&&se(Ve.start+Ve.count-1,A.width,4)===ye?Ee.count=Math.max(Ee.count,Ve.start+Ve.count-Ee.start):(++Le,te[Le]=Ve)}te.length=Le+1;let _e=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ge=0,Ee=te.length;ge<Ee;ge++){let Ve=te[ge],ke=Math.floor(Ve.start/4),ye=Math.ceil(Ve.count/4),Ze=ke%A.width,U=Math.floor(ke/A.width),pe=ye,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ze,U,pe,Me,G,ee,A.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function X(P,A,G){let ee=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=i.TEXTURE_3D);let re=Z(P,A),te=A.source;t.bindTexture(ee,P.__webglTexture,i.TEXTURE0+G);let Le=n.get(te);if(te.version!==Le.__version||re===!0){t.activeTexture(i.TEXTURE0+G);let _e=dt.getPrimaries(dt.workingColorSpace),Re=A.colorSpace===di?null:dt.getPrimaries(A.colorSpace),Ne=A.colorSpace===di||_e===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ge=M(A.image,!1,s.maxTextureSize);ge=ot(A,ge);let Ee=r.convert(A.format,A.colorSpace),Ve=r.convert(A.type),ke=w(A.internalFormat,Ee,Ve,A.colorSpace,A.isVideoTexture);le(ee,A);let ye,Ze=A.mipmaps,U=A.isVideoTexture!==!0,pe=Le.__version===void 0||re===!0,Me=te.dataReady,Pe=y(A,ge);if(A.isDepthTexture)ke=x(A.format===qs,A.type),pe&&(U?t.texStorage2D(i.TEXTURE_2D,1,ke,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,ke,ge.width,ge.height,0,Ee,Ve,null));else if(A.isDataTexture)if(Ze.length>0){U&&pe&&t.texStorage2D(i.TEXTURE_2D,Pe,ke,Ze[0].width,Ze[0].height);for(let me=0,ae=Ze.length;me<ae;me++)ye=Ze[me],U?Me&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ye.width,ye.height,Ee,Ve,ye.data):t.texImage2D(i.TEXTURE_2D,me,ke,ye.width,ye.height,0,Ee,Ve,ye.data);A.generateMipmaps=!1}else U?(pe&&t.texStorage2D(i.TEXTURE_2D,Pe,ke,ge.width,ge.height),Me&&de(A,ge,Ee,Ve)):t.texImage2D(i.TEXTURE_2D,0,ke,ge.width,ge.height,0,Ee,Ve,ge.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){U&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ke,Ze[0].width,Ze[0].height,ge.depth);for(let me=0,ae=Ze.length;me<ae;me++)if(ye=Ze[me],A.format!==An)if(Ee!==null)if(U){if(Me)if(A.layerUpdates.size>0){let Fe=fc(ye.width,ye.height,A.format,A.type);for(let Je of A.layerUpdates){let ft=ye.data.subarray(Je*Fe/ye.data.BYTES_PER_ELEMENT,(Je+1)*Fe/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Je,ye.width,ye.height,1,Ee,ft)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ye.width,ye.height,ge.depth,Ee,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ke,ye.width,ye.height,ge.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ye.width,ye.height,ge.depth,Ee,Ve,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ke,ye.width,ye.height,ge.depth,0,Ee,Ve,ye.data)}else{U&&pe&&t.texStorage2D(i.TEXTURE_2D,Pe,ke,Ze[0].width,Ze[0].height);for(let me=0,ae=Ze.length;me<ae;me++)ye=Ze[me],A.format!==An?Ee!==null?U?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ye.width,ye.height,Ee,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ke,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Me&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ye.width,ye.height,Ee,Ve,ye.data):t.texImage2D(i.TEXTURE_2D,me,ke,ye.width,ye.height,0,Ee,Ve,ye.data)}else if(A.isDataArrayTexture)if(U){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ke,ge.width,ge.height,ge.depth),Me)if(A.layerUpdates.size>0){let me=fc(ge.width,ge.height,A.format,A.type);for(let ae of A.layerUpdates){let Fe=ge.data.subarray(ae*me/ge.data.BYTES_PER_ELEMENT,(ae+1)*me/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,ge.width,ge.height,1,Ee,Ve,Fe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ee,Ve,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,ge.width,ge.height,ge.depth,0,Ee,Ve,ge.data);else if(A.isData3DTexture)U?(pe&&t.texStorage3D(i.TEXTURE_3D,Pe,ke,ge.width,ge.height,ge.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ee,Ve,ge.data)):t.texImage3D(i.TEXTURE_3D,0,ke,ge.width,ge.height,ge.depth,0,Ee,Ve,ge.data);else if(A.isFramebufferTexture){if(pe)if(U)t.texStorage2D(i.TEXTURE_2D,Pe,ke,ge.width,ge.height);else{let me=ge.width,ae=ge.height;for(let Fe=0;Fe<Pe;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,ke,me,ae,0,Ee,Ve,null),me>>=1,ae>>=1}}else if(Ze.length>0){if(U&&pe){let me=it(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Pe,ke,me.width,me.height)}for(let me=0,ae=Ze.length;me<ae;me++)ye=Ze[me],U?Me&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ee,Ve,ye):t.texImage2D(i.TEXTURE_2D,me,ke,Ee,Ve,ye);A.generateMipmaps=!1}else if(U){if(pe){let me=it(ge);t.texStorage2D(i.TEXTURE_2D,Pe,ke,me.width,me.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ve,ge)}else t.texImage2D(i.TEXTURE_2D,0,ke,Ee,Ve,ge);p(A)&&h(ee),Le.__version=te.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function F(P,A,G){if(A.image.length!==6)return;let ee=Z(P,A),re=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let te=n.get(re);if(re.version!==te.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);let Le=dt.getPrimaries(dt.workingColorSpace),_e=A.colorSpace===di?null:dt.getPrimaries(A.colorSpace),Re=A.colorSpace===di||Le===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ne=A.isCompressedTexture||A.image[0].isCompressedTexture,ge=A.image[0]&&A.image[0].isDataTexture,Ee=[];for(let ae=0;ae<6;ae++)!Ne&&!ge?Ee[ae]=M(A.image[ae],!0,s.maxCubemapSize):Ee[ae]=ge?A.image[ae].image:A.image[ae],Ee[ae]=ot(A,Ee[ae]);let Ve=Ee[0],ke=r.convert(A.format,A.colorSpace),ye=r.convert(A.type),Ze=w(A.internalFormat,ke,ye,A.colorSpace),U=A.isVideoTexture!==!0,pe=te.__version===void 0||ee===!0,Me=re.dataReady,Pe=y(A,Ve);le(i.TEXTURE_CUBE_MAP,A);let me;if(Ne){U&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ze,Ve.width,Ve.height);for(let ae=0;ae<6;ae++){me=Ee[ae].mipmaps;for(let Fe=0;Fe<me.length;Fe++){let Je=me[Fe];A.format!==An?ke!==null?U?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,0,0,Je.width,Je.height,ke,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,Ze,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,0,0,Je.width,Je.height,ke,ye,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,Ze,Je.width,Je.height,0,ke,ye,Je.data)}}}else{if(me=A.mipmaps,U&&pe){me.length>0&&Pe++;let ae=it(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ze,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ge){U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ee[ae].width,Ee[ae].height,ke,ye,Ee[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ze,Ee[ae].width,Ee[ae].height,0,ke,ye,Ee[ae].data);for(let Fe=0;Fe<me.length;Fe++){let ft=me[Fe].image[ae].image;U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,0,0,ft.width,ft.height,ke,ye,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,Ze,ft.width,ft.height,0,ke,ye,ft.data)}}else{U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ke,ye,Ee[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ze,ke,ye,Ee[ae]);for(let Fe=0;Fe<me.length;Fe++){let Je=me[Fe];U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,0,0,ke,ye,Je.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,Ze,ke,ye,Je.image[ae])}}}p(A)&&h(i.TEXTURE_CUBE_MAP),te.__version=re.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function H(P,A,G,ee,re,te){let Le=r.convert(G.format,G.colorSpace),_e=r.convert(G.type),Re=w(G.internalFormat,Le,_e,G.colorSpace),Ne=n.get(A),ge=n.get(G);if(ge.__renderTarget=A,!Ne.__hasExternalTextures){let Ee=Math.max(1,A.width>>te),Ve=Math.max(1,A.height>>te);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,te,Re,Ee,Ve,A.depth,0,Le,_e,null):t.texImage2D(re,te,Re,Ee,Ve,0,Le,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ce(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,re,ge.__webglTexture,0,je(A)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,re,ge.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(P,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let ee=A.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,te=x(A.stencilBuffer,re),Le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=je(A);Ce(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,te,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,P)}else{let ee=A.textures;for(let re=0;re<ee.length;re++){let te=ee[re],Le=r.convert(te.format,te.colorSpace),_e=r.convert(te.type),Re=w(te.internalFormat,Le,_e,te.colorSpace),Ne=je(A);G&&Ce(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Re,A.width,A.height):Ce(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Re,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let re=ee.__webglTexture,te=je(A);if(A.depthTexture.format===Rs)Ce(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(A.depthTexture.format===qs)Ce(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ue(P){let A=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let ee=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){let re=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),A.__depthDisposeCallback=re}A.__boundDepthTexture=ee}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ee=P.texture.mipmaps;ee&&ee.length>0?$(A.__webglFramebuffer[0],P):$(A.__webglFramebuffer,P)}else if(G){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=i.createRenderbuffer(),J(A.__webglDepthbuffer[ee],P,!1);else{let re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,te)}}else{let ee=P.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),J(A.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(P,A,G){let ee=n.get(P);A!==void 0&&H(ee.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ue(P)}function L(P){let A=P.texture,G=n.get(P),ee=n.get(A);P.addEventListener("dispose",E);let re=P.textures,te=P.isWebGLCubeRenderTarget===!0,Le=re.length>1;if(Le||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=A.version,a.memory.textures++),te){G.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[_e]=[];for(let Re=0;Re<A.mipmaps.length;Re++)G.__webglFramebuffer[_e][Re]=i.createFramebuffer()}else G.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let _e=0;_e<A.mipmaps.length;_e++)G.__webglFramebuffer[_e]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Le)for(let _e=0,Re=re.length;_e<Re;_e++){let Ne=n.get(re[_e]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ce(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _e=0;_e<re.length;_e++){let Re=re[_e];G.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[_e]);let Ne=r.convert(Re.format,Re.colorSpace),ge=r.convert(Re.type),Ee=w(Re.internalFormat,Ne,ge,Re.colorSpace,P.isXRRenderTarget===!0),Ve=je(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Ee,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,G.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),J(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),le(i.TEXTURE_CUBE_MAP,A);for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)H(G.__webglFramebuffer[_e][Re],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re);else H(G.__webglFramebuffer[_e],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);p(A)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let _e=0,Re=re.length;_e<Re;_e++){let Ne=re[_e],ge=n.get(Ne),Ee=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ee=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ge.__webglTexture),le(Ee,Ne),H(G.__webglFramebuffer,P,Ne,i.COLOR_ATTACHMENT0+_e,Ee,0),p(Ne)&&h(Ee)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_e=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ee.__webglTexture),le(_e,A),A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)H(G.__webglFramebuffer[Re],P,A,i.COLOR_ATTACHMENT0,_e,Re);else H(G.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,_e,0);p(A)&&h(_e),t.unbindTexture()}P.depthBuffer&&ue(P)}function Oe(P){let A=P.textures;for(let G=0,ee=A.length;G<ee;G++){let re=A[G];if(p(re)){let te=S(P),Le=n.get(re).__webglTexture;t.bindTexture(te,Le),h(te),t.unbindTexture()}}}let Be=[],De=[];function Te(P){if(P.samples>0){if(Ce(P)===!1){let A=P.textures,G=P.width,ee=P.height,re=i.COLOR_BUFFER_BIT,te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(P),_e=A.length>1;if(_e)for(let Ne=0;Ne<A.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ne=0;Ne<A.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let ge=n.get(A[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,G,ee,0,0,G,ee,re,i.NEAREST),c===!0&&(Be.length=0,De.length=0,Be.push(i.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Be.push(te),De.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Ne=0;Ne<A.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let ge=n.get(A[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function je(P){return Math.min(s.maxSamples,P.samples)}function Ce(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(P){let A=a.render.frame;d.get(P)!==A&&(d.set(P,A),P.update())}function ot(P,A){let G=P.colorSpace,ee=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ji&&G!==di&&(dt.getTransfer(G)===mt?(ee!==An||re!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=Y,this.setTexture3D=ie,this.setTextureCube=W,this.rebindTextures=we,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Ce}function Jg(i,e){function t(n,s=di){let r,a=dt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===ro)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Ws)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===An)return i.RGBA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===qs)return i.DEPTH_STENCIL;if(n===lo)return i.RED;if(n===co)return i.RED_INTEGER;if(n===sc)return i.RG;if(n===ho)return i.RG_INTEGER;if(n===uo)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===_o||n===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xo||n===_o)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yo||n===bo||n===Mo||n===So||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===To)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ao)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Io)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Do)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Uo||n===Fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===Bo||n===ko||n===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $g=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:$g,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,f=null,m=null,_=null,M=typeof XRWebGLBinding<"u",p=new Tc,h={},S=t.getContextAttributes(),w=null,x=null,y=[],b=[],E=new at,C=null,v=new nn;v.viewport=new Lt;let g=new nn;g.viewport=new Lt;let T=[v,g],I=new Za,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let F=y[X];return F===void 0&&(F=new Us,y[X]=F),F.getTargetRaySpace()},this.getControllerGrip=function(X){let F=y[X];return F===void 0&&(F=new Us,y[X]=F),F.getGripSpace()},this.getHand=function(X){let F=y[X];return F===void 0&&(F=new Us,y[X]=F),F.getHandSpace()};function k(X){let F=b.indexOf(X.inputSource);if(F===-1)return;let H=y[F];H!==void 0&&(H.update(X.inputSource,X.frame,l||a),H.dispatchEvent({type:X.type,data:X.inputSource}))}function Y(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ie);for(let X=0;X<y.length;X++){let F=b[X];F!==null&&(b[X]=null,y[X].disconnect(F))}D=null,N=null,p.reset();for(let X in h)delete h[X];e.setRenderTarget(w),m=null,f=null,u=null,s=null,x=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,J=null,$=null;S.depth&&($=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=S.stencil?qs:Rs,J=S.stencil?Xs:Li);let ue={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Yn(f.textureWidth,f.textureHeight,{format:An,type:zn,depthTexture:new Lr(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let H={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Yn(m.framebufferWidth,m.framebufferHeight,{format:An,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ie(X){for(let F=0;F<X.removed.length;F++){let H=X.removed[F],J=b.indexOf(H);J>=0&&(b[J]=null,y[J].disconnect(H))}for(let F=0;F<X.added.length;F++){let H=X.added[F],J=b.indexOf(H);if(J===-1){for(let ue=0;ue<y.length;ue++)if(ue>=b.length){b.push(H),J=ue;break}else if(b[ue]===null){b[ue]=H,J=ue;break}if(J===-1)break}let $=y[J];$&&$.connect(H)}}let W=new O,oe=new O;function fe(X,F,H){W.setFromMatrixPosition(F.matrixWorld),oe.setFromMatrixPosition(H.matrixWorld);let J=W.distanceTo(oe),$=F.projectionMatrix.elements,ue=H.projectionMatrix.elements,we=$[14]/($[10]-1),L=$[14]/($[10]+1),Oe=($[9]+1)/$[5],Be=($[9]-1)/$[5],De=($[8]-1)/$[0],Te=(ue[8]+1)/ue[0],je=we*De,Ce=we*Te,He=J/(-De+Te),ot=He*-De;if(F.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ot),X.translateZ(He),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),$[10]===-1)X.projectionMatrix.copy(F.projectionMatrix),X.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let it=we+He,P=L+He,A=je-ot,G=Ce+(J-ot),ee=Oe*L/P*it,re=Be*L/P*it;X.projectionMatrix.makePerspective(A,G,ee,re,it,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function V(X,F){F===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(F.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let F=X.near,H=X.far;p.texture!==null&&(p.depthNear>0&&(F=p.depthNear),p.depthFar>0&&(H=p.depthFar)),I.near=g.near=v.near=F,I.far=g.far=v.far=H,(D!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,N=I.far),I.layers.mask=X.layers.mask|6,v.layers.mask=I.layers.mask&3,g.layers.mask=I.layers.mask&5;let J=X.parent,$=I.cameras;V(I,J);for(let ue=0;ue<$.length;ue++)V($[ue],J);$.length===2?fe(I,v,g):I.projectionMatrix.copy(v.projectionMatrix),le(X,I,J)};function le(X,F,H){H===null?X.matrix.copy(F.matrixWorld):(X.matrix.copy(H.matrixWorld),X.matrix.invert(),X.matrix.multiply(F.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(F.projectionMatrix),X.projectionMatrixInverse.copy(F.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Is*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(X){return h[X]};let Z=null;function se(X,F){if(d=F.getViewerPose(l||a),_=F,d!==null){let H=d.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let J=!1;H.length!==I.cameras.length&&(I.cameras.length=0,J=!0);for(let L=0;L<H.length;L++){let Oe=H[L],Be=null;if(m!==null)Be=m.getViewport(Oe);else{let Te=u.getViewSubImage(f,Oe);Be=Te.viewport,L===0&&(e.setRenderTargetTextures(x,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(x))}let De=T[L];De===void 0&&(De=new nn,De.layers.enable(L),De.viewport=new Lt,T[L]=De),De.matrix.fromArray(Oe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Oe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Be.x,Be.y,Be.width,Be.height),L===0&&(I.matrix.copy(De.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),J===!0&&I.cameras.push(De)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let L=u.getDepthInformation(H[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if($&&$.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<H.length;L++){let Oe=H[L].camera;if(Oe){let Be=h[Oe];Be||(Be=new Dr,h[Oe]=Be);let De=u.getCameraImage(Oe);Be.sourceTexture=De}}}}for(let H=0;H<y.length;H++){let J=b[H],$=y[H];J!==null&&$!==void 0&&$.update(J,F,l||a)}Z&&Z(X,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),_=null}let de=new Yu;de.setAnimationLoop(se),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}},ns=new jt,jg=new ut;function Qg(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,hc(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,S,w,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),u(p,h)):h.isMeshPhongMaterial?(r(p,h),d(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(r(p,h),_(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),M(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,S,w):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Qt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Qt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let S=e.get(h),w=S.envMap,x=S.envMapRotation;w&&(p.envMap.value=w,ns.copy(x),ns.x*=-1,ns.y*=-1,ns.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),p.envMapRotation.value.setFromMatrix4(jg.makeRotationFromEuler(ns)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,S,w){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*S,p.scale.value=w*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,S){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Qt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,h){h.matcap&&(p.matcap.value=h.matcap)}function M(p,h){let S=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ex(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,w){let x=w.program;n.uniformBlockBinding(S,x)}function l(S,w){let x=s[S.id];x===void 0&&(_(S),x=d(S),s[S.id]=x,S.addEventListener("dispose",p));let y=w.program;n.updateUBOMapping(S,y);let b=e.render.frame;r[S.id]!==b&&(f(S),r[S.id]=b)}function d(S){let w=u();S.__bindingPointIndex=w;let x=i.createBuffer(),y=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let w=s[S.id],x=S.uniforms,y=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,E=x.length;b<E;b++){let C=Array.isArray(x[b])?x[b]:[x[b]];for(let v=0,g=C.length;v<g;v++){let T=C[v];if(m(T,b,v,y)===!0){let I=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],N=0;for(let k=0;k<D.length;k++){let Y=D[k],ie=M(Y);typeof Y=="number"||typeof Y=="boolean"?(T.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,I+N,T.__data)):Y.isMatrix3?(T.__data[0]=Y.elements[0],T.__data[1]=Y.elements[1],T.__data[2]=Y.elements[2],T.__data[3]=0,T.__data[4]=Y.elements[3],T.__data[5]=Y.elements[4],T.__data[6]=Y.elements[5],T.__data[7]=0,T.__data[8]=Y.elements[6],T.__data[9]=Y.elements[7],T.__data[10]=Y.elements[8],T.__data[11]=0):(Y.toArray(T.__data,N),N+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,w,x,y){let b=S.value,E=w+"_"+x;if(y[E]===void 0)return typeof b=="number"||typeof b=="boolean"?y[E]=b:y[E]=b.clone(),!0;{let C=y[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return y[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function _(S){let w=S.uniforms,x=0,y=16;for(let E=0,C=w.length;E<C;E++){let v=Array.isArray(w[E])?w[E]:[w[E]];for(let g=0,T=v.length;g<T;g++){let I=v[g],D=Array.isArray(I.value)?I.value:[I.value];for(let N=0,k=D.length;N<k;N++){let Y=D[N],ie=M(Y),W=x%y,oe=W%ie.boundary,fe=W+oe;x+=oe,fe!==0&&y-fe<ie.storage&&(x+=y-fe),I.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=ie.storage}}}let b=x%y;return b>0&&(x+=y-b),S.__size=x,S.__cache={},this}function M(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function p(S){let w=S.target;w.removeEventListener("dispose",p);let x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}var qo=class{constructor(e={}){let{canvas:t=vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),M=new Int32Array(4),p=null,h=null,S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,y=!1;this._outputColorSpace=mn;let b=0,E=0,C=null,v=-1,g=null,T=new Lt,I=new Lt,D=null,N=new Xe(0),k=0,Y=t.width,ie=t.height,W=1,oe=null,fe=null,V=new Lt(0,0,Y,ie),le=new Lt(0,0,Y,ie),Z=!1,se=new Os,de=!1,X=!1,F=new ut,H=new O,J=new Lt,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function we(){return C===null?W:1}let L=n;function Oe(R,B){return t.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",me,!1),L===null){let B="webgl2";if(L=Oe(B,R),L===null)throw Oe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Be,De,Te,je,Ce,He,ot,it,P,A,G,ee,re,te,Le,_e,Re,Ne,ge,Ee,Ve,ke,ye,Ze;function U(){Be=new _m(L),Be.init(),ke=new Jg(L,Be),De=new um(L,Be,e,ke),Te=new Yg(L,Be),De.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),je=new bm(L),Ce=new Ng,He=new Zg(L,Be,Te,Ce,De,ke,je),ot=new fm(x),it=new xm(x),P=new Af(L),ye=new cm(L,P),A=new vm(L,P,je,ye),G=new Sm(L,A,P,je),ge=new Mm(L,De,He),_e=new dm(Ce),ee=new Dg(x,ot,it,Be,De,ye,_e),re=new Qg(x,Ce),te=new Fg,Le=new Hg(Be),Ne=new lm(x,ot,it,Te,G,m,c),Re=new Xg(x,G,De),Ze=new ex(L,je,De,Te),Ee=new hm(L,Be,je),Ve=new ym(L,Be,je),je.programs=ee.programs,x.capabilities=De,x.extensions=Be,x.properties=Ce,x.renderLists=te,x.shadowMap=Re,x.state=Te,x.info=je}U();let pe=new Ac(x,L);this.xr=pe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=Be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(Y,ie,!1))},this.getSize=function(R){return R.set(Y,ie)},this.setSize=function(R,B,j=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,ie=B,t.width=Math.floor(R*W),t.height=Math.floor(B*W),j===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(Y*W,ie*W).floor()},this.setDrawingBufferSize=function(R,B,j){Y=R,ie=B,W=j,t.width=Math.floor(R*j),t.height=Math.floor(B*j),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(V)},this.setViewport=function(R,B,j,Q){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,B,j,Q),Te.viewport(T.copy(V).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,B,j,Q){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,B,j,Q),Te.scissor(I.copy(le).multiplyScalar(W).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(R){Te.setScissorTest(Z=R)},this.setOpaqueSort=function(R){oe=R},this.setTransparentSort=function(R){fe=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,j=!0){let Q=0;if(R){let z=!1;if(C!==null){let ve=C.texture.format;z=ve===uo||ve===ho||ve===co}if(z){let ve=C.texture.type,Ie=ve===zn||ve===Li||ve===Gs||ve===Xs||ve===ao||ve===oo,ze=Ne.getClearColor(),Ue=Ne.getClearAlpha(),Ye=ze.r,$e=ze.g,We=ze.b;Ie?(_[0]=Ye,_[1]=$e,_[2]=We,_[3]=Ue,L.clearBufferuiv(L.COLOR,0,_)):(M[0]=Ye,M[1]=$e,M[2]=We,M[3]=Ue,L.clearBufferiv(L.COLOR,0,M))}else Q|=L.COLOR_BUFFER_BIT}B&&(Q|=L.DEPTH_BUFFER_BIT),j&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ne.dispose(),te.dispose(),Le.dispose(),Ce.dispose(),ot.dispose(),it.dispose(),G.dispose(),ye.dispose(),Ze.dispose(),ee.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",ce),pe.removeEventListener("sessionend",Se),xe.stop()};function Me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let R=je.autoReset,B=Re.enabled,j=Re.autoUpdate,Q=Re.needsUpdate,z=Re.type;U(),je.autoReset=R,Re.enabled=B,Re.autoUpdate=j,Re.needsUpdate=Q,Re.type=z}function me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){let B=R.target;B.removeEventListener("dispose",ae),Fe(B)}function Fe(R){Je(R),Ce.remove(R)}function Je(R){let B=Ce.get(R).programs;B!==void 0&&(B.forEach(function(j){ee.releaseProgram(j)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,j,Q,z,ve){B===null&&(B=$);let Ie=z.isMesh&&z.matrixWorld.determinant()<0,ze=Ut(R,B,j,Q,z);Te.setMaterial(Q,Ie);let Ue=j.index,Ye=1;if(Q.wireframe===!0){if(Ue=A.getWireframeAttribute(j),Ue===void 0)return;Ye=2}let $e=j.drawRange,We=j.attributes.position,ct=$e.start*Ye,xt=($e.start+$e.count)*Ye;ve!==null&&(ct=Math.max(ct,ve.start*Ye),xt=Math.min(xt,(ve.start+ve.count)*Ye)),Ue!==null?(ct=Math.max(ct,0),xt=Math.min(xt,Ue.count)):We!=null&&(ct=Math.max(ct,0),xt=Math.min(xt,We.count));let Dt=xt-ct;if(Dt<0||Dt===1/0)return;ye.setup(z,Q,ze,j,Ue);let St,_t=Ee;if(Ue!==null&&(St=P.get(Ue),_t=Ve,_t.setIndex(St)),z.isMesh)Q.wireframe===!0?(Te.setLineWidth(Q.wireframeLinewidth*we()),_t.setMode(L.LINES)):_t.setMode(L.TRIANGLES);else if(z.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),Te.setLineWidth(qe*we()),z.isLineSegments?_t.setMode(L.LINES):z.isLineLoop?_t.setMode(L.LINE_LOOP):_t.setMode(L.LINE_STRIP)}else z.isPoints?_t.setMode(L.POINTS):z.isSprite&&_t.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))_t.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let qe=z._multiDrawStarts,It=z._multiDrawCounts,pt=z._multiDrawCount,un=Ue?P.get(Ue).bytesPerElement:1,cs=Ce.get(Q).currentProgram.getUniforms();for(let dn=0;dn<pt;dn++)cs.setValue(L,"_gl_DrawID",dn),_t.render(qe[dn]/un,It[dn])}else if(z.isInstancedMesh)_t.renderInstances(ct,Dt,z.count);else if(j.isInstancedBufferGeometry){let qe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,It=Math.min(j.instanceCount,qe);_t.renderInstances(ct,Dt,It)}else _t.render(ct,Dt)};function ft(R,B,j){R.transparent===!0&&R.side===an&&R.forceSinglePass===!1?(R.side=Qt,R.needsUpdate=!0,be(R,B,j),R.side=ai,R.needsUpdate=!0,be(R,B,j),R.side=an):be(R,B,j)}this.compile=function(R,B,j=null){j===null&&(j=R),h=Le.get(j),h.init(B),w.push(h),j.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),R!==j&&R.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();let Q=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ve=z.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let ze=ve[Ie];ft(ze,j,z),Q.add(ze)}else ft(ve,j,z),Q.add(ve)}),h=w.pop(),Q},this.compileAsync=function(R,B,j=null){let Q=this.compile(R,B,j);return new Promise(z=>{function ve(){if(Q.forEach(function(Ie){Ce.get(Ie).currentProgram.isReady()&&Q.delete(Ie)}),Q.size===0){z(R);return}setTimeout(ve,10)}Be.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let lt=null;function ne(R){lt&&lt(R)}function ce(){xe.stop()}function Se(){xe.start()}let xe=new Yu;xe.setAnimationLoop(ne),typeof self<"u"&&xe.setContext(self),this.setAnimationLoop=function(R){lt=R,pe.setAnimationLoop(R),R===null?xe.stop():xe.start()},pe.addEventListener("sessionstart",ce),pe.addEventListener("sessionend",Se),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,B,C),h=Le.get(R,w.length),h.init(B),w.push(h),F.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),se.setFromProjectionMatrix(F,On,B.reversedDepth),X=this.localClippingEnabled,de=_e.init(this.clippingPlanes,X),p=te.get(R,S.length),p.init(),S.push(p),pe.enabled===!0&&pe.isPresenting===!0){let ve=x.xr.getDepthSensingMesh();ve!==null&&Ge(ve,B,-1/0,x.sortObjects)}Ge(R,B,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(oe,fe),ue=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ue&&Ne.addToRenderList(p,R),this.info.render.frame++,de===!0&&_e.beginShadows();let j=h.state.shadowsArray;Re.render(j,R,B),de===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=p.opaque,z=p.transmissive;if(h.setupLights(),B.isArrayCamera){let ve=B.cameras;if(z.length>0)for(let Ie=0,ze=ve.length;Ie<ze;Ie++){let Ue=ve[Ie];et(Q,z,R,Ue)}ue&&Ne.render(R);for(let Ie=0,ze=ve.length;Ie<ze;Ie++){let Ue=ve[Ie];st(p,R,Ue,Ue.viewport)}}else z.length>0&&et(Q,z,R,B),ue&&Ne.render(R),st(p,R,B);C!==null&&E===0&&(He.updateMultisampleRenderTarget(C),He.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,B),ye.resetDefaultState(),v=-1,g=null,w.pop(),w.length>0?(h=w[w.length-1],de===!0&&_e.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function Ge(R,B,j,Q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||se.intersectsSprite(R)){Q&&J.setFromMatrixPosition(R.matrixWorld).applyMatrix4(F);let Ie=G.update(R),ze=R.material;ze.visible&&p.push(R,Ie,ze,j,J.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||se.intersectsObject(R))){let Ie=G.update(R),ze=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),J.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),J.copy(Ie.boundingSphere.center)),J.applyMatrix4(R.matrixWorld).applyMatrix4(F)),Array.isArray(ze)){let Ue=Ie.groups;for(let Ye=0,$e=Ue.length;Ye<$e;Ye++){let We=Ue[Ye],ct=ze[We.materialIndex];ct&&ct.visible&&p.push(R,Ie,ct,j,J.z,We)}}else ze.visible&&p.push(R,Ie,ze,j,J.z,null)}}let ve=R.children;for(let Ie=0,ze=ve.length;Ie<ze;Ie++)Ge(ve[Ie],B,j,Q)}function st(R,B,j,Q){let z=R.opaque,ve=R.transmissive,Ie=R.transparent;h.setupLightsView(j),de===!0&&_e.setGlobalState(x.clippingPlanes,j),Q&&Te.viewport(T.copy(Q)),z.length>0&&Mt(z,B,j),ve.length>0&&Mt(ve,B,j),Ie.length>0&&Mt(Ie,B,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function et(R,B,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Q.id]===void 0&&(h.state.transmissionRenderTarget[Q.id]=new Yn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Ws:zn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let ve=h.state.transmissionRenderTarget[Q.id],Ie=Q.viewport||T;ve.setSize(Ie.z*x.transmissionResolutionScale,Ie.w*x.transmissionResolutionScale);let ze=x.getRenderTarget(),Ue=x.getActiveCubeFace(),Ye=x.getActiveMipmapLevel();x.setRenderTarget(ve),x.getClearColor(N),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),ue&&Ne.render(j);let $e=x.toneMapping;x.toneMapping=ui;let We=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),h.setupLightsView(Q),de===!0&&_e.setGlobalState(x.clippingPlanes,Q),Mt(R,j,Q),He.updateMultisampleRenderTarget(ve),He.updateRenderTargetMipmap(ve),Be.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let xt=0,Dt=B.length;xt<Dt;xt++){let St=B[xt],_t=St.object,qe=St.geometry,It=St.material,pt=St.group;if(It.side===an&&_t.layers.test(Q.layers)){let un=It.side;It.side=Qt,It.needsUpdate=!0,q(_t,j,Q,qe,It,pt),It.side=un,It.needsUpdate=!0,ct=!0}}ct===!0&&(He.updateMultisampleRenderTarget(ve),He.updateRenderTargetMipmap(ve))}x.setRenderTarget(ze,Ue,Ye),x.setClearColor(N,k),We!==void 0&&(Q.viewport=We),x.toneMapping=$e}function Mt(R,B,j){let Q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ve=R.length;z<ve;z++){let Ie=R[z],ze=Ie.object,Ue=Ie.geometry,Ye=Ie.group,$e=Ie.material;$e.allowOverride===!0&&Q!==null&&($e=Q),ze.layers.test(j.layers)&&q(ze,B,j,Ue,$e,Ye)}}function q(R,B,j,Q,z,ve){R.onBeforeRender(x,B,j,Q,z,ve),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(x,B,j,Q,R,ve),z.transparent===!0&&z.side===an&&z.forceSinglePass===!1?(z.side=Qt,z.needsUpdate=!0,x.renderBufferDirect(j,B,Q,z,R,ve),z.side=ai,z.needsUpdate=!0,x.renderBufferDirect(j,B,Q,z,R,ve),z.side=an):x.renderBufferDirect(j,B,Q,z,R,ve),R.onAfterRender(x,B,j,Q,z,ve)}function be(R,B,j){B.isScene!==!0&&(B=$);let Q=Ce.get(R),z=h.state.lights,ve=h.state.shadowsArray,Ie=z.state.version,ze=ee.getParameters(R,z.state,ve,B,j),Ue=ee.getProgramCacheKey(ze),Ye=Q.programs;Q.environment=R.isMeshStandardMaterial?B.environment:null,Q.fog=B.fog,Q.envMap=(R.isMeshStandardMaterial?it:ot).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",ae),Ye=new Map,Q.programs=Ye);let $e=Ye.get(Ue);if($e!==void 0){if(Q.currentProgram===$e&&Q.lightsStateVersion===Ie)return tt(R,ze),$e}else ze.uniforms=ee.getUniforms(R),R.onBeforeCompile(ze,x),$e=ee.acquireProgram(ze,Ue),Ye.set(Ue,$e),Q.uniforms=ze.uniforms;let We=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=_e.uniform),tt(R,ze),Q.needsLights=mi(R),Q.lightsStateVersion=Ie,Q.needsLights&&(We.ambientLightColor.value=z.state.ambient,We.lightProbe.value=z.state.probe,We.directionalLights.value=z.state.directional,We.directionalLightShadows.value=z.state.directionalShadow,We.spotLights.value=z.state.spot,We.spotLightShadows.value=z.state.spotShadow,We.rectAreaLights.value=z.state.rectArea,We.ltc_1.value=z.state.rectAreaLTC1,We.ltc_2.value=z.state.rectAreaLTC2,We.pointLights.value=z.state.point,We.pointLightShadows.value=z.state.pointShadow,We.hemisphereLights.value=z.state.hemi,We.directionalShadowMap.value=z.state.directionalShadowMap,We.directionalShadowMatrix.value=z.state.directionalShadowMatrix,We.spotShadowMap.value=z.state.spotShadowMap,We.spotLightMatrix.value=z.state.spotLightMatrix,We.spotLightMap.value=z.state.spotLightMap,We.pointShadowMap.value=z.state.pointShadowMap,We.pointShadowMatrix.value=z.state.pointShadowMatrix),Q.currentProgram=$e,Q.uniformsList=null,$e}function At(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=$s.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function tt(R,B){let j=Ce.get(R);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function Ut(R,B,j,Q,z){B.isScene!==!0&&(B=$),He.resetTextureUnits();let ve=B.fog,Ie=Q.isMeshStandardMaterial?B.environment:null,ze=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ji,Ue=(Q.isMeshStandardMaterial?it:ot).get(Q.envMap||Ie),Ye=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$e=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),We=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,xt=!!j.morphAttributes.color,Dt=ui;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Dt=x.toneMapping);let St=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_t=St!==void 0?St.length:0,qe=Ce.get(Q),It=h.state.lights;if(de===!0&&(X===!0||R!==g)){let Zt=R===g&&Q.id===v;_e.setState(Q,R,Zt)}let pt=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==It.state.version||qe.outputColorSpace!==ze||z.isBatchedMesh&&qe.batching===!1||!z.isBatchedMesh&&qe.batching===!0||z.isBatchedMesh&&qe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&qe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&qe.instancing===!1||!z.isInstancedMesh&&qe.instancing===!0||z.isSkinnedMesh&&qe.skinning===!1||!z.isSkinnedMesh&&qe.skinning===!0||z.isInstancedMesh&&qe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&qe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&qe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&qe.instancingMorph===!1&&z.morphTexture!==null||qe.envMap!==Ue||Q.fog===!0&&qe.fog!==ve||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==_e.numPlanes||qe.numIntersection!==_e.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==$e||qe.morphTargets!==We||qe.morphNormals!==ct||qe.morphColors!==xt||qe.toneMapping!==Dt||qe.morphTargetsCount!==_t)&&(pt=!0):(pt=!0,qe.__version=Q.version);let un=qe.currentProgram;pt===!0&&(un=be(Q,B,z));let cs=!1,dn=!1,ar=!1,Pt=un.getUniforms(),bn=qe.uniforms;if(Te.useProgram(un.program)&&(cs=!0,dn=!0,ar=!0),Q.id!==v&&(v=Q.id,dn=!0),cs||g!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(L,"projectionMatrix",R.projectionMatrix),Pt.setValue(L,"viewMatrix",R.matrixWorldInverse);let tn=Pt.map.cameraPosition;tn!==void 0&&tn.setValue(L,H.setFromMatrixPosition(R.matrixWorld)),De.logarithmicDepthBuffer&&Pt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Pt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),g!==R&&(g=R,dn=!0,ar=!0)}if(z.isSkinnedMesh){Pt.setOptional(L,z,"bindMatrix"),Pt.setOptional(L,z,"bindMatrixInverse");let Zt=z.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Pt.setValue(L,"boneTexture",Zt.boneTexture,He))}z.isBatchedMesh&&(Pt.setOptional(L,z,"batchingTexture"),Pt.setValue(L,"batchingTexture",z._matricesTexture,He),Pt.setOptional(L,z,"batchingIdTexture"),Pt.setValue(L,"batchingIdTexture",z._indirectTexture,He),Pt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Pt.setValue(L,"batchingColorTexture",z._colorsTexture,He));let Mn=j.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&ge.update(z,j,un),(dn||qe.receiveShadow!==z.receiveShadow)&&(qe.receiveShadow=z.receiveShadow,Pt.setValue(L,"receiveShadow",z.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(bn.envMap.value=Ue,bn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),dn&&(Pt.setValue(L,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&jr(bn,ar),ve&&Q.fog===!0&&re.refreshFogUniforms(bn,ve),re.refreshMaterialUniforms(bn,Q,W,ie,h.state.transmissionRenderTarget[R.id]),$s.upload(L,At(qe),bn,He)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&($s.upload(L,At(qe),bn,He),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Pt.setValue(L,"center",z.center),Pt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Pt.setValue(L,"normalMatrix",z.normalMatrix),Pt.setValue(L,"modelMatrix",z.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Zt=Q.uniformsGroups;for(let tn=0,il=Zt.length;tn<il;tn++){let Bi=Zt[tn];Ze.update(Bi,un),Ze.bind(Bi,un)}}return un}function jr(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function mi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,B,j){let Q=Ce.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ce.get(R.texture).__webglTexture=B,Ce.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let j=Ce.get(R);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0};let hn=L.createFramebuffer();this.setRenderTarget=function(R,B=0,j=0){C=R,b=B,E=j;let Q=!0,z=null,ve=!1,Ie=!1;if(R){let Ue=Ce.get(R);if(Ue.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1;else if(Ue.__webglFramebuffer===void 0)He.setupRenderTarget(R);else if(Ue.__hasExternalTextures)He.rebindTextures(R,Ce.get(R.texture).__webglTexture,Ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(Ue.__boundDepthTexture!==We){if(We!==null&&Ce.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(R)}}let Ye=R.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ie=!0);let $e=Ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($e[B])?z=$e[B][j]:z=$e[B],ve=!0):R.samples>0&&He.useMultisampledRTT(R)===!1?z=Ce.get(R).__webglMultisampledFramebuffer:Array.isArray($e)?z=$e[j]:z=$e,T.copy(R.viewport),I.copy(R.scissor),D=R.scissorTest}else T.copy(V).multiplyScalar(W).floor(),I.copy(le).multiplyScalar(W).floor(),D=Z;if(j!==0&&(z=hn),Te.bindFramebuffer(L.FRAMEBUFFER,z)&&Q&&Te.drawBuffers(R,z),Te.viewport(T),Te.scissor(I),Te.setScissorTest(D),ve){let Ue=Ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ue.__webglTexture,j)}else if(Ie){let Ue=B;for(let Ye=0;Ye<R.textures.length;Ye++){let $e=Ce.get(R.textures[Ye]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ye,$e.__webglTexture,j,Ue)}}else if(R!==null&&j!==0){let Ue=Ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ue.__webglTexture,j)}v=-1},this.readRenderTargetPixels=function(R,B,j,Q,z,ve,Ie,ze=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){Te.bindFramebuffer(L.FRAMEBUFFER,Ue);try{let Ye=R.textures[ze],$e=Ye.format,We=Ye.type;if(!De.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-Q&&j>=0&&j<=R.height-z&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(B,j,Q,z,ke.convert($e),ke.convert(We),ve))}finally{let Ye=C!==null?Ce.get(C).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,B,j,Q,z,ve,Ie,ze=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue)if(B>=0&&B<=R.width-Q&&j>=0&&j<=R.height-z){Te.bindFramebuffer(L.FRAMEBUFFER,Ue);let Ye=R.textures[ze],$e=Ye.format,We=Ye.type;if(!De.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(B,j,Q,z,ke.convert($e),ke.convert(We),0);let xt=C!==null?Ce.get(C).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,xt);let Dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yu(L,Dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.deleteBuffer(ct),L.deleteSync(Dt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,j=0){let Q=Math.pow(2,-j),z=Math.floor(R.image.width*Q),ve=Math.floor(R.image.height*Q),Ie=B!==null?B.x:0,ze=B!==null?B.y:0;He.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,Ie,ze,z,ve),Te.unbindTexture()};let Ln=L.createFramebuffer(),Oi=L.createFramebuffer();this.copyTextureToTexture=function(R,B,j=null,Q=null,z=0,ve=null){ve===null&&(z!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=z,z=0):ve=0);let Ie,ze,Ue,Ye,$e,We,ct,xt,Dt,St=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(j!==null)Ie=j.max.x-j.min.x,ze=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,Ye=j.min.x,$e=j.min.y,We=j.isBox3?j.min.z:0;else{let Mn=Math.pow(2,-z);Ie=Math.floor(St.width*Mn),ze=Math.floor(St.height*Mn),R.isDataArrayTexture?Ue=St.depth:R.isData3DTexture?Ue=Math.floor(St.depth*Mn):Ue=1,Ye=0,$e=0,We=0}Q!==null?(ct=Q.x,xt=Q.y,Dt=Q.z):(ct=0,xt=0,Dt=0);let _t=ke.convert(B.format),qe=ke.convert(B.type),It;B.isData3DTexture?(He.setTexture3D(B,0),It=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(He.setTexture2DArray(B,0),It=L.TEXTURE_2D_ARRAY):(He.setTexture2D(B,0),It=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let pt=L.getParameter(L.UNPACK_ROW_LENGTH),un=L.getParameter(L.UNPACK_IMAGE_HEIGHT),cs=L.getParameter(L.UNPACK_SKIP_PIXELS),dn=L.getParameter(L.UNPACK_SKIP_ROWS),ar=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ye),L.pixelStorei(L.UNPACK_SKIP_ROWS,$e),L.pixelStorei(L.UNPACK_SKIP_IMAGES,We);let Pt=R.isDataArrayTexture||R.isData3DTexture,bn=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Mn=Ce.get(R),Zt=Ce.get(B),tn=Ce.get(Mn.__renderTarget),il=Ce.get(Zt.__renderTarget);Te.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,il.__webglFramebuffer);for(let Bi=0;Bi<Ue;Bi++)Pt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(R).__webglTexture,z,We+Bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(B).__webglTexture,ve,Dt+Bi)),L.blitFramebuffer(Ye,$e,Ie,ze,ct,xt,Ie,ze,L.DEPTH_BUFFER_BIT,L.NEAREST);Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||R.isRenderTargetTexture||Ce.has(R)){let Mn=Ce.get(R),Zt=Ce.get(B);Te.bindFramebuffer(L.READ_FRAMEBUFFER,Ln),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Oi);for(let tn=0;tn<Ue;tn++)Pt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mn.__webglTexture,z,We+tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mn.__webglTexture,z),bn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zt.__webglTexture,ve,Dt+tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,ve),z!==0?L.blitFramebuffer(Ye,$e,Ie,ze,ct,xt,Ie,ze,L.COLOR_BUFFER_BIT,L.NEAREST):bn?L.copyTexSubImage3D(It,ve,ct,xt,Dt+tn,Ye,$e,Ie,ze):L.copyTexSubImage2D(It,ve,ct,xt,Ye,$e,Ie,ze);Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(It,ve,ct,xt,Dt,Ie,ze,Ue,_t,qe,St.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(It,ve,ct,xt,Dt,Ie,ze,Ue,_t,St.data):L.texSubImage3D(It,ve,ct,xt,Dt,Ie,ze,Ue,_t,qe,St):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ve,ct,xt,Ie,ze,_t,qe,St.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ve,ct,xt,St.width,St.height,_t,St.data):L.texSubImage2D(L.TEXTURE_2D,ve,ct,xt,Ie,ze,_t,qe,St);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,un),L.pixelStorei(L.UNPACK_SKIP_PIXELS,cs),L.pixelStorei(L.UNPACK_SKIP_ROWS,dn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ar),ve===0&&B.generateMipmaps&&L.generateMipmap(It),Te.unbindTexture()},this.initRenderTarget=function(R){Ce.get(R).__webglFramebuffer===void 0&&He.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?He.setTextureCube(R,0):R.isData3DTexture?He.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?He.setTexture2DArray(R,0):He.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,Te.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var{sin:Cn,cos:Rn,PI:Hn}=Math,fi=2*Hn,Gn=(i,e,t)=>new O(i,e,t),Gt=(i,e,t)=>Gn(Rn(i)*e,t,Cn(i)*e),Qs=(i,e)=>new Xe(i).multiplyScalar(e);function $r(i){let e=[],t=[],n=[],s=731,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function a(S,w,x,y=!1){let b=0;for(let E=0;E<=S;E++){let C=e.length/3,v=y&&E===S,g=y&&E===1,T=y&&(v||E===0);for(let I=0;I<(T?1:w);I++){let[D,N]=x(E/S,fi*I/w,E);e.push(D.x,D.y,D.z),t.push(N.r,N.g,N.b)}if(E)for(let I=0;I<w;I++){let D=(I+1)%w;g||n.push(b+I,v?C:C+I,b+D),v||n.push(g?b:b+D,C+I,C+D)}b=C}}function o(S,w,x,y,b,E=0,C=0,v=7,g=4,T=0){let I=Gt(E,1,0),D=Gt(E,Cn(C),Rn(C)),N=Gt(E+Hn/2,1,0);I.multiplyScalar(Rn(C)).setY(-Cn(C)),a(g,v,(k,Y)=>{let ie=-Rn(Hn*k),W=Cn(Hn*k)*(1-T*ie),oe=S.clone().addScaledVector(I,w*W*Rn(Y)).addScaledVector(N,y*W*Cn(Y)).addScaledVector(D,x*ie);return[oe,Qs(b,.85+.28*(oe.y-S.y)/Math.max(.001,Math.hypot(x*D.y,w*I.y)))]},!0)}function c(S,w,x=8,y=0){let b=S.map(([g,T,I])=>Gn(g,T,I)),E=b[1].clone().sub(b[0]).normalize(),C=Math.abs(E.z)<.93?Gn(0,0,1):Gn(1,0,0),v=Gn();a(S.length-1,x,(g,T,I)=>{if(T===0){let Y=b[Math.min(S.length-1,I+1)].clone().sub(b[Math.max(0,I-1)]).normalize();v.crossVectors(C,Y).normalize(),C.crossVectors(Y,v).normalize()}let D=Cn(T*5+I*.22)+Rn(T*8-I*.19),N=S[I][3]*(1+y*D*.05);return[b[I].clone().addScaledVector(C,N*Rn(T)).addScaledVector(v,N*Cn(T)),Qs(w,(S[I][4]??1)*(1+D*y*.203))]})}function l(){let S={oak:[13595421,2588688,10083850],maple:[10111012,14034691,16757248],dreamtree:[6763639,5314951,9668863],goldtree:[15110169,14845443,16775298],sakura:[11553574,15020917,16763105],sapling:[13595421,4822272,14349838]},[w,x,y]=S[i]||S.sapling,b=i==="oak"?1.15:.855;c([[0,-.04,0,.47*b,.54],[0,.14,0,.35*b,.85],[-.03,.38,.01,.26*b,1.1],[-.06,.67,.04,.22*b],[-.01,.93,.03,.215*b],[.105,1.19,0,.209*b,.85],[.19,1.46,-.02,.157*b,.76],[.13,1.87,-.08,.105,.63],[.065,2.6,-.11,.05,.62]],w,22,1);for(let g=0;g<7;g++){let T=fi*g/7+.24,I=.61+r()*.2,D=(N,k,Y,ie,W=0)=>[Rn(T+W)*N,k,Cn(T+W)*N,Y,ie];c([D(I,-.05,.04,.5,.13),D(I*.73,.046,.097,.9),D(.305,.152,.14,1),D(.19,.306,.134,.94),D(.12,.538,.089,.65,.19)],w,9,.9)}for(let g=0;g<6;g++){let T=Hn+g*fi/6+.01,I=(N,k,Y,ie=0)=>[.025+Rn(T+ie)*N,k,Cn(T+ie)*N,Y],D=g%2*.17;c([I(.01,1.02+D,.128),I(.33,1.32+D,.112),I(.6,1.39+D,.094,.09),I(.84,1.52+D,.09),I(1.1,1.85+D,.069,-.13),I(1.15,2.29,.041,-.2)],Qs(w,.83),9,.65),c([I(.59,1.39+D,.091,.09),I(.69,1.61+D,.059,.22),I(.74,2.12+D,.031,.33)],Qs(w,.72),6)}let E=new Xe(x),C=new Xe(y);o(Gn(0,2.68,0),1.26,.81,1.31,E,0,0,12,7);let v=(g,T,I,D,N)=>{let k=Gt(g,T,I),Y=E.clone().lerp(C,Math.max(0,(I-2.4)/1.7));o(k,D,D*.87,D,Y.clone().multiplyScalar(.77),0,0,8,5);for(let ie=0;ie<N;ie++){let W=g+ie*2.39996,oe=(ie+.5)/N*1.65-.66,fe=Gt(W,Math.sqrt(1-oe*oe),oe);if(fe.dot(k.clone().setY(I-2.75))<-.35)continue;let V=k.clone().addScaledVector(fe,D*.83),le=E.clone().lerp(C,lc.clamp((V.y-2.44)*.61+r()*.155,0,1)),Z=D*(.37+r()*.14);o(V,Z*.84,Z*1.14,Z,le,W,Math.acos(oe)+.32,6,4,.28)}};for(let g=0;g<10;g++)v(fi*g/10,1.053+r()*.067,2.52+r()*.133,.48+r()*.085,13);for(let g=0;g<7;g++)v(.32+fi*g/7,.79,2.82+r()*.24,.51+r()*.09,15);for(let g=0;g<4;g++)v(.17+fi*g/4,.392,3.345+r()*.12,.47,14);v(.25,.08,3.65,.32,13)}function d(){c([[0,-.03,0,.22],[0,.35,0,.14],[0,3.33,0,.034]],11560744,11,.86);for(let S=0;S<5;S++){let w=11-S,x=.54+S*.54,y=1.12-S*.193,b=new Xe(746536).lerp(new Xe(10803225),S*.19);o(Gn(0,x+.4,0),y*.81,.69,y*.81,b,0,0,11,6,.57);for(let E=0;E<w;E++){let C=fi*E/w+S;o(Gt(C,y*.57,x+.35+r()*.1),y*.28,Math.hypot(y*.53,.56),y*.255,Qs(b,.86+r()*.26),C,-Math.atan(y),6,5,.1)}}}function u(){let w=x=>.31*(x/2.42)**2;for(let x=0;x<13;x++){let y=2.42*x/13,b=.21-x*.0062;c([[w(y),y,0,b,.67],[w(y+.126),y+.126,0,b+.033],[w(y+.206),y+.206,0,b*.85]],x%2?13534519:11758377,9,.6)}for(let x=0;x<12;x++){let y=x*2.4+.19,b=x<7?1.45:1.06,E=x<7?.43:1.04,C=new Xe(x<7?4232724:9554198).multiplyScalar(.8+r()*.38);a(18,6,(v,g,T)=>{let I=2.42+E*(1-(1-1.8*v)**2)-(x<7?.796:.423)*v*v,D=.355*(.081+Cn(Hn*v)**.65)*(T%2?1:.78),N=Gt(y,v*b+D*Math.abs(Rn(g))*.22,I);return N.x+=w(2.42),N.add(Gt(y+Hn/2,D*Rn(g),D*(Cn(g)*.176-Math.abs(Rn(g))*.4))),[N,Qs(C,.7+.33*v+.21*Cn(g)+.23*(T%2))]})}for(let x=0;x<4;x++){let y=Gt(Hn*x/2+.5,.207,2.322-r()*.14);y.x+=w(2.42),o(y,.127,.164,.126,10507542,x*Hn/2,.3)}for(let x=0;x<7;x++)o(Gt(x*.89,.21,.13),.084,.275,.1,9153043,x*.89,.96,5,3,.46)}function f(S){for(let w=0;w<15;w++){let x=w*2.4;o(Gt(x,.23,.13),.085,.244,.075,w%2?10145311:5543442,x,.95+r()*.44,5,3,.32)}for(let w=0;w<S;w++){let x=w*2.4,y=Gt(x,w===0?0:.31,w===0?.495:.235+r()*.163);c([[y.x*.69,.023,y.z*.69,.012],[y.x,y.y,y.z,.012]],5281815,4);let b=new Bn().setFromAxisAngle(Gt(x+Hn/2,1,0),w===0?-.19:-.63);for(let E=0;E<8;E++){let C=fi*E/8,v=Gt(C,.115,.015).applyQuaternion(b);o(y.clone().add(v),.022,.084,.046,16776954,Math.atan2(v.z,v.x),Math.acos(v.y/v.length()),5,3)}o(y,.078,.076,.078,16757258)}}function m(){f(4);for(let[S,w,x,y,b]of[[.055,1.08,-.26,.67,1.08],[-.28,.823,.132,1.92,.7],[.265,.73,.19,2.75,.81]]){let E=Gn(S,w,x);o(E,.022*b,.116*b,.021*b,1134977,y,.91,5,3);for(let C of[1,-1]){let v=y+C*Hn/2;for(let g=0;g<2;g++){let T=E.clone().add(Gt(v,.093*b,.081*b)).add(Gt(y,g?-.071*b:.074*b,g?-.055*b:.071*b)),I=(g?.116:.153)*b;o(T,.023,I,.091*b,820216,v,.78,6,4),o(T,.028,I*.86,.075*b,5500927,v,.78,6,4)}}}}function _(){for(let[S,w,x]of[[-.145,-.16,1],[.244,.17,.66],[-.26,.234,.433]]){let y=b=>Gn(S,b*x,w);o(y(.272),.159*x,.35*x,.159*x,16768692,0,0,8,6,.285),o(y(.543),.413*x,.074*x,.413*x,11534333,0,0,11),o(y(.647),.394*x,.213*x,.394*x,10112767,0,0,12,7,.41);for(let b=0;b<9;b++){let E=y(b?.724:.858);b&&E.add(Gt(fi*b/8,x*.289,0)),o(E,.057*x,.05*x,.057*x,16775387,0,0,6,4)}}}i==="palm"?u():i==="pine"?d():i==="daisy"?f(6):i==="butterfly"?m():i==="mushroom"?_():i==="rock"?(o(Gn(-.116,.18,-.064),.402,.425,.324,16769724,1.22,.36,8,5,.153),o(Gn(.29,.077,.161),.229,.181,.223,16773070,.6,.78,7,4)):l();let M=new Et;M.setAttribute("position",new nt(e,3)),M.setAttribute("color",new nt(t,3)),M.setIndex(n),M.computeVertexNormals();let p=new Tt(M,new gn({vertexColors:!0}));p.castShadow=!0,p.receiveShadow=!0,i==="oak"&&p.scale.set(1.08,1.1,1.1),i==="sakura"&&p.scale.set(.945,.88,.957),i==="pine"&&(p.scale.y=.95),i==="dreamtree"&&(p.material.emissive.setHex(8148735),p.material.emissiveIntensity=.18,p.scale.set(1,.925,1)),i==="maple"&&p.scale.set(.91,.82,.91),i==="goldtree"&&(p.scale.set(1.06,.85,1.06),p.position.y=.29,p.material.emissive.setHex(16755482),p.material.emissiveIntensity=.24);let h=new Ct;return h.add(p),h}var{PI:vt,sin:_n,cos:on}=Math,Ot=[-1,1],en=16756244,Rc=12679207,vn=16773072,Di=16775922,rs=8602399,ju=300458;function Qu({round:i,bud:e,opening:t,blossoms:n,lampGlass:s}){let r=(y,b,E,C,v,g,T,I=16,D=1)=>y.stamp(i(I,D),b,E,C,v,g,T,g),a=(y,b,E,C,v=1)=>{r(y,Rc,b,E+.09*v,C,.036*v,.21*v,8),y.oval(en,b,E+.18*v,C,.087*v,.136*v,.087*v),r(y,en,b,E+.327*v,C,.04*v,.138*v,7,0)};function o(y,b,E,C,v,g,T,I){for(let N=0;N<4;N++){let k=1-.241*N;r(y,I[N%I.length],b,E+g*(N+.5)/4,C,v*k,g/4+.014,T,Math.max(0,k-.279)/k)}a(y,b,E+g-.05,C,.9)}function c(y){let{stamp:b,box:E,local:C,oval:v}=y;for(let T=0;T<7;T++){let I=T*.18+.108;E(T%2?11293728:11952427,0,I,0,1.94,.175,1.52);for(let D of Ot)for(let N of Ot)b(i(8),15575654,D*.91,I,N*.794,.085,.16,.085,vt/2)}b(i(3),10309413,0,1.69,0,1.13,1.52,.83,-vt/2);let g=15268095;for(let T of Ot){let I=-T*.722;E(rs,.592*T,1.971,0,1.716,.156,1.925,0,0,I),E(g,.577*T,2.062,0,1.695,.144,1.975,0,0,I);for(let D=0;D<8;D++){let N=(D-3.5)*.241;v(g,T*1.16,1.52,N,.174,.145+.05*on(D),.197,0,0,I)}C(T*.971,0,0,T*vt/2,0,()=>t(y,.436,.596,.659))}C(0,0,.767,0,0,()=>{t(y,.163,.54,.97,!0);for(let T of Ot)C(T*.611,0,0,0,0,()=>t(y,.532,.306,.552));t(y,1.442,.476,.596),E(14667431,0,.115,.207,1,.188,.375),E(g,0,.068,.366,1.23,.135,.285),E(rs,0,1.309,0,1.89,.088,.122)});for(let T=0;T<4;T++)E(T%2?14923669:vn,.615,2.04+.167*T,-.36,.304,.17,.32);E(g,.615,2.706,-.36,.421,.09,.421),E(6895899,.615,2.754,-.36,.257,.01,.257);for(let T=0;T<14;T++){let I=T*vt/7;on(I)>.8||v(g,1.031*_n(I),.1,.852*on(I),.432,.133+.05*_n(T),.308,0,I)}C(-.945,0,.818,.33,0,()=>l(y))}function l(y){let{stamp:b,box:E,oval:C,dot:v}=y;C(15268095,0,.209,0,.238,.23,.227),C(16777215,0,.519,0,.183,.177,.18),r(y,13514298,0,.392,0,.178,.056,12),E(14235447,.087,.327,.163,.068,.164,.052,-.37,0,.3),r(y,2377060,0,.675,0,.204,.045,12),r(y,2442857,0,.758,0,.131,.135,12),r(y,13847860,0,.719,0,.134,.042,12);for(let g of Ot)v(2634049,.063*g,.539,.151,.02),E(6767145,g*.234,.298,0,.027,.27,.027,0,0,-g*.758);for(let g=0;g<2;g++)v(3420732,0,.186+g*.094,.214,.021);b(i(6,0),16742912,0,.49,.205,.04,.152,.04,vt/2)}function d(y){let{stamp:b,box:E,dot:C}=y,v=15087122,g=6431006;for(let T of Ot){let I=T*.878;r(y,8749963,I,.069,0,.237,.136,8,.88),r(y,2567748,I,.257,0,.172,.249,10),b(i(12,.96),v,I*.95,1.143,0,.112,1.709,.117,0,0,.048*T);for(let N of[.382,1.89])r(y,en,I*(N<1?1:.91),N,0,.128,.055,12);E(v,I*.9,1.897,0,.334,.129,.273);let D=T*1.119;E(v,D,2.059,0,.677,.156,.325,0,0,T*.217),E(3090488,D,2.188,0,.732,.143,.385,0,0,T*.217),E(g,T*1.096,1.441,0,.024,.253,.035),s(y,T*1.096,1.204,0,.706),E(en,T*1.461,2.257,0,.056,.139,.381,0,0,T*.217)}E(2567748,0,2.11,0,1.612,.139,.384),E(v,0,1.988,0,1.62,.156,.324),E(v,0,1.579,0,2.468,.119,.136),E(en,0,1.781,0,.277,.405,.195),E(g,0,1.781,0,.231,.365,.209);for(let T of Ot)C(en,0,1.781,T*.119,.055)}function u(y){let{box:b,oval:E,local:C}=y,v=16767891;b(v,0,.674,0,1.804,1.348,1.597),b(vn,0,1.335,0,1.904,.148,1.72),b(Rc,0,1.256,0,1.935,.047,1.739);function g(T,I,D,N){r(y,vn,T,I,D,.739*N,.205*N,24),r(y,en,T,I+.131*N,D,.774*N,.085*N,24),E(ju,T,I+.179*N,D,.726*N,.787*N,.726*N);for(let k=0;k<12;k++){let Y=k*vt/6;for(let ie=0;ie<3;ie++){let W=(ie+.5)*vt/6;C(T,I+.18*N,D,Y,0,()=>b(4045498,0,_n(W)*.777*N,on(W)*.726*N,.024*N,.432*N,.029*N,-W))}}a(y,T,I+.939*N,D,Math.sqrt(N))}g(0,1.495,0,1);for(let T of Ot){let I=T*.94,D=-.638;r(y,vn,I,1.092,D,.225,2.184,12,.768),r(y,Rc,I,1.945,D,.259,.077),r(y,vn,I,2.083,D,.232,.182),g(I,2.16,D,.32),C(T*.902,0,0,T*vt/2,0,()=>t(y,.34,.43,.714)),r(y,vn,T*.746,.611,.813,.11,1.221,10),r(y,en,T*.746,1.15,.813,.144,.069,10),C(T*.944,0,.589,T*vt/2,0,()=>{b(v,0,.306,0,.484,.612,.389),g(0,.669,0,.35)})}for(let T of[0,vt])C(0,0,0,T,0,()=>{C(0,0,.801,0,0,()=>t(y,.156,.677,1.052,T===0)),b(vn,0,.089,1.012,.981,.165,.345),b(v,0,.046,1.207,1.035,.081,.134)})}function f(y){let{box:b,local:E}=y,C=[ju,955038,43959,1610929];function v(g,T,I,D){r(y,vn,g,I/2,T,D,I,18,.946),r(y,15119207,g,I-.128,T,1.11*D,.12,18),r(y,Di,g,I-.036,T,1.19*D,.124,18);for(let N=0;N<4;N++){let k=N*vt/2;E(g,0,T,k,0,()=>E(0,0,.938*D,0,0,()=>t(y,I-.851,D*.5,.451)))}o(y,g,I,T,D*1.363,D*1.926,16,C)}for(let g of Ot)v(.729*g,-.438,2.684,.557),v(1.139*g,.608,1.693,.408);b(vn,0,.877,0,1.973,1.754,1.785),b(14920787,0,1.73,0,2.033,.087,1.845),b(Di,0,1.809,0,2.091,.115,1.902),v(0,.333,2.161,.505);for(let g of[0,vt])E(0,0,0,g,0,()=>{E(0,0,.902,0,0,()=>t(y,.206,.696,1.257,g===0)),b(vn,0,.135,1.103,1.154,.152,.288),b(Di,0,.056,1.261,1.219,.112,.212);for(let T of Ot){r(y,Di,T*.581,.891,.957,.085,1.755,10);for(let I=0;I<3;I++)y.oval(I===1?5409300:8040230,T*(.57+I*.165),.23,1.085,.213,.19,.201),n(y,T*(.54+I*.171),.357,1.176,.078,16472982)}})}function m(y){let{box:b,stamp:E,dot:C,local:v}=y;b(vn,0,1.393,0,1.242,2.79,1.242);for(let g of[.166,1.348,2.654])b(14328163,0,g,0,1.347,.206,1.347),b(16772265,0,g+.087,0,1.408,.061,1.408);for(let g=0;g<4;g++)v(0,0,0,g*vt/2,0,()=>{v(0,0,.621,0,0,()=>t(y,.188,.466,.947,g===0));for(let T of Ot)b(16768418,T*.527,1.386,.621,.098,2.426,.096);E(i(28),rs,0,2.037,.629,.501,.09,.501,vt/2),E(i(28),en,0,2.037,.672,.475,.076,.475,vt/2),E(i(28),16775388,0,2.037,.702,.432,.068,.432,vt/2);for(let T=0;T<12;T++){let I=T*vt/6;b(rs,.36*_n(I),2.037+.36*on(I),.737,.028,T%3?.058:.103,.017,0,0,-I)}b(4531744,-.097,2.122,.756,.05,.286,.038,0,0,.83),b(4531744,.12,2.144,.756,.045,.353,.036,0,0,-.846),C(11159300,0,2.037,.781,.058)});v(0,0,0,vt/4,0,()=>o(y,0,2.777,0,1.151,1.083,4,[12141850,15626546,13127715])),b(en,.194,4.174,0,.371,.172,.053,0,0,-.163)}function _(y){let{box:b,stamp:E}=y;b(9459253,0,.034,0,1.252,.072,1.056);for(let C=0;C<7;C++)for(let v=0;v<6;v++){let g=C*6+v,T=.572+.079*on(g*1.25),I=(C-3)*.166+.031*_n(g*1.56),D=(v-2.5)*.173,N=.232*on(C+v*2.416);E(i(5,.36),v%2?15048994:15250714,I,T*.51,D,.092,T,.088,0,0,N*.24),E(e,v%2?16758060:16764476,I,T,D,.076,.196,.072,0,0,N),E(i(4,0),16772458,I-_n(N)*.202,T+.18,D,.036,.148,.027,0,0,N)}for(let C of[0,vt])y.local(0,0,0,C,0,()=>{for(let v of Ot)b(rs,v*.574,.191,.55,.074,.383,.073);for(let v of[.117,.281])b(13072690,0,v,.592,1.284,.061,.041)})}function M(y){let{box:b,oval:E,local:C,stamp:v}=y;for(let g=0;g<=12;g++){let T=(g-6)*.188,I=.233*_n(2.61*T),D=.49-.075*on(g*1.56);if(E(g%2?2808031:4381918,I,.028,T,D,.065,.438),E(g%2?1423315:2015188,I,.064,T,D*.773,.042,.346),g<4||g>8){for(let N of Ot){let k=I+N*D;v(e,g%2?14927518:16771511,k,.074,T,.132,.103,.173),g%3!==2&&E(6593566,k+N*.138,.109,T,.132,.133,.128)}g%2===0&&E(12320767,I+.096,.111,T,.046,.008,.107,0,.5)}}for(let g of Ot){let T=g*.11,I=1.18*g;r(y,7844394,T,.106,I,.143,.031,12),n(y,T,.166,I,.059,16739743)}for(let g=0;g<13;g++){let T=(g-6)*.159,I=Math.atan(-T*.551),D=.411-T*T*.281,N=.16/on(I);C(T,D,0,0,I,()=>{b(g%2?13728296:15245890,0,0,0,N*.97,.09,.824);for(let k of Ot)b(rs,0,-.049,k*.35,N,.123,.089),g%2===0&&b(rs,0,.177,k*.386,.047,.372,.05)});for(let k of Ot)b(16102232,T,D+.324,k*.388,N*1.02,.076,.084,0,0,I)}for(let g of Ot)for(let T of Ot)b(vn,g*.986,.21,T*.393,.153,.42,.151),b(en,g*.986,.422,T*.393,.186,.054,.183),s(y,g*.986,.612,T*.393,.424)}function p(y){let{box:b,local:E,dot:C}=y;r(y,vn,0,.061,0,1.455,.122,32),r(y,16760885,0,.136,0,1.351,.034,32),r(y,Di,0,.22,0,1.254,.149,32),r(y,16039249,0,.303,0,1.065,.044,32),r(y,11782739,0,.33,0,.967,.025,32);for(let v=0;v<8;v++){let g=(v-3.5)*vt/7+vt;E(1.265*_n(g),0,1.265*on(g),g,0,()=>{r(y,Di,0,.726,0,.084,1.217,12);for(let T of[.202,1.264])r(y,en,0,T,0,.129,.123,12);b(Di,0,1.368,0,.297,.131,.307),C(en,0,1.504,0,.094)}),v<7&&E(1.231*_n(g+vt/14),1.269,1.231*on(g+vt/14),g+vt/14,0,()=>{for(let T=0;T<5;T++){let I=(T-2)*.57;b(Di,.272*_n(I),.255*on(I),0,.164,.116,.188,0,0,-I),b(en,.333*_n(I),.326*on(I),0,.203,.04,.192,0,0,-I)}})}}function h(y,b){r(y,4935520,0,.085,0,.723,.171,18,.928),r(y,b,0,.184,0,.675,.054,18),r(y,5199203,0,.273,0,.616,.146,18,.91),r(y,b,0,.347,0,.596,.052,18),y.box(b,0,.238,.646,.34,.202,.041)}function S(y){h(y,en),r(y,13664517,0,.806,0,.149,.908,11,.609);for(let b=0;b<8;b++){let E=b*vt/4;y.local(0,.769,0,E,0,()=>{y.stamp(i(6,.486),15046149,.192,.231,0,.084,.643,.084,0,0,-.758),y.oval(b%2?16764474:16758544,.353,.568+_n(E*5)*.075,0,.38,.309,.362)})}y.oval(16768844,0,1.636,0,.5,.371,.484),a(y,0,1.948,0,.58)}function w(y){h(y,12439278);for(let E=0;E<3;E++){let C=.721-.184*E,v=.54+.42*E;if(r(y,8164803,0,v-.191,0,.122,.389,14),r(y,12439278,0,v-.037,0,C*.75,.167,20,1.299),r(y,15726847,0,v+.077,0,C,.069,20),r(y,6018815,0,v+.119,0,C*.925,.046,20),E>0)for(let g=0;g<10;g++){let T=g*vt/5;y.local(0,v,0,T,0,()=>{y.oval(12710911,C-.022,.09,0,.081,.071,.04),y.oval(g%2?8776703:6540779,C+.071,-.088,0,.061,.237,.039,0,0,.266)})}}y.dot(14678783,0,1.621,0,.169)}function x(y){let{oval:C,dot:v}=y;h(y,13663291),C(13663291,0,.819,-.073,.342,.523,.356);for(let g of Ot)C(13663291,g*.295,.604,-.128,.209,.283,.308),C(13663291,g*.202,.666,.215,.136,.287,.123),C(14787430,g*.201,.454,.297,.151,.083,.158);C(9719846,0,1.308,0,.521,.516,.393);for(let g=0;g<11;g++){let T=g*vt*2/11;C(g%2?9719846:12479785,.403*on(T),1.321+.403*_n(T),.105,.195,.197,.206)}C(13663291,0,1.355,.321,.378,.348,.292);for(let g of Ot)v(13663291,.297*g,1.617,.286,.104),v(5650212,.165*g,1.413,.577,.042),C(15706722,.1*g,1.264,.556,.135,.104,.103);C(9719846,0,1.319,.641,.089,.048,.061)}return{lodge:c,snowman:l,gate:d,palace:u,castle:f,clock:m,wheat:_,brook:M,goldtree:p,trophy1:S,trophy2:w,trophy3:x}}var Rt=Math.PI,ln=[-1,1],In=10310435,Xn=13928251,Wn=6829592,Jo=16772555,Zo=[13323811,14508071,15038005,12402974,14179370],tx=new Ti,ed=new ks(1,8,6),tr=new ks(1,5,4),Ic=new Map;function gt(i,e=1){let t=i+":"+e;return Ic.has(t)||Ic.set(t,new Nr(e,1,1,i)),Ic.get(t)}function nx(){let i=new Map,e=new O,t=new O,n=new Xe,s=new ut,r=new Qe,a=new ut,o="solid";function c(M,p,h,S,w,x){let y=a;a=new ut().makeRotationFromEuler(new jt(0,S,w)),a.setPosition(M,p,h).premultiply(y),x(),a=y}function l(M,p){let h=o;o=M,p(),o=h}function d(M,p,h,S,w,x,y,b,E=0,C=0,v=0){i.has(o)||i.set(o,{positions:[],normals:[],colors:[],faces:[]});let g=i.get(o),T=g.positions.length/3;s.makeRotationFromEuler(new jt(E,C,v)),s.scale(e.set(x,y,b)).setPosition(h,S,w).premultiply(a),r.getNormalMatrix(s),n.setHex(p);let I=M.attributes;for(let D=0;D<I.position.count;D++){e.fromBufferAttribute(I.position,D).applyMatrix4(s),t.fromBufferAttribute(I.normal,D).applyNormalMatrix(r),g.positions.push(e.x,e.y,e.z),g.normals.push(t.x,t.y,t.z);let N=o==="solid"?.78+Math.min(.22,Math.max(0,e.y*.85)):1;g.colors.push(n.r*N,n.g*N,n.b*N)}for(let D of M.index.array)g.faces.push(T+D)}function u(){let M=new Ct;for(let[p,h]of i){let S=new Et;S.setAttribute("position",new nt(h.positions,3)),S.setAttribute("normal",new nt(h.normals,3)),S.setAttribute("color",new nt(h.colors,3)),S.setIndex(h.faces);let w=new gn({vertexColors:!0});w.name=p,p==="glow"&&(w.emissive.setHex(16758340),w.emissiveIntensity=.15);let x=new Tt(S,w);x.name=p,p==="rotor"&&x.position.set(0,2.05,.82),x.castShadow=x.receiveShadow=p!=="glow",M.add(x)}return M}return{stamp:d,box:(...M)=>d(tx,...M),oval:(...M)=>d(ed,...M),dot:(M,p,h,S,w)=>d(tr,M,p,h,S,w,w,w),local:c,part:l,finish:u}}function $o({stamp:i,dot:e},t,n,s,r,a){for(let o=0;o<5;o++){let c=o*2*Rt/5;i(tr,a,t+r*Math.cos(c),n+r*Math.sin(c)*.8,s-r*Math.sin(c)*.6,r*.86,r*.82,r*.7)}e(16761884,t,n+.25*r,s+.5*r,r*.8)}function ix(i){i.box(In,0,.46,.12,.78,.19,.21),i.box(Xn,0,.54,.12,.84,.05,.24);for(let e=0;e<9;e++){let t=(e-4)*.092;i.stamp(tr,e%2?8039212:4756258,t,.59,.17,.125,.113,.135),e%2===0&&$o(i,t,.64+.03*Math.cos(e),.267,.045,e%4?16748441:16775384)}}function er({box:i,stamp:e,dot:t,part:n},s,r,a,o=!1){let c=r/2,l=s+a-c;function d(u,f,m){i(m,0,(l+s)/2,f,2*u,l-s,.095),e(gt(16),m,0,l,f+.002,u,.096,u,Rt/2)}if(d(c+.075,0,o?14925192:Xn),d(c,.032,Wn),o){d(c*.887,.052,10835750);for(let u=-2;u<=2;u++){let f=u*.298*c,m=l-s+Math.sqrt(c*c*.78-f*f);i(Wn,f,s+m/2,.1,c*.035,m,.008)}for(let u of ln)t(7881505,u*.57*c,l-c*.62,.106,.073),t(16758575,u*.57*c,l-c*.62,.15,.06)}else n("glow",()=>d(c*.84,.048,16764772)),i(In,0,s+a/2,.105,.045,a,.041),i(In,0,l-.04,.106,r,.045,.042),i(Xn,0,s,.074,r+.18,.065,.16)}function td(i,e,t,n,s,r,a){let o=Math.atan2(n,t),c=Math.hypot(t,n),l=s/a,d=c/r;for(let u of ln){i.box(9649180,u*t/2,e-n/2,0,c,.11,s,0,0,-u*o);for(let f=0;f<r;f++){let m=(f+.5)/r;for(let _=0;_<a;_++){let M=Zo[(_*7+f*3+f*_)%Zo.length];i.stamp(gt(8,.86),M,u*t*m,e-m*n+.066,l*(_+.5)-s/2,l*.39,d*1.075,l*.54,0,0,u*(Rt/2-o))}}}for(let u=0;u<a;u++)i.stamp(gt(8,.92),Zo[(u+1)%3],0,e+.09,(u+.5)*l-s/2,l*.48,l*1.012,l*.48,Rt/2)}function sx(i){let{box:e,stamp:t,dot:n,local:s}=i;e(16773073,0,.732,0,2.04,1.465,1.56),t(gt(3),16773073,0,1.7,0,1.185,1.559,.536,-Rt/2),e(14599066,0,.095,0,2.13,.19,1.62);for(let r of ln)for(let a of ln)for(let o=0;o<6;o++)e(o%2?16046761:15189647,r*.939,.29+o*.2,a*.713,o%2?.25:.218,.186,o%2?.191:.224);s(0,0,.78,0,0,()=>{er(i,.22,.74,1.11,!0),e(14995380,0,.15,.145,1.02,.15,.29),e(16771789,0,.05,.245,1.13,.105,.38),t(gt(12),Xn,0,1.655,.026,.197,.091,.197,Rt/2),i.part("glow",()=>t(gt(12),16764518,0,1.655,.08,.137,.034,.137,Rt/2)),e(In,0,1.655,.101,.036,.28,.025),e(In,0,1.655,.102,.28,.036,.025),e(Wn,.731,1.236,.16,.032,.035,.304),Pc(i,.731,1,.28,.726);for(let r of ln){e(5272358,r*.69,.77,.057,.033,1.13,.035,0,0,r*.222);for(let a=0;a<9;a++){let o=r*(.83-a*.034+Math.cos(a)*.056);t(tr,a%2?7252516:4621602,o,.2+a*.151,.072,.079,.125,.066,0,0,Math.sin(a)*.85)}n(4161308,r*.88,.13,.135,.23),n(7776558,r*.726,.1,.15,.163),$o(i,r*.81,.275,.256,.07,16745126)}});for(let r of ln)s(r*1.02,0,0,r*Rt/2,0,()=>{er(i,.56,.62,.705);for(let a of ln){e(Xn,.475*a,.847,.042,.17,.534,.068);for(let o=0;o<3;o++)e(In,.475*a,.664+o*.18,.078,.155,.03,.024)}ix(i)});s(0,0,-.78,Rt,0,()=>er(i,.55,.68,.72)),td(i,2.153,1.21,.826,1.915,4,7);for(let r=0;r<4;r++)e(r%2?Jo:15717541,-.61,1.859+r*.158,-.32,.29,.153,.302);e(14589538,-.61,2.446,-.32,.378,.134,.382),e(5649186,-.61,2.516,-.32,.206,.014,.221)}function rx(i){let{box:e,stamp:t,local:n}=i;t(gt(20,.656),Jo,0,.985,0,.75,1.97,.75),t(gt(20),13739894,0,.092,0,.768,.184,.768),n(0,0,.69,0,0,()=>er(i,.01,.464,.75,!0));for(let s=0;s<4;s++)n(0,0,0,s*Rt/2,0,()=>{n(0,0,.52,0,0,()=>er(i,1.084,.325,.47))});t(gt(20),Wn,0,1.88,0,.677,.15,.677);for(let s=0;s<4;s++){let r=.795-s*.184;t(gt(20,1-.19/r),Zo[s],0,2.006+s*.169,0,r,.182,r)}i.dot(14849331,0,2.644,0,.103),t(gt(10),Wn,0,2.05,.673,.099,.46,.099,Rt/2),i.part("rotor",()=>{for(let s=0;s<4;s++)n(0,0,0,0,s*Rt/2+Rt*.25,()=>{e(In,0,.67,0,.067,1.31,.079);for(let r of ln)e(In,r*.14,.795,0,.037,1.061,.056,0,0,-r*.092);for(let r=0;r<5;r++)e(Xn,0,.279+r*.257,0,.215+r*.048,.046,.06)});t(gt(12),Wn,0,0,.068,.164,.132,.164,Rt/2),t(gt(12),16757569,0,0,.148,.086,.047,.086,Rt/2)});for(let s=0;s<44;s++){let r=s%22*.212-.57,a=s<22?.826:.995,o=Math.cos(r)*a,c=-Math.sin(r)*a,l=.346+.084*Math.cos(s*1.33);t(gt(4,.35),s%3===0?13798434:15117867,o,l/2,c,.073,l,.066),t(tr,s%3?16765764:16760118,o,l,c,.053,.142,.054,0,0,Math.cos(s)*.53)}}function ax({box:i,stamp:e}){for(let t of[.18,.496])i(15056782,0,t,-.045,1.45,.116,.096);for(let t=-2;t<=2;t++){let n=.315*t;i(Jo,n,.303,.039,.168,.606,.124),e(gt(3),Jo,n,.65,.039,.097,.124,.089,-Rt/2);for(let s of[.18,.496])e(gt(6),11898467,n,s,.103,.018,.012,.018,Rt/2)}}function ox({box:i,stamp:e}){for(let t=0;t<3;t++)i(t%2?Xn:15310412,0,.441,(t-1)*.193,1.602,.069,.174),i(t%2?Xn:15310412,0,.625+t*.172,-.26-t*.024,1.596,.139,.068,-.142);for(let t of ln){let n=t*.613;i(Wn,n,.376,0,.154,.092,.592);for(let s of ln)i(In,n,.183,s*.207,.124,.384,.134,-s*.117);i(Wn,n,.711,-.343,.125,.649,.087,-.142);for(let s=0;s<3;s++)e(gt(7),9391136,n,.625+s*.172,-.227-s*.024,.024,.02,.024,Rt/2)}}function lx({stamp:i}){i(gt(8),14332555,0,.025,0,.396,.05,.365,0,.36),i(gt(8,.923),16770750,0,.065,0,.397,.036,.365,0,.36)}function cx(i){let{stamp:e,oval:t}=i;e(gt(32),3196371,0,.044,0,1.009,.078,.934),e(gt(28),1881034,-.026,.081,-.019,.772,.012,.697);for(let n=0;n<21;n++){let s=n*2*Rt/21,r=1+.023*Math.cos(5*s),a=[14269337,15588278,13285282,14207405][n%4];e(ed,a,r*Math.sin(s),.059,r*.927*Math.cos(s),.182,.129+Math.sin(n*2.84)*.037,.151,0,s)}for(let[n,s]of[[.38,-.31],[.53,.029],[-.351,.385]])e(gt(12,.97),8436774,n,.108,s,.195,.033,.154),$o(i,n,.16,s,.084,16747205);for(let n=0;n<3;n++)t(12844537,-.453+.143*n,.091,-.405+.092*n,.139,.006,.018);for(let n=0;n<8;n++){let s=n*.148-.363;e(gt(4,0),n%2?6919715:10205993,Math.sin(s),.233,-.925*Math.cos(s),.089,.412+Math.sin(n)*.169,.063,-.193,0,Math.cos(n)*.48)}}function hx({oval:i,dot:e}){i(16775139,0,.213,-.059,.219,.235,.275),i(16776169,0,.438,.12,.197,.18,.181),i(16775139,0,.215,-.33,.093,.096,.091);for(let n of ln)i(16775139,n*.151,.147,-.11,.118,.14,.166),i(16775139,n*.082,.053,.195,.062,.067,.104),i(16776694,n*.102,.665,.073,.071,.201,.049,-.21,0,-n*.246),i(16557732,n*.102,.676,.105,.041,.147,.024,-.21,0,-n*.246),i(2498074,n*.097,.468,.27,.035,.042,.034),e(16777215,n*.097-.009,.483,.299,.012),i(16775139,n*.045,.39,.283,.054,.043,.042);e(15957621,0,.422,.317,.028)}function Pc({box:i,stamp:e,part:t,dot:n},s,r,a,o){t("glow",()=>i(16767857,s,r,a,.249*o,.312*o,.249*o));for(let c of ln)for(let l of ln)i(5057318,s+c*o*.12,r,a+l*o*.12,.031*o,.32*o,.031*o);i(5318434,s,r-.176*o,a,.321*o,.067*o,.321*o),e(gt(4,.134),5582890,s,r+.224*o,a,.263*o,.154*o,.263*o,0,Rt/4),n(14258471,s,r-.222*o,a,.043*o)}function ux(i){let{box:e,dot:t}=i;e(In,-.186,.794,0,.112,1.588,.112),e(Wn,-.186,.126,0,.168,.252,.168),e(Xn,.005,1.515,0,.574,.081,.114,0,0,.183),e(Wn,.219,1.475,0,.045,.198,.045),t(16758093,-.186,1.482,.066,.036),Pc(i,.219,1.142,0,1)}function dx(i){let{stamp:e,box:t,local:n}=i;for(let s=0;s<3;s++)for(let r=0;r<12;r++){let a=(r+s/2)*Rt/6;n(Math.sin(a)*.464,.105+.199*s,Math.cos(a)*.464,a,0,()=>{t(s===2?16769455:r%2?14070936:15190694,0,0,0,.256,.192,s===2?.239:.191)})}e(gt(16),1745079,0,.231,0,.43,.036,.43);for(let s of ln)t(In,s*.492,.887,0,.121,.82,.146);e(gt(8),Wn,0,.997,0,.061,1.328,.061,0,0,Rt/2),e(gt(12),14393960,0,.994,0,.097,.222,.097,0,0,Rt/2),t(Xn,0,.7,.086,.027,.565,.026),t(In,.673,.9,0,.063,.244,.062),e(gt(8),Xn,.756,.798,0,.038,.158,.038,0,0,Rt/2),td(i,1.51,.683,.353,1.033,2,5)}var fx={...Qu({round:gt,bud:tr,opening:er,blossoms:$o,lampGlass:Pc}),cottage:sx,mill:rx,fence:ax,path:lx,bench:ox,pond:cx,rabbit:hx,lantern:ux,well:dx};function nd(i){if(i==="maple"||i==="palm"||i==="dreamtree")return $r(i);let e=nx();fx[i](e);let t=e.finish();return i==="goldtree"&&t.add(...$r(i).children),i==="snowman"&&t.children[0].scale.setScalar(1.92),t}function Ko(i,e,t,n=!1){let s=[],r=[],a=[],o=new Xe;function c(u,f,m,_,M=1,p=1){return s.push(u,f,m),o.setHex(_),r.push(o.r*M,o.g*M,o.b*M),t.transparent&&r.push(p),s.length/3-1}function l(u,f,m,_){a.push(u,f,m,u,m,_)}function d(u,f=0,m=0){let _=new Et;_.setAttribute("position",new nt(s,3)),_.setAttribute("color",new nt(r,t.transparent?4:3)),_.setIndex(a),_.rotateY(u),_.translate(f,0,m),_.computeVertexNormals();let M=new Tt(_,t);return M.name=e,M.castShadow=M.receiveShadow=n,i.add(M),M}return{vertex:c,face:l,end:d}}function px(i,e,t){let n=Ko(i,"bridge",new gn({vertexColors:!0}),!0),s=new gn({vertexColors:!0,emissive:16758340,emissiveIntensity:.15});s.name="glow";let r=Ko(i,"lamps",s);function a(E,C,v,g,T,I,D,N=0,k=1,Y=n){let ie=Math.min(g*.14,T*.23,I*.14,.023),W=Math.cos(N),oe=Math.sin(N);function fe(X,F,H,J){return Y.vertex(E+X,C+W*F+oe*H,v+W*H-oe*F,D,J)}let V=[[-1,-1],[-1,1],[1,1],[1,-1]];function le(X,F,H,J){return V.map(([$,ue])=>fe($*(g*F*.5-H),X,ue*(I*F*.5-H),J))}let Z=le(-T*.5,1,0,.79),se=le(T*.5-ie,k,0,1),de=le(T*.5,k,ie,1.08);for(let X=0;X<4;X++){let F=(X+1)%4;Y.face(Z[X],Z[F],se[F],se[X]),Y.face(se[X],se[F],de[F],de[X])}Y.face(...de),Y.face(...Z.reverse())}function o(E,C){a(E,.02,C,.41,.22,.41,14528905);for(let v=0;v<3;v++)a(E,.22+v*.195,C,.347,.195,.347,[15846557,16769981,16772041][v]);a(E,.717,C,.42,.13,.42,16771778),a(E,.801,C,.34,.059,.34,16773071),a(E,.857,C,.215,.072,.215,7684644),a(E,.918,C,.118,.09,.118,5649188),a(E,.985,C,.273,.058,.273,9916699),a(E,1.132,C,.218,.25,.218,16770716,0,1,r);for(let v of[-1,1])for(let g of[-1,1])a(E+v*.11,1.132,C+g*.11,.025,.265,.025,7355418);a(E,1.28,C,.331,.044,.331,6501662),a(E,1.356,C,.337,.13,.337,9982754,0,.19),a(E,1.444,C,.066,.075,.066,15970630)}let c=Math.hypot(e.x,e.z),l=4.59*t,d=c-4.49*e.scale,u=d-l,f=Math.max(10,Math.min(45,Math.round(u/.32))),m=E=>.044+Math.min(3.2,.26*u)*E*(1-E);function _(E,C){let v=1/C,g=u*v,T=m(E+v*.5)-m(E-v*.5);return[l+E*u,m(E),Math.atan2(T,g),Math.hypot(T,g)]}let M=[15177540,16037996,15377236,16232547,16300393];for(let E=0;E<f;E++){let[C,v,g,T]=_((E+.5)/f,f);a(0,v,C,1.44,.106,T-.009,M[E%5],g),a(0,v-.083,C,1.22,.1,T+.026,10044181,g)}for(let E of[-1,1]){let C=E*.645;for(let v=0;v<8;v++){let[g,T,I,D]=_((v+.5)/8,8);a(C,T-.067,g,.179,.232,D+.035,11491611,I),a(C,T+.104,g,.098,.115,D+.026,13334053,I),a(C,T+.484,g,.156,.119,D+.024,16365143,I)}for(let v of[.24,.5,.76])a(C,m(v)+.283,l+v*u,.123,.394,.126,13071657);o(C,l+.075),o(C,d-.075)}let p=Math.atan2(e.x,e.z),h=n.end(p);r.end(p);let S=new O(0,1,0);i.userData.lamps=[];for(let E of[-.645,.645])for(let C of[l+.075,d-.075])i.userData.lamps.push(new O(E,1.132,C).applyAxisAngle(S,p));let w=h.geometry.getAttribute("position"),x=new O,y=[];for(let E=0;E<w.count;E++){x.fromBufferAttribute(w,E);let C=0;for(let g of i.userData.lamps)C+=Math.exp(-1.25*x.distanceToSquared(g));let v=Math.min(1,C*(x.y>.845?.045:.43));y.push(.25+v*.5,.5)}h.geometry.setAttribute("uv",new nt(y,2));let b=new Ai(new Uint8Array([0,0,0,255,255,255,255,255]),2,1);b.magFilter=b.minFilter=$t,b.needsUpdate=!0,h.material.name="glow",h.material.emissive.copy(s.emissive),h.material.emissiveIntensity=s.emissiveIntensity,h.material.emissiveMap=b}function mx(i,e,t){let n=Ko(i,"stream bank",new gn({vertexColors:!0}),!0),s=Ko(i,"waterfall",new Or({vertexColors:!0,side:an,transparent:!0,depthWrite:!1,shininess:35,specular:10284799,emissive:353146,emissiveIntensity:.64}));function r(l,d,u,f,m,_,M){let p;for(let h of[-1.56,-.49,.43,1.53]){let S=[];for(let w=0;w<8;w++){let x=w*Math.PI/4+d,y=Math.cos(h)*(1+.09*Math.cos(x*3+l));S.push(n.vertex(l+f*y*Math.sin(x),d+m*Math.sin(h),u+_*y*Math.cos(x),M,.89+.12*Math.sin(h)))}if(p)for(let w=0;w<8;w++){let x=(w+1)%8;n.face(p[w],p[x],S[x],S[w])}p=S}}for(let l of[-1,1])for(let d=0;d<5;d++){let u=l*(.64+.07*Math.sin(d*2)),f=1.71+d*.24,m=.156+.057*Math.cos(d*8+l);r(u,.052,f,.215,m,.212,d%2?15846302:16771527),d%2===0&&r(u*1.1,m+.032,f,.131,.065,.166,10999352)}let a,o=[[1.31,.042,.14,1416618,1],[1.59,.058,.51,1095868,1],[1.99,.071,.58,1627342,1],[2.58,.099,.55,3400166,1],[2.82,.134,.54,11927544,1],[2.93,.115,.53,7269119,1],[3.019,.055,.53,5494015,.99],[3.086,-.056,.515,1816045,.99],[3.132,-.212,.49,2144743,.99],[3.18,-.59,.46,3590389,.96],[3.219,-1.49,.444,5823225,.91],[3.252,-2.35,.448,9564927,.78],[3.3,-2.88,.481,14614527,.32],[3.342,-3.59,.505,15794175,0]];for(let[l,d,u,f,m]of o){let _=[];for(let M=0;M<=32;M++){let p=M/16-1,h=Math.sin(M*7.91),S=M%7===2||M===0||M===32||M===26,w=u*p+.012*Math.sin(4*d+M),x=l+(S?.021:0)+.024*h-.066*p*p,y=d+.011*h+(d<-2?.17*h:0);_.push(s.vertex(w,y,x,S?13828091:f,1+.23*h,m)),a&&M>0&&s.face(a[M-1],_[M-1],_[M],a[M])}a=_}for(let l=0;l<15;l++)r(.495*Math.cos(l*2.44),.124+.032*Math.sin(l*9.77),2.87+.105*Math.sin(l*4.94),.088,.043,.072,14286847);for(let l=0;l<23;l++){let d=l%13/13;r((l%2===0?-1:1)*(.487+.14*Math.sin(l*8.7)),-.35-d*2.79,3.18+.155*d,.021,.028+.044*d,.025,12320767)}let c=e.scale/.54;for(let l of[n.end(0),s.end(0)]){if(!t){l.position.set(e.x,0,e.z),l.rotation.y=.4,l.scale.set(c,Math.sqrt(c),c);continue}let d=-t.turn*Math.PI/4,u=Math.cos(d),f=Math.sin(d),m=t.x*f+t.z*u,_=t.x*u-t.z*f,M=l.geometry.attributes.position;for(let p=0;p<M.count;p++){let h=M.getX(p)*.94+.046,S=M.getY(p),w=M.getZ(p),x=Math.sqrt(Math.max(0,(5.32*e.scale)**2-(_+h)**2))-m,y=Math.min(1,(w-1.31)/1.51),b=1.24+y*(x-1.24)+Math.max(0,w-2.82);M.setXYZ(p,h,S<0?S*Math.sqrt(c):S+.048*(1-y),b)}l.geometry.computeVertexNormals(),l.position.set(e.x+t.x,0,e.z+t.z),l.rotation.y=d}}function id(i,e){let t=new Ct;return px(t,i,e),t}function Lc(i,e){let t=new Ct;mx(t,i,e);let n=t.getObjectByName("waterfall"),s=n.geometry.attributes.position,r=new O().fromBufferAttribute(s,s.count-17);return t.userData.tip=n.localToWorld(r),t}function gx(i,e){let{position:t,normal:n,color:s}=i.attributes;if(!i.index||!n||!s||s.itemSize!==3||i.index.count<3e3)return i;i.computeBoundingBox();let r=i.boundingBox.getSize(new O),a=e/Math.max(r.x,r.y,r.z);if(!Number.isFinite(a))return i;let o=i.boundingBox.min,c=new Map,l=[],d=[],u=[],f=[],m=new Uint32Array(t.count);for(let S=0;S<t.count;S++){let w=t.getX(S),x=t.getY(S),y=t.getZ(S),b=Math.round((w-o.x)*a)+64*Math.round((x-o.y)*a)+4096*Math.round((y-o.z)*a),E=c.get(b);E===void 0&&(E=l.length,c.set(b,E),l.push(0),d.push(0,0,0),u.push(0,0,0),f.push(0,0,0)),m[S]=E,l[E]++;for(let C=0;C<3;C++)d[E*3+C]+=t.array[S*3+C],u[E*3+C]+=s.array[S*3+C],f[E*3+C]+=n.array[S*3+C]}let _=[],M=new Set,p=i.index.array;for(let S=0;S<p.length;S+=3){let w=m[p[S]],x=m[p[S+1]],y=m[p[S+2]];if(w===x||x===y||w===y)continue;let b=Math.min(w,x,y),E=Math.max(w,x,y),C=(b*l.length+(w+x+y-b-E))*l.length+E;M.has(C)||(M.add(C),_.push(w,x,y))}if(_.length<30||_.length>p.length*.76)return i;for(let S=0;S<d.length;S++){let w=l[Math.floor(S/3)];d[S]/=w,u[S]/=w}let h=new Et;return h.setAttribute("position",new nt(d,3)),h.setAttribute("color",new nt(u,3)),h.setAttribute("normal",new nt(f,3)),h.normalizeNormals(),h.setIndex(_),h}function sd(i,e){let t=i.clone();return t.traverse(n=>{n.isMesh&&(n.geometry=gx(n.geometry,e))}),t}function rd(i){let e=new Ct;i.add(e);let t=new Map,n=new ut().makeScale(0,0,0);function s(){for(let o of e.children)o.dispose();e.clear(),t.clear()}function r(o){let c=t.get(o);if(c){o.visible&&o.updateMatrixWorld(!0);for(let{mesh:l,batch:d,index:u}of c)d.setMatrixAt(u,o.visible?l.matrixWorld:n),d.instanceMatrix.needsUpdate=!0}}function a(o,c){s();let l=new Map;for(let d of o.values()){d.updateMatrixWorld(!0);let u=c.some(f=>f.node===d);d.traverse(f=>{if(!f.isMesh||(f.visible=!0,u))return;let m=l.get(f.geometry);m||(m=[],l.set(f.geometry,m)),m.push({node:d,mesh:f})})}for(let d of l.values()){if(d.length<3)continue;let u=d[0].mesh,f=new $i(u.geometry,u.material,d.length);f.castShadow=u.castShadow,f.receiveShadow=u.receiveShadow;for(let m=0;m<d.length;m++){let{node:_,mesh:M}=d[m];f.setMatrixAt(m,M.matrixWorld),M.visible=!1,t.has(_)||t.set(_,[]),t.get(_).push({mesh:M,batch:f,index:m})}f.computeBoundingSphere(),e.add(f)}}return{clear:s,rebuild:a,sync:r}}var ad=[[11131685,15662946,5214733,16773070,16762427],[15377970,16768360,12471564,16768958,16744741],[15923967,16777215,8238030,13098991,6858195],[11198304,16773545,6522154,16770008,16738475],[16765042,16773543,8426518,16760703,16742481],[9952587,14942034,1480523,16771785,16742721],[7913104,11337678,1074270,11903948,16477183],[8017507,16751933,4467783,7626871,16739376],[8953568,11992575,5458822,11379163,7598847],[13493896,16777146,10327873,16772559,16762166]],nr=2*Math.PI,Nt=(i,e,t)=>new O(i,e,t),xx=Nt(0,1,0),yn=(i,e,t=0)=>Nt(Math.sin(i)*e,t,Math.cos(i)*e),jn=(i,e)=>i.clone().multiplyScalar(e),Pn=(i,e,t)=>i.clone().lerp(e,t),ir=i=>5.12+.18*Math.sin(3*i+.7)+.14*Math.sin(6*i-2)+.085*Math.sin(10*i+1)+.048*Math.sin(17*i);function _x(i,e){let n=new Uint8Array(1048576),s=Float32Array.from({length:1024},i),r=(o,c)=>s[(c&31)*32+(o&31)];for(let o=0;o<512;o++)for(let c=0;c<512;c++){let l=4*(c+o*512),d=c>>3,u=o>>3,f=c%8/8,m=o%8/8,_=(1-m)*((1-f)*r(d,u)+f*r(d+1,u))+m*((1-f)*r(d,u+1)+f*r(d+1,u+1)),M=c<64&&o<64?205+40*i():Math.min(255,Math.round(143+53*_+117*i()));n[l]=n[l+1]=n[l+2]=M,n[l+3]=255}for(let[o,c,l,d]of e){let u=(.5+o.x/11.4)*512,f=(.5+o.z/11.4)*512,m=c/11.4*512,_=l/11.4*512;for(let M=Math.max(0,Math.floor(f-_));M<Math.min(512,f+_);M++)for(let p=Math.max(0,Math.floor(u-m));p<Math.min(512,u+m);p++){let h=1-d*Math.max(0,1-((p-u)/m)**2-((M-f)/_)**2)**2,S=4*(p+M*512);n[S]*=h*.99,n[S+1]*=h,n[S+2]*=h}}let a=new Ai(n,512,512);return a.wrapS=a.wrapT=Cs,a.magFilter=$t,a.minFilter=$n,a.generateMipmaps=!0,a.needsUpdate=!0,a}function od(i=0,e=!1,t){let n=e?54:144,s=4245,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,[a,o,c,l,d]=(ad[i]||ad[0]).map(V=>new Xe(V)),u=new Xe(16776946),f=new Ct,m=!0,_=[],M=[],p=[],h=[],S=[],w=[];function x(V,le,Z=xx,se){return M.push(V.x,V.y,V.z),h.push(le.r,le.g,le.b),p.push(Z.x,Z.y,Z.z),m?S.push(.5+V.x/11.4,.5+V.z/11.4):se?S.push(...se):S.push(.06+.009*(V.x+.25*V.y),.06+.009*V.y+.004*V.z),M.length/3-1}function y(V,le,Z,se){w.push(V,le,Z,Z,se,V)}function b(V,le){for(let Z=0;Z<V.length;Z++){let se=(Z+1)%V.length;y(V[Z],le[Z],le[se],V[se])}}let E;for(let[V,le,Z,se]of[[.15,0,0,1.1],[.4,0,0,1.09],[.65,0,0,1.07],[.85,0,0,1],[.945,0,0,.95],[.985,-.015,.3,.94],[1,-.065,.9,.95],[1.003,-.155,1.42,.67],[1,-.23,1.75,.46],[.963,-.29,2.13,.29]]){let de=Array.from({length:n},(X,F)=>{let H=nr*F/n,J=le+le*(r()-.5)*.44,$=Pn(a,c,Math.max(0,(V-.84)*2));return x(yn(H,ir(H)*V,J),jn($,se*(.975+.064*Math.cos(6*H+V*6)+r()*.05)),yn(H,Math.sin(Z),Math.cos(Z)))});if(E)b(E,de);else{let X=x(Nt(0,0,0),jn(a,1.16));for(let F=0;F<de.length;F++)w.push(X,de[F],de[(F+1)%de.length])}E=de}m=!1;function C(V,le,Z){let se=V.reduce((H,J)=>H.add(J),Nt(0,0,0)).divideScalar(V.length),de=new Fn(V[0],V[1],V[2]).getNormal(Nt()),X=V.map((H,J)=>{let $=V[(J+1)%V.length];return Pn(H,$,.04+r()*.09)}),F;for(let[H,J,$]of[[0,.59,0],[.045,.92,.57],[.13,1,1]]){if(e&&H===.045)continue;let ue=X.map((we,L)=>{let Oe=H?Pn(we,se,H+r()*.06).addScaledVector(de,Z*$):V[L],Be=Pn(de,we.clone().sub(se).normalize(),H===.13?.073:.41).normalize(),De=.053*(1-H);return x(Oe,jn(le,J*(.95+.09*r())),Be,[.062+(L>1?De:-De),.062+(L===0||L===3?De:-De)])});F&&b(ue,F),F=ue}y(...F)}let v=20,g;for(let[V,le,Z]of[[-.16,.986,.015],[-1.36,.91,.43],[-2.53,.72,.43],[-3.59,.47,.36],[-4.53,.222,.24],[-5.07,.025,.08]]){let se=Array.from({length:v},(de,X)=>{let F=(X+(V<-.2?(r()-.5)*.7:0))*nr/v;return yn(F,le*(ir(F)+(V<-.2?(r()-.5)*.46:0)),V+(r()-.5)*2*Z).add(Nt(V*.105,0,-V*.019))});if(g)for(let de=0;de<v;de++){let X=(de+1)%v;C([g[de],se[de],se[X],g[X]],jn(l,.85+.32*r()),.065+.14*r())}g=se}let T=x(Nt(-.54,-5.18,.1),jn(l,.68),Nt(0,-1,0)),I=g.map(V=>x(V,jn(l,.77),Nt(0,-1,0)));for(let V=0;V<v;V++)w.push(I[V],T,I[(V+1)%v]);let D=new Ur(1,1);function N(V,le,Z,se,de,X){let F=D.attributes.position;for(let H=0;H<F.count;H+=3){let J=[0,1,2].map(we=>{let L=Nt().fromBufferAttribute(F,H+we);return Nt(L.x*se,L.y*de,L.z*X).multiplyScalar(1+.11*Math.sin(6*L.x+3*L.z+L.y))}),$=new Fn(...J).getNormal(Nt()),ue=jn(l,.97+.1*r());for(let we of J){let L=Pn($,we.clone().normalize(),.46).normalize();w.push(x(we.add(Nt(V,le,Z)),ue,L))}}}_.push([Nt(-3.16,0,-1.29),.94,.8,.83],[Nt(-2.7,0,-1.05),.59,.49,.7]),N(-3.22,.07,-1.29,.48,.34,.36),N(-2.72,.02,-1.05,.26,.21,.24),N(-2.3,-4.55,1.95,.3,.24,.24),N(-1.86,-4.9,1.83,.14,.12,.14),D.dispose();function k(V,le,Z,se,de,X,F,H){let J=yn(le,se,de),$=yn(le+Math.PI/2,Z),ue=Pn(V,V.clone().add(J),.51);ue.y+=X;let we=yn(le,-de*.34,Math.max(se,.13)).normalize(),L=Pn(F,H,.54),Oe=x(V,F,we),Be=x(ue.clone().sub($),L,we),De=x(ue.clone().add($),L,we),Te=x(V.clone().add(J),H,we);if(Z<.036)w.push(Oe,Be,Te,Te,De,Oe);else{let je=$.multiplyScalar(.78),Ce=V.clone().addScaledVector(J,.78);Ce.y+=X*.85;let He=x(Ce.clone().sub(je),Pn(L,H,.46),we),ot=x(Ce.clone().add(je),Pn(L,H,.62),we),it=x(ue.add(Nt(0,.25*Z,0)),jn(L,1.31),we);w.push(Oe,Be,it,it,De,Oe,Be,He,it,it,ot,De,He,Te,it,it,Te,ot)}}let Y=jn(c,.5);function ie(V,le){_.push([V,le*1.12,le*1.02,.57]);let Z=nr*r();for(let se=0;se<(e?4:10);se++){let de=se/(e?4:10);k(V,Z+se*2.4,le*(.125+.045*r()),le*(.27+de*.66),le*(1-de*.86),le*.22,Y,Pn(o,a,de))}}for(let V=0;V<(e?345:2450);V++){let le=r()*nr,Z=r(),se=yn(le,ir(le)-Z*.3,-.07*(1-Z)),de=.11+.16*r();k(se,le+(r()-.5)*3,.016+r()*.02,de,de*(Z-.56),de*.43,c,Pn(c,o,.32+Z*.68))}for(let V=0;V<25;V++){let le=nr*(V+r())/25;ie(yn(le,ir(le)-.21,-.025),.17+r()*.33)}ie(Nt(-3.54,0,-1.17),.43),ie(Nt(-2.5,0,-1.1),.28);function W(V){for(let le=0;le<(e?1:3);le++){let Z=V.clone().add(yn(le*2.06,.16)),se=.115+r()*.07;ie(Z,se);let de=Z.clone().add(Nt(0,se*1.46,0));k(Z,0,.02,.015,se*1.46,0,c,a);let X=x(de.clone().add(Nt(0,se*.23,0)),d),F=[];for(let H=0;H<8;H++){let J=H*nr/8,$=de.clone().add(yn(J,se*.32));F.push(x($,d)),k($,J,se*.27,se*.7,-se*.07,se*.17,u,u)}for(let H=0;H<8;H++)w.push(X,F[H],F[(H+1)%8])}}for(let V of[-2.55,-1.91,-1.28,-.91,-.43,.12,.81,1.33,2.03,2.79])W(yn(V,ir(V)-.29));W(Nt(-3.58,0,-1.7));for(let V of[-2.46,-1.16,-.64,.67,1.83,2.66]){let le=ir(V);ie(yn(V,le-.07,-.04),.37);let Z=1+r()*.45;for(let se=0;se<11;se++){let de=se/11,X=yn(V+Math.sin(de*6)*.009,le+.045-.41*de+.035*Math.sin(de*3),-de*Z-.095),F=V+(se%2?1:-1)*1.27;k(X,V,.024,-.04,-Z/10,0,c,c),k(X,F,.106-.05*de,.22-.128*de,-.22+.064*de,.032,jn(c,.73),Pn(a,c,de*.6))}}let oe=new Et;for(let[V,le,Z]of[["position",M,3],["color",h,3],["normal",p,3],["uv",S,2]])oe.setAttribute(V,new nt(le,Z));oe.setIndex(w);let fe=new Tt(oe,new gn({vertexColors:!0,map:t||_x(r,_),side:an}));return fe.receiveShadow=!0,f.add(fe),f}var as=(i,e,t)=>new O(i,e,t),vx=new Set(["sapling","oak","pine","sakura","daisy","butterfly","mushroom","rock"]),yx=Math.PI*2,bx={day:[16776174,15255728,1.85,16776175,2.15,-6,10,5],dawn:[16771830,15975090,1.69,16761228,2.5,-8,6,3],sunset:[16770271,15310248,1.28,16757094,2.86,8,5,2],night:[10732543,9017343,1.18,13162751,1.52,-4,8,3]};function Dc(...i){let e=new Set;for(let t of i)t?.traverse(n=>{n.geometry&&e.add(n.geometry);for(let s of[n.material].flat())s&&(s.map&&e.add(s.map),s.emissiveMap&&e.add(s.emissiveMap),e.add(s))});e.forEach(t=>t.dispose())}function Mx(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);for(let[n,s]of[[0,1],[.12,.83],[.32,.47],[.7,.12],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,64,64),new Pr(i)}function jo(i,e,t,n){let s=new Fs,r=new Pi(-6,6,6,-6,.1,480),a=new qo({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"});a.shadowMap.enabled=!0,a.shadowMap.type=Vr,a.shadowMap.autoUpdate=!1;let o=new zs,c=new Vs;s.add(o,c,c.target),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.2,far:57}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.028,c.shadow.bias=-25e-5;let l=new zr,d=new En(as(0,1,0),0),u=Mx(),f=new Tt(new Ci(1,1),new ci({map:u,transparent:!0,color:4008211,opacity:.51,depthWrite:!1}));f.rotation.x=-Math.PI/2;let m=new Tt(new Fr(.91,1,56),new ci({color:11665333,transparent:!0,depthWrite:!1,depthTest:!1,opacity:.95}));m.rotation.x=-Math.PI/2,m.renderOrder=6,m.visible=!1,s.add(m);let _=new $i(new Ci(1,1),new ci({map:u,transparent:!0,blending:Hs,depthWrite:!1,color:16755784,opacity:.78}),54),M=[],p=new ut,h=as(1,1,1);_.frustumCulled=!1;function S(){_.count=M.length;for(let ne=0;ne<M.length;ne++){let{position:ce,size:Se}=M[ne];p.compose(ce,r.quaternion,h.setScalar(Se)),_.setMatrixAt(ne,p)}_.count&&(_.instanceMatrix.needsUpdate=!0)}let w=new Map,x=new Map,y=new Map,b=new Ct;s.add(b);let E=new Ct,C=new Ct,v,g=new Map,T=new Map,I=[];s.add(E,C);let D=rd(s),N=new Ct;s.add(N);let k=new Et;k.setAttribute("position",new nt(Array.from({length:28},(ne,ce)=>{let Se=ce*2.4,xe=2+2.25*Math.sin(21*Se);return[xe*Math.sin(Se),.25+ce%8*.17,xe*Math.cos(Se)]}).flat(),3));let Y=new Ir(k,new Bs({map:u,color:16770384,size:10,sizeAttenuation:!1,transparent:!0,depthWrite:!1,blending:Hs}));N.add(Y,_);let ie=matchMedia("(prefers-reduced-motion: reduce)"),W,oe,fe,V=0,le=0,Z,se=0,de,X,F,H=-1,J=[],$="",ue=0,we=11,L,Oe,Be=!1,De,Te=!1,je=[],Ce=ne=>[J[ne.site].x+ne.x,0,J[ne.site].z+ne.z],He=ne=>H<0||ne===H;function ot(ne){if(clearTimeout(De),ie.matches||Te||Z==="edit"||document.hidden)return;let ce=!1,Se=ne/1e3;N.visible&&(Y.rotation.y=Se*.062,Y.position.y=.11*Math.sin(Se*.77),Y.material.opacity=.82+.17*Math.cos(Se*1.28),ce=!0);let xe=as(0,0,0);for(let{node:Ge,rotor:st}of je)xe.copy(Ge.position).project(r),!(Math.abs(xe.x)>1.24||Math.abs(xe.y)>1.25)&&(st?st.rotation.z=.42*Math.cos(Ge.position.x)-Se*.56:Ge.children[0].position.y=.11+.1*Math.sin(Se*2.75+Ge.position.x),ce=!0);ce&&(De=setTimeout(Re,65))}function it(ne){Te=ne,clearTimeout(De),ne||Re()}function P(ne){return x.has(ne)||x.set(ne,vx.has(ne)?$r(ne):nd(ne)),x.get(ne)}function A(ne,ce=0){let Se=ne.kind+"-"+ce;ce&&!x.has(Se)&&x.set(Se,sd(P(ne.kind),ce));let xe=(ce?x.get(Se):P(ne.kind)).clone();xe.userData.detail=ce,xe.userData.site=ne.site,xe.name=ne.kind;let Ge=f.clone();Ge.position.y=.044;let st=Wt[ne.kind].r;return Ge.scale.set(st*3.5,st*3.2,1),xe.add(Ge),xe.traverse(et=>et.userData.copy=ne.id),xe}function G(ne,ce){ne.userData.site=ce.site,ne.position.set(...Ce(ce)),ne.rotation.y=-ce.turn*yx/8}function ee(){I.length=0,b.clear(),Dc(E),E.clear();let ne=J[Math.max(0,H)];we=0;for(let Se=0;Se<J.length;Se++){if(!He(Se))continue;let xe=J[Se],Ge=H<0&&F>=3&&Se>0,st=xe.theme+"-"+Ge;if(!g.has(st)){let Mt=od(xe.theme,Ge,T.get(Ge));T.set(Ge,Mt.children[0].material.map),g.set(st,Mt)}let et=g.get(st).clone();et.position.set(xe.x,0,xe.z),et.scale.set(xe.scale,Math.sqrt(xe.scale),xe.scale),et.children[0].userData.site=Se,I.push(et),b.add(et),Se&&H<0&&E.add(id(xe,J[0].scale)),(Se===5||Se===2&&F===2&&xe.theme===0)&&E.add(Lc(xe)),we=Math.max(we,Math.hypot(xe.x-ne.x,xe.z-ne.z)+5.7*xe.scale+2)}let ce=we;Object.assign(c.shadow.camera,{left:-ce,right:ce,bottom:-ce,top:ce,far:ce*5+35}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=Math.min(.13,ce*.003),c.target.position.set(ne.x,0,ne.z),Y.position.set(ne.x,0,ne.z)}function re(ne){let ce=new Map;for(let xe of ne){if(xe.kind!=="brook"||ce.has(xe.site)||xe.site===5)continue;let Ge=-xe.turn*Math.PI/4,st=J[xe.site].scale*5;xe.x*Math.sin(Ge)+xe.z*Math.cos(Ge)>.3*st&&Math.hypot(xe.x,xe.z)>Math.max(st*.5,st-4.5)&&ce.set(xe.site,xe)}let Se=$+JSON.stringify([...ce.values()]);if(v!==Se){v=Se,Dc(C),C.clear();for(let[xe,Ge]of ce)C.add(Lc(J[xe],Ge))}}function te(){let[ne,ce,Se,xe,Ge,st,et,Mt]=bx[fe];o.color.set(ne),o.groundColor.set(ce),o.intensity=Se,c.color.set(xe),c.intensity=Ge,c.position.set(st,et,Mt).normalize().multiplyScalar(we*2+12).add(c.target.position),je.length=0;for(let q of y.values()){if(je.length===5)break;(q.name==="butterfly"||q.name==="mill")&&je.push({node:q,rotor:q.getObjectByName("rotor")})}if(M.length=0,N.visible=fe==="night"||fe==="sunset",s.traverse(q=>{q.material?.name==="glow"&&q.material.emissive&&(q.material.emissive.set(16755778),q.material.emissiveIntensity=N.visible?2:.15)}),!!N.visible){for(let q of E.children)for(let be of q.userData.lamps||[])M.push({position:be,size:1.5});for(let q of y.values()){if(M.length>=_.instanceMatrix.count)break;if(!["cottage","lantern","mill","castle","clock","lodge","palace","gate"].includes(q.name))continue;let be=q.position.clone();be.y=q.name==="lantern"?1.28:.92,q.name!=="lantern"&&be.add(as(0,0,.98).applyQuaternion(q.quaternion)),M.push({position:be,size:2.25})}}}function Le(){let ne=Math.cos(W.angle),ce=Math.sin(W.angle),xe=H<0&&F>0?F>3?.704:.68:.558,Ge=Math.sqrt(1-xe*xe),st=1/0,et=-1/0,Mt=-1/0,q=1/0;for(let mi=0;mi<J.length;mi++){if(!He(mi))continue;let hn=J[mi],Ln=hn.x*ne-hn.z*ce,Oi=-(hn.x*ce+hn.z*ne)*xe,R=5.76*hn.scale,B=5.38*hn.scale*xe,j=Math.max(B,4.95*Math.sqrt(hn.scale)*Ge+hn.scale*1.98*xe);st=Math.min(st,Ln-R),et=Math.max(et,Ln+R),Mt=Math.max(Mt,Oi+Math.max(B,2.3*hn.scale*xe+Ge*4.37)),q=Math.min(q,Oi-j)}if(Z==="photo")for(let mi of[E,C])for(let{userData:hn}of mi.children){let Ln=hn.tip;if(!Ln)continue;let Oi=Ln.x*ne-Ln.z*ce;st=Math.min(st,Oi-.6),et=Math.max(et,Oi+.6),q=Math.min(q,Ln.y*Ge-(Ln.x*ce+Ln.z*ne)*xe)}let be=V/le,At=Z==="photo"?.955:Z==="edit"&&be>1?.94:1,tt=Math.max((et-st)/be,Mt-q)/W.zoom/At,Ut=(et+st)/2,jr=(Mt+q)/2;r.position.set(ce*Ge*170,xe*170,ne*Ge*170),r.lookAt(0,0,0),r.left=Ut-tt*be/2,r.right=Ut+tt*be/2,r.top=jr+tt/2,r.bottom=jr-tt/2,r.updateProjectionMatrix(),r.updateMatrixWorld(),S()}function _e(ne){if(se=0,!(!V||Be||document.hidden)){if(ot(ne),de){let ce=Math.min(1,Math.max(0,(ne-de.start)/270)),Se=y.get(de.id);Se&&(Se.scale.setScalar(1-.24*(1-ce)**2+.1*Math.sin(Math.PI*ce*1.75)*(1-ce)),Se.position.y=.38*(1-ce)**3,D.sync(Se)),ce===1||!Se?(de=null,a.shadowMap.needsUpdate=!0):Re()}if(m.visible){let ce=m.position.clone().add(as(.88*m.scale.x,.45,0).applyQuaternion(r.quaternion)).project(r);t.style.transform="translate("+Math.round((ce.x+1)*V/2-11)+"px,"+Math.round((1-ce.y)*le/2-11)+"px)"}a.render(s,r)}}function Re(){!se&&!Be&&(se=requestAnimationFrame(_e))}function Ne(){if(!oe||Be)return;let ne=i.getBoundingClientRect(),ce=ne.width,Se=ne.height;if(!ce||!Se)return;let xe=y.size>110||H<0&&F>4,Ge=Math.min(devicePixelRatio||1,xe?1.65:2,Math.sqrt((xe?99e4:15e5)/(ce*Se))),st=Math.round(ce*Ge),et=Math.round(Se*Ge);(V!==ce||le!==Se||i.width!==st||i.height!==et)&&(V=ce,le=Se,a.setSize(st,et,!1),Le(),Re()),(e.width!==st||e.height!==et||e.dataset.id!==fe+X)&&(e.width=st,e.height=et,ea(e,fe,X),e.dataset.id=fe+X)}function ge(ne){W=ne,Le(),Re()}function Ee(ne,ce=!0){m.visible=!!ne,t.hidden=!ne,ne&&(m.position.set(...Ce(ne)),m.position.y=.07,m.scale.setScalar(Wt[ne.kind].r*1.14),m.material.color.set(ce?12255133:16732497),t.dataset.invalid=String(!ce),t.textContent=ce?"\u2713":"\xD7"),Re()}function Ve(){Oe&&(s.remove(Oe),Oe=null);for(let ne of y.values())ne.visible||(ne.visible=!0,D.sync(ne));Ee(L)}function ke(ne,ce){if(!Oe){Oe=A(ne),Oe.traverse(xe=>xe.castShadow=!1),s.add(Oe);let Se=y.get(ne.id);Se&&(Se.visible=!1,D.sync(Se))}G(Oe,ne),Oe.position.y=.18,Ee(ne,ce)}function ye(ne,ce,Se,xe){Ve();let Ge=xi(ne),st=Number.isInteger(ne.focus)&&Ge[ne.focus]?ne.focus:-1,et=st+"|"+Ge.map(be=>be.theme+","+be.scale).join("|"),Mt=$!==et,q=Mt||oe?.items!==ne.items||ce!==fe;if($=et,J=Ge,oe=ne,W=ne.view,H=st,fe=ce,X=J[Math.max(0,H)].theme,F=ne.sides,Z=Se,Mt&&ee(),q){let be=oe.items.filter(tt=>He(tt.site)),At=new Map(be.map(tt=>[tt.id,tt.kind]));ue=be.length>240?7:be.length>90?20:0;for(let[tt,Ut]of y)(At.get(tt)!==Ut.name||Ut.userData.detail!==ue)&&(s.remove(Ut),y.delete(tt));for(let tt of be){if(!y.has(tt.id)){let Ut=A(tt,ue);s.add(Ut),y.set(tt.id,Ut)}G(y.get(tt.id),tt)}re(be),te(),D.rebuild(y,je),a.shadowMap.needsUpdate=!0}L=oe.items.find(be=>be.id===xe&&He(be.site)),Ee(L),Ne(),V&&Le(),Re()}function Ze(ne,ce){let Se=i.getBoundingClientRect();l.setFromCamera({x:2*(ne-Se.left)/Se.width-1,y:1-2*(ce-Se.top)/Se.height},r)}function U(ne,ce){Ze(ne,ce);let Se=l.ray.intersectPlane(d,as(0,0,0));if(H>=0){let xe=J[H];return{site:H,x:Math.round((Se.x-xe.x)*10)/10,z:Math.round((Se.z-xe.z)*10)/10}}return sa(Se.x,Se.z,oe)}function pe(ne,ce){Ze(ne,ce);let Se=l.intersectObjects([...y.values()],!0).find(Ge=>Ge.object.material!==f.material);if(Se)return Se.object.userData.copy;let xe=U(ne,ce);return oe.items.find(Ge=>He(Ge.site)&&Ge.site===xe.site&&Math.hypot(Ge.x-xe.x,Ge.z-xe.z)<Wt[Ge.kind].r+.09)?.id}function Me(ne,ce){let Se=pe(ne,ce);return y.has(Se)?y.get(Se).userData.site:l.intersectObjects(I,!0)[0]?.object.userData.site??-1}function Pe(ne,ce){return y.get(pe(ne,ce))?.name}function me(ne){if(!ie.matches){if(de){let ce=y.get(de.id);ce&&(ce.position.y=0,ce.scale.setScalar(1),D.sync(ce))}de={id:ne,start:performance.now()},Re()}}function ae(ne){if(w.has(ne))return w.get(ne);let ce=new Fs,Se=P(ne).clone(),xe=new Vs(16775399,2.05);xe.position.set(-4,9,5);let Ge=new Ct;Ge.add(Se),Ge.rotation.y=-.44,ce.add(Ge,xe,new zs(16776174,15255728,2));let st=new Tn().setFromObject(Ge),et=st.getSize(new O),Mt=st.getCenter(new O),q=Math.max(et.x,et.y+.17*et.z,et.z*.7)*.56,be=new Pi(-q,q,q,-q,.1,40);be.position.copy(Mt).add(as(0,5.5,13)),be.lookAt(Mt);let At=document.createElement("canvas"),tt=Math.min(156,i.width,i.height);At.width=At.height=tt;let Ut=a.shadowMap.needsUpdate;return a.shadowMap.needsUpdate=!1,a.setViewport(0,0,tt,tt),a.render(ce,be),At.getContext("2d").drawImage(i,0,i.height-tt,tt,tt,0,0,tt,tt),a.setViewport(0,0,i.width,i.height),a.shadowMap.needsUpdate=Ut,w.set(ne,At),At}function Fe(ne){for(let ce of ne){let Se=ae(ce.dataset.kind);ce.width=ce.height=Se.width,ce.getContext("2d").drawImage(Se,0,0)}a.render(s,r)}function Je(ne,ce){let Se=document.createElement("canvas");Se.width=ne,Se.height=ce;let xe=Se.getContext("2d");if(!xe)throw new Error("canvas");xe.drawImage(e,0,0,ne,ce);let{width:Ge,height:st}=i;try{a.setSize(ne,ce,!1),a.render(s,r),xe.drawImage(i,0,0,ne,ce)}finally{a.setSize(Ge,st,!1),Re()}if(oe.stamp||oe.brand){xe.textAlign="center",xe.fillStyle="#fff",xe.shadowColor="#143539cc",xe.shadowBlur=ne*.012;let et=Math.min(ne,ce);xe.font="700 "+Math.round(.048*et)+"px Nunito, sans-serif",oe.stamp&&xe.fillText(oe.name,ne/2,ce-et*(oe.brand?.102:.055),ne*.91),xe.font="700 "+Math.round(.028*et)+"px Nunito, sans-serif",oe.brand&&xe.fillText("ADACIK",ne/2,ce-et*.05)}return new Promise((et,Mt)=>Se.toBlob(q=>{Se.width=Se.height=1,q?et(q):Mt(new Error("export"))},"image/png"))}let ft=new ResizeObserver(Ne);ft.observe(i);function lt(){document.hidden||Re()}return document.addEventListener("visibilitychange",lt),i.addEventListener("webglcontextlost",n),{update:ye,preview:ke,cancelGhost:Ve,setView:ge,ground:U,hit:pe,hitInfo:Pe,siteAt:Me,pop:me,capture:Je,thumbnails:Fe,pause:it,dispose(){Be=!0,clearTimeout(De),cancelAnimationFrame(se),ft.disconnect(),document.removeEventListener("visibilitychange",lt),i.removeEventListener("webglcontextlost",n),D.clear(),Dc(s,...x.values(),...g.values(),f,_),g.clear(),T.clear(),c.shadow.dispose(),_.dispose(),w.clear(),a.dispose(),a.getContext().isContextLost()||a.forceContextLoss(),e.width=e.height=1}}}function ld(i,e,t){let n=new Map,s,r=0,a,o,c=()=>{let[h,S]=[...n.values()];return Math.max(1,Math.hypot(h.x-S.x,h.y-S.y))};function l(){o&&(t.current.camera(o),o=null,clearTimeout(a))}function d(h){let S=t.current;if(h.button!==0||S.blocked)return;let w=h.target.matches("[data-orbit]"),x=h.target.closest("[data-decor]");if(!w&&!x||x&&!S.rights.available.has(x.dataset.decor))return;l();let y=h.clientX,b=h.clientY,E={x:y,y:b};if(n.set(h.pointerId,E),(x||h.target).setPointerCapture(h.pointerId),n.size>1){e.cancelGhost();let T=s?.view||S.state.view;s={pinching:!0,dist:c(),base:T,view:T};return}let C=S.editing&&!x&&!S.tool&&e.hit(y,b),v=C&&S.state.items.find(T=>T.id===C),g=x?{id:0,kind:x.dataset.decor,turn:0}:S.tool||v;if(s={x:y,y:b,view:S.state.view,base:S.state.view,item:g,card:x,picked:C,object:v,touch:h.pointerType==="touch"},v){let T=e.ground(y,b);T.site===v.site&&(s.offset={x:v.x-T.x,z:v.z-T.z})}}function u(h,S){let w=s,x=e.ground(h,S-(w.touch&&!w.object?22:0));w.offset&&(x.x=+(x.x+w.offset.x).toFixed(1),x.z=+(x.z+w.offset.z).toFixed(1)),w.pending={...w.item,...x},e.preview(w.pending,dl(w.pending,t.current.state))}function f(h){if(!s||!n.has(h.pointerId))return;let S=h.clientX,w=h.clientY,x=s;if(n.set(h.pointerId,{x:S,y:w}),x.pinching){n.size===2&&(x.view={...x.base,zoom:na(x.base.zoom*c()/x.dist,.66,2.3)},e.setView(x.view));return}!x.moved&&Math.hypot(S-x.x,w-x.y)<6||(x.moved=!0,x.item?u(S,w):(x.view={...x.base,angle:x.base.angle-(S-x.x)*5/i.clientWidth},e.setView(x.view)))}function m(h){if(!s||!n.delete(h.pointerId))return;let S=t.current,w=s;if(!(w.pinching&&n.size)){if(s=null,h.type==="pointercancel"){e.cancelGhost(),e.setView(S.state.view);return}w.card&&(S.suppress.current=w.moved?performance.now()+360:0),w.pinching||w.moved&&!w.item?S.camera(w.view):w.moved&&w.item?(e.cancelGhost(),S.drop(w.pending)):w.card||(S.tool?S.drop({...S.tool,...e.ground(h.clientX,h.clientY)}):S.editing?S.select(w.picked||null):S.hidden?S.show():S.tap(h.clientX,h.clientY)?r=0:performance.now()-r<330&&r?(S.reset(),r=0):r=performance.now())}}function _(h){if(!h.target.matches("[data-orbit]")||t.current.blocked)return;h.preventDefault();let S=o||t.current.state.view;o={...S,zoom:na(S.zoom*Math.exp(-h.deltaY*.0013),.66,2.3)},e.setView(o),clearTimeout(a),a=setTimeout(l,130)}function M(){n.clear(),s=null,e.cancelGhost(),e.setView(t.current.state.view)}let p={pointerdown:d,pointermove:f,pointerup:m,pointercancel:m,wheel:_};for(let[h,S]of Object.entries(p))i.addEventListener(h,S,{passive:!1});return window.addEventListener("blur",M),()=>{clearTimeout(a),window.removeEventListener("blur",M);for(let[h,S]of Object.entries(p))i.removeEventListener(h,S)}}var Ni=gi(hs(),1),cd={compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.5 7.5l-3 6-6 3 3-6zM10.5 10.5l3 3",camera:"M2 9q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0",edit:"m15 5 4 4M4 16 17 3l4 4L8 20l-5 1z",close:"m5 5 14 14M5 19 19 5",eye:"M1 12Q12 -3 23 12Q12 27 1 12ZM15 12a3 3 0 1 0 -6 0 3 3 0 0 0 6 0",moon:"M20.5 14.2a9 9 0 0 1-10.7-10.7 9 9 0 1 0 10.7 10.7ZM18 3v5m-2.5-2.5h5",sun:"M18 12a6 6 0 1 0-12 0 6 6 0 0 0 12 0M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5",seed:"M12 21v-9q-1-9-10-9 0 10 10 10M12 17q0-11 10-11 0 10-10 10",hammer:"M9.5 4.5 13 2q2-1 4 1l5 5-4 4-1-1-2 2-4-4-1 1-3-3ZM12 10 2 20l2 2 10-10",copy:"M8 8h13v13H8ZM4 16H3V3h13v1",move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",trash:"M3 6h18m-13 0V3h8v3M5 6l1 15h12l1-15M10 10v7m4-7v7",share:"M12 14V2M8 6l4-4 4 4M5 10H3v11h18V10h-2",downfile:"M12 15V2M8 11l4 4 4-4M3 16v5h18v-5",center:"M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0"};function yt({name:i}){return cd[i]?(0,Ni.jsx)("svg",{className:"gi gi-"+i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ni.jsx)("path",{d:cd[i]})}):(0,Ni.jsx)(Gc,{name:i})}function qn({icon:i,label:e,click:t,children:n}){return(0,Ni.jsx)("button",{className:"gr","aria-label":e,title:e,onClick:t,children:n||(0,Ni.jsx)(yt,{name:i})})}function hd(){return(0,Ni.jsx)("svg",{"aria-hidden":"true",className:"g-swipe",viewBox:"0 0 108 52",fill:"none",stroke:"white",strokeWidth:"3.1",strokeLinecap:"round",strokeLinejoin:"round",children:(0,Ni.jsx)("path",{d:"M6 12q48-18 96 0M12 3l-6 9 11 2M96 3l6 9-11 2M49 32V16c0-5 7-5 7 0v10q3-5 6 0 4-4 7 2 6-1 5 6l-2 9q-2 6-11 6-9 1-14-7l-6-9q-2-5 3-4l5 6"})})}var bt=gi(Hc(),1);var sr=(i,...e)=>e.map(t=>[i,...t]),cn=(...i)=>sr("daisy",...i),Ui=(...i)=>sr("lantern",...i),zt=(...i)=>sr("path",...i);function ls(i,e,...t){let n=ds(),s={...ki(),name:i,time:e,sides:t.length-1,items:[],next:1};s.theme=t[0].theme;for(let[r,{theme:a,size:o=0}]of t.entries())s.themes[r]=a,s.sizes[r]=o;for(let[r,{layout:a}]of t.entries())for(let[o,c,l,d=0]of a)s=ia(s,{id:0,kind:o,x:c,z:l,turn:d,site:r},n)??s;return s}function Sx(){return ls("Bulutk\xF6y","day",{theme:0,size:1,layout:[["oak",-2.9,-4.5],["clock",1.65,-4.45],["sakura",4.5,-3.5],["sapling",-5.1,-3.25],["cottage",-.65,-3.45,7],["cottage",-4.35,-.95,7],["cottage",4.45,-.5,1],["cottage",.78,3.74,1],["brook",3.8,3.6],["well",-3.85,2.95],["bench",.85,5.95],["rabbit",-1.55,5.15,7],["rabbit",-.75,5.35,1],...cn([0,0],[.76,-.26],[-.76,-.26],[.43,.66],[-.43,.66]),...zt([-1.5,-.1],[-1.25,-.85],[-.7,-1.38],[0,-1.53],[.7,-1.38],[1.25,-.85],[1.5,-.1],[1.38,.6],[.83,1.31],[0,1.36],[-.83,1.31],[-1.38,.6]),...zt([-2.2,.1],[-2.91,.28],[-3.48,.76],[-4.21,.8],[-4.95,.85],[-5.7,.7],[-6.4,.42]),...zt([2.22,.14],[2.89,.45],[3.46,.95],[4.14,1.24],[4.92,1.28],[5.65,1.1],[6.32,.72]),...zt([-.35,2],[-.98,2.4],[-1.55,2.87],[-2.05,3.44],[-2.59,3.93],[-3.1,4.48],[-3.71,4.9]),...zt([.88,2.01],[1.59,1.94],[2.21,2.32]),...zt([1.89,-1.32],[2.37,-1.9],[2.71,-2.55],[2.86,-3.27],[3.2,-3.92],[3.39,-4.65],[3.65,-5.35]),...zt([-1.89,-1.3],[-2.43,-1.81],[-2.88,-2.41],[-3.35,-3],[-3.9,-3.49],[-4.1,-4.2],[-4.2,-4.93]),...Ui([-2.08,1.06],[2.09,1.1],[-2.67,-.74],[2.65,-.43],[-1.92,-2.25],[1.59,-2.12],[-2.61,2.48],[-1.05,3.51]),...cn([-5.48,1.7],[-4.96,2.32],[-1.66,-4.92],[.89,-2.52],[3.51,-2.14],[5.7,-1.76],[6.18,-.11],[-2.58,5.3],[2.39,4.99],[2.91,5.62]),["butterfly",-4.9,3.9]]},{theme:1,layout:[["maple",-.4,-.48],["maple",1.43,-1.1,4],["bench",-1.57,.94,7],["bench",.55,1.26,1],["rock",1.9,.3],["rock",-1.83,-.55,2],...cn([1.78,1.3],[-2.56,.14],[0,2.45])]},{theme:3,layout:[["sakura",.93,-1.24],["gate",-.77,.07],["lantern",1.43,.46],...zt([-.63,1.63],[.11,1.84],[.57,2.41]),["rock",1.13,1.58],["rock",-1.41,-1.59],...cn([-1.88,1.27],[-1.56,2.02],[2.17,1.12],[2.24,-.54])]},{theme:2,layout:[["lodge",0,.18],["pine",-1.94,-.9],["pine",1.78,-1.15,3],["pine",-.45,-1.95],["fence",-1.3,1.74,1],["lantern",-1.61,.75],["rock",1.32,1.53],["snowman",2.07,.48],...zt([0,1.88],[0,2.6])]},{theme:0,layout:[["mill",.21,-1.35],["wheat",-1.12,.34],["wheat",.58,.7],["fence",-1.05,1.98],["fence",.36,2.23],["rock",-1.75,-1.06],["lantern",1.77,0],...cn([-2.16,1.07],[1.88,1.57],[1.99,-1.15])]},{theme:5,layout:[["pond",.4,.85],["palm",-1.54,-.32,3],["palm",-.18,-1.52],["palm",1.43,-.74,6],["rock",-1.28,1.33],["rock",1.96,.51,2],["rock",-.41,2.22],...cn([-1.99,.86],[1.86,1.58],[-1.36,2.17])]},{theme:6,layout:[["dreamtree",-.35,-1.02],["dreamtree",1.48,-.53,3],...sr("mushroom",[-1.84,-.9],[-1.36,.62],[-.8,1.69,6],[1.22,1.23,4],[2.3,.64]),["lantern",-.5,.42],["butterfly",-2.35,.1],...zt([.3,.81],[.13,1.58],[.15,2.36]),...cn([.97,2.19],[-1.89,1.51])]},{theme:4,layout:[["palace",.02,-1.21],["palm",-2.06,-.54,5],["palm",2.02,-.54],["pond",0,1.48],["rock",1.6,1.16],["rock",-1.91,.72],...cn([-1.52,1.76],[2.33,.43])]},{theme:9,size:1,layout:[["goldtree",0,-.5],...Ui([-1,2.45],[1,2.45],[-2.43,-.53],[2.43,-.53]),...zt([0,1.36],[0,2.11],[0,2.86],[-.74,1.36],[.74,1.36],[-1.42,1.04],[1.42,1.04],[-1.93,.48],[1.93,.48]),...cn([-2.66,.93],[2.66,.93],[-2.07,1.85],[2.07,1.85],[-1.7,2.56],[1.7,2.56])]})}function wx(){return ls("\xC7i\xE7ekli","day",{theme:0,size:2,layout:[["mill",-2.83,-6.15],["wheat",-4.39,-4.61],["wheat",-2.78,-3.94],["fence",-4.54,-3.02],["fence",-3.16,-2.4],["oak",-6.57,-1.6],["butterfly",-5.22,-1.4],["sakura",4.53,-4.99],["pond",3.72,-3.11],["rock",2.07,-3.79],["cottage",-4.55,1.13,7],["cottage",-.11,-2.13,7],["cottage",5.91,.39],["cottage",.9,2.92,1],["well",-1.48,1.44],["brook",3.85,2.78],["fence",-4.86,3.2],["fence",-3.43,3.2],["rabbit",.49,5.59,7],["rabbit",1.29,5.74,1],["bench",2.55,6.19,1],["rock",4.63,4.68],...zt([-1.93,-4.74],[-1.45,-4.16],[-1.34,-3.43],[-1.72,-2.83],[-2.01,-2.16],[-2.11,-1.4],[-1.94,-.69],[-1.35,-.24],[-.63,-.05],[.11,.06],[.88,.13],[1.62,.42],[2.13,.99],[2.33,1.68]),...zt([-1.99,.09],[-2.58,.55],[-2.8,1.25],[-2.68,2.02],[-2.23,2.61],[-2.05,3.37],[-1.82,4.06],[-1.26,4.59],[-.48,4.71],[.26,4.62],[1.01,4.63]),...zt([5.74,2.21],[6.33,2.7],[6.98,3.05]),...Ui([-1.04,-5.41],[-2.8,-1.02],[-.64,.64],[-2.75,4.03],[-.93,3.36],[2.95,.87],[5.29,3.99]),...cn([-6.47,.12],[-6.01,-2.95],[-6.39,1.13],[-5.99,2.24],[-5.94,3.48],[-3.75,-.76],[-4,4.16],[-2.56,5.03],[1.68,-2.24],[1.49,-1.41],[.42,-4.07],[-.25,-4.68],[2.25,4.28],[2.98,4.62],[5.19,5.38],[5.5,-1.61],[6.81,-1.39],[7.26,1.57],[6.31,3.61],[-4.76,-5.76]),["sapling",-.65,-6.74],["rock",6.44,-2.67]]})}function Ex(){return ls("Kirazl\u0131","day",{theme:3,layout:[["sakura",1.71,-2.37],["sakura",-.9,-3.5,5],["sakura",3.82,-1,3],["gate",-1.64,-.12],["pond",.61,3.24],["rock",-2.05,-2.64],["rock",-1.12,3.53],["rock",3.21,2.65],["bench",2.84,.68,1],...Ui([-3.35,-.3],[.12,.12],[2.41,3.31],[-2.44,2.8]),...zt([-1.35,-1.82],[-.62,-1.98],[.14,-1.86],[.72,-1.39],[-1.67,1.44],[-.97,1.83],[-.24,1.69],[.47,1.48],[1.15,1.15],[1.64,.57]),...cn([-3.31,.75],[-4.12,.46],[-4.18,1.48],[-2.91,1.6],[-3.49,2.51],[-2.49,-1.76],[1.23,-.52],[2.38,-.84],[4.16,.45],[4.43,1.31],[3.59,1.82],[1.95,4.21],[-1.09,4.59],[-1.98,3.99]),["butterfly",.87,.33]]})}function Tx(){return ls("G\xF6kova","day",{theme:9,layout:[["castle",.64,-1.59],["well",-2.64,1.01,7],["brook",1.71,3.29],["oak",-2.66,-2.94],["bench",-4.07,-1.52,7],["sapling",3.52,-2.4],["rock",-.98,3.35],["rock",3.85,1.7,4],...Ui([-1.98,-.12],[-1.17,2.1],[2.56,.42],[3.61,2.82]),...zt([.64,.45],[.13,1.02],[-.62,1.13],[-1.36,1.27],[-1.95,1.99],[-2.15,2.69],[-2.62,3.28],[-3.16,3.81]),...cn([-3.77,.12],[-4.45,.82],[-4.03,1.61],[-3.72,2.41],[-1.84,-1.21],[-1.06,-.35],[1.65,.33],[1.83,1.21],[2.56,1.56],[3.32,.98],[4.16,.69],[3.52,-.25],[2.84,-1.24],[4.61,-1],[-1.56,4.16],[-.7,4.53]),["butterfly",4.57,-.07]]})}function Ax(){return ls("G\xFCz Yeli","day",{theme:1,layout:[["mill",-.8,-1.73],["cottage",2.35,.62,1],["maple",-3.58,-.65],["maple",1.85,-2.64,3],["maple",4.03,-1.56,6],["wheat",-2.78,1.31],["wheat",-4.33,1.84],["bench",-1.98,3.22,7],["fence",2.68,3.58,7],["fence",3.78,2.55,7],["rock",.52,4.27],...Ui([-1.78,.16],[.65,-.65],[2.2,2.65]),...zt([-.84,-.04],[-.76,.71],[-.26,1.27],[.27,1.78],[.98,1.98],[.66,2.66],[.01,3.15],[-.69,3.45],[-.86,4.17]),...cn([-3.67,2.9],[-2.61,-.01],[-2.62,-1.94],[-1.69,1.98],[.45,.33],[4.3,.56],[4.09,1.35],[1.54,3.81],[.76,5.13],[-1.55,4.59])]})}function Cx(){return ls("Papatya","sunset",{theme:0,layout:[["oak",-2.83,-2.23],["sapling",3.3,-2.64],["cottage",1.05,-2.94,1],["cottage",-.99,-.36,7],["cottage",-3.67,1.23,7],["well",3.52,.05,1],["brook",1.51,3.13],["fence",-3.28,3.27,1],["fence",-2.06,4.01],...Ui([-1.73,2.47],[2.28,.13],[.34,-1.4]),...zt([1.26,-1.16],[1.48,-.45],[1.43,.27],[.94,.84],[.26,1.18],[-.41,1.49],[-.88,2.1],[-.91,2.85],[-.62,3.53]),...cn([-4.43,-1.44],[-3.8,-.57],[-2.73,-.95],[2.81,-1.45],[4.58,-.92],[4.69,.65],[3.88,1.5],[3.25,2.11],[3.72,2.93],[3.32,3.86],[-.25,4.58],[-.93,5.08],[-4.66,2.84])]})}function Rx(){return ls("Ayaz","night",{theme:2,layout:[["lodge",.86,-1.02],["lodge",-2.62,.73,7],["snowman",2.47,2.51,1],...sr("pine",[-4.27,-1.14],[-3.01,-2.95,1],[-1.16,-3.57],[1.01,-3.86,7],[3.09,-3.01],[3.87,.33,3]),...sr("fence",[-3.56,3.05,1],[-2.49,4.01,1],[2.24,4.15,7],[3.4,3.32,7],[4.33,2.21,7]),...Ui([-1.41,-1.28],[2.72,.58],[-.65,1.04],[-1.66,3.34],[1.24,3.42]),...zt([.84,.68],[.46,1.29],[-.19,1.66],[-.91,1.82],[-.05,2.37],[.18,3.08],[.1,3.82],[-.24,4.49],[-.89,4.87]),["rock",-4.42,1.81],["rock",3.18,1.52],["rabbit",1.94,1.56]]})}var os=(i,e)=>({id:i,name:e.name,world:e}),Qo=[os("legend",Sx()),os("village",wx()),os("kiraz",Ex()),os("gokova",Tx()),os("guz",Ax()),os("papatya",Cx()),os("ayaz",Rx())];function Kr(i){let e=new Date(i+108e5);return Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate())-(e.getUTCDay()+6)%7*864e5}function Nc(i){let e=new Date(i+2592e5).getUTCFullYear(),t=Kr(Date.UTC(e,0,4));return{week:1+Math.round((i-t)/(7*864e5)),year:e}}var el=7*864e5;var Ix="https://adacik-kesfet.theyasin522757.chatgpt.site/api/gallery",ud="adacik-gallery-device-v1",fd="adacik-gallery-prizes-v1",Px=ds(),tl;function Lx(){try{let i=localStorage.getItem(ud);if(/^[a-f0-9]{64}$/.test(i))return i;let e=Array.from(crypto.getRandomValues(new Uint8Array(32)),t=>t.toString(16).padStart(2,"0")).join("");return localStorage.setItem(ud,e),e}catch{return""}}function Fc(){if(tl)return tl;try{let i=JSON.parse(localStorage.getItem(fd));if(Array.isArray(i))return i.filter(e=>[1,2,3].includes(e))}catch{}return[]}function Uc(i){let e=pl(JSON.stringify(i.world),Px);return{...i,name:e.name,world:e}}function dd(i){let e=new Map((i.examples||[]).map(n=>[n.id,n])),t=Qo.map(n=>{let s=e.get(n.id);return{...n,example:!0,image:"./gallery-"+n.id+".webp",created:0,likes:s?.likes||0,total:s?.total||0,liked:!!s?.liked}});return{...i,entries:[...i.entries.map(Uc),...t].sort((n,s)=>s.likes-n.likes),winners:i.winners.map(Uc),archive:i.archive.map(n=>({...n,winners:n.winners.map(Uc)}))}}async function pd(i="list",e={}){let t=Lx();if(!t&&i!=="list")throw Error("Oylamak veya payla\u015Fmak i\xE7in cihaz kayd\u0131n\u0131 a\xE7.");if(i==="publish"){let{name:a,version:o,items:c,sizes:l,sides:d,themes:u,theme:f,time:m}=e.world;e={world:{name:a,version:o,items:c,sizes:l,sides:d,themes:u,theme:f,time:m}}}let n=new AbortController,s=setTimeout(()=>n.abort(),7500),r;try{let a=await fetch(Ix,{method:"POST",credentials:"omit",cache:"no-store",headers:{"Content-Type":"text/plain"},signal:n.signal,body:JSON.stringify({...e,action:i,device:t})});if(r=await a.json(),!a.ok||r.error||!Array.isArray(r.entries))throw Error();tl=r.awards;try{localStorage.setItem(fd,JSON.stringify(tl))}catch{}return dd(r)}catch{if(i!=="list")throw Error(r?.error||"\u0130\u015Flem kaydedilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip tekrar dene.");let a=Kr(Date.now());return dd({...Nc(a),prevWeek:Nc(a-el).week,entries:[],winners:[],archive:[],awards:Fc(),error:"Ba\u011Flant\u0131 yok. \xD6rnek adalar\u0131 gezebilirsin."})}finally{clearTimeout(s)}}var rr=new Map;function md(i,{image:e,x:t,y:n,span:s}){let r=i.getContext("2d");r&&(r.clearRect(0,0,i.width,i.height),r.drawImage(e,t,n,s,s,0,0,i.width,i.height))}function Dx(i){let e=document.createElement("canvas"),t=e.width=e.height=i.width,n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0);let s=n.getImageData(0,0,t,t).data,r=t,a=t,o=-1,c=-1;for(let d=0;d<t;d++)for(let u=0;u<t;u++)s[(d*t+u)*4+3]&&(r=Math.min(r,u),o=Math.max(o,u),a=Math.min(a,d),c=Math.max(c,d));if(o<r)return null;let l=Math.max(o-r+1,c-a+1)/.96;return{image:e,x:(r+o+1-l)/2,y:(a+c+1-l)/2,span:l}}function gd(i,e,t){let n=[];for(let[p,{world:h}]of i.slice(0,3).entries()){let S=e[p];if(!S||!h)continue;let w=ta(h.time),x=w+JSON.stringify(h);rr.has(x)?md(S,rr.get(x)):(t(S,h),n.push({canvas:S,world:h,time:w,key:x}))}if(!n.length)return;let s,r,a,o,c,l=!1,d=window.requestIdleCallback&&window.cancelIdleCallback,u=new Set,f=()=>n.find(p=>u.has(p.canvas));function m(){l||(l=!0,a?.disconnect(),document.removeEventListener("visibilitychange",_),o!=null&&(d?window.cancelIdleCallback(o):clearTimeout(o)),c!=null&&cancelAnimationFrame(c),s?.dispose(),r&&(r.remove(),r.width=r.height=1),s=r=null,n.length=0,u.clear())}function _(){l||document.hidden||c!=null||o!=null||!f()||(o=d?window.requestIdleCallback(M,{timeout:600}):setTimeout(M,65))}function M(){o=null;let p=f();if(!(l||document.hidden||!p))try{if(!s){if(r=document.createElement("canvas"),r.setAttribute("aria-hidden","true"),r.style.cssText="position:fixed;left:0;top:0;opacity:0;pointer-events:none",r.style.width=r.style.height=Math.ceil(240/Math.min(devicePixelRatio||1,2))+"px",!r.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return m();document.body.append(r),s=jo(r,document.createElement("canvas"),document.createElement("span"),m),s.pause(!0)}s.update({...p.world,focus:-1,view:{angle:0,zoom:1}},p.time,"photo",null),c=requestAnimationFrame(()=>{if(c=null,!(l||document.hidden)){try{let h=Dx(r);h&&(rr.size>=3&&rr.delete(rr.keys().next().value),rr.set(p.key,h),md(p.canvas,h))}catch{}n.splice(n.indexOf(p),1),n.length?_():m()}})}catch{m()}}if(document.addEventListener("visibilitychange",_),window.IntersectionObserver){a=new IntersectionObserver(p=>{for(let{target:h,isIntersecting:S}of p)S?u.add(h):u.delete(h);_()});for(let{canvas:p}of n)a.observe(p)}else{for(let{canvas:p}of n)u.add(p);_()}return m}var he=gi(hs(),1),Nx=["Pop\xFCler","Yeni","Favorilerim"],vd="adacik-discovery-stars-v1",Bc=new Set,Fi=null;function Ux(){try{let i=JSON.parse(localStorage.getItem(vd));Array.isArray(i)&&(Bc=new Set(i.filter(e=>typeof e=="string")))}catch{}return Bc}function pi({name:i,filled:e=!1}){let t={bookmark:"M7 3h10a2 2 0 0 1 2 2v16l-7-5-7 5V5a2 2 0 0 1 2-2Z",heart:"M12 21C9 18 2 13 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-7 10-10 13Z",trophy:"M7 3h10v5c0 4-2 7-5 7s-5-3-5-7ZM7 5H2q0 7 6 7m9-7h5q0 7-6 7m-4 3v5m-4 1h8"};return t[i]?(0,he.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:e?"currentColor":"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round",children:(0,he.jsx)("path",{d:t[i]})}):(0,he.jsx)(yt,{name:i})}function xd(){return(0,he.jsxs)("svg",{className:"ex-laurel",viewBox:"0 0 30 46","aria-hidden":"true",children:[(0,he.jsx)("path",{d:"M26 44Q-2 27 13 6",stroke:"#c9860a",strokeWidth:"1.7",fill:"none"}),[[14,8,47],[7,14,-23],[13,17,42],[6,23,-37],[14,26,28],[9,32,-56],[17,34,10],[16,40,-72]].map(([i,e,t])=>(0,he.jsxs)("g",{transform:"translate("+i+" "+e+") rotate("+t+")",children:[(0,he.jsx)("path",{fill:"#eda211",d:"M0-7Q-5 0 0 6Q5 0 0-7"}),(0,he.jsx)("path",{fill:"#ffdb49",d:"M0-7Q-5 0 0 6Z"})]},e))]})}function Fx(){return(0,he.jsxs)("svg",{className:"ex-crown","aria-hidden":"true",viewBox:"0 0 64 44",children:[(0,he.jsx)("defs",{children:(0,he.jsxs)("linearGradient",{id:"ex-crown",x2:"0",y2:"1",children:[(0,he.jsx)("stop",{stopColor:"#ffe56c"}),(0,he.jsx)("stop",{offset:".52",stopColor:"#ffb200"}),(0,he.jsx)("stop",{offset:".84",stopColor:"#fff54f"}),(0,he.jsx)("stop",{offset:"1",stopColor:"#f78202"})]})}),(0,he.jsxs)("g",{fill:"url(#ex-crown)",stroke:"#eb8703",strokeWidth:"1.2",children:[(0,he.jsx)("path",{d:"M6 10 Q25 27 32 5Q41 27 58 10L52 35Q32 39 12 35Z"}),(0,he.jsx)("ellipse",{cx:"32",cy:"35.5",rx:"20.5",ry:"4.7"}),[6,32,58].map(i=>(0,he.jsx)("circle",{cx:i,cy:i===32?5:10,r:"4"},i))]}),(0,he.jsx)("path",{d:"M8 12l5 16m17-18q-5 12-15 8m1 16q16-5 32-.5",stroke:"#fffcbe",fill:"none",strokeWidth:"2.5"})]})}function kc(i,e){if(!e||!i)return;let t=i.getContext("2d");if(!t)return;let n=xi(e).map((_,M)=>({..._,r:_.scale*5,y:_.z*.71,i:M})),s=Math.min(...n.map(_=>_.x-_.r)),r=Math.max(...n.map(_=>_.x+_.r)),a=Math.min(...n.map(_=>_.y-_.r*.58-3.6)),o=Math.max(...n.map(_=>_.y+_.r*1.05)),c=304/Math.max(r-s,o-a);t.clearRect(0,0,320,320),t.save(),t.translate(160,165),t.scale(c,c),t.translate(-(s+r)/2,-(a+o)/2);let l=(_,M,p,h,S)=>{t.beginPath(),t.ellipse(_,M,p,h,0,0,Math.PI*2),t.fillStyle=S,t.fill()},d=(_,...M)=>{t.fillStyle=_,t.beginPath();for(let p=0;p<M.length;p+=2)t.lineTo(M[p],M[p+1]);t.closePath(),t.fill()},u=(_,M,p,...h)=>{let S=t.createLinearGradient(_,M,_+p*.21,M+p);return h.forEach((w,x)=>S.addColorStop(x/(h.length-1),w)),S},f=(_,M,p,h,S,w)=>{t.beginPath(),t.moveTo(_,M),t.lineTo(p,h),t.strokeStyle=S,t.lineWidth=w,t.stroke()},m="#76412c";for(let _ of n.slice(1))f(0,0,_.x,_.y,m,1),f(0,0,_.x,_.y,"#f3b365",.74);for(let{x:_,y:M,r:p,i:h,theme:S}of n.sort((w,x)=>w.y-x.y)){t.save(),t.translate(_,M);let w=["#90cb26","#ffae33","#e6f4ff","#a9d45a","#f3c573","#89d64c","#9584d9","#64465c","#768be6","#d2eb82"][S]||"#94d336",x=u(0,0,p,"#ac8654","#ffe3bc","#b6a597");d(x,-p,0,-.85*p,.51*p,-.39*p,.81*p,.04*p,p,.39*p,.89*p,.82*p,.55*p,p,0),d("#77636133",-.87*p,.35*p,-.39*p,.81*p,.04*p,p,-.19*p,.45*p),l(0,.08*p,p,.54*p,"#5b881e"),l(0,0,p,.54*p,u(0,-.54*p,1.1*p,"#fff8bf",w,w));for(let y=0;y<21;y++){let b=y*2.4;l(Math.cos(b)*p*.96,Math.sin(b)*p*.51,.07*p,.046*p,w)}for(let y of e.items.filter(b=>b.site===h).sort((b,E)=>b.z-E.z)){if(t.save(),t.translate(y.x,y.z*.53),l(.11,0,.65,.24,"#32271735"),["oak","sakura","maple","pine","palm","sapling","goldtree","mushroom"].includes(y.kind)){t.fillStyle=m,t.fillRect(-.17,-2,.34,2);let b={sakura:"#ff7eb7",maple:"#fb7620",goldtree:"#ffba1b",mushroom:"#a570ff"}[y.kind]||"#7fbe0a";for(let[E,C]of[[-.6,-1.9],[.47,-2],[0,-2.61]])l(E,C,.97,.84,u(E,C-.87,1.6,"#ffffae",b,b,"#315b1b"))}else if(["cottage","lodge","palace","mill","castle","clock","gate","well"].includes(y.kind)){let b=["palace","castle"].includes(y.kind)?"#00a5b4":y.kind==="lodge"?"#abc8ef":"#d35524";if(t.fillStyle="#ffedc9",t.fillRect(-1,-1.6,2,1.6),d(u(0,-2.7,1.5,"#fffabb",b,b),-1.3,-1.22,0,-2.72,1.32,-1.22),t.fillStyle=m,t.fillRect(-.2,-.84,.42,.84),t.fillStyle="#ffe774",t.fillRect(.49,-.84,.34,.4),y.kind==="mill")for(let E of[-1,1])f(-1,-1.6-E,1,-1.6+E,m,.18)}else["brook","pond"].includes(y.kind)?(l(0,0,1.18,.6,"#fffbd0"),l(0,0,1,.48,"#39d9e0")):y.kind==="lantern"?(f(0,0,0,-1.2,m,.12),l(0,-1.2,.22,.27,"#ffdf67")):["bench","fence"].includes(y.kind)?(t.fillStyle=m,t.fillRect(-.72,-.36,1.44,.34)):l(0,-.16,.34,.27,y.kind==="path"?"#f4d89b":"#fff9dd");t.restore()}t.restore()}t.restore()}function yd({entry:i}){let[e,t]=(0,bt.useState)(!1),n=(0,bt.useRef)(null),s=!e&&i.image;return(0,bt.useEffect)(()=>{if(s)return;let r=n.current;if(!window.IntersectionObserver){kc(r,i.world);return}let a=new IntersectionObserver(o=>{o.some(c=>c.isIntersecting)&&(a.disconnect(),kc(r,i.world))},{rootMargin:"100px"});return a.observe(r),()=>a.disconnect()},[i.world,s]),s?(0,he.jsx)("img",{src:s,alt:"",loading:"lazy",draggable:"false",decoding:"async",onError:()=>t(!0)}):(0,he.jsx)("canvas",{"aria-hidden":"true",ref:n,width:"320",height:"320"})}function _d({entries:i,open:e,examples:t=!1,featured:n=!1}){let s=(0,bt.useRef)([]),r=n&&!t;(0,bt.useEffect)(()=>{if(r)return gd(i,s.current,kc)},[r,i]);let a=i.length===3?[1,0,2]:i.map((o,c)=>c);return(0,he.jsx)("div",{className:"ex-trio "+(t?"ex-samples":""),children:a.map(o=>{let c=i[o];return(0,he.jsxs)("button",{className:"ex-slot ex-rank"+(o+1),onClick:()=>e(c),"aria-label":c.name+" adas\u0131n\u0131 ziyaret et"+(t?"":" \xB7 "+(o+1)+". s\u0131ra"),children:[(0,he.jsxs)("span",{className:"ex-figure",children:[o===0&&(0,he.jsx)(Fx,{}),r&&!c.image?(0,he.jsx)("canvas",{ref:l=>{s.current[o]=l},width:"320",height:"320","aria-hidden":"true"}):(0,he.jsx)(yd,{entry:c}),!t&&(0,he.jsx)("span",{className:"ex-medal","aria-hidden":"true",children:(0,he.jsx)("b",{children:o+1})})]}),(0,he.jsx)("span",{className:"ex-truncate",children:c.name})]},c.id)})})}function Oc({title:i,close:e,children:t}){let n=(0,bt.useRef)();return(0,bt.useEffect)(()=>{let s=n.current;s.showModal?.();let r=a=>{a.key==="Escape"&&(a.stopImmediatePropagation(),a.preventDefault(),e())};return window.addEventListener("keydown",r,!0),()=>{window.removeEventListener("keydown",r,!0),s.close?.()}},[]),(0,he.jsx)("div",{className:"ex-dim",onClick:s=>{s.currentTarget===s.target&&e()},children:(0,he.jsxs)("dialog",{ref:n,className:"ex-dialog","aria-label":i,onCancel:s=>{s.preventDefault(),e()},onClick:s=>{let{left:r,top:a,bottom:o,right:c}=s.currentTarget.getBoundingClientRect();s.clientX&&(s.clientX<r||s.clientX>c||s.clientY<a||s.clientY>o)&&e()},children:[(0,he.jsxs)("header",{children:[(0,he.jsx)("h2",{children:i}),(0,he.jsx)("button",{"aria-label":"Kapat",className:"ex-icon",onClick:e,children:(0,he.jsx)(pi,{name:"close"})})]}),t]})})}function zc({exit:i,visit:e,owned:t,rights:n,trial:s}){let[r,a]=(0,bt.useState)(null),[o,c]=(0,bt.useState)(Ux),[l,d]=(0,bt.useState)(Fi?.tab||0),[u,f]=(0,bt.useState)(Fi?.limit||12),[m,_]=(0,bt.useState)(Fi?.panel||""),[M,p]=(0,bt.useState)("list"),[h,S]=(0,bt.useState)(""),[w,x]=(0,bt.useState)(""),[y,b]=(0,bt.useState)(()=>navigator.onLine!==!1),E=(0,bt.useRef)(),C=(0,bt.useRef)(),v=(0,bt.useRef)(0),g=r?.entries||[],T=r?.winners||[],I=g.find(Z=>Z.mine),D=["gokova","kiraz","guz"].map(Z=>g.find(se=>se.id===Z)).filter(Boolean),N=!y||!!r?.error||!!h&&!r,k=!T.length,Y=l===2?g.filter(Z=>o.has(Z.id)):l===1?[...g].sort((Z,se)=>+!!Z.example-+!!se.example||se.created-Z.created):g;function ie(Z){Fi={panel:m,limit:u,tab:l,y:E.current.scrollTop},e(Z)}function W(Z,se=!1){d(Z),f(12),C.current&&(se||E.current.scrollTop>C.current.offsetTop)&&(E.current.scrollTop=C.current.offsetTop-6)}function oe(Z){let se=new Set(o);se.has(Z)?se.delete(Z):se.add(Z),Bc=se,c(se);try{localStorage.setItem(vd,JSON.stringify([...se]))}catch{x("Favoriler bu oturum i\xE7in sakland\u0131.")}}async function fe(Z="list",se={}){let de=++v.current;p(se.id||Z),S("");try{let X=await pd(Z,se);if(de!==v.current)return;a(X),(Z==="publish"||Z==="remove")&&(_(""),x(Z==="publish"?"Adan ke\u015Ffe a\xE7\u0131ld\u0131.":"Adan yay\u0131ndan kald\u0131r\u0131ld\u0131."))}catch(X){de===v.current&&S(X.message||"Ba\u011Flant\u0131 kurulamad\u0131.")}finally{de===v.current&&p("")}}(0,bt.useEffect)(()=>{let Z=()=>{b(!0),fe()},se=()=>b(!1);return fe(),window.addEventListener("online",Z),window.addEventListener("offline",se),()=>{v.current++,window.removeEventListener("online",Z),window.removeEventListener("offline",se)}},[]),(0,bt.useEffect)(()=>{if(!y||M)return;let Z=Date.now(),se=Kr(Z)+el-3*36e5,de=()=>{!document.hidden&&Date.now()>=se&&fe()},X=setTimeout(de,Math.max(1e3,se-Z+1e3));return document.addEventListener("visibilitychange",de),()=>{clearTimeout(X),document.removeEventListener("visibilitychange",de)}},[y,M,r]),(0,bt.useEffect)(()=>{r&&Fi&&(E.current.scrollTop=Fi.y,Fi=null)},[r]),(0,bt.useEffect)(()=>{if(!w)return;let Z=setTimeout(()=>x(""),2300);return()=>clearTimeout(Z)},[w]);let V=()=>{_(""),r&&S("")},le=h||r?.error||!y&&"Oylama ve yay\u0131n i\xE7in internete ba\u011Flan.";return(0,he.jsxs)("main",{className:"explore",ref:E,children:[(0,he.jsxs)("section",{className:"ex-sky",children:[(0,he.jsxs)("header",{className:"ex-head",children:[(0,he.jsx)("button",{className:"ex-icon",onClick:()=>{Fi=null,i()},"aria-label":"Benim D\xFCnyam\u2019a d\xF6n",children:(0,he.jsx)(pi,{name:"back"})}),(0,he.jsx)("h1",{children:"Adalar\u0131 Ke\u015Ffet"}),(0,he.jsx)("button",{className:"ex-icon",onClick:()=>W(2,!0),"aria-label":"Favorilerimi a\xE7",children:(0,he.jsx)(pi,{name:"bookmark",filled:l===2})})]}),r&&(0,he.jsxs)("div",{className:"ex-feature",children:[(0,he.jsxs)("h2",{children:[(0,he.jsx)(xd,{}),k?"Adac\u0131k \xF6rnekleri":r.prevWeek+(T.length===3?". Haftan\u0131n En \u0130yi \xDC\xE7\xFC":". Haftan\u0131n En \u0130yileri"),(0,he.jsx)(xd,{})]}),(0,he.jsx)(_d,{featured:!0,open:ie,entries:k?D:T,examples:k})]})]}),!r&&!h?(0,he.jsx)("div",{className:"ex-loading",role:"status",children:"Adalar y\xFCkleniyor\u2026"}):(0,he.jsxs)("section",{className:"ex-sheet",ref:C,children:[(0,he.jsxs)("header",{className:"ex-controls",children:[(0,he.jsx)("h2",{children:r?r.week+". Hafta Oylamas\u0131":"Adalar"}),(0,he.jsx)("button",{className:"ex-icon","aria-label":"\u015E\xF6hretler Salonu",onClick:()=>_("archive"),children:(0,he.jsx)(pi,{name:"trophy"})}),r&&(0,he.jsxs)("button",{className:"ex-share",onClick:()=>_("publish"),children:[(0,he.jsx)(pi,{name:I?"edit":"share"}),I?"Yay\u0131n\u0131m":"Yay\u0131mla"]})]}),(0,he.jsx)("nav",{className:"ex-tabs","aria-label":"Adalar\u0131 s\u0131rala",children:Nx.map((Z,se)=>(0,he.jsx)("button",{"aria-pressed":se===l,onClick:()=>W(se),children:Z},se))}),le&&(0,he.jsxs)("div",{className:"ex-error",role:"status",children:[le,(0,he.jsx)("button",{disabled:!!M,onClick:()=>fe(),children:"Yenile"})]}),r&&(0,he.jsx)("div",{className:"ex-cards",children:Y.slice(0,u).map(Z=>{let se=o.has(Z.id),de=Z.likes||0,X=Z.id==="papatya"?"sunset":Z.id==="ayaz"?"night":Z.world?.time;return(0,he.jsxs)("article",{className:"ex-card",children:[(0,he.jsxs)("button",{className:"ex-open","aria-label":Z.name+" adas\u0131n\u0131 ziyaret et",onClick:()=>ie(Z),children:[(0,he.jsxs)("span",{className:"ex-view","data-sky":X,children:[(0,he.jsx)(yd,{entry:Z}),(Z.example||Z.mine)&&(0,he.jsx)("small",{children:Z.mine?"Benim":"\xD6rnek"})]}),(0,he.jsx)("span",{className:"ex-truncate",children:Z.name})]}),(0,he.jsx)("button",{className:"ex-icon ex-bookmark","aria-label":Z.name+(se?" favorilerden \xE7\u0131kar":" favorilere ekle"),"aria-pressed":se,onClick:()=>oe(Z.id),children:(0,he.jsx)(pi,{name:"bookmark",filled:se})}),(0,he.jsx)("button",{className:"ex-vote","aria-label":Z.name+(Z.mine?" benim adam":Z.liked?" be\u011Feniyi geri al":" be\u011Fen")+" \xB7 "+de,title:"T\xFCm zamanlarda "+(Z.total||0)+" be\u011Feni","aria-pressed":!!Z.liked,disabled:!!M||N||!!Z.mine,onClick:()=>fe("vote",{id:Z.id,value:!Z.liked}),children:(0,he.jsxs)("span",{children:[(0,he.jsx)(pi,{name:"heart",filled:!!Z.liked}),M===Z.id?"\u2026":de.toLocaleString("tr-TR")]})})]},Z.id)})}),!Y.length&&r&&(0,he.jsx)("p",{className:"ex-empty",children:l===2?"Adalar\u0131n sa\u011F \xFCst\xFCndeki yer imiyle favorilerini buraya ekleyebilirsin.":"Bu hafta hen\xFCz payla\u015F\u0131lan ada yok."}),Y.length>u&&(0,he.jsx)("button",{className:"ex-show",onClick:()=>f(Z=>Z+12),children:"Daha fazla g\xF6ster"}),(0,he.jsx)("p",{className:"ex-foot",children:"Yeni oylama her pazartesi ba\u015Flar. \xD6rnek adalar s\u0131ralamaya girmez."}),(0,he.jsxs)("button",{className:"ex-show",onClick:()=>_("archive"),children:[(0,he.jsx)(pi,{name:"trophy"})," \u015E\xF6hretler Salonu"]})]}),w&&(0,he.jsx)("aside",{className:"ex-message",role:"status",children:w}),m==="publish"&&(0,he.jsx)(Oc,{title:I?"Yay\u0131n\u0131m":"Adan\u0131 yay\u0131mla",close:V,children:s?(0,he.jsx)("p",{children:"Deneme adalar\u0131 yay\u0131mlanamaz. Kendi adan\u0131 oyundaki Benim D\xFCnyam ekran\u0131ndan payla\u015Fabilirsin."}):n.unlocked?(0,he.jsxs)(he.Fragment,{children:[(0,he.jsxs)("p",{children:[(0,he.jsx)("strong",{children:t.name})," ad\u0131n\u0131 ve yerle\u015Ftirdi\u011Fin dekorlar\u0131 herkes g\xF6rebilir. Ada ad\u0131nda ki\u015Fisel bilgi kullanma. Taray\u0131c\u0131 verilerini silersen yay\u0131n\u0131 y\xF6netme eri\u015Fimini kaybedersin."]}),(0,he.jsx)("p",{children:"Yeni oylama her pazartesi ba\u015Flar. D\xFCzenlemelerini g\xF6stermek i\xE7in adan\u0131 tekrar yay\u0131mla."}),le&&(0,he.jsx)("p",{role:"alert",children:le}),(0,he.jsxs)("button",{className:"ex-action",disabled:!!M||N,onClick:()=>fe("publish",{world:t}),children:[(0,he.jsx)(pi,{name:"share"}),M==="publish"?"Yay\u0131mlan\u0131yor\u2026":I?"Yay\u0131n\u0131 g\xFCncelle":"Herkese a\xE7\u0131k yay\u0131mla"]}),I&&(0,he.jsx)("button",{disabled:!!M||N,className:"ex-delete",onClick:()=>_("remove"),children:"Yay\u0131ndan kald\u0131r"})]}):(0,he.jsx)("p",{children:"Adan\u0131 yay\u0131mlamak i\xE7in ilk 10 b\xF6l\xFCm\xFC tamamla."})}),m==="remove"&&(0,he.jsxs)(Oc,{title:"Yay\u0131ndan kald\u0131r",close:V,children:[(0,he.jsx)("p",{children:"Adan ke\u015Fiften kalkacak. Cihaz\u0131ndaki d\xFCzenin korunacak."}),le&&(0,he.jsx)("p",{role:"alert",children:le}),(0,he.jsx)("button",{className:"ex-action ex-remove",disabled:!!M||N,onClick:()=>fe("remove"),children:"Yay\u0131ndan kald\u0131r"}),(0,he.jsx)("button",{className:"ex-delete",onClick:V,children:"Vazge\xE7"})]}),m==="archive"&&(0,he.jsxs)(Oc,{title:"\u015E\xF6hretler Salonu",close:V,children:[(0,he.jsx)("p",{children:"Her hafta en \xE7ok be\u011Fenilen \xFC\xE7 oyuncu adas\u0131 burada yer al\u0131r."}),!r?.archive?.length&&(0,he.jsx)("p",{className:"ex-empty",children:"\u0130lk sonu\xE7lar hen\xFCz a\xE7\u0131klanmad\u0131."}),r?.archive?.map(Z=>(0,he.jsxs)("section",{className:"ex-history",children:[(0,he.jsxs)("h3",{children:[Z.year," \xB7 ",Z.week,". Hafta"]}),(0,he.jsx)(_d,{open:ie,entries:Z.winners})]},Z.year+"-"+Z.week))]})]})}var K=gi(hs(),1),Vc={"9:16":[900,1600],"1:1":[1200,1200],"16:9":[1600,900]};function Ox(i){let[e,t]=(0,Ke.useState)(null),[n,s]=(0,Ke.useState)(null);return n?(0,K.jsx)(bd,{...i,visitor:n,exit:()=>s(null)},"visit"):e?(0,K.jsx)(zc,{exit:()=>t(null),visit:s,owned:e.world,rights:e.rights,trial:!!i.trial}):(0,K.jsx)(bd,{...i,discover:(r,a)=>t({world:r,rights:a})})}var Bx=[ur[0],"Adalar",...ur.slice(1,-1)],nl=i=>i?"Ada "+i:"Ana ada";function bd({visitor:i,onTunes:e,onTheme:t,discover:n,trial:s,save:r,feedback:a,exit:o,play:c,example:l,loading:d,notice:u}){let[f]=(0,Ke.useState)(()=>s||l?ds():hl(r,Fc())),m=s&&Qo.find(q=>q.id===s),[_,M]=(0,Ke.useState)(!1),p=s?cr+"-try-"+s:l?cr+"-preview-"+Number(_):cr,[h,S]=(0,Ke.useState)(()=>i?.world||ml(p,f,m?()=>m.world:void 0)),[w,x]=(0,Ke.useState)("watch"),[y,b]=(0,Ke.useState)(""),[E,C]=(0,Ke.useState)(ur[0]),[v,g]=(0,Ke.useState)(null),[T,I]=(0,Ke.useState)(null),[D,N]=(0,Ke.useState)(""),[k,Y]=(0,Ke.useState)(!1),[ie,W]=(0,Ke.useState)(!1),[oe,fe]=(0,Ke.useState)(!0),[V,le]=(0,Ke.useState)(!1),[Z,se]=(0,Ke.useState)(!1),[de,X]=(0,Ke.useState)(0),[F,H]=(0,Ke.useState)("9:16"),[J,$]=(0,Ke.useState)(null),[ue,we]=(0,Ke.useState)(!1),[L,Oe]=(0,Ke.useState)(null),[Be,De]=(0,Ke.useState)(new Date().getHours()),Te=(0,Ke.useRef)(),je=(0,Ke.useRef)(),Ce=(0,Ke.useRef)(),He=(0,Ke.useRef)(),ot=(0,Ke.useRef)(),it=(0,Ke.useRef)(),P=(0,Ke.useRef)(0),A=(0,Ke.useRef)([]),G=(0,Ke.useRef)(),ee=w==="photo",re=w==="edit",te=f.unlocked&&!i,Le=Math.max(0,h.focus),_e=h.sizes[Le],Re=h.themes[Le];(0,Ke.useEffect)(()=>{t?.(Re)},[t,Re]);let Ne=E==="Adalar",ge=ta(L||h.time,Be),Ee=ge==="night",Ve=h.items.find(q=>q.id===v),ke=Object.values(Wt).filter(q=>q.category===E).sort((q,be)=>Number(f.available.has(be.kind))-Number(f.available.has(q.kind)));function ye(q,be=!1){be&&(A.current=[...A.current.slice(-19),{sides:h.sides,items:h.items,next:h.next,focus:h.focus,sizes:h.sizes,themes:h.themes,theme:h.theme,view:h.view}]),te&&Y(!nh(p,q)),S(q)}function Ze(q){fe(!1),ye({...h,view:q})}function U(){g(null),I(null),N("")}function pe(q="watch"){U(),b(""),x(q),W(!1),fe(!1),Oe(null)}function Me(){J?$(null):y?b(""):ie?W(!1):T||Ve?U():ee||re?pe():h.focus>=0?Pe(-1):o()}function Pe(q){U(),fe(!1),ye({...h,focus:q,view:zi})}function me(q,be){if(ee||re&&!Ne)return!1;let At=ot.current;if(h.focus<0&&h.sides>0){let tt=At.siteAt(q,be);if(tt>=0)return Pe(tt),!0}if(i){let tt=At.hitInfo(q,be),Ut=Wt[tt];if(Ut)return N(Ut.name+" \xB7 "+(f.available.has(tt)?"Envanterinde":ul(Ut,f))),!0}return!1}function ae(){let q=$c(h,Le,f);q&&(U(),ye({...q,focus:Le,view:zi},!0),a.touch(),a.preview())}function Fe(){let q=Kc(h,f);q&&(U(),ye({...q,focus:-1,view:zi},!0),N(nl(q.sides)+" k\xF6pr\xFCyle ba\u011Fland\u0131."),a.touch(),a.preview())}function Je(){let q=!_,be=cr+"-preview-"+Number(q),At=ml(be,f,q?()=>l(f):void 0);pe(),M(q),Y(!1),A.current=[],S(At)}function ft(q){let be=ia(h,q,f);if(!be){N("Buraya s\u0131\u011Fm\u0131yor. \xC7imenlerde bo\u015F bir yer se\xE7.");return}ye(be,!0),U(),g(q.id||h.next),ot.current.pop(q.id||h.next),a.touch(),a.preview()}function lt(q){I(q),g(null),fe(!1),N("")}function ne(){let q=A.current.pop();q&&(U(),ye({...h,...q}))}function ce({action:q}){q==="move"&&lt(Ve),q==="copy"&&lt({...Ve,id:0}),q==="reset"&&ft({...Ve,turn:(Ve.turn+1)%8}),q==="trash"&&(ye({...h,items:h.items.filter(be=>be.id!==Ve.id)},!0),U())}it.current={state:h,editing:re&&!Ne,tap:me,blocked:!!y||!!J||ue||Z,tool:T,rights:f,suppress:P,drop:ft,select:g,hidden:ie,show:()=>W(!1),camera:Ze,reset:()=>Ze(zi),back:Me},(0,Ke.useLayoutEffect)(()=>{if(Z)return;let q;try{if(!V&&!Ce.current.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"})){le(!0);return}let be=ot.current=V?rh(Ce.current,je.current,He.current):jo(Ce.current,je.current,He.current,()=>le(!0));q=ld(Te.current,be,it)}catch(be){V?(console.error(be),se(!0)):le(!0)}return()=>{q?.(),ot.current?.dispose(),ot.current=null}},[de,Z,V]),(0,Ke.useLayoutEffect)(()=>{if(ot.current)try{ot.current.update(h,ge,w,v)}catch(q){V?(console.error(q),se(!0)):le(!0)}},[h,ge,w,v,de,F,V]),(0,Ke.useLayoutEffect)(()=>{re&&G.current&&ot.current&&(G.current.scrollLeft=0,ot.current.thumbnails(G.current.querySelectorAll("[data-kind]")))},[E,re,de,V]),(0,Ke.useLayoutEffect)(()=>{re&&Ne&&Te.current?.querySelector('.g-locations [aria-pressed="true"]')?.scrollIntoView({block:"nearest",inline:"nearest"})},[re,Ne,h.focus,h.sides]),(0,Ke.useEffect)(()=>{ot.current?.pause(!!y||!!J||ue)},[y,J,ue,de,V]),(0,Ke.useEffect)(()=>{if(!D)return;let q=setTimeout(()=>N(""),2550);return()=>clearTimeout(q)},[D]),(0,Ke.useEffect)(()=>{let q=tt=>{tt.key==="Escape"&&it.current.back()},be=()=>{document.hidden||De(new Date().getHours())},At=setInterval(be,6e4);return document.addEventListener("visibilitychange",be),window.addEventListener("keydown",q),()=>{clearInterval(At),window.removeEventListener("keydown",q),document.removeEventListener("visibilitychange",be)}},[]),(0,Ke.useEffect)(()=>()=>{J&&URL.revokeObjectURL(J.href)},[J]),(0,Ke.useEffect)(()=>{let q=document.querySelector('meta[name="theme-color"]'),be=q?.content;return q&&(q.content=Ee?"#102559":"#9bdafb"),()=>{q&&(q.content=be)}},[Ee]);async function Se(){if(!ue){we(!0);try{let[q,be]=Vc[F],At=await ot.current.capture(q,be),tt=new File([At],"Adacik-"+F.replace(":","x")+".png",{type:"image/png"}),Ut=!1;try{Ut=!!navigator.share&&!!navigator.canShare?.({files:[tt]})}catch{}$({href:URL.createObjectURL(At),file:tt,share:Ut})}catch{N("Foto\u011Fraf haz\u0131rlanamad\u0131. Tekrar dene.")}finally{we(!1)}}}if(Z)return(0,K.jsxs)("main",{className:"garden g-error",children:[(0,K.jsx)("h1",{children:"Benim D\xFCnyam"}),(0,K.jsx)("p",{children:"Ada g\xF6r\xFCn\xFCm\xFC y\xFCklenemedi. Tekrar deneyebilirsin."}),(0,K.jsx)("button",{className:"gp",onClick:()=>{se(!1),le(!1),X(q=>q+1)},children:"Tekrar dene"}),(0,K.jsx)("button",{onClick:o,children:"Geri d\xF6n"})]});let[xe,Ge]=Vc[F],st=Math.abs(h.view.angle)>.02||Math.abs(h.view.zoom-1)>.01,et=Ee?"moon":"sun",Mt=D||u||(k?"Cihaz kayd\u0131 kapal\u0131. Bu d\xFCzen oturum boyunca saklan\u0131r.":"");return(0,K.jsxs)("main",{ref:Te,className:["garden","g-"+w,Ee?"g-dark":"",ie?"g-hidden":""].join(" "),style:{"--frame":xe/Ge},onContextMenu:q=>q.preventDefault(),children:[(0,K.jsx)("section",{className:"g-window",children:(0,K.jsxs)("div",{className:"g-view",children:[(0,K.jsx)("canvas",{ref:je,"aria-hidden":"true",className:"g-sky"}),(0,K.jsx)("canvas",{ref:Ce,"data-renderer":V?"2d":"3d","data-orbit":"",className:"g-gl","aria-label":"Adan\u0131 s\xFCr\xFCkleyerek \xE7evir, iki parmakla yak\u0131nla\u015F. \xC7ift dokunarak ba\u015Flang\u0131\xE7 a\xE7\u0131s\u0131na d\xF6n."},de+(V?"-2d":"-3d")),(0,K.jsx)("span",{ref:He,className:"g-mark",hidden:!0}),ee&&(h.stamp||h.brand)&&(0,K.jsxs)("div",{className:"g-sign",children:[h.stamp&&h.name,h.brand&&(0,K.jsx)("small",{children:"ADACIK"})]})]})}),!ie&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("header",{className:"g-head",children:[(0,K.jsx)(qn,{icon:ee?"close":l&&!re?"island":"back",label:ee?"Foto\u011Fraf modundan \xE7\u0131k":l&&!re?"\xD6rnekler":"Geri",click:l&&!ee&&!re?()=>b("examples"):Me}),(0,K.jsx)("h1",{children:ee?"Foto\u011Fraf modu":i?"Ada ziyareti":"Benim D\xFCnyam"}),ee?(0,K.jsx)(qn,{icon:"eye",label:"Ara\xE7lar\u0131 gizle",click:()=>W(!0)}):(0,K.jsx)(qn,{icon:"camera",label:"Foto\u011Fraf modu",click:()=>pe("photo")})]}),!ee&&(0,K.jsxs)("div",{className:"g-namebar",children:[e&&!re&&(0,K.jsx)("button",{className:"gr g-audio","aria-label":"D\xFCnya m\xFCzikleri",onClick:e,children:(0,K.jsx)(yt,{name:"music"})}),h.focus>=0&&h.sides>0?(0,K.jsxs)("button",{className:"g-chip g-name g-all",onClick:()=>Pe(-1),children:[(0,K.jsx)(yt,{name:"island"}),nl(Le)," \xB7 T\xFCm\xFC"]}):(0,K.jsxs)("button",{className:"g-chip g-name",disabled:!te,onClick:()=>b("name"),children:[(0,K.jsx)("span",{children:h.name}),te&&(0,K.jsx)(yt,{name:"edit"})]}),st&&(0,K.jsx)(qn,{icon:"center",label:"A\xE7\u0131y\u0131 s\u0131f\u0131rla",click:()=>Ze(zi)})]}),!re&&!ee&&(0,K.jsxs)("footer",{className:"g-main",children:[oe&&te&&!h.sides&&(0,K.jsx)(hd,{}),i?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("p",{className:"g-guide",children:h.sides&&h.focus<0?"Yak\u0131ndan g\xF6rmek i\xE7in bir adaya dokun.":"Bir dekora dokun, nas\u0131l kazan\u0131ld\u0131\u011F\u0131n\u0131 g\xF6r."}),i.example&&(0,K.jsx)("a",{className:"gp",href:"?deneme="+i.id,children:"D\xFCzenlemeyi dene"}),(0,K.jsxs)("button",{className:"g-discover g-chip",onClick:o,children:[(0,K.jsx)(yt,{name:"compass"})," Ke\u015Ffet\u2019e d\xF6n"]})]}):te?(0,K.jsxs)("div",{className:"g-nav",children:[(0,K.jsx)(qn,{label:"D\xFCnya temas\u0131",icon:"seed",click:()=>b("theme")}),(0,K.jsxs)("button",{className:"gp",onClick:()=>pe("edit"),children:[(0,K.jsx)(yt,{name:"hammer"})," D\xFCzenle"]}),(0,K.jsx)(qn,{label:"G\xFCn\xFCn saati",icon:et,click:()=>b("time")})]}):(0,K.jsxs)("div",{className:"g-gate",children:[(0,K.jsxs)("p",{children:[(0,K.jsx)(yt,{name:"lock"})," \u0130lk 10 b\xF6l\xFCm\xFC bitir, adan\u0131 d\xFCzenle."]}),(0,K.jsxs)("button",{className:"gp",disabled:d,onClick:c,children:[d?"A\xE7\u0131l\u0131yor\u2026":"Oyna \xB7 "+f.done+" / 10"," ",(0,K.jsx)(yt,{name:"next"})]})]}),!l&&!i&&(0,K.jsxs)("button",{className:"g-discover g-chip",onClick:()=>n(h,f),children:[(0,K.jsx)(yt,{name:"compass"})," Ke\u015Ffet"]}),s&&!i&&(0,K.jsxs)("button",{className:"g-trial",onClick:()=>b("trial"),children:["Deneme alan\u0131 \xB7 \xD6rnekleri de\u011Fi\u015Ftir ",(0,K.jsx)(yt,{name:"next"})]}),l&&(0,K.jsxs)("button",{className:"g-switch",onClick:Je,children:[_?"Ba\u015Flang\u0131\xE7 adas\u0131na d\xF6n":"\xD6rnek k\xF6y\xFC a\xE7",(0,K.jsx)(yt,{name:"next"})]})]}),re&&(0,K.jsxs)("section",{className:"g-sheet","aria-label":"Dekorasyon paneli",children:[(0,K.jsxs)("header",{children:[(0,K.jsx)("h2",{children:"Dekorasyonlar"}),(0,K.jsx)("button",{"aria-label":"D\xFCzenlemeyi geri al",className:"g-revert",disabled:!A.current.length,onClick:ne,children:(0,K.jsx)(yt,{name:"undo"})}),(0,K.jsx)("button",{className:"gp",onClick:()=>pe(),children:"Bitti"})]}),(0,K.jsx)("div",{className:"g-cats",children:Bx.map(q=>(0,K.jsxs)("button",{"aria-pressed":E===q,onClick:be=>{U(),C(q),be.currentTarget.scrollIntoView({block:"nearest",inline:"nearest"})},children:[q===ur[0]&&(0,K.jsx)(yt,{name:"seed"}),q]},q))}),E==="Adalar"?(0,K.jsxs)("div",{className:"g-land",children:[(0,K.jsxs)("div",{className:"g-locations",children:[h.sides>0&&(0,K.jsx)("button",{"aria-pressed":h.focus<0,onClick:()=>Pe(-1),children:"T\xFCm\xFC"}),Array.from({length:h.sides+1},(q,be)=>(0,K.jsxs)("button",{"aria-pressed":h.focus===be||!h.sides,onClick:()=>Pe(be),children:[(0,K.jsx)("i",{style:{background:Qn[h.themes[be]].sky}}),nl(be)]},be))]}),(0,K.jsxs)("div",{className:"g-growth",children:[(0,K.jsxs)("div",{children:[(0,K.jsxs)("b",{children:[nl(Le)," \xB7 ",hr[_e].toLocaleString("tr-TR"),"\xD7"]}),(0,K.jsx)("small",{children:_e===hr.length-1?"En geni\u015F alan":_e<f.maxSize?"Yeni alan \xB7 "+hr[_e+1].toLocaleString("tr-TR")+"\xD7":f.total.toLocaleString("tr-TR")+" / "+cl[_e+1].toLocaleString("tr-TR")+" y\u0131ld\u0131z"})]}),(0,K.jsx)("button",{className:"g-theme-btn",onClick:()=>b("theme"),children:"Tema"}),(0,K.jsx)("button",{className:"gp",disabled:_e>=f.maxSize,onClick:ae,children:"B\xFCy\xFCt"})]})]}):(0,K.jsx)("div",{ref:G,className:"g-items "+(ke.length>4?"g-more":""),children:ke.map(q=>{let be=f.available.has(q.kind);return(0,K.jsxs)("button",{"data-decor":q.kind,className:"g-tile "+(be?"":"g-locked"),"aria-pressed":T?.kind===q.kind||Ve?.kind===q.kind,onClick:At=>{if(!(At.detail&&performance.now()<P.current)){if(!be){N(ul(q,f));return}lt({id:0,kind:q.kind,turn:0})}},children:[(0,K.jsx)("canvas",{"data-kind":q.kind,"aria-hidden":"true"}),q.name,!be&&(0,K.jsx)("span",{children:(0,K.jsx)(yt,{name:"lock"})})]},q.kind)})}),(0,K.jsx)("div",{className:"g-actions",children:Ve?[["move","Ta\u015F\u0131"],["reset","D\xF6nd\xFCr"],["copy","\xC7o\u011Falt"],["trash","Kald\u0131r"]].map(([q,be])=>(0,K.jsxs)("button",{onClick:()=>ce({action:q}),children:[(0,K.jsx)(yt,{name:q}),be]},q)):T?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("span",{children:[Wt[T.kind].name," i\xE7in bir yer se\xE7"]}),(0,K.jsx)("button",{onClick:U,children:"Vazge\xE7"})]}):E!=="Adalar"?(0,K.jsx)("span",{children:"Dekoru adaya s\xFCr\xFCkle veya se\xE7ip bir yere dokun."}):f.maxSides===0?(0,K.jsxs)("span",{children:["Yan adalar \xB7 Bahar\u2019da ",f.stars," / 1.000 y\u0131ld\u0131z"]}):h.sides<f.maxSides?(0,K.jsxs)("button",{className:"g-add",onClick:Fe,children:["+ Yan ada ekle \xB7 ",h.sides," / 8"]}):(0,K.jsx)("span",{children:"8 yan ada ba\u011Fl\u0131 \xB7 D\xFCzenlemek i\xE7in birini se\xE7."})})]}),ee&&(0,K.jsxs)("footer",{className:"g-camera",children:[(0,K.jsx)("div",{children:Object.keys(Vc).map(q=>(0,K.jsx)("button",{"aria-pressed":q===F,onClick:()=>H(q),children:q},q))}),(0,K.jsxs)("section",{children:[(0,K.jsx)(qn,{label:"Foto\u011Fraf \u0131\u015F\u0131\u011F\u0131",icon:et,click:()=>b("time")}),(0,K.jsx)("button",{className:"g-shutter",onClick:Se,"aria-label":"Foto\u011Fraf \xE7ek",disabled:ue}),(0,K.jsx)(qn,{label:"Foto\u011Fraf imzas\u0131",click:()=>b("sign"),children:"Aa"})]})]})]}),y&&(0,K.jsx)("div",{className:"g-dim",onClick:q=>{q.target===q.currentTarget&&b("")},children:(0,K.jsxs)("section",{role:"dialog","aria-modal":"true",className:"g-panel",children:[(0,K.jsxs)("header",{children:[(0,K.jsx)("h2",{children:{name:"Adan\u0131n ad\u0131",theme:"D\xFCnya temas\u0131",time:"G\xFCn\xFCn saati",sign:"Foto\u011Fraf imzas\u0131",examples:"\xD6rnek adalar",trial:"Deneme alan\u0131",resetTrial:"\xD6rnek s\u0131f\u0131rlans\u0131n m\u0131?"}[y]}),(0,K.jsx)(qn,{icon:"close",label:"Kapat",click:()=>b("")})]}),y==="name"&&(0,K.jsxs)("form",{onSubmit:q=>{q.preventDefault();let be=fl(q.target.elements.title.value);if(!be){N("Adana bir isim ver.");return}ye({...h,name:be}),b("")},children:[(0,K.jsx)("input",{autoFocus:!0,onFocus:q=>q.target.select(),"aria-label":"Adan\u0131n ad\u0131",name:"title",required:!0,maxLength:22,defaultValue:h.name}),(0,K.jsx)("button",{className:"gp",children:"Kaydet"})]}),y==="theme"&&(0,K.jsx)("div",{className:"g-themes",children:Qn.map((q,be)=>(0,K.jsxs)("button",{"aria-pressed":be===h.themes[Le],onClick:()=>{if(!f.themes[be]){N(Qn[be-1].name+" \xB7 500 y\u0131ld\u0131z gerekli.");return}ye(jc(h,Le,be,f),re),b("")},children:[(0,K.jsx)("i",{style:{background:q.sky}}),q.name,!f.themes[be]&&(0,K.jsx)(yt,{name:"lock"})]},be))}),y==="time"&&ll.map(([q,be])=>(0,K.jsxs)("button",{className:"g-option","aria-pressed":(L||h.time)===q,onClick:()=>{ee?Oe(q):ye({...h,time:q}),b("")},children:[be,(L||h.time)===q&&(0,K.jsx)(yt,{name:"check"})]},q)),y==="sign"&&[["stamp","Ada ad\u0131"],["brand","Adac\u0131k logosu"]].map(([q,be])=>(0,K.jsxs)("button",{className:"g-option","aria-pressed":h[q],onClick:()=>ye({...h,[q]:!h[q]}),children:[be,h[q]&&(0,K.jsx)(yt,{name:"check"})]},q)),y==="trial"&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("p",{children:"Her \xF6rne\u011Fi ayr\u0131 d\xFCzenleyebilirsin. Bu de\u011Fi\u015Fiklikler kendi adan\u0131 etkilemez."}),[["start","Ba\u015Flang\u0131\xE7 adas\u0131"],["village","\xC7i\xE7ekli \xB7 Geli\u015Fmi\u015F k\xF6y"],["legend","Bulutk\xF6y \xB7 8 yan ada"],["ayaz","Ayaz \xB7 Gece"]].map(([q,be])=>(0,K.jsxs)("a",{className:"g-option",href:"?deneme="+q,children:[be,(0,K.jsx)(yt,{name:s===q?"check":"next"})]},q)),(0,K.jsx)("button",{className:"g-option",onClick:()=>b("resetTrial"),children:"Bu \xF6rne\u011Fi s\u0131f\u0131rla"}),(0,K.jsxs)("a",{className:"g-option",href:"./",children:["Oyuna d\xF6n",(0,K.jsx)(yt,{name:"next"})]})]}),y==="resetTrial"&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("p",{children:"Bu \xF6rnekte yapt\u0131\u011F\u0131n de\u011Fi\u015Fiklikler silinecek."}),(0,K.jsx)("button",{className:"g-option",onClick:()=>{ye(m?.world||ki()),A.current=[],b("")},children:"S\u0131f\u0131rla"})]}),y==="examples"&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("p",{children:"Bu denemede t\xFCm dekorlar a\xE7\u0131k. \u0130ki adadaki de\u011Fi\u015Fiklikler ayr\u0131 saklan\u0131r."}),(0,K.jsxs)("button",{className:"g-option",onClick:Je,children:[_?"Ba\u015Flang\u0131\xE7 adas\u0131na d\xF6n":"\xD6rnek k\xF6y\xFC a\xE7",(0,K.jsx)(yt,{name:"next"})]})]})]})}),J&&(0,K.jsxs)("div",{className:"g-dim g-shot",children:[(0,K.jsx)("img",{src:J.href,alt:"Adan\u0131n kaydedilecek foto\u011Fraf\u0131"}),(0,K.jsxs)("div",{children:[(0,K.jsx)(qn,{icon:"close",label:"Foto\u011Fraf\u0131 kapat",click:()=>$(null)}),(0,K.jsxs)("a",{href:J.href,className:"gp",download:J.file.name,children:[(0,K.jsx)(yt,{name:"downfile"})," Kaydet"]}),J.share&&(0,K.jsxs)("button",{className:"gp",onClick:async()=>{try{await navigator.share({files:[J.file]})}catch(q){q.name!=="AbortError"&&N("Payla\u015F\u0131m a\xE7\u0131lamad\u0131. Foto\u011Fraf\u0131 kaydedebilirsin.")}},children:[(0,K.jsx)(yt,{name:"share"})," Payla\u015F"]})]})]}),Mt&&(0,K.jsx)("p",{role:"status",className:"g-notice",children:Mt})]})}export{Ox as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
