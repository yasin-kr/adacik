import{A as ms,B as hl,C as ia,D as eh,E as sa,F as ra,G as th,H as nh,I as ul,J as ih,K as oh,a as ll,b as gi,c as qc,h as Qr,i as cl,j as ea,l as ft,n as Yc,o as or,p as Zc,q as ta,r as Jc,s as fs,t as $c,u as Kc,v as jc,w as Qc,x as ps,y as lr,z as na}from"./chunk-GYX7VYE2.js";import{a as sh,b as rh,e as ah}from"./chunk-FOPS327C.js";import{c as xi}from"./chunk-BEXINLOZ.js";import{b as Ln}from"./chunk-SQE76S5B.js";var qe=Ln(ll(),1);var lh={day:["#80cdf6","#a1e6ff","#8eddf2","#b6eff9"],dawn:["#a6b7ed","#ffdfce","#ffc6a4","#ffe6c6"],sunset:["#776fc5","#f098a8","#ffbd7e","#fedca1"],night:["#001033","#0c2f7a","#2546a5","#4c56ae"]},ch=["","#fac381","#c3d9fb","#ffadd8","#ffd88d","#36e7d6","#9877ea","#ff7654","#4e65c7","#ffedab"];function hh(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var cr=(i,e,t)=>i+t*(e-i),hr=i=>i<=0?0:i>=1?1:i*i*(3-i*2),dl=new Map;function Fd(i){let e=i==="dawn"?"sunset":i;if(dl.has(e))return dl.get(e);let t=hh(138),n=Float32Array.from({length:4096},()=>t()-.5);function s(h,p){let m=Math.floor(h),_=Math.floor(p),M=m+64*_&4095,d=hr(h-m),f=hr(p-_);return cr(cr(n[M],n[M+1&4095],d),cr(n[M+64&4095],n[M+65&4095],d),f)}let r=document.createElement("canvas");r.width=256,r.height=144;let a=r.getContext("2d"),o=a.createImageData(r.width,r.height),c=[[129,91,91,21],[154,86,43,29],[92,77,42,37],[115,69,39,41],[137,66,29,28],[56,86,27,25],[76,87,33,26],[179,82,27,23],[202,90,27,14],[114,94,29,19],[148,87,19,18]],[l,u]=i==="night"?[[35,62,136],[173,173,254]]:i==="day"?[[155,182,222],[255,254,249]]:[[137,122,182],[255,234,204]];for(let h=0;h<r.height;h++)for(let p=0;p<r.width;p++){let m=12*s(p/21,h/20)+6*s(p/9,h/10)+2*s(p/4,h/4),_=p+m,M=h+7*s(h/10,p/7)+.55*m,d=0,f=.55;for(let x=0;x<c.length;x++){let v=c[x],E=(_-v[0])/v[2],A=(M-v[1])/v[3],R=E*E+A*A;if(R>2.4)continue;let y=hr(1.21-.81*R);d+=(1-d)*(.12*hr(1-R*.42)+y*.9);let g=.56-.54*A-.22*E+m*.028;f=cr(f,g,y*.88)}let T=hr(f+(78-h)/94),w=(h*r.width+p)*4;for(let x=0;x<3;x++)o.data[w+x]=cr(l[x],u[x],T);o.data[w+3]=255*d*(.56+.44*T)}return a.putImageData(o,0,0),dl.set(e,r),r}function aa(i,e,t,n,s,r){let a=i.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,s),a.addColorStop(.4,s+"70"),a.addColorStop(1,s+"00"),i.globalAlpha=r,i.fillStyle=a,i.fillRect(e-n,t-n,n*2,n*2),i.globalAlpha=1}function kd(i,e,t,n){let s=hh(1479),r=e*.52,a=t*.128,o=n*.055,c=Math.min(750,Math.round(280*e*t/(n*n)));i.fillStyle="#fff";for(let u=0;u<c;u++){let h=e*s(),p=t*s();if((r-h)**2+(a-p)**2<o*o*1.16)continue;let m=n*(78e-5+.0012*s()**3);if(i.globalAlpha=(.42+.58*s())*(1-p/t*.72),i.beginPath(),i.arc(h,p,m,0,2*Math.PI),i.fill(),m>n*.00181){i.save(),i.translate(h,p),i.scale(m,m),aa(i,0,0,11,"#afc9ff",.32*(1-p/t)),i.fillStyle="#fff",i.globalAlpha=1-p/t,i.beginPath();for(let _=0;_<4;_++)i.lineTo(0,-5),i.lineTo(.6,-.6),i.rotate(Math.PI/2);i.fill(),i.restore()}}aa(i,r,a,o*4.8,"#abc3ff",.3),i.save(),i.translate(r,a),i.rotate(.73),i.scale(o,o);let l=Math.acos(.17);i.beginPath(),i.arc(0,0,1,l-Math.PI,Math.PI-l),i.arc(-.34,0,1,l,-l,!0),i.fillStyle="#fffef4",i.shadowColor="#e8efff",i.shadowBlur=o*.37,i.fill(),i.restore()}function Od(i,e,t,n,s){let r=-.08*n,a=t*.048;aa(i,r,a,n*.8,"#fff2d5",.91),aa(i,r,a,n*.35,"#fffbea",.95),i.save(),i.translate(r,a),i.globalCompositeOperation="screen";for(let[o,c]of[[.38,.045],[.56,.085],[.7,.027],[.94,.12],[1.18,.03]]){i.save(),i.rotate(o);let l=i.createLinearGradient(0,0,.66*n,0);l.addColorStop(0,"#fff4ce"),l.addColorStop(1,"#fff4ce00"),i.fillStyle=l,i.globalAlpha=.065;for(let u=1;u<=6;u++)i.beginPath(),i.moveTo(0,0),i.lineTo(.79*n,-c*n*u*.17),i.lineTo(.79*n,c*n*u*.17),i.fill();i.restore()}if(i.restore(),s!=="sunset")for(let[o,c,l,u]of[[.738,.225,.045,-.2],[.797,.244,.038,.06]])i.save(),i.translate(e*o,t*c),i.rotate(u),i.scale(l*n,l*n),i.fillStyle="#fffef4",i.beginPath(),i.moveTo(-.54,.05),i.quadraticCurveTo(-.27,-.12,0,.05),i.quadraticCurveTo(.23,-.14,.54,.03),i.quadraticCurveTo(.2,-.01,.05,.16),i.lineTo(-.07,.16),i.quadraticCurveTo(-.22,0,-.54,.05),i.fill(),i.restore()}function oa(i,e,t=0){let n=i.getContext("2d"),{width:s,height:r}=i;if(!s||!r)return;n.save();let a=Math.min(s,r),o=n.createLinearGradient(0,0,0,r);(lh[e]||lh.day).forEach((p,m)=>o.addColorStop([0,.47,.78,1][m],p)),n.fillStyle=o,n.fillRect(0,0,s,r);let l=e==="night";ch[t]&&(n.globalAlpha=l?.13:.32,n.fillStyle=ch[t],n.fillRect(0,0,s,r),n.globalAlpha=1),l?kd(n,s,r,a):Od(n,s,r,a,e);let u=Fd(e);function h(p,m,_,M,d=1,f=1){n.save(),n.globalAlpha=M;let T=a*_;n.translate(p*s,m*r),n.scale(d,f),n.drawImage(u,-T*.5,-T*.282,T,T*.563),n.restore()}l||(h(.025,.206,.61,.28,-1,.62),h(0,.18,.52,.97),h(1,.18,.42,.54,-1)),h(.943,.316,.45,.45,-1,.62),h(1.015,.31,.52,.66,-1),h(-.06,.52,.43,.48),h(.922,.766,.67,.4,1,.6),h(1.02,.73,.68,.95,-1),h(.103,.853,.59,.31,-1,.6),h(-.03,.815,.73,.92),h(1,.865,.49,.44),h(.01,1.014,.82,.84,-1),h(1,1.015,.76,.87),n.restore()}var Bd="./garden-land.webp",zd="./garden-props.webp",dh=Math.PI*2,Vd=new Set(["lantern","cottage","lodge","mill","clock","castle","palace","gate","goldtree"]);function uh(i,e){let t=new Image;return t.onload=e,t.src=i,t}function zi(i,e,t,n,s,r){i.fillStyle=r,i.beginPath(),i.ellipse(e,t,n,s,0,0,dh),i.fill()}function Hd(i,e,t,n,s){let r=t.x-e.x,a=t.y-e.y,o=Math.hypot(r,a),c=o/Math.hypot(t.site.x-e.site.x,t.site.z-e.site.z),l=e.site.scale*4.65*c,u=o-t.site.scale*4.65*c,h=n*1.33,p=Math.max(4,Math.round((u-l)/c*3));i.save(),i.translate(e.x,e.y),i.rotate(Math.atan2(a,r)),i.fillStyle="#98512b",i.fillRect(l,-h*.53,u-l,h*1.12);let m=(u-l)/p;for(let _=0;_<p;_++)i.fillStyle=_%2?"#efae66":"#f7b875",i.fillRect(l+m*_,-h*.4,m*.92,h*.8);for(let _ of[-1,1]){i.fillStyle="#ffd79a",i.fillRect(l,_*h*.43-h*.04,u-l,h*.08);for(let M of[l,u])zi(i,M,_*h*.47,h*.135,h*.135,s?"#ffcb63":"#fff0c7")}i.restore()}function fh(i,e,t){let n=i.getContext("2d",{alpha:!0}),s,r,a,o,c,l,u=0,h=0,p=1,m=0,_=[],M=-1,d=null,f=!0,T=[],w=!1,x="",v=1,E=0,A=0,R=1,y=0,g=.558,b=!1,I=uh(Bd,B),D=uh(zd,B),F;function B(){!m&&!w&&!b&&!document.hidden&&(m=requestAnimationFrame(()=>{m=0,ye()}))}function G(){if(w||!s)return;let k=i.getBoundingClientRect();if(u=k.width,h=k.height,!u||!h)return;p=Math.min(2,devicePixelRatio||1,Math.sqrt(99e4/u/h));let O=Math.round(u*p),z=Math.round(h*p);(i.width!==O||i.height!==z)&&(i.width=O,i.height=z);let j=l[Math.max(0,M)].theme,Q=[O,z,j,r].join("-");Q!==x&&(e.width=O,e.height=z,oa(e,r,j),x=Q),oe(),B()}function ne(k,O){return E+(k*R-O*y)*v}function X(k,O){return A+(k*y+O*R)*v*g}function oe(){if(!c||!u||!h)return;R=Math.cos(c.angle),y=Math.sin(c.angle),g=s.sides>0&&M<0?.695:.558,_=l.map((Q,le)=>({site:Q,i:le,u:Q.x*R-Q.z*y,v:(Q.x*y+Q.z*R)*g})).filter(Q=>M<0||Q.i===M);let k=1/0,O=-1/0,z=1/0,j=-1/0;for(let{site:Q,u:le,v:Ue}of _){let L=Q.scale;k=Math.min(k,le-5.8*L),O=Math.max(O,le+5.8*L),z=Math.min(z,Ue-Math.max(5.5*L*g,2.1*L*g+4)),j=Math.max(j,Ue+(3.4*g+2.55)*L)}v=Math.min(u/(O-k),h/(j-z))*c.zoom*(a==="photo"?.92:1),E=u/2-v*(k+O)/2,A=h/2-v*(z+j)/2;for(let Q of _)Q.x=E+Q.u*v,Q.y=A+Q.v*v;_.sort((Q,le)=>Q.v-le.v)}function ye(){if(w||!s||!u||!h)return;T=[],n.setTransform(p,0,0,p,0,0),n.clearRect(0,0,u,h);let k=r==="night";for(let z of _){let{site:j,i:Q,x:le,y:Ue}=z,L=v*j.scale/35,Xe=L*(g/.558);if(I.naturalWidth?n.drawImage(I,j.theme%5*400,Math.floor(j.theme/5)*360,400,360,le-200*L,Ue-134*Xe,400*L,360*Xe):(zi(n,le,Ue+v*j.scale,5*v*j.scale,5*v*g*j.scale,"#cfb798"),zi(n,le,Ue,5*v*j.scale,5*v*g*j.scale,"#9ed64b")),Q===5){let Fe=v*.7,Re=Ue+v*j.scale*g*4.8,Te=n.createLinearGradient(0,Re,0,Re+v*4);Te.addColorStop(0,"#b4ffff"),Te.addColorStop(.25,"#56dffa"),Te.addColorStop(1,"#49aff000"),n.fillStyle=Te,n.fillRect(le-Fe/2,Re,Fe,v*4)}}if(M<0&&s.sides){let z=_.find(j=>!j.i);for(let j of _)j.i&&Hd(n,z,j,v,k)}t.hidden=!0;let O=[];for(let z of s.items){if(M>=0&&M!==z.site||d?.id===z.id)continue;let j=l[z.site],Q=ne(j.x+z.x,j.z+z.z),le=X(j.x+z.x,j.z+z.z),Ue=ft[z.kind].r*v*5;Q<-Ue||le<-Ue||Q>u+Ue||le>h+Ue||O.push({p:z,x:Q,y:le})}if(O.sort((z,j)=>z.y-j.y),d){let z=l[d.site];O.push({p:d,x:ne(z.x+d.x,z.z+d.z),y:X(z.x+d.x,z.z+d.z)})}for(let{p:z,x:j,y:Q}of O){let le=ft[z.kind].r*v,Ue=d?z===d:z.id===o;zi(n,j+le*.1,Q+le*.05,le*1.1,le*g,"#34421138"),Ue&&(zi(n,j,Q,le*1.25,le*g*1.25,f?"#c2ff8ecc":"#ff5949dd"),t.dataset.invalid=String(!f),t.textContent=f?"\u2713":"\xD7",t.hidden=!1,t.style.transform="translate("+Math.round(j+le-11)+"px,"+Math.round(Q-le-11)+"px)");let L=sh[z.kind],Xe=L?.length??8,Fe=(Math.round((z.turn/8+c.angle/dh)*Xe)%Xe+Xe)%Xe,Re=L?null:(F??(F=ah())).get(ft[z.kind],Fe,O.length),Te=Re?.size??128,[Qe,be,He,ot,et]=Re?.rect??L[Fe],P=v/et;Re||D.naturalWidth?n.drawImage(Re?.canvas??D,Qe,be,Te,Te,j-He*P,Q-ot*P,Te*P,Te*P):zi(n,j,Q-le*.45,le*.75,le*.75,"#659b47"),T.push({p:z,x:j,y:Q,r:Math.max(7,Math.min(le*1.3,60)),above:ot*P})}if(r!=="day"&&(n.save(),n.globalCompositeOperation="source-atop",n.fillStyle=k?"#091f6590":r==="sunset"?"#fa82492e":"#ffbf8030",n.fillRect(0,0,u,h),n.restore(),k))for(let z of T){if(!Vd.has(ft[z.p.kind].shape))continue;let j=z.y-v*.72,Q=n.createRadialGradient(z.x,j,0,z.x,j,v);Q.addColorStop(0,"#fff9a7"),Q.addColorStop(.28,"#ffbd4877"),Q.addColorStop(1,"#ffab2f00"),zi(n,z.x,j,v,v,Q)}}function q(k,O){let z=i.getBoundingClientRect();return[k-z.left,O-z.top]}function ce(k,O){let[z,j]=q(k,O),Q=(z-E)/v,le=(j-A)/(g*v),Ue=Q*R+le*y,L=le*R-Q*y;return M<0?ra(Ue,L,s):{site:M,x:Math.round((Ue-l[M].x)*10)/10,z:Math.round((L-l[M].z)*10)/10}}function xe(k,O){let[z,j]=q(k,O);for(let Q=T.length-1;Q>=0;Q--){let le=T[Q];if(Math.abs(z-le.x)<le.r&&j>le.y-le.above*.9&&j<le.y+le.r*g)return le.p}}async function V(k,O){await Promise.all([D.decode(),I.decode()]),ye();let z=document.createElement("canvas");z.width=k,z.height=O;let j=z.getContext("2d");j.drawImage(e,0,0,k,O),j.drawImage(i,0,0,k,O);let Q=Math.min(k,O);return j.fillStyle="#fff",j.textAlign="center",j.shadowColor="#123456bb",j.shadowBlur=8,s.stamp&&(j.font="700 "+Math.round(.048*Q)+"px Nunito,sans-serif",j.fillText(s.name,k/2,O-Q*(s.brand?.102:.055),k*.9)),s.brand&&(j.font="700 "+Math.round(.028*Q)+"px Nunito,sans-serif",j.fillText("ADACIK",k/2,O-Q*.045)),new Promise((le,Ue)=>z.toBlob(L=>L?le(L):Ue(Error("export")),"image/png"))}let ae=new ResizeObserver(G);return ae.observe(i),document.addEventListener("visibilitychange",B),{update(k,O,z,j){s=k,l=fs(k),c=k.view,r=O,a=z,o=j,M=k.focus,d=null,f=!0,G()},hit:(k,O)=>xe(k,O)?.id,hitInfo:(k,O)=>xe(k,O)?.kind,siteAt(k,O){let z=xe(k,O);if(z)return z.site;let j=ce(k,O);return Math.hypot(j.x,j.z)<l[j.site].scale*5.4?j.site:-1},ground:ce,capture:V,setView(k){c=k,oe(),B()},preview(k,O){d=k,f=O,B()},cancelGhost(){d=null,f=!0,B()},pause(k){b=k,k||B()},pop(){matchMedia("(prefers-reduced-motion: reduce)").matches||i.animate?.([{opacity:.9},{opacity:1}],{duration:130})},dispose(){w=!0,cancelAnimationFrame(m),ae.disconnect(),F?.dispose(),I.onload=D.onload=null,document.removeEventListener("visibilitychange",B),i.width=i.height=e.width=e.height=1}}}var zh=0,Xl=1,Vh=2;var Wr=1,Hh=2,$n=3,oi=0,Qt=1,an=2,ui=0,qi=1,Hs=2,ql=3,Yl=4,Gh=5,Ti=100,Wh=101,Xh=102,qh=103,Yh=104,Zh=200,Jh=201,$h=202,Kh=203,Ia=204,Pa=205,jh=206,Qh=207,eu=208,tu=209,nu=210,iu=211,su=212,ru=213,au=214,ja=0,Qa=1,eo=2,Yi=3,to=4,no=5,io=6,so=7,Xr=0,ou=1,lu=2,di=0,cu=1,hu=2,uu=3,du=4,fu=5,pu=6,mu=7;var Zl=300,ji=301,Qi=302,ro=303,ao=304,qr=306,Ps=1e3,wi=1001,La=1002,rn=1003,gu=1004;var Yr=1005;var $t=1006,oo=1007;var Kn=1008;var zn=1009,Jl=1010,$l=1011,Gs=1012,lo=1013,Pi=1014,Vn=1015,Ws=1016,co=1017,ho=1018,Xs=1020,Kl=35902,jl=35899,Ql=1021,ec=1022,An=1023,Ls=1026,qs=1027,uo=1028,fo=1029,tc=1030,po=1031;var mo=1033,Zr=33776,Jr=33777,$r=33778,Kr=33779,go=35840,xo=35841,_o=35842,vo=35843,yo=36196,bo=37492,Mo=37496,So=37808,wo=37809,To=37810,Eo=37811,Ao=37812,Co=37813,Ro=37814,Io=37815,Po=37816,Lo=37817,Do=37818,No=37819,Uo=37820,Fo=37821,ko=36492,Oo=36494,Bo=36495,zo=36283,Vo=36284,Ho=36285,Go=36286;var vr=2300,Da=2301,Ra=2302,Ul=2400,Fl=2401,kl=2402;var xu=3200,_u=3201;var Wo=0,vu=1,fi="",xn="srgb",Zi="srgb-linear",yr="linear",pt="srgb";var Xi=7680;var Ol=519,yu=512,bu=513,Mu=514,nc=515,Su=516,wu=517,Tu=518,Eu=519,Bl=35044;var ic="300 es",kn=2e3,br=2001;var li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ph=1234567,xr=Math.PI/180,Ds=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function sc(i,e){return(i%e+e)%e}function Gd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wd(i,e,t){return i!==e?(t-i)/(e-i):0}function _r(i,e,t){return(1-t)*i+t*e}function Xd(i,e,t,n){return _r(i,e,1-Math.exp(-t*n))}function qd(i,e=1){return e-Math.abs(sc(i,e*2)-e)}function Yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $d(i,e){return i+Math.random()*(e-i)}function Kd(i){return i*(.5-Math.random())}function jd(i){i!==void 0&&(ph=i);let e=ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qd(i){return i*xr}function ef(i){return i*Ds}function tf(i){return(i&i-1)===0&&i!==0}function nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),p=a((e-n)/2),m=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*p,o*l);break;case"YZY":i.set(c*p,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*p,o*u,o*l);break;case"XZX":i.set(o*u,c*_,c*m,o*l);break;case"YXY":i.set(c*m,o*u,c*_,o*l);break;case"ZYZ":i.set(c*_,c*m,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rc={DEG2RAD:xr,RAD2DEG:Ds,generateUUID:Ys,clamp:rt,euclideanModulo:sc,mapLinear:Gd,inverseLerp:Wd,lerp:_r,damp:Xd,pingpong:qd,smoothstep:Yd,smootherstep:Zd,randInt:Jd,randFloat:$d,randFloatSpread:Kd,seededRandom:jd,degToRad:Qd,radToDeg:ef,isPowerOfTwo:tf,ceilPowerOfTwo:nf,floorPowerOfTwo:sf,setQuaternionFromProperEuler:rf,normalize:Jt,denormalize:Rs},it=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],p=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=_,e[t+3]=M;return}if(h!==M||c!==p||l!==m||u!==_){let d=1-o,f=c*p+l*m+u*_+h*M,T=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let v=Math.sqrt(w),E=Math.atan2(v,f*T);d=Math.sin(d*E)/v,o=Math.sin(o*E)/v}let x=o*T;if(c=c*d+p*x,l=l*d+m*x,u=u*d+_*x,h=h*d+M*x,d===1-o){let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],p=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+u*h+c*m-l*p,e[t+1]=c*_+u*p+l*h-o*m,e[t+2]=l*_+u*m+o*p-c*h,e[t+3]=u*_-o*h-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),p=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=p*u*h+l*m*_,this._y=l*m*h-p*u*_,this._z=l*u*_+p*m*h,this._w=l*u*h-p*m*_;break;case"YXZ":this._x=p*u*h+l*m*_,this._y=l*m*h-p*u*_,this._z=l*u*_-p*m*h,this._w=l*u*h+p*m*_;break;case"ZXY":this._x=p*u*h-l*m*_,this._y=l*m*h+p*u*_,this._z=l*u*_+p*m*h,this._w=l*u*h-p*m*_;break;case"ZYX":this._x=p*u*h-l*m*_,this._y=l*m*h+p*u*_,this._z=l*u*_-p*m*h,this._w=l*u*h+p*m*_;break;case"YZX":this._x=p*u*h+l*m*_,this._y=l*m*h+p*u*_,this._z=l*u*_-p*m*h,this._w=l*u*h-p*m*_;break;case"XZY":this._x=p*u*h-l*m*_,this._y=l*m*h-p*u*_,this._z=l*u*_+p*m*h,this._w=l*u*h+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=n+o+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=a*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new H,mh=new On,je=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],m=n[5],_=n[8],M=s[0],d=s[3],f=s[6],T=s[1],w=s[4],x=s[7],v=s[2],E=s[5],A=s[8];return r[0]=a*M+o*T+c*v,r[3]=a*d+o*w+c*E,r[6]=a*f+o*x+c*A,r[1]=l*M+u*T+h*v,r[4]=l*d+u*w+h*E,r[7]=l*f+u*x+h*A,r[2]=p*M+m*T+_*v,r[5]=p*d+m*w+_*E,r[8]=p*f+m*x+_*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,p=o*c-u*r,m=l*r-a*c,_=t*h+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=h*M,e[1]=(s*l-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=p*M,e[4]=(u*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new je;function ac(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=Mr("canvas");return i.style.display="block",i}var gh={};function Ns(i){i in gh||(gh[i]=!0,console.warn(i))}function Cu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){let i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var ct=af();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,Na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Mr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},of=0,Us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lf=0,gl=new H,Kt=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=$t,a=Kn,o=An,c=zn,l=i.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ys(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Zl;Kt.DEFAULT_ANISOTROPY=1;var Pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],m=c[5],_=c[9],M=c[2],d=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-M)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+M)<.1&&Math.abs(_+d)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(m+1)/2,v=(f+1)/2,E=(u+p)/4,A=(h+M)/4,R=(_+d)/4;return w>x&&w>v?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=A/n):x>v?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=R/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=A/r,s=R/r),this.set(n,s,r,t),this}let T=Math.sqrt((d-_)*(d-_)+(h-M)*(h-M)+(p-u)*(p-u));return Math.abs(T)<.001&&(T=1),this.x=(d-_)/T,this.y=(h-M)/T,this.z=(p-u)/T,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),ca.subVectors(this.max,ur),xs.subVectors(e.a,ur),_s.subVectors(e.b,ur),vs.subVectors(e.c,ur),_i.subVectors(_s,xs),vi.subVectors(vs,_s),Vi.subVectors(xs,vs);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Vi.z,Vi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Vi.z,0,-Vi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Vi.y,Vi.x,0];return!xl(t,xs,_s,vs,ca)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,xs,_s,vs,ca))?!1:(ha.crossVectors(_i,vi),t=[ha.x,ha.y,ha.z],xl(t,xs,_s,vs,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new H,new H,new H,new H,new H,new H,new H,new H],Dn=new H,la=new Zn,xs=new H,_s=new H,vs=new H,_i=new H,vi=new H,Vi=new H,ur=new H,ca=new H,ha=new H,Hi=new H;function xl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=e.dot(Hi),l=t.dot(Hi),u=n.dot(Hi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var cf=new Zn,dr=new H,_l=new H,ci=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(_l)),this.expandByPoint(dr.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ni=new H,vl=new H,ua=new H,yi=new H,yl=new H,da=new H,bl=new H,Fs=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ua),o=yi.dot(this.direction),c=-yi.dot(ua),l=yi.lengthSq(),u=Math.abs(1-a*a),h,p,m,_;if(u>0)if(h=a*c-o,p=a*o-c,_=r*u,h>=0)if(p>=-_)if(p<=_){let M=1/u;h*=M,p*=M,m=h*(h+a*p+2*o)+p*(a*h+p+2*c)+l}else p=r,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*c)+l;else p<=-_?(h=Math.max(0,-(-a*r+o)),p=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+l):p<=_?(h=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(h=Math.max(0,-(a*r+o)),p=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+l);else p=a>0?-r:r,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vl).addScaledVector(ua,p),m}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){yl.subVectors(t,e),da.subVectors(n,e),bl.crossVectors(yl,da);let a=this.direction.dot(bl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);let c=o*this.direction.dot(da.crossVectors(yi,da));if(c<0)return null;let l=o*this.direction.dot(yl.cross(yi));if(l<0||c+l>a)return null;let u=-o*yi.dot(bl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,a,o,c,l,u,h,p,m,_,M,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,p,m,_,M,d)}set(e,t,n,s,r,a,o,c,l,u,h,p,m,_,M,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=p,f[3]=m,f[7]=_,f[11]=M,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=a*u,m=a*h,_=o*u,M=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+_*l,t[5]=p-M*l,t[9]=-o*c,t[2]=M-p*l,t[6]=_+m*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*u,m=c*h,_=l*u,M=l*h;t[0]=p+M*o,t[4]=_*o-m,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-_,t[6]=M+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*u,m=c*h,_=l*u,M=l*h;t[0]=p-M*o,t[4]=-a*h,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*u,t[9]=M-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*u,m=a*h,_=o*u,M=o*h;t[0]=c*u,t[4]=_*l-m,t[8]=p*l+M,t[1]=c*h,t[5]=M*l+p,t[9]=m*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,m=a*l,_=o*c,M=o*l;t[0]=c*u,t[4]=M-p*h,t[8]=_*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*h+_,t[10]=p-M*h}else if(e.order==="XZY"){let p=a*c,m=a*l,_=o*c,M=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+M,t[5]=a*u,t[9]=m*h-_,t[2]=_*h-m,t[6]=o*u,t[10]=M*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,uf)}lookAt(e,t,n){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),bi.crossVectors(n,mn),bi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),bi.crossVectors(n,mn)),bi.normalize(),fa.crossVectors(mn,bi),s[0]=bi.x,s[4]=fa.x,s[8]=mn.x,s[1]=bi.y,s[5]=fa.y,s[9]=mn.y,s[2]=bi.z,s[6]=fa.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],m=n[13],_=n[2],M=n[6],d=n[10],f=n[14],T=n[3],w=n[7],x=n[11],v=n[15],E=s[0],A=s[4],R=s[8],y=s[12],g=s[1],b=s[5],I=s[9],D=s[13],F=s[2],B=s[6],G=s[10],ne=s[14],X=s[3],oe=s[7],ye=s[11],q=s[15];return r[0]=a*E+o*g+c*F+l*X,r[4]=a*A+o*b+c*B+l*oe,r[8]=a*R+o*I+c*G+l*ye,r[12]=a*y+o*D+c*ne+l*q,r[1]=u*E+h*g+p*F+m*X,r[5]=u*A+h*b+p*B+m*oe,r[9]=u*R+h*I+p*G+m*ye,r[13]=u*y+h*D+p*ne+m*q,r[2]=_*E+M*g+d*F+f*X,r[6]=_*A+M*b+d*B+f*oe,r[10]=_*R+M*I+d*G+f*ye,r[14]=_*y+M*D+d*ne+f*q,r[3]=T*E+w*g+x*F+v*X,r[7]=T*A+w*b+x*B+v*oe,r[11]=T*R+w*I+x*G+v*ye,r[15]=T*y+w*D+x*ne+v*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],m=e[14],_=e[3],M=e[7],d=e[11],f=e[15];return _*(+r*c*h-s*l*h-r*o*p+n*l*p+s*o*m-n*c*m)+M*(+t*c*m-t*l*p+r*a*p-s*a*m+s*l*u-r*c*u)+d*(+t*l*h-t*o*m-r*a*h+n*a*m+r*o*u-n*l*u)+f*(-s*o*u-t*c*h+t*o*p+s*a*h-n*a*p+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],m=e[11],_=e[12],M=e[13],d=e[14],f=e[15],T=h*d*l-M*p*l+M*c*m-o*d*m-h*c*f+o*p*f,w=_*p*l-u*d*l-_*c*m+a*d*m+u*c*f-a*p*f,x=u*M*l-_*h*l+_*o*m-a*M*m-u*o*f+a*h*f,v=_*h*c-u*M*c-_*o*p+a*M*p+u*o*d-a*h*d,E=t*T+n*w+s*x+r*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=T*A,e[1]=(M*p*r-h*d*r-M*s*m+n*d*m+h*s*f-n*p*f)*A,e[2]=(o*d*r-M*c*r+M*s*l-n*d*l-o*s*f+n*c*f)*A,e[3]=(h*c*r-o*p*r-h*s*l+n*p*l+o*s*m-n*c*m)*A,e[4]=w*A,e[5]=(u*d*r-_*p*r+_*s*m-t*d*m-u*s*f+t*p*f)*A,e[6]=(_*c*r-a*d*r-_*s*l+t*d*l+a*s*f-t*c*f)*A,e[7]=(a*p*r-u*c*r+u*s*l-t*p*l-a*s*m+t*c*m)*A,e[8]=x*A,e[9]=(_*h*r-u*M*r-_*n*m+t*M*m+u*n*f-t*h*f)*A,e[10]=(a*M*r-_*o*r+_*n*l-t*M*l-a*n*f+t*o*f)*A,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*m-t*o*m)*A,e[12]=v*A,e[13]=(u*M*s-_*h*s+_*n*p-t*M*p-u*n*d+t*h*d)*A,e[14]=(_*o*s-a*M*s-_*n*c+t*M*c+a*n*d-t*o*d)*A,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*p+t*o*p)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,p=r*l,m=r*u,_=r*h,M=a*u,d=a*h,f=o*h,T=c*l,w=c*u,x=c*h,v=n.x,E=n.y,A=n.z;return s[0]=(1-(M+f))*v,s[1]=(m+x)*v,s[2]=(_-w)*v,s[3]=0,s[4]=(m-x)*E,s[5]=(1-(p+f))*E,s[6]=(d+T)*E,s[7]=0,s[8]=(_+w)*A,s[9]=(d-T)*A,s[10]=(1-(p+M))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),a=ys.set(s[4],s[5],s[6]).length(),o=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let l=1/r,u=1/a,h=1/o;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,t.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=kn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),m=(n+s)/(n-s),_,M;if(c)_=r/(a-r),M=a*r/(a-r);else if(o===kn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===br)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=kn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),m=-(n+s)/(n-s),_,M;if(c)_=1/(a-r),M=a/(a-r);else if(o===kn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===br)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ys=new H,Nn=new lt,hf=new H(0,0,0),uf=new H(1,1,1),bi=new H,fa=new H,mn=new H,vh=new lt,yh=new On,jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yh.setFromEuler(this),this.setFromQuaternion(yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},df=0,bh=new H,bs=new On,ii=new lt,pa=new H,fr=new H,ff=new H,pf=new On,Mh=new H(1,0,0),Sh=new H(0,1,0),wh=new H(0,0,1),Th={type:"added"},mf={type:"removed"},Ms={type:"childadded",child:null},Ml={type:"childremoved",child:null},Vt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new jt,n=new On,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new je}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(wh,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(fr,pa,this.up):ii.lookAt(pa,fr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ii),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Th),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mf),Ml.child=e,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Th),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),p=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new H(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new H,si=new H,Sl=new H,ri=new H,Ss=new H,ws=new H,Eh=new H,wl=new H,Tl=new H,El=new H,Al=new Pt,Cl=new Pt,Rl=new Pt,Fn=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),si.subVectors(n,t),Sl.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(si),c=Un.dot(Sl),l=si.dot(si),u=si.dot(Sl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let p=1/h,m=(l*c-o*u)*p,_=(a*u-o*c)*p;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(a,ri.y),c.addScaledVector(o,ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Al.setScalar(0),Cl.setScalar(0),Rl.setScalar(0),Al.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Rl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Cl,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),si.subVectors(e,t),Un.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Un.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),ws.subVectors(r,n),wl.subVectors(e,n);let c=Ss.dot(wl),l=ws.dot(wl);if(c<=0&&l<=0)return t.copy(n);Tl.subVectors(e,s);let u=Ss.dot(Tl),h=ws.dot(Tl);if(u>=0&&h<=u)return t.copy(s);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Ss,a);El.subVectors(e,r);let m=Ss.dot(El),_=ws.dot(El);if(_>=0&&m<=_)return t.copy(r);let M=m*l-c*_;if(M<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(ws,o);let d=u*_-m*h;if(d<=0&&h-u>=0&&m-_>=0)return Eh.subVectors(r,s),o=(h-u)/(h-u+(m-_)),t.copy(s).addScaledVector(Eh,o);let f=1/(d+M+p);return a=M*f,o=p*f,t.copy(n).addScaledVector(Ss,a).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=sc(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Il(a,r,e+1/3),this.g=Il(a,r,e),this.b=Il(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let n=Ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return ct.workingToColorSpace(Xt.copy(this),e),Math.round(rt(Xt.r*255,0,255))*65536+Math.round(rt(Xt.g*255,0,255))*256+Math.round(rt(Xt.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=xn){ct.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(ma);let n=_r(Mi.h,ma.h,t),s=_r(Mi.s,ma.s,t),r=_r(Mi.l,ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new We;We.NAMES=Ru;var gf=0,Jn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=qi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Pa,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new H,ga=new it,xf=0,sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Rs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bl&&(e.usage=this.usage),e}};var wr=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},_f=0,Tn=new lt,Pl=new Vt,Ts=new H,gn=new Zn,pr=new Zn,Bt=new H,bt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ac(e)?Tr:wr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(gn.min,pr.min),gn.expandByPoint(Bt),Bt.addVectors(gn.max,pr.max),gn.expandByPoint(Bt)):(gn.expandByPoint(pr.min),gn.expandByPoint(pr.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Bt.fromBufferAttribute(o,l),c&&(Ts.fromBufferAttribute(e,l),Bt.add(Ts)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new H,c[R]=new H;let l=new H,u=new H,h=new H,p=new it,m=new it,_=new it,M=new H,d=new H;function f(R,y,g){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,g),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,y),_.fromBufferAttribute(r,g),u.sub(l),h.sub(l),m.sub(p),_.sub(p);let b=1/(m.x*_.y-_.x*m.y);isFinite(b)&&(M.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(b),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(b),o[R].add(M),o[y].add(M),o[g].add(M),c[R].add(d),c[y].add(d),c[g].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,y=T.length;R<y;++R){let g=T[R],b=g.start,I=g.count;for(let D=b,F=b+I;D<F;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let w=new H,x=new H,v=new H,E=new H;function A(R){v.fromBufferAttribute(s,R),E.copy(v);let y=o[R];w.copy(y),w.sub(v.multiplyScalar(v.dot(y))).normalize(),x.crossVectors(E,y);let b=x.dot(c[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,b)}for(let R=0,y=T.length;R<y;++R){let g=T[R],b=g.start,I=g.count;for(let D=b,F=b+I;D<F;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H,h=new H;if(e)for(let p=0,m=e.count;p<m;p+=3){let _=e.getX(p+0),M=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,d),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,d),o.add(u),c.add(u),l.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,p=new l.constructor(c.length*u),m=0,_=0;for(let M=0,d=c.length;M<d;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*u;for(let f=0;f<u;f++)p[_++]=l[m++]}return new sn(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let p=l[u],m=e(p,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=new lt,Gi=new Fs,xa=new ci,Ch=new H,_a=new H,va=new H,ya=new H,Ll=new H,ba=new H,Rh=new H,Ma=new H,Tt=class extends Vt{constructor(e=new bt,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ba.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Ll.fromBufferAttribute(h,e),a?ba.addScaledVector(Ll,u):ba.addScaledVector(Ll.sub(t),u))}t.add(ba)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(xa.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(xa,Ch)===null||Gi.origin.distanceToSquared(Ch)>(e.far-e.near)**2))&&(Ah.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=p.length;_<M;_++){let d=p[_],f=a[d.materialIndex],T=Math.max(d.start,m.start),w=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let x=T,v=w;x<v;x+=3){let E=o.getX(x),A=o.getX(x+1),R=o.getX(x+2);s=Sa(this,f,e,n,l,u,h,E,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let d=_,f=M;d<f;d+=3){let T=o.getX(d),w=o.getX(d+1),x=o.getX(d+2);s=Sa(this,a,e,n,l,u,h,T,w,x),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=p.length;_<M;_++){let d=p[_],f=a[d.materialIndex],T=Math.max(d.start,m.start),w=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let x=T,v=w;x<v;x+=3){let E=x,A=x+1,R=x+2;s=Sa(this,f,e,n,l,u,h,E,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let d=_,f=M;d<f;d+=3){let T=d,w=d+1,x=d+2;s=Sa(this,a,e,n,l,u,h,T,w,x),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function vf(i,e,t,n,s,r,a,o){let c;if(e.side===Qt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===oi,o),c===null)return null;Ma.copy(o),Ma.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ma);return l<t.near||l>t.far?null:{distance:l,point:Ma.clone(),object:i}}function Sa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,_a),i.getVertexPosition(c,va),i.getVertexPosition(l,ya);let u=vf(i,e,t,n,_a,va,ya,Rh);if(u){let h=new H;Fn.getBarycoord(Rh,_a,va,ya,h),s&&(u.uv=Fn.getInterpolatedAttribute(s,o,c,l,h,new it)),r&&(u.uv1=Fn.getInterpolatedAttribute(r,o,c,l,h,new it)),a&&(u.normal=Fn.getInterpolatedAttribute(a,o,c,l,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new H,materialIndex:0};Fn.getNormal(_a,va,ya,p.normal),u.face=p,u.barycoord=h}return u}var Ei=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],p=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function _(M,d,f,T,w,x,v,E,A,R,y){let g=x/A,b=v/R,I=x/2,D=v/2,F=E/2,B=A+1,G=R+1,ne=0,X=0,oe=new H;for(let ye=0;ye<G;ye++){let q=ye*b-D;for(let ce=0;ce<B;ce++){let xe=ce*g-I;oe[M]=xe*T,oe[d]=q*w,oe[f]=F,l.push(oe.x,oe.y,oe.z),oe[M]=0,oe[d]=0,oe[f]=E>0?1:-1,u.push(oe.x,oe.y,oe.z),h.push(ce/A),h.push(1-ye/R),ne+=1}}for(let ye=0;ye<R;ye++)for(let q=0;q<A;q++){let ce=p+q+B*ye,xe=p+q+B*(ye+1),V=p+(q+1)+B*(ye+1),ae=p+(q+1)+B*ye;c.push(ce,xe,ae),c.push(xe,V,ae),X+=6}o.addGroup(m,X,y),m+=X,p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let s in n)e[s]=n[s]}return e}function yf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Iu={clone:es,merge:qt},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Er=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new H,Ih=new it,Ph=new it,nn=class extends Er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Ih,Ph),t.subVectors(Ph,Ih)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,As=1,ka=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Es,As,e,t);s.layers=this.layers,this.add(s);let r=new nn(Es,As,e,t);r.layers=this.layers,this.add(r);let a=new nn(Es,As,e,t);a.layers=this.layers,this.add(a);let o=new nn(Es,As,e,t);o.layers=this.layers,this.add(o);let c=new nn(Es,As,e,t);c.layers=this.layers,this.add(c);let l=new nn(Es,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,p,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ar=class extends Kt{constructor(e=[],t=ji,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ui});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=$t),new ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},It=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sf={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let d=t.getJointPose(M,n),f=this._getHandJoint(l,M);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,_=.005;l.inputState.pinching&&p>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Cr=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ai=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=rn,u=rn,h,p){super(null,a,o,c,l,u,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new lt,Lh=new lt,wa=[],Dh=new Zn,wf=new lt,mr=new Tt,gr=new ci,Ji=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Dh.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),gr.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),e.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Lh.multiplyMatrices(n,Cs),mr.matrixWorld=Lh,mr.raycast(e,wa);for(let a=0,o=wa.length;a<o;a++){let c=wa[a];c.instanceId=r,c.object=this,t.push(c)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(s*this.count),s,this.count,uo,Vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dl=new H,Tf=new H,Ef=new je,En=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dl.subVectors(n,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Dl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ef.getNormalMatrix(e),s=this.coplanarPoint(Dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new ci,Af=new it(.5,.5),Ta=new H,Bs=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],m=r[7],_=r[8],M=r[9],d=r[10],f=r[11],T=r[12],w=r[13],x=r[14],v=r[15];if(s[0].setComponents(l-a,m-u,f-_,v-T).normalize(),s[1].setComponents(l+a,m+u,f+_,v+T).normalize(),s[2].setComponents(l+o,m+h,f+M,v+w).normalize(),s[3].setComponents(l-o,m-h,f-M,v-w).normalize(),n)s[4].setComponents(c,p,d,x).normalize(),s[5].setComponents(l-c,m-p,f-d,v-x).normalize();else if(s[4].setComponents(l-c,m-p,f-d,v-x).normalize(),t===kn)s[5].setComponents(l+c,m+p,f+d,v+x).normalize();else if(t===br)s[5].setComponents(c,p,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=Af.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zs=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nh=new lt,zl=new Fs,Ea=new ci,Aa=new H,Ir=class extends Vt{constructor(e=new bt,t=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Nh.copy(s).invert(),zl.copy(e.ray).applyMatrix4(Nh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let p=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let _=p,M=m;_<M;_++){let d=l.getX(_);Aa.fromBufferAttribute(h,d),Uh(Aa,d,c,s,e,t,this)}}else{let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=p,M=m;_<M;_++)Aa.fromBufferAttribute(h,_),Uh(Aa,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uh(i,e,t,n,s,r,a){let o=zl.distanceSqToPoint(i);if(o<t){let c=new H;zl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pr=class extends Kt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lr=class extends Kt{constructor(e,t,n=Pi,s,r,a,o=rn,c=rn,l,u=Ls,h=1){if(u!==Ls&&u!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nr=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],p=[],m=[],_=0,M=[],d=n/2,f=0;T(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(m,2));function T(){let x=new H,v=new H,E=0,A=(t-e)/n;for(let R=0;R<=r;R++){let y=[],g=R/r,b=g*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,F=D*c+o,B=Math.sin(F),G=Math.cos(F);v.x=b*B,v.y=-g*n+d,v.z=b*G,h.push(v.x,v.y,v.z),x.set(B,A,G).normalize(),p.push(x.x,x.y,x.z),m.push(D,1-g),y.push(_++)}M.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let g=M[y][R],b=M[y+1][R],I=M[y+1][R+1],D=M[y][R+1];(e>0||y!==0)&&(u.push(g,b,D),E+=3),(t>0||y!==r-1)&&(u.push(b,I,D),E+=3)}l.addGroup(f,E,0),f+=E}function w(x){let v=_,E=new it,A=new H,R=0,y=x===!0?e:t,g=x===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,d*g,0),p.push(0,g,0),m.push(.5,.5),_++;let b=_;for(let I=0;I<=s;I++){let F=I/s*c+o,B=Math.cos(F),G=Math.sin(F);A.x=y*G,A.y=d*g,A.z=y*B,h.push(A.x,A.y,A.z),p.push(0,g,0),E.x=B*.5+.5,E.y=G*.5*g+.5,m.push(E.x,E.y),_++}for(let I=0;I<s;I++){let D=v+I,F=b+I;x===!0?u.push(F,F+1,D):u.push(F+1,F,D),R+=3}l.addGroup(f,R,x===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ba=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let w=new H,x=new H,v=new H;for(let E=0;E<t.length;E+=3)m(t[E+0],w),m(t[E+1],x),m(t[E+2],v),c(w,x,v,T)}function c(T,w,x,v){let E=v+1,A=[];for(let R=0;R<=E;R++){A[R]=[];let y=T.clone().lerp(x,R/E),g=w.clone().lerp(x,R/E),b=E-R;for(let I=0;I<=b;I++)I===0&&R===E?A[R][I]=y:A[R][I]=y.clone().lerp(g,I/b)}for(let R=0;R<E;R++)for(let y=0;y<2*(E-R)-1;y++){let g=Math.floor(y/2);y%2===0?(p(A[R][g+1]),p(A[R+1][g]),p(A[R][g])):(p(A[R][g+1]),p(A[R+1][g+1]),p(A[R+1][g]))}}function l(T){let w=new H;for(let x=0;x<r.length;x+=3)w.x=r[x+0],w.y=r[x+1],w.z=r[x+2],w.normalize().multiplyScalar(T),r[x+0]=w.x,r[x+1]=w.y,r[x+2]=w.z}function u(){let T=new H;for(let w=0;w<r.length;w+=3){T.x=r[w+0],T.y=r[w+1],T.z=r[w+2];let x=d(T)/2/Math.PI+.5,v=f(T)/Math.PI+.5;a.push(x,1-v)}_(),h()}function h(){for(let T=0;T<a.length;T+=6){let w=a[T+0],x=a[T+2],v=a[T+4],E=Math.max(w,x,v),A=Math.min(w,x,v);E>.9&&A<.1&&(w<.2&&(a[T+0]+=1),x<.2&&(a[T+2]+=1),v<.2&&(a[T+4]+=1))}}function p(T){r.push(T.x,T.y,T.z)}function m(T,w){let x=T*3;w.x=e[x+0],w.y=e[x+1],w.z=e[x+2]}function _(){let T=new H,w=new H,x=new H,v=new H,E=new it,A=new it,R=new it;for(let y=0,g=0;y<r.length;y+=9,g+=6){T.set(r[y+0],r[y+1],r[y+2]),w.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),E.set(a[g+0],a[g+1]),A.set(a[g+2],a[g+3]),R.set(a[g+4],a[g+5]),v.copy(T).add(w).add(x).divideScalar(3);let b=d(v);M(E,g+0,T,b),M(A,g+2,w,b),M(R,g+4,x,b)}}function M(T,w,x,v){v<0&&T.x===1&&(a[w]=T.x-1),x.x===0&&x.z===0&&(a[w]=v/2/Math.PI+.5)}function d(T){return Math.atan2(T.z,-T.x)}function f(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ur=class i extends Ba{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ci=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,p=t/c,m=[],_=[],M=[],d=[];for(let f=0;f<u;f++){let T=f*p-a;for(let w=0;w<l;w++){let x=w*h-r;_.push(x,-T,0),M.push(0,0,1),d.push(w/o),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let T=0;T<o;T++){let w=T+l*f,x=T+l*(f+1),v=T+1+l*(f+1),E=T+1+l*f;m.push(w,x,E),m.push(x,v,E)}this.setIndex(m),this.setAttribute("position",new Ke(_,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fr=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],h=e,p=(t-e)/s,m=new H,_=new it;for(let M=0;M<=s;M++){for(let d=0;d<=n;d++){let f=r+d/n*a;m.x=h*Math.cos(f),m.y=h*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,u.push(_.x,_.y)}h+=p}for(let M=0;M<s;M++){let d=M*(n+1);for(let f=0;f<n;f++){let T=f+d,w=T,x=T+n+1,v=T+n+2,E=T+1;o.push(w,x,E),o.push(x,v,E)}}this.setIndex(o),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vs=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new H,p=new H,m=[],_=[],M=[],d=[];for(let f=0;f<=n;f++){let T=[],w=f/n,x=0;f===0&&a===0?x=.5/t:f===n&&c===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let E=v/t;h.x=-e*Math.cos(s+E*r)*Math.sin(a+w*o),h.y=e*Math.cos(a+w*o),h.z=e*Math.sin(s+E*r)*Math.sin(a+w*o),_.push(h.x,h.y,h.z),p.copy(h).normalize(),M.push(p.x,p.y,p.z),d.push(E+x,1-w),T.push(l++)}u.push(T)}for(let f=0;f<n;f++)for(let T=0;T<t;T++){let w=u[f][T+1],x=u[f][T],v=u[f+1][T],E=u[f+1][T+1];(f!==0||a>0)&&m.push(w,x,E),(f!==n-1||c<Math.PI)&&m.push(x,v,E)}this.setIndex(m),this.setAttribute("position",new Ke(_,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kr=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new H,h=new H,p=new H;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let M=_/s*r,d=m/n*Math.PI*2;h.x=(e+t*Math.cos(d))*Math.cos(M),h.y=(e+t*Math.cos(d))*Math.sin(M),h.z=t*Math.sin(d),o.push(h.x,h.y,h.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(h,u).normalize(),c.push(p.x,p.y,p.z),l.push(_/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let M=(s+1)*m+_-1,d=(s+1)*(m-1)+_-1,f=(s+1)*(m-1)+_,T=(s+1)*m+_;a.push(M,d,T),a.push(d,f,T)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Or=class extends Jn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new We(16777215),this.specular=new We(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _n=class extends Jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},za=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,o=2*t-n;break;case kl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fl:a=e,c=2*n-t;break;case kl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),M=_*_,d=M*_,f=-p*d+2*p*M-p*_,T=(1+p)*d+(-1.5-2*p)*M+(-.5+p)*_+1,w=(-1-m)*d+(1.5+m)*M+.5*_,x=m*d-m*M;for(let v=0;v!==o;++v)r[v]=f*a[u+v]+T*a[l+v]+w*a[c+v]+x*a[h+v];return r}},Ga=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let p=0;p!==o;++p)r[p]=a[l+p]*h+a[c+p]*u;return r}},Wa=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Cf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,p=h-n,m=h+n;for(let _=0;_!==n;++_){let M=t[h+_];if(M!==t[p+_]||M!==t[m+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Da;var Ri=class extends vn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=vr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)On.slerpFlat(r,0,a,l-o,a,l,c);return r}},Br=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends vn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=vr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let m=l[h],_=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pu=new Ja,$a=class{constructor(e){this.manager=e!==void 0?e:Pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vr=class extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nl=new lt,Fh=new H,kh=new H,Vl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ki=class extends Er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hl=class extends Vl{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ka=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var lc="\\[\\]\\.:\\/",Rf=new RegExp("["+lc+"]","g"),cc="[^"+lc+"]",If="[^"+lc.replace("\\.","")+"]",Pf=/((?:WC+[\/:])*)/.source.replace("WC",cc),Lf=/(WCOD+)?/.source.replace("WCOD",If),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),Nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),Uf=new RegExp("^"+Pf+Lf+Df+Nf+"$"),Ff=["material","materials","bones","map"],Gl=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rf,"")}static parseTrackName(e){let t=Uf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ff.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Gl;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l1=new Float32Array(1);var Oh=new lt,Gr=class{constructor(e,t,n=0,s=1/0){this.ray=new Fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Oh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Oh),this}intersectObject(e,t=!0,n=[]){return Wl(e,this,n,t),n.sort(Bh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Wl(e[s],this,n,t);return n.sort(Bh),n}};function Bh(i,e){return i.distance-e.distance}function Wl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Wl(r[a],e,t,!0)}}function hc(i,e,t,n){let s=kf(n);switch(t){case Ql:return i*e;case uo:return i*e/s.components*s.byteLength;case fo:return i*e/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case po:return i*e*2/s.components*s.byteLength;case ec:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case mo:return i*e*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case vo:return Math.max(i,16)*Math.max(e,8)/4;case go:case _o:return Math.max(i,8)*Math.max(e,8)/2;case yo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ko:case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zo:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kf(i){switch(i){case zn:case Jl:return{byteLength:1,components:1};case Gs:case $l:case Ws:return{byteLength:2,components:1};case co:case ho:return{byteLength:2,components:4};case Pi:case lo:case Vn:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function td(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bf(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<h.length;m++){let _=h[p],M=h[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++p,h[p]=M)}h.length=p+1;for(let m=0,_=h.length;m<_;m++){let M=h[m];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,Bp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,dm=`#define TOON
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
}`,fm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:zf,alphahash_pars_fragment:Vf,alphamap_fragment:Hf,alphamap_pars_fragment:Gf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:Zf,batching_vertex:Jf,begin_vertex:$f,beginnormal_vertex:Kf,bsdfs:jf,iridescence_fragment:Qf,bumpmap_pars_fragment:ep,clipping_planes_fragment:tp,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:dp,displacementmap_vertex:fp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:xp,envmap_fragment:_p,envmap_common_pars_fragment:vp,envmap_pars_fragment:yp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Lp,envmap_vertex:Mp,fog_vertex:Sp,fog_pars_vertex:wp,fog_fragment:Tp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Cp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Np,lights_phong_fragment:Up,lights_phong_pars_fragment:Fp,lights_physical_fragment:kp,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:zp,lights_fragment_end:Vp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Kp,morphinstance_vertex:jp,morphcolor_vertex:Qp,morphnormal_vertex:e0,morphtarget_pars_vertex:t0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:a0,normal_vertex:o0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:d0,opaque_fragment:f0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:x0,dithering_pars_fragment:_0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:M0,shadowmap_vertex:S0,shadowmask_pars_fragment:w0,skinbase_vertex:T0,skinning_pars_vertex:E0,skinning_vertex:A0,skinnormal_vertex:C0,specularmap_fragment:R0,specularmap_pars_fragment:I0,tonemapping_fragment:P0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:F0,uv_vertex:k0,worldpos_vertex:O0,background_vert:B0,background_frag:z0,backgroundCube_vert:V0,backgroundCube_frag:H0,cube_vert:G0,cube_frag:W0,depth_vert:X0,depth_frag:q0,distanceRGBA_vert:Y0,distanceRGBA_frag:Z0,equirect_vert:J0,equirect_frag:$0,linedashed_vert:K0,linedashed_frag:j0,meshbasic_vert:Q0,meshbasic_frag:em,meshlambert_vert:tm,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:hm,meshtoon_vert:um,meshtoon_frag:dm,points_vert:fm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:xm,sprite_frag:_m},Pe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},jn={basic:{uniforms:qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:qt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:qt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:qt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:qt([Pe.points,Pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:qt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:qt([Pe.common,Pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:qt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:qt([Pe.sprite,Pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:qt([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:qt([Pe.lights,Pe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};jn.physical={uniforms:qt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Xo={r:0,b:0,g:0},ts=new jt,vm=new lt;function ym(i,e,t,n,s,r,a){let o=new We(0),c=r===!0?0:1,l,u,h=null,p=0,m=null;function _(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function M(w){let x=!1,v=_(w);v===null?f(o,c):v&&v.isColor&&(f(v,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(w,x){let v=_(x);v&&(v.isCubeTexture||v.mapping===qr)?(u===void 0&&(u=new Tt(new Ei(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:es(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ts.copy(x.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(ts)),u.material.toneMapped=ct.getTransfer(v.colorSpace)!==pt,(h!==v||p!==v.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,p=v.version,m=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Tt(new Ci(2,2),new Bn({name:"BackgroundMaterial",uniforms:es(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ct.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,m=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,x){w.getRGB(Xo,oc(i)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,x,a)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,x=1){o.set(w),c=x,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:M,addToRenderList:d,dispose:T}}function bm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(g,b,I,D,F){let B=!1,G=h(D,I,b);r!==G&&(r=G,l(r.object)),B=m(g,D,I,F),B&&_(g,D,I,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(g,b,I,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function u(g){return i.deleteVertexArray(g)}function h(g,b,I){let D=I.wireframe===!0,F=n[g.id];F===void 0&&(F={},n[g.id]=F);let B=F[b.id];B===void 0&&(B={},F[b.id]=B);let G=B[D];return G===void 0&&(G=p(c()),B[D]=G),G}function p(g){let b=[],I=[],D=[];for(let F=0;F<t;F++)b[F]=0,I[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:I,attributeDivisors:D,object:g,attributes:{},index:null}}function m(g,b,I,D){let F=r.attributes,B=b.attributes,G=0,ne=I.getAttributes();for(let X in ne)if(ne[X].location>=0){let ye=F[X],q=B[X];if(q===void 0&&(X==="instanceMatrix"&&g.instanceMatrix&&(q=g.instanceMatrix),X==="instanceColor"&&g.instanceColor&&(q=g.instanceColor)),ye===void 0||ye.attribute!==q||q&&ye.data!==q.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function _(g,b,I,D){let F={},B=b.attributes,G=0,ne=I.getAttributes();for(let X in ne)if(ne[X].location>=0){let ye=B[X];ye===void 0&&(X==="instanceMatrix"&&g.instanceMatrix&&(ye=g.instanceMatrix),X==="instanceColor"&&g.instanceColor&&(ye=g.instanceColor));let q={};q.attribute=ye,ye&&ye.data&&(q.data=ye.data),F[X]=q,G++}r.attributes=F,r.attributesNum=G,r.index=D}function M(){let g=r.newAttributes;for(let b=0,I=g.length;b<I;b++)g[b]=0}function d(g){f(g,0)}function f(g,b){let I=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;I[g]=1,D[g]===0&&(i.enableVertexAttribArray(g),D[g]=1),F[g]!==b&&(i.vertexAttribDivisor(g,b),F[g]=b)}function T(){let g=r.newAttributes,b=r.enabledAttributes;for(let I=0,D=b.length;I<D;I++)b[I]!==g[I]&&(i.disableVertexAttribArray(I),b[I]=0)}function w(g,b,I,D,F,B,G){G===!0?i.vertexAttribIPointer(g,b,I,F,B):i.vertexAttribPointer(g,b,I,D,F,B)}function x(g,b,I,D){M();let F=D.attributes,B=I.getAttributes(),G=b.defaultAttributeValues;for(let ne in B){let X=B[ne];if(X.location>=0){let oe=F[ne];if(oe===void 0&&(ne==="instanceMatrix"&&g.instanceMatrix&&(oe=g.instanceMatrix),ne==="instanceColor"&&g.instanceColor&&(oe=g.instanceColor)),oe!==void 0){let ye=oe.normalized,q=oe.itemSize,ce=e.get(oe);if(ce===void 0)continue;let xe=ce.buffer,V=ce.type,ae=ce.bytesPerElement,k=V===i.INT||V===i.UNSIGNED_INT||oe.gpuType===lo;if(oe.isInterleavedBufferAttribute){let O=oe.data,z=O.stride,j=oe.offset;if(O.isInstancedInterleavedBuffer){for(let Q=0;Q<X.locationSize;Q++)f(X.location+Q,O.meshPerAttribute);g.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Q=0;Q<X.locationSize;Q++)d(X.location+Q);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let Q=0;Q<X.locationSize;Q++)w(X.location+Q,q/X.locationSize,V,ye,z*ae,(j+q/X.locationSize*Q)*ae,k)}else{if(oe.isInstancedBufferAttribute){for(let O=0;O<X.locationSize;O++)f(X.location+O,oe.meshPerAttribute);g.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let O=0;O<X.locationSize;O++)d(X.location+O);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let O=0;O<X.locationSize;O++)w(X.location+O,q/X.locationSize,V,ye,q*ae,q/X.locationSize*O*ae,k)}}else if(G!==void 0){let ye=G[ne];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(X.location,ye);break;case 3:i.vertexAttrib3fv(X.location,ye);break;case 4:i.vertexAttrib4fv(X.location,ye);break;default:i.vertexAttrib1fv(X.location,ye)}}}}T()}function v(){R();for(let g in n){let b=n[g];for(let I in b){let D=b[I];for(let F in D)u(D[F].object),delete D[F];delete b[I]}delete n[g]}}function E(g){if(n[g.id]===void 0)return;let b=n[g.id];for(let I in b){let D=b[I];for(let F in D)u(D[F].object),delete D[F];delete b[I]}delete n[g.id]}function A(g){for(let b in n){let I=n[b];if(I[g.id]===void 0)continue;let D=I[g.id];for(let F in D)u(D[F].object),delete D[F];delete I[g.id]}}function R(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:d,disableUnusedAttributes:T}}function Mm(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];t.update(m,n,1)}function c(l,u,h,p){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)a(l[_],u[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,h);let _=0;for(let M=0;M<h;M++)_+=u[M]*p[M];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Sm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==An&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===Ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Vn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=_>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:v,maxSamples:E}}function wm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||n!==0||s;return s=p,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,m){let _=h.clippingPlanes,M=h.clipIntersection,d=h.clipShadows,f=i.get(h);if(!s||_===null||_.length===0||r&&!d)r?u(null):l();else{let T=r?0:n,w=T*4,x=f.clippingState||null;c.value=x,x=u(_,p,w,m);for(let v=0;v!==w;++v)x[v]=t[v];f.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,m,_){let M=h!==null?h.length:0,d=null;if(M!==0){if(d=c.value,_!==!0||d===null){let f=m+M*4,T=p.matrixWorldInverse;o.getNormalMatrix(T),(d===null||d.length<f)&&(d=new Float32Array(f));for(let w=0,x=m;w!==M;++w,x+=4)a.copy(h[w]).applyMatrix4(T,o),a.normal.toArray(d,x),d[x+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,d}}function Tm(i){let e=new WeakMap;function t(a,o){return o===ro?a.mapping=ji:o===ao&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ro||o===ao)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Oa(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Js=4,Lu=[.125,.215,.35,.446,.526,.582],ss=20,uc=new Ki,Du=new We,dc=null,fc=0,pc=0,mc=!1,is=(1+Math.sqrt(5))/2,Zs=1/is,Nu=[new H(-is,Zs,0),new H(is,Zs,0),new H(-Zs,0,is),new H(Zs,0,is),new H(0,is,-Zs),new H(0,is,Zs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Em=new H,Zo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Em}=r;dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dc,fc,pc),this._renderer.xr.enabled=mc,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Ws,format:An,colorSpace:Zi,depthBuffer:!1},s=Uu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Am(r)),this._blurMaterial=Cm(r,e,t)}return s}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,uc)}_sceneToCubeUV(e,t,n,s,r){let c=new nn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor(Du),h.toneMapping=di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let M=new hi({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),d=new Tt(new Ei,M),f=!1,T=e.background;T?T.isColor&&(M.color.copy(T),e.background=null,f=!0):(M.color.copy(Du),f=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):x===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));let v=this._cubeSize;qo(s,x*v,w>2?v:0,v,v),h.setRenderTarget(s),f&&h.render(d,c),h.render(e,c)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=m,h.autoClear=p,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ji||e.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;qo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,uc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nu[(s-r-1)%Nu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Tt(this._lodPlanes[s],l),p=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ss-1),M=r/_,d=isFinite(r)?1+Math.floor(u*M):ss;d>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ss}`);let f=[],T=0;for(let A=0;A<ss;++A){let R=A/M,y=Math.exp(-R*R/2);f.push(y),A===0?T+=y:A<d&&(T+=2*y)}for(let A=0;A<f.length;A++)f[A]=f[A]/T;p.envMap.value=e.texture,p.samples.value=d,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:w}=this;p.dTheta.value=_,p.mipInt.value=w-n;let x=this._sizeLods[s],v=3*x*(s>w-Js?s-w+Js:0),E=4*(this._cubeSize-x);qo(t,v,E,3*x,2*x),c.setRenderTarget(t),c.render(h,uc)}};function Am(i){let e=[],t=[],n=[],s=i,r=i-Js+1+Lu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Js?c=Lu[a-i+Js-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,M=3,d=2,f=1,T=new Float32Array(M*_*m),w=new Float32Array(d*_*m),x=new Float32Array(f*_*m);for(let E=0;E<m;E++){let A=E%3*2/3-1,R=E>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];T.set(y,M*_*E),w.set(p,d*_*E);let g=[E,E,E,E,E,E];x.set(g,f*_*E)}let v=new bt;v.setAttribute("position",new sn(T,M)),v.setAttribute("uv",new sn(w,d)),v.setAttribute("faceIndex",new sn(x,f)),e.push(v),s>Js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Uu(i,e,t){let n=new Yn(i,e,t);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cm(i,e,t){let n=new Float32Array(ss),s=new H(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Fu(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function ku(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function Rm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ro||c===ao,u=c===ji||c===Qi;if(l||u){let h=e.get(o),p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Zo(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Zo(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Im(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pm(i,e,t,n){let s={},r=new WeakMap;function a(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let m in p)e.update(p[m],i.ARRAY_BUFFER)}function l(h){let p=[],m=h.index,_=h.attributes.position,M=0;if(m!==null){let T=m.array;M=m.version;for(let w=0,x=T.length;w<x;w+=3){let v=T[w+0],E=T[w+1],A=T[w+2];p.push(v,E,E,A,A,v)}}else if(_!==void 0){let T=_.array;M=_.version;for(let w=0,x=T.length/3-1;w<x;w+=3){let v=w+0,E=w+1,A=w+2;p.push(v,E,E,A,A,v)}}else return;let d=new(ac(p)?Tr:wr)(p,1);d.version=M;let f=r.get(h);f&&e.remove(f),r.set(h,d)}function u(h){let p=r.get(h);if(p){let m=h.index;m!==null&&p.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Lm(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*a),t.update(m,n,1)}function l(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,p*a,_),t.update(m,n,_))}function u(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,_);let d=0;for(let f=0;f<_;f++)d+=m[f];t.update(d,n,1)}function h(p,m,_,M){if(_===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<p.length;f++)l(p[f]/a,m[f],M[f]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,M,0,_);let f=0;for(let T=0;T<_;T++)f+=m[T]*M[T];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Dm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Nm(i,e,t){let n=new WeakMap,s=new Pt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==h){let y=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],w=0;m===!0&&(w=1),_===!0&&(w=2),M===!0&&(w=3);let x=o.attributes.position.count*w,v=1;x>e.maxTextureSize&&(v=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*v*4*h),A=new Sr(E,x,v,h);A.type=Vn,A.needsUpdate=!0;let R=w*4;for(let g=0;g<h;g++){let b=d[g],I=f[g],D=T[g],F=x*v*4*g;for(let B=0;B<b.count;B++){let G=B*R;m===!0&&(s.fromBufferAttribute(b,B),E[F+G+0]=s.x,E[F+G+1]=s.y,E[F+G+2]=s.z,E[F+G+3]=0),_===!0&&(s.fromBufferAttribute(I,B),E[F+G+4]=s.x,E[F+G+5]=s.y,E[F+G+6]=s.z,E[F+G+7]=0),M===!0&&(s.fromBufferAttribute(D,B),E[F+G+8]=s.x,E[F+G+9]=s.y,E[F+G+10]=s.z,E[F+G+11]=D.itemSize===4?s.w:1)}}p={count:h,texture:A,size:new it(x,v)},n.set(o,p),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Um(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var nd=new Kt,Ou=new Lr(1,1),id=new Sr,sd=new Fa,rd=new Ar,Bu=[],zu=[],Vu=new Float32Array(16),Hu=new Float32Array(9),Gu=new Float32Array(4);function Ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $o(i,e){let t=zu[e];t===void 0&&(t=new Int32Array(e),zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ft(t,n))return;Gu.set(n),i.uniformMatrix2fv(this.addr,!1,Gu),kt(t,n)}}function Vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ft(t,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),kt(t,n)}}function Hm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ft(t,n))return;Vu.set(n),i.uniformMatrix4fv(this.addr,!1,Vu),kt(t,n)}}function Gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=nc,r=Ou):r=nd,t.setTexture2D(e||r,s)}function jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sd,s)}function Qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rd,s)}function eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||id,s)}function tg(i){switch(i){case 5126:return Fm;case 35664:return km;case 35665:return Om;case 35666:return Bm;case 35674:return zm;case 35675:return Vm;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Zm;case 36295:return Jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return eg}}function ng(i,e){i.uniform1fv(this.addr,e)}function ig(i,e){let t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function sg(i,e){let t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function rg(i,e){let t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function ag(i,e){let t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function og(i,e){let t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lg(i,e){let t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cg(i,e){i.uniform1iv(this.addr,e)}function hg(i,e){i.uniform2iv(this.addr,e)}function ug(i,e){i.uniform3iv(this.addr,e)}function dg(i,e){i.uniform4iv(this.addr,e)}function fg(i,e){i.uniform1uiv(this.addr,e)}function pg(i,e){i.uniform2uiv(this.addr,e)}function mg(i,e){i.uniform3uiv(this.addr,e)}function gg(i,e){i.uniform4uiv(this.addr,e)}function xg(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||nd,r[a])}function _g(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sd,r[a])}function vg(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||rd,r[a])}function yg(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||id,r[a])}function bg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}var xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tg(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bg(t.type)}},vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Wu(i,e){i.seq.push(e),i.map[e.id]=e}function Mg(i,e,t){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),a=gc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Wu(t,l===void 0?new xc(o,i,e):new _c(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new vc(o),Wu(t,h)),t=h}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Mg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Xu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sg=37297,wg=0;function Tg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var qu=new je;function Eg(i){ct._getMatrix(qu,ct.workingColorSpace,i);let e=`mat3( ${qu.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case yr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),o)}else return r}function Ag(i,e){let t=Eg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cg(i,e){let t;switch(e){case cu:t="Linear";break;case hu:t="Reinhard";break;case uu:t="Cineon";break;case du:t="ACESFilmic";break;case pu:t="AgX";break;case mu:t="Neutral";break;case fu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yo=new H;function Rg(){ct.getLuminanceCoefficients(Yo);let i=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Pg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function jr(i){return i!==""}function Zu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ju(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(Dg,Ug)}var Ng=new Map;function Ug(i,e){let t=tt[e];if(t===void 0){let n=Ng.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yc(t)}var Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(Fg,kg)}function kg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ku(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Og(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function Bg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Qi:e="ENVMAP_TYPE_CUBE";break;case qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qi&&(e="ENVMAP_MODE_REFRACTION"),e}function Vg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xr:e="ENVMAP_BLENDING_MULTIPLY";break;case ou:e="ENVMAP_BLENDING_MIX";break;case lu:e="ENVMAP_BLENDING_ADD";break}return e}function Hg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Og(t),l=Bg(t),u=zg(t),h=Vg(t),p=Hg(t),m=Ig(t),_=Pg(r),M=s.createProgram(),d,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jr).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jr).join(`
`),f.length>0&&(f+=`
`)):(d=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),f=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?tt.tonemapping_pars_fragment:"",t.toneMapping!==di?Cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Rg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=yc(a),a=Zu(a,t),a=Ju(a,t),o=yc(o),o=Zu(o,t),o=Ju(o,t),a=$u(a),o=$u(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=T+d+a,x=T+f+o,v=Xu(s,s.VERTEX_SHADER,w),E=Xu(s,s.FRAGMENT_SHADER,x);s.attachShader(M,v),s.attachShader(M,E),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function A(b){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(M)||"",D=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(E)||"",B=I.trim(),G=D.trim(),ne=F.trim(),X=!0,oe=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,v,E);else{let ye=Yu(s,v,"vertex"),q=Yu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+ye+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(G===""||ne==="")&&(oe=!1);oe&&(b.diagnostics={runnable:X,programLog:B,vertexShader:{log:G,prefix:d},fragmentShader:{log:ne,prefix:f}})}s.deleteShader(v),s.deleteShader(E),R=new $s(s,M),y=Lg(s,M)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(M,Sg)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wg++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=v,this.fragmentShader=E,this}var Wg=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mc(e),t.set(e,n)),n}},Mc=class{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}};function Xg(i,e,t,n,s,r,a){let o=new ks,c=new bc,l=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,g,b,I,D){let F=I.fog,B=D.geometry,G=y.isMeshStandardMaterial?I.environment:null,ne=(y.isMeshStandardMaterial?t:e).get(y.envMap||G),X=ne&&ne.mapping===qr?ne.image.height:null,oe=_[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let ye=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,q=ye!==void 0?ye.length:0,ce=0;B.morphAttributes.position!==void 0&&(ce=1),B.morphAttributes.normal!==void 0&&(ce=2),B.morphAttributes.color!==void 0&&(ce=3);let xe,V,ae,k;if(oe){let he=jn[oe];xe=he.vertexShader,V=he.fragmentShader}else xe=y.vertexShader,V=y.fragmentShader,c.update(y),ae=c.getVertexShaderID(y),k=c.getFragmentShaderID(y);let O=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),j=D.isInstancedMesh===!0,Q=D.isBatchedMesh===!0,le=!!y.map,Ue=!!y.matcap,L=!!ne,Xe=!!y.aoMap,Fe=!!y.lightMap,Re=!!y.bumpMap,Te=!!y.normalMap,Qe=!!y.displacementMap,be=!!y.emissiveMap,He=!!y.metalnessMap,ot=!!y.roughnessMap,et=y.anisotropy>0,P=y.clearcoat>0,C=y.dispersion>0,J=y.iridescence>0,re=y.sheen>0,ue=y.transmission>0,ee=et&&!!y.anisotropyMap,Le=P&&!!y.clearcoatMap,me=P&&!!y.clearcoatNormalMap,Ie=P&&!!y.clearcoatRoughnessMap,Oe=J&&!!y.iridescenceMap,ve=J&&!!y.iridescenceThicknessMap,Ee=re&&!!y.sheenColorMap,ke=re&&!!y.sheenRoughnessMap,Ae=!!y.specularMap,Se=!!y.specularColorMap,te=!!y.specularIntensityMap,U=ue&&!!y.transmissionMap,pe=ue&&!!y.thicknessMap,Me=!!y.gradientMap,De=!!y.alphaMap,fe=y.alphaTest>0,Z=!!y.alphaHash,Ce=!!y.extensions,K=di;y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(K=i.toneMapping);let se={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:V,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:k,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Q,batchingColor:Q&&D._colorsTexture!==null,instancing:j,instancingColor:j&&D.instanceColor!==null,instancingMorph:j&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Zi,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:Ue,envMap:L,envMapMode:L&&ne.mapping,envMapCubeUVHeight:X,aoMap:Xe,lightMap:Fe,bumpMap:Re,normalMap:Te,displacementMap:p&&Qe,emissiveMap:be,normalMapObjectSpace:Te&&y.normalMapType===vu,normalMapTangentSpace:Te&&y.normalMapType===Wo,metalnessMap:He,roughnessMap:ot,anisotropy:et,anisotropyMap:ee,clearcoat:P,clearcoatMap:Le,clearcoatNormalMap:me,clearcoatRoughnessMap:Ie,dispersion:C,iridescence:J,iridescenceMap:Oe,iridescenceThicknessMap:ve,sheen:re,sheenColorMap:Ee,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:Se,specularIntensityMap:te,transmission:ue,transmissionMap:U,thicknessMap:pe,gradientMap:Me,opaque:y.transparent===!1&&y.blending===qi&&y.alphaToCoverage===!1,alphaMap:De,alphaTest:fe,alphaHash:Z,combine:y.combine,mapUv:le&&M(y.map.channel),aoMapUv:Xe&&M(y.aoMap.channel),lightMapUv:Fe&&M(y.lightMap.channel),bumpMapUv:Re&&M(y.bumpMap.channel),normalMapUv:Te&&M(y.normalMap.channel),displacementMapUv:Qe&&M(y.displacementMap.channel),emissiveMapUv:be&&M(y.emissiveMap.channel),metalnessMapUv:He&&M(y.metalnessMap.channel),roughnessMapUv:ot&&M(y.roughnessMap.channel),anisotropyMapUv:ee&&M(y.anisotropyMap.channel),clearcoatMapUv:Le&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:me&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&M(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:ke&&M(y.sheenRoughnessMap.channel),specularMapUv:Ae&&M(y.specularMap.channel),specularColorMapUv:Se&&M(y.specularColorMap.channel),specularIntensityMapUv:te&&M(y.specularIntensityMap.channel),transmissionMapUv:U&&M(y.transmissionMap.channel),thicknessMapUv:pe&&M(y.thicknessMap.channel),alphaMapUv:De&&M(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Te||et),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(le||De),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:z,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ce,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===pt,decodeVideoTextureEmissive:be&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===an,flipSided:y.side===Qt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ce&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&y.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function f(y){let g=[];if(y.shaderID?g.push(y.shaderID):(g.push(y.customVertexShaderID),g.push(y.customFragmentShaderID)),y.defines!==void 0)for(let b in y.defines)g.push(b),g.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(T(g,y),w(g,y),g.push(i.outputColorSpace)),g.push(y.customProgramCacheKey),g.join()}function T(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)}function w(y,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let g=_[y.type],b;if(g){let I=jn[g];b=Iu.clone(I.uniforms)}else b=y.uniforms;return b}function v(y,g){let b;for(let I=0,D=u.length;I<D;I++){let F=u[I];if(F.cacheKey===g){b=F,++b.usedTimes;break}}return b===void 0&&(b=new Gg(i,g,y,r),u.push(b)),b}function E(y){if(--y.usedTimes===0){let g=u.indexOf(y);u[g]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function R(){c.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:x,acquireProgram:v,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:R}}function qg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ju(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,p,m,_,M,d){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:m,groupOrder:_,renderOrder:h.renderOrder,z:M,group:d},i[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=m,f.groupOrder=_,f.renderOrder=h.renderOrder,f.z=M,f.group=d),e++,f}function o(h,p,m,_,M,d){let f=a(h,p,m,_,M,d);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function c(h,p,m,_,M,d){let f=a(h,p,m,_,M,d);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,p){t.length>1&&t.sort(h||Yg),n.length>1&&n.sort(p||ju),s.length>1&&s.sort(p||ju)}function u(){for(let h=e,p=i.length;h<p;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Zg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qu,i.set(n,[a])):s>=r.length?(a=new Qu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new We};break;case"SpotLight":t={position:new H,direction:new H,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function $g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Kg=0;function jg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qg(i){let e=new Jg,t=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new lt,a=new lt;function o(l){let u=0,h=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,_=0,M=0,d=0,f=0,T=0,w=0,x=0,v=0,E=0,A=0;l.sort(jg);for(let y=0,g=l.length;y<g;y++){let b=l[y],I=b.color,D=b.intensity,F=b.distance,B=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=I.r*D,h+=I.g*D,p+=I.b*D;else if(b.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(b.sh.coefficients[G],D);A++}else if(b.isDirectionalLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let ne=b.shadow,X=t.get(b);X.shadowIntensity=ne.intensity,X.shadowBias=ne.bias,X.shadowNormalBias=ne.normalBias,X.shadowRadius=ne.radius,X.shadowMapSize=ne.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=b.shadow.matrix,T++}n.directional[m]=G,m++}else if(b.isSpotLight){let G=e.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(I).multiplyScalar(D),G.distance=F,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,n.spot[M]=G;let ne=b.shadow;if(b.map&&(n.spotLightMap[v]=b.map,v++,ne.updateMatrices(b),b.castShadow&&E++),n.spotLightMatrix[M]=ne.matrix,b.castShadow){let X=t.get(b);X.shadowIntensity=ne.intensity,X.shadowBias=ne.bias,X.shadowNormalBias=ne.normalBias,X.shadowRadius=ne.radius,X.shadowMapSize=ne.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=B,x++}M++}else if(b.isRectAreaLight){let G=e.get(b);G.color.copy(I).multiplyScalar(D),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),n.rectArea[d]=G,d++}else if(b.isPointLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let ne=b.shadow,X=t.get(b);X.shadowIntensity=ne.intensity,X.shadowBias=ne.bias,X.shadowNormalBias=ne.normalBias,X.shadowRadius=ne.radius,X.shadowMapSize=ne.mapSize,X.shadowCameraNear=ne.camera.near,X.shadowCameraFar=ne.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=b.shadow.matrix,w++}n.point[_]=G,_++}else if(b.isHemisphereLight){let G=e.get(b);G.skyColor.copy(b.color).multiplyScalar(D),G.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[f]=G,f++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==M||R.rectAreaLength!==d||R.hemiLength!==f||R.numDirectionalShadows!==T||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==v||R.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=d,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=m,R.pointLength=_,R.spotLength=M,R.rectAreaLength=d,R.hemiLength=f,R.numDirectionalShadows=T,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=v,R.numLightProbes=A,n.version=Kg++)}function c(l,u){let h=0,p=0,m=0,_=0,M=0,d=u.matrixWorldInverse;for(let f=0,T=l.length;f<T;f++){let w=l[f];if(w.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),h++}else if(w.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),m++}else if(w.isRectAreaLight){let x=n.rectArea[_];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(d),a.identity(),r.copy(w.matrixWorld),r.premultiply(d),a.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let x=n.hemi[M];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(d),M++}}}return{setup:o,setupView:c,state:n}}function ed(i){let e=new Qg(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function ex(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ed(i),e.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;function ix(i,e,t){let n=new Bs,s=new it,r=new it,a=new Pt,o=new za({depthPacking:_u}),c=new Va,l={},u=t.maxTextureSize,h={[oi]:Qt,[Qt]:oi,[an]:an},p=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:tx,fragmentShader:nx}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new bt;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Tt(_,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let f=this.type;this.render=function(E,A,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;let y=i.getRenderTarget(),g=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ui),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=f!==$n&&this.type===$n,F=f===$n&&this.type!==$n;for(let B=0,G=E.length;B<G;B++){let ne=E[B],X=ne.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let oe=X.getFrameExtents();if(s.multiply(oe),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,X.mapSize.y=r.y)),X.map===null||D===!0||F===!0){let q=this.type!==$n?{minFilter:rn,magFilter:rn}:{};X.map!==null&&X.map.dispose(),X.map=new Yn(s.x,s.y,q),X.map.texture.name=ne.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ye=X.getViewportCount();for(let q=0;q<ye;q++){let ce=X.getViewport(q);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),I.viewport(a),X.updateMatrices(ne,q),n=X.getFrustum(),x(A,R,X.camera,ne,this.type)}X.isPointLightShadow!==!0&&this.type===$n&&T(X,R),X.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(y,g,b)};function T(E,A){let R=e.update(M);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Yn(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,R,p,M,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,R,m,M,null)}function w(E,A,R,y){let g=null,b=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)g=b;else if(g=R.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=g.uuid,D=A.uuid,F=l[I];F===void 0&&(F={},l[I]=F);let B=F[D];B===void 0&&(B=g.clone(),F[D]=B,A.addEventListener("dispose",v)),g=B}if(g.visible=A.visible,g.wireframe=A.wireframe,y===$n?g.side=A.shadowSide!==null?A.shadowSide:A.side:g.side=A.shadowSide!==null?A.shadowSide:h[A.side],g.alphaMap=A.alphaMap,g.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,g.map=A.map,g.clipShadows=A.clipShadows,g.clippingPlanes=A.clippingPlanes,g.clipIntersection=A.clipIntersection,g.displacementMap=A.displacementMap,g.displacementScale=A.displacementScale,g.displacementBias=A.displacementBias,g.wireframeLinewidth=A.wireframeLinewidth,g.linewidth=A.linewidth,R.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let I=i.properties.get(g);I.light=R}return g}function x(E,A,R,y,g){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&g===$n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let D=e.update(E),F=E.material;if(Array.isArray(F)){let B=D.groups;for(let G=0,ne=B.length;G<ne;G++){let X=B[G],oe=F[X.materialIndex];if(oe&&oe.visible){let ye=w(E,oe,y,g);E.onBeforeShadow(i,E,A,R,D,ye,X),i.renderBufferDirect(R,null,D,ye,E,X),E.onAfterShadow(i,E,A,R,D,ye,X)}}}else if(F.visible){let B=w(E,F,y,g);E.onBeforeShadow(i,E,A,R,D,B,null),i.renderBufferDirect(R,null,D,B,E,null),E.onAfterShadow(i,E,A,R,D,B,null)}}let I=E.children;for(let D=0,F=I.length;D<F;D++)x(I[D],A,R,y,g)}function v(E){E.target.removeEventListener("dispose",v);for(let R in l){let y=l[R],g=E.target.uuid;g in y&&(y[g].dispose(),delete y[g])}}}var sx={[ja]:Qa,[eo]:io,[to]:so,[Yi]:no,[Qa]:ja,[io]:eo,[so]:to,[no]:Yi};function rx(i,e){function t(){let U=!1,pe=new Pt,Me=null,De=new Pt(0,0,0,0);return{setMask:function(fe){Me!==fe&&!U&&(i.colorMask(fe,fe,fe,fe),Me=fe)},setLocked:function(fe){U=fe},setClear:function(fe,Z,Ce,K,se){se===!0&&(fe*=K,Z*=K,Ce*=K),pe.set(fe,Z,Ce,K),De.equals(pe)===!1&&(i.clearColor(fe,Z,Ce,K),De.copy(pe))},reset:function(){U=!1,Me=null,De.set(-1,0,0,0)}}}function n(){let U=!1,pe=!1,Me=null,De=null,fe=null;return{setReversed:function(Z){if(pe!==Z){let Ce=e.get("EXT_clip_control");Z?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),pe=Z;let K=fe;fe=null,this.setClear(K)}},getReversed:function(){return pe},setTest:function(Z){Z?O(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(Z){Me!==Z&&!U&&(i.depthMask(Z),Me=Z)},setFunc:function(Z){if(pe&&(Z=sx[Z]),De!==Z){switch(Z){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case no:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case so:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=Z}},setLocked:function(Z){U=Z},setClear:function(Z){fe!==Z&&(pe&&(Z=1-Z),i.clearDepth(Z),fe=Z)},reset:function(){U=!1,Me=null,De=null,fe=null,pe=!1}}}function s(){let U=!1,pe=null,Me=null,De=null,fe=null,Z=null,Ce=null,K=null,se=null;return{setTest:function(he){U||(he?O(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(he){pe!==he&&!U&&(i.stencilMask(he),pe=he)},setFunc:function(he,_e,ze){(Me!==he||De!==_e||fe!==ze)&&(i.stencilFunc(he,_e,ze),Me=he,De=_e,fe=ze)},setOp:function(he,_e,ze){(Z!==he||Ce!==_e||K!==ze)&&(i.stencilOp(he,_e,ze),Z=he,Ce=_e,K=ze)},setLocked:function(he){U=he},setClear:function(he){se!==he&&(i.clearStencil(he),se=he)},reset:function(){U=!1,pe=null,Me=null,De=null,fe=null,Z=null,Ce=null,K=null,se=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},p=new WeakMap,m=[],_=null,M=!1,d=null,f=null,T=null,w=null,x=null,v=null,E=null,A=new We(0,0,0),R=0,y=!1,g=null,b=null,I=null,D=null,F=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ne=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=ne>=2);let oe=null,ye={},q=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),xe=new Pt().fromArray(q),V=new Pt().fromArray(ce);function ae(U,pe,Me,De){let fe=new Uint8Array(4),Z=i.createTexture();i.bindTexture(U,Z),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<Me;Ce++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(pe+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return Z}let k={};k[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(i.DEPTH_TEST),a.setFunc(Yi),Re(!1),Te(Xl),O(i.CULL_FACE),Xe(ui);function O(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function z(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function j(U,pe){return h[U]!==pe?(i.bindFramebuffer(U,pe),h[U]=pe,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pe),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Q(U,pe){let Me=m,De=!1;if(U){Me=p.get(pe),Me===void 0&&(Me=[],p.set(pe,Me));let fe=U.textures;if(Me.length!==fe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,Ce=fe.length;Z<Ce;Z++)Me[Z]=i.COLOR_ATTACHMENT0+Z;Me.length=fe.length,De=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,De=!0);De&&i.drawBuffers(Me)}function le(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let Ue={[Ti]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};Ue[qh]=i.MIN,Ue[Yh]=i.MAX;let L={[Zh]:i.ZERO,[Jh]:i.ONE,[$h]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[au]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(U,pe,Me,De,fe,Z,Ce,K,se,he){if(U===ui){M===!0&&(z(i.BLEND),M=!1);return}if(M===!1&&(O(i.BLEND),M=!0),U!==Gh){if(U!==d||he!==y){if((f!==Ti||x!==Ti)&&(i.blendEquation(i.FUNC_ADD),f=Ti,x=Ti),he)switch(U){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,w=null,v=null,E=null,A.set(0,0,0),R=0,d=U,y=he}return}fe=fe||pe,Z=Z||Me,Ce=Ce||De,(pe!==f||fe!==x)&&(i.blendEquationSeparate(Ue[pe],Ue[fe]),f=pe,x=fe),(Me!==T||De!==w||Z!==v||Ce!==E)&&(i.blendFuncSeparate(L[Me],L[De],L[Z],L[Ce]),T=Me,w=De,v=Z,E=Ce),(K.equals(A)===!1||se!==R)&&(i.blendColor(K.r,K.g,K.b,se),A.copy(K),R=se),d=U,y=!1}function Fe(U,pe){U.side===an?z(i.CULL_FACE):O(i.CULL_FACE);let Me=U.side===Qt;pe&&(Me=!Me),Re(Me),U.blending===qi&&U.transparent===!1?Xe(ui):Xe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let De=U.stencilWrite;o.setTest(De),De&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(U){g!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),g=U)}function Te(U){U!==zh?(O(i.CULL_FACE),U!==b&&(U===Xl?i.cullFace(i.BACK):U===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),b=U}function Qe(U){U!==I&&(G&&i.lineWidth(U),I=U)}function be(U,pe,Me){U?(O(i.POLYGON_OFFSET_FILL),(D!==pe||F!==Me)&&(i.polygonOffset(pe,Me),D=pe,F=Me)):z(i.POLYGON_OFFSET_FILL)}function He(U){U?O(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function ot(U){U===void 0&&(U=i.TEXTURE0+B-1),oe!==U&&(i.activeTexture(U),oe=U)}function et(U,pe,Me){Me===void 0&&(oe===null?Me=i.TEXTURE0+B-1:Me=oe);let De=ye[Me];De===void 0&&(De={type:void 0,texture:void 0},ye[Me]=De),(De.type!==U||De.texture!==pe)&&(oe!==Me&&(i.activeTexture(Me),oe=Me),i.bindTexture(U,pe||k[U]),De.type=U,De.texture=pe)}function P(){let U=ye[oe];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(U){xe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),xe.copy(U))}function ke(U){V.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),V.copy(U))}function Ae(U,pe){let Me=l.get(pe);Me===void 0&&(Me=new WeakMap,l.set(pe,Me));let De=Me.get(U);De===void 0&&(De=i.getUniformBlockIndex(pe,U.name),Me.set(U,De))}function Se(U,pe){let De=l.get(pe).get(U);c.get(pe)!==De&&(i.uniformBlockBinding(pe,De,U.__bindingPointIndex),c.set(pe,De))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},oe=null,ye={},h={},p=new WeakMap,m=[],_=null,M=!1,d=null,f=null,T=null,w=null,x=null,v=null,E=null,A=new We(0,0,0),R=0,y=!1,g=null,b=null,I=null,D=null,F=null,xe.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:O,disable:z,bindFramebuffer:j,drawBuffers:Q,useProgram:le,setBlending:Xe,setMaterial:Fe,setFlipSided:Re,setCullFace:Te,setLineWidth:Qe,setPolygonOffset:be,setScissorTest:He,activeTexture:ot,bindTexture:et,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:J,texImage2D:Oe,texImage3D:ve,updateUBOMapping:Ae,uniformBlockBinding:Se,texStorage2D:me,texStorage3D:Ie,texSubImage2D:re,texSubImage3D:ue,compressedTexSubImage2D:ee,compressedTexSubImage3D:Le,scissor:Ee,viewport:ke,reset:te}}function ax(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,u=new WeakMap,h,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,C){return m?new OffscreenCanvas(P,C):Mr("canvas")}function M(P,C,J){let re=1,ue=et(P);if((ue.width>J||ue.height>J)&&(re=J/Math.max(ue.width,ue.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ee=Math.floor(re*ue.width),Le=Math.floor(re*ue.height);h===void 0&&(h=_(ee,Le));let me=C?_(ee,Le):h;return me.width=ee,me.height=Le,me.getContext("2d").drawImage(P,0,0,ee,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ee+"x"+Le+")."),me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function d(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,C,J,re,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=C;if(C===i.RED&&(J===i.FLOAT&&(ee=i.R32F),J===i.HALF_FLOAT&&(ee=i.R16F),J===i.UNSIGNED_BYTE&&(ee=i.R8)),C===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.R8UI),J===i.UNSIGNED_SHORT&&(ee=i.R16UI),J===i.UNSIGNED_INT&&(ee=i.R32UI),J===i.BYTE&&(ee=i.R8I),J===i.SHORT&&(ee=i.R16I),J===i.INT&&(ee=i.R32I)),C===i.RG&&(J===i.FLOAT&&(ee=i.RG32F),J===i.HALF_FLOAT&&(ee=i.RG16F),J===i.UNSIGNED_BYTE&&(ee=i.RG8)),C===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.RG8UI),J===i.UNSIGNED_SHORT&&(ee=i.RG16UI),J===i.UNSIGNED_INT&&(ee=i.RG32UI),J===i.BYTE&&(ee=i.RG8I),J===i.SHORT&&(ee=i.RG16I),J===i.INT&&(ee=i.RG32I)),C===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),J===i.UNSIGNED_INT&&(ee=i.RGB32UI),J===i.BYTE&&(ee=i.RGB8I),J===i.SHORT&&(ee=i.RGB16I),J===i.INT&&(ee=i.RGB32I)),C===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),J===i.UNSIGNED_INT&&(ee=i.RGBA32UI),J===i.BYTE&&(ee=i.RGBA8I),J===i.SHORT&&(ee=i.RGBA16I),J===i.INT&&(ee=i.RGBA32I)),C===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),C===i.RGBA){let Le=ue?yr:ct.getTransfer(re);J===i.FLOAT&&(ee=i.RGBA32F),J===i.HALF_FLOAT&&(ee=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ee=Le===pt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(P,C){let J;return P?C===null||C===Pi||C===Xs?J=i.DEPTH24_STENCIL8:C===Vn?J=i.DEPTH32F_STENCIL8:C===Gs&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Pi||C===Xs?J=i.DEPTH_COMPONENT24:C===Vn?J=i.DEPTH_COMPONENT32F:C===Gs&&(J=i.DEPTH_COMPONENT16),J}function v(P,C){return d(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==$t?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function E(P){let C=P.target;C.removeEventListener("dispose",E),R(C),C.isVideoTexture&&u.delete(C)}function A(P){let C=P.target;C.removeEventListener("dispose",A),g(C)}function R(P){let C=n.get(P);if(C.__webglInit===void 0)return;let J=P.source,re=p.get(J);if(re){let ue=re[C.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&y(P),Object.keys(re).length===0&&p.delete(J)}n.remove(P)}function y(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let J=P.source,re=p.get(J);delete re[C.__cacheKey],a.memory.textures--}function g(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(C.__webglFramebuffer[re]))for(let ue=0;ue<C.__webglFramebuffer[re].length;ue++)i.deleteFramebuffer(C.__webglFramebuffer[re][ue]);else i.deleteFramebuffer(C.__webglFramebuffer[re]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[re])}else{if(Array.isArray(C.__webglFramebuffer))for(let re=0;re<C.__webglFramebuffer.length;re++)i.deleteFramebuffer(C.__webglFramebuffer[re]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let re=0;re<C.__webglColorRenderbuffer.length;re++)C.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[re]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let J=P.textures;for(let re=0,ue=J.length;re<ue;re++){let ee=n.get(J[re]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(J[re])}n.remove(P)}let b=0;function I(){b=0}function D(){let P=b;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),b+=1,P}function F(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function B(P,C){let J=n.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){let re=P.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(J,P,C);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+C)}function G(P,C){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){k(J,P,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+C)}function ne(P,C){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){k(J,P,C);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+C)}function X(P,C){let J=n.get(P);if(P.version>0&&J.__version!==P.version){O(J,P,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+C)}let oe={[Ps]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},ye={[rn]:i.NEAREST,[gu]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},q={[yu]:i.NEVER,[Eu]:i.ALWAYS,[bu]:i.LESS,[nc]:i.LEQUAL,[Mu]:i.EQUAL,[Tu]:i.GEQUAL,[Su]:i.GREATER,[wu]:i.NOTEQUAL};function ce(P,C){if(C.type===Vn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===$t||C.magFilter===oo||C.magFilter===Yr||C.magFilter===Kn||C.minFilter===$t||C.minFilter===oo||C.minFilter===Yr||C.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,oe[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,oe[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,oe[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ye[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ye[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,q[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===rn||C.minFilter!==Yr&&C.minFilter!==Kn||C.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function xe(P,C){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",E));let re=C.source,ue=p.get(re);ue===void 0&&(ue={},p.set(re,ue));let ee=F(C);if(ee!==P.__cacheKey){ue[ee]===void 0&&(ue[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ue[ee].usedTimes++;let Le=ue[P.__cacheKey];Le!==void 0&&(ue[P.__cacheKey].usedTimes--,Le.usedTimes===0&&y(C)),P.__cacheKey=ee,P.__webglTexture=ue[ee].texture}return J}function V(P,C,J){return Math.floor(Math.floor(P/J)/C)}function ae(P,C,J,re){let ee=P.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,J,re,C.data);else{ee.sort((ve,Ee)=>ve.start-Ee.start);let Le=0;for(let ve=1;ve<ee.length;ve++){let Ee=ee[Le],ke=ee[ve],Ae=Ee.start+Ee.count,Se=V(ke.start,C.width,4),te=V(Ee.start,C.width,4);ke.start<=Ae+1&&Se===te&&V(ke.start+ke.count-1,C.width,4)===Se?Ee.count=Math.max(Ee.count,ke.start+ke.count-Ee.start):(++Le,ee[Le]=ke)}ee.length=Le+1;let me=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ve=0,Ee=ee.length;ve<Ee;ve++){let ke=ee[ve],Ae=Math.floor(ke.start/4),Se=Math.ceil(ke.count/4),te=Ae%C.width,U=Math.floor(Ae/C.width),pe=Se,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,te,U,pe,Me,J,re,C.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function k(P,C,J){let re=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(re=i.TEXTURE_3D);let ue=xe(P,C),ee=C.source;t.bindTexture(re,P.__webglTexture,i.TEXTURE0+J);let Le=n.get(ee);if(ee.version!==Le.__version||ue===!0){t.activeTexture(i.TEXTURE0+J);let me=ct.getPrimaries(ct.workingColorSpace),Ie=C.colorSpace===fi?null:ct.getPrimaries(C.colorSpace),Oe=C.colorSpace===fi||me===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ve=M(C.image,!1,s.maxTextureSize);ve=ot(C,ve);let Ee=r.convert(C.format,C.colorSpace),ke=r.convert(C.type),Ae=w(C.internalFormat,Ee,ke,C.colorSpace,C.isVideoTexture);ce(re,C);let Se,te=C.mipmaps,U=C.isVideoTexture!==!0,pe=Le.__version===void 0||ue===!0,Me=ee.dataReady,De=v(C,ve);if(C.isDepthTexture)Ae=x(C.format===qs,C.type),pe&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ae,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ve.width,ve.height,0,Ee,ke,null));else if(C.isDataTexture)if(te.length>0){U&&pe&&t.texStorage2D(i.TEXTURE_2D,De,Ae,te[0].width,te[0].height);for(let fe=0,Z=te.length;fe<Z;fe++)Se=te[fe],U?Me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Se.width,Se.height,Ee,ke,Se.data):t.texImage2D(i.TEXTURE_2D,fe,Ae,Se.width,Se.height,0,Ee,ke,Se.data);C.generateMipmaps=!1}else U?(pe&&t.texStorage2D(i.TEXTURE_2D,De,Ae,ve.width,ve.height),Me&&ae(C,ve,Ee,ke)):t.texImage2D(i.TEXTURE_2D,0,Ae,ve.width,ve.height,0,Ee,ke,ve.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){U&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Ae,te[0].width,te[0].height,ve.depth);for(let fe=0,Z=te.length;fe<Z;fe++)if(Se=te[fe],C.format!==An)if(Ee!==null)if(U){if(Me)if(C.layerUpdates.size>0){let Ce=hc(Se.width,Se.height,C.format,C.type);for(let K of C.layerUpdates){let se=Se.data.subarray(K*Ce/Se.data.BYTES_PER_ELEMENT,(K+1)*Ce/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,K,Se.width,Se.height,1,Ee,se)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,ve.depth,Ee,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Ae,Se.width,Se.height,ve.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,ve.depth,Ee,ke,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Ae,Se.width,Se.height,ve.depth,0,Ee,ke,Se.data)}else{U&&pe&&t.texStorage2D(i.TEXTURE_2D,De,Ae,te[0].width,te[0].height);for(let fe=0,Z=te.length;fe<Z;fe++)Se=te[fe],C.format!==An?Ee!==null?U?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Se.width,Se.height,Ee,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Ae,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Se.width,Se.height,Ee,ke,Se.data):t.texImage2D(i.TEXTURE_2D,fe,Ae,Se.width,Se.height,0,Ee,ke,Se.data)}else if(C.isDataArrayTexture)if(U){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Ae,ve.width,ve.height,ve.depth),Me)if(C.layerUpdates.size>0){let fe=hc(ve.width,ve.height,C.format,C.type);for(let Z of C.layerUpdates){let Ce=ve.data.subarray(Z*fe/ve.data.BYTES_PER_ELEMENT,(Z+1)*fe/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ve.width,ve.height,1,Ee,ke,Ce)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ee,ke,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ve.width,ve.height,ve.depth,0,Ee,ke,ve.data);else if(C.isData3DTexture)U?(pe&&t.texStorage3D(i.TEXTURE_3D,De,Ae,ve.width,ve.height,ve.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ee,ke,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ve.width,ve.height,ve.depth,0,Ee,ke,ve.data);else if(C.isFramebufferTexture){if(pe)if(U)t.texStorage2D(i.TEXTURE_2D,De,Ae,ve.width,ve.height);else{let fe=ve.width,Z=ve.height;for(let Ce=0;Ce<De;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ae,fe,Z,0,Ee,ke,null),fe>>=1,Z>>=1}}else if(te.length>0){if(U&&pe){let fe=et(te[0]);t.texStorage2D(i.TEXTURE_2D,De,Ae,fe.width,fe.height)}for(let fe=0,Z=te.length;fe<Z;fe++)Se=te[fe],U?Me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ee,ke,Se):t.texImage2D(i.TEXTURE_2D,fe,Ae,Ee,ke,Se);C.generateMipmaps=!1}else if(U){if(pe){let fe=et(ve);t.texStorage2D(i.TEXTURE_2D,De,Ae,fe.width,fe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,ke,ve)}else t.texImage2D(i.TEXTURE_2D,0,Ae,Ee,ke,ve);d(C)&&f(re),Le.__version=ee.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function O(P,C,J){if(C.image.length!==6)return;let re=xe(P,C),ue=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);let ee=n.get(ue);if(ue.version!==ee.__version||re===!0){t.activeTexture(i.TEXTURE0+J);let Le=ct.getPrimaries(ct.workingColorSpace),me=C.colorSpace===fi?null:ct.getPrimaries(C.colorSpace),Ie=C.colorSpace===fi||Le===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Oe=C.isCompressedTexture||C.image[0].isCompressedTexture,ve=C.image[0]&&C.image[0].isDataTexture,Ee=[];for(let Z=0;Z<6;Z++)!Oe&&!ve?Ee[Z]=M(C.image[Z],!0,s.maxCubemapSize):Ee[Z]=ve?C.image[Z].image:C.image[Z],Ee[Z]=ot(C,Ee[Z]);let ke=Ee[0],Ae=r.convert(C.format,C.colorSpace),Se=r.convert(C.type),te=w(C.internalFormat,Ae,Se,C.colorSpace),U=C.isVideoTexture!==!0,pe=ee.__version===void 0||re===!0,Me=ue.dataReady,De=v(C,ke);ce(i.TEXTURE_CUBE_MAP,C);let fe;if(Oe){U&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,te,ke.width,ke.height);for(let Z=0;Z<6;Z++){fe=Ee[Z].mipmaps;for(let Ce=0;Ce<fe.length;Ce++){let K=fe[Ce];C.format!==An?Ae!==null?U?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce,0,0,K.width,K.height,Ae,K.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce,te,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce,0,0,K.width,K.height,Ae,Se,K.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce,te,K.width,K.height,0,Ae,Se,K.data)}}}else{if(fe=C.mipmaps,U&&pe){fe.length>0&&De++;let Z=et(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,te,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ve){U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ee[Z].width,Ee[Z].height,Ae,Se,Ee[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,te,Ee[Z].width,Ee[Z].height,0,Ae,Se,Ee[Z].data);for(let Ce=0;Ce<fe.length;Ce++){let se=fe[Ce].image[Z].image;U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce+1,0,0,se.width,se.height,Ae,Se,se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce+1,te,se.width,se.height,0,Ae,Se,se.data)}}else{U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ae,Se,Ee[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,te,Ae,Se,Ee[Z]);for(let Ce=0;Ce<fe.length;Ce++){let K=fe[Ce];U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce+1,0,0,Ae,Se,K.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce+1,te,Ae,Se,K.image[Z])}}}d(C)&&f(i.TEXTURE_CUBE_MAP),ee.__version=ue.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function z(P,C,J,re,ue,ee){let Le=r.convert(J.format,J.colorSpace),me=r.convert(J.type),Ie=w(J.internalFormat,Le,me,J.colorSpace),Oe=n.get(C),ve=n.get(J);if(ve.__renderTarget=C,!Oe.__hasExternalTextures){let Ee=Math.max(1,C.width>>ee),ke=Math.max(1,C.height>>ee);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ee,Ie,Ee,ke,C.depth,0,Le,me,null):t.texImage2D(ue,ee,Ie,Ee,ke,0,Le,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),be(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ue,ve.__webglTexture,0,Qe(C)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ue,ve.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(P,C,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let re=C.depthTexture,ue=re&&re.isDepthTexture?re.type:null,ee=x(C.stencilBuffer,ue),Le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=Qe(C);be(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ee,C.width,C.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ee,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,P)}else{let re=C.textures;for(let ue=0;ue<re.length;ue++){let ee=re[ue],Le=r.convert(ee.format,ee.colorSpace),me=r.convert(ee.type),Ie=w(ee.internalFormat,Le,me,ee.colorSpace),Oe=Qe(C);J&&be(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ie,C.width,C.height):be(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(C.depthTexture);re.__renderTarget=C,(!re.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),B(C.depthTexture,0);let ue=re.__webglTexture,ee=Qe(C);if(C.depthTexture.format===Ls)be(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(C.depthTexture.format===qs)be(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function le(P){let C=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),re){let ue=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,re.removeEventListener("dispose",ue)};re.addEventListener("dispose",ue),C.__depthDisposeCallback=ue}C.__boundDepthTexture=re}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let re=P.texture.mipmaps;re&&re.length>0?Q(C.__webglFramebuffer[0],P):Q(C.__webglFramebuffer,P)}else if(J){C.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[re]),C.__webglDepthbuffer[re]===void 0)C.__webglDepthbuffer[re]=i.createRenderbuffer(),j(C.__webglDepthbuffer[re],P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=C.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ee)}}else{let re=P.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),j(C.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(P,C,J){let re=n.get(P);C!==void 0&&z(re.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&le(P)}function L(P){let C=P.texture,J=n.get(P),re=n.get(C);P.addEventListener("dispose",A);let ue=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Le=ue.length>1;if(Le||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=C.version,a.memory.textures++),ee){J.__webglFramebuffer=[];for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[me]=[];for(let Ie=0;Ie<C.mipmaps.length;Ie++)J.__webglFramebuffer[me][Ie]=i.createFramebuffer()}else J.__webglFramebuffer[me]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)J.__webglFramebuffer[me]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Le)for(let me=0,Ie=ue.length;me<Ie;me++){let Oe=n.get(ue[me]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&be(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let me=0;me<ue.length;me++){let Ie=ue[me];J.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[me]);let Oe=r.convert(Ie.format,Ie.colorSpace),ve=r.convert(Ie.type),Ee=w(Ie.internalFormat,Oe,ve,Ie.colorSpace,P.isXRRenderTarget===!0),ke=Qe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ee,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,J.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),j(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ce(i.TEXTURE_CUBE_MAP,C);for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ie=0;Ie<C.mipmaps.length;Ie++)z(J.__webglFramebuffer[me][Ie],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie);else z(J.__webglFramebuffer[me],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);d(C)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let me=0,Ie=ue.length;me<Ie;me++){let Oe=ue[me],ve=n.get(Oe),Ee=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ee=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ve.__webglTexture),ce(Ee,Oe),z(J.__webglFramebuffer,P,Oe,i.COLOR_ATTACHMENT0+me,Ee,0),d(Oe)&&f(Ee)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,re.__webglTexture),ce(me,C),C.mipmaps&&C.mipmaps.length>0)for(let Ie=0;Ie<C.mipmaps.length;Ie++)z(J.__webglFramebuffer[Ie],P,C,i.COLOR_ATTACHMENT0,me,Ie);else z(J.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,me,0);d(C)&&f(me),t.unbindTexture()}P.depthBuffer&&le(P)}function Xe(P){let C=P.textures;for(let J=0,re=C.length;J<re;J++){let ue=C[J];if(d(ue)){let ee=T(P),Le=n.get(ue).__webglTexture;t.bindTexture(ee,Le),f(ee),t.unbindTexture()}}}let Fe=[],Re=[];function Te(P){if(P.samples>0){if(be(P)===!1){let C=P.textures,J=P.width,re=P.height,ue=i.COLOR_BUFFER_BIT,ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(P),me=C.length>1;if(me)for(let Oe=0;Oe<C.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ie=P.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Oe=0;Oe<C.length;Oe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Oe]);let ve=n.get(C[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,J,re,0,0,J,re,ue,i.NEAREST),c===!0&&(Fe.length=0,Re.length=0,Fe.push(i.COLOR_ATTACHMENT0+Oe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Fe.push(ee),Re.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Oe=0;Oe<C.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Oe]);let ve=n.get(C[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Qe(P){return Math.min(s.maxSamples,P.samples)}function be(P){let C=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function He(P){let C=a.render.frame;u.get(P)!==C&&(u.set(P,C),P.update())}function ot(P,C){let J=P.colorSpace,re=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Zi&&J!==fi&&(ct.getTransfer(J)===pt?(re!==An||ue!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=ne,this.setTextureCube=X,this.rebindTextures=Ue,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=z,this.useMultisampledRTT=be}function ox(i,e){function t(n,s=fi){let r,a=ct.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===$l)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===lo)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Ws)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===ec)return i.RGB;if(n===An)return i.RGBA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===qs)return i.DEPTH_STENCIL;if(n===uo)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===tc)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===$r||n===Kr)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===xo||n===_o||n===vo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yo||n===bo||n===Mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yo||n===bo)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===So||n===wo||n===To||n===Eo||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Oo||n===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===Vo||n===Ho||n===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,p=null,m=null,_=null,M=typeof XRWebGLBinding<"u",d=new Sc,f={},T=t.getContextAttributes(),w=null,x=null,v=[],E=[],A=new it,R=null,y=new nn;y.viewport=new Pt;let g=new nn;g.viewport=new Pt;let b=[y,g],I=new Ka,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let O=v[k];return O===void 0&&(O=new Os,v[k]=O),O.getTargetRaySpace()},this.getControllerGrip=function(k){let O=v[k];return O===void 0&&(O=new Os,v[k]=O),O.getGripSpace()},this.getHand=function(k){let O=v[k];return O===void 0&&(O=new Os,v[k]=O),O.getHandSpace()};function B(k){let O=E.indexOf(k.inputSource);if(O===-1)return;let z=v[O];z!==void 0&&(z.update(k.inputSource,k.frame,l||a),z.dispatchEvent({type:k.type,data:k.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ne);for(let k=0;k<v.length;k++){let O=E[k];O!==null&&(E[k]=null,v[k].disconnect(O))}D=null,F=null,d.reset();for(let k in f)delete f[k];e.setRenderTarget(w),m=null,p=null,h=null,s=null,x=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ne),T.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,j=null,Q=null;T.depth&&(Q=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=T.stencil?qs:Ls,j=T.stencil?Xs:Pi);let le={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(le),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Yn(p.textureWidth,p.textureHeight,{format:An,type:zn,depthTexture:new Lr(p.textureWidth,p.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let z={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Yn(m.framebufferWidth,m.framebufferHeight,{format:An,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ne(k){for(let O=0;O<k.removed.length;O++){let z=k.removed[O],j=E.indexOf(z);j>=0&&(E[j]=null,v[j].disconnect(z))}for(let O=0;O<k.added.length;O++){let z=k.added[O],j=E.indexOf(z);if(j===-1){for(let le=0;le<v.length;le++)if(le>=E.length){E.push(z),j=le;break}else if(E[le]===null){E[le]=z,j=le;break}if(j===-1)break}let Q=v[j];Q&&Q.connect(z)}}let X=new H,oe=new H;function ye(k,O,z){X.setFromMatrixPosition(O.matrixWorld),oe.setFromMatrixPosition(z.matrixWorld);let j=X.distanceTo(oe),Q=O.projectionMatrix.elements,le=z.projectionMatrix.elements,Ue=Q[14]/(Q[10]-1),L=Q[14]/(Q[10]+1),Xe=(Q[9]+1)/Q[5],Fe=(Q[9]-1)/Q[5],Re=(Q[8]-1)/Q[0],Te=(le[8]+1)/le[0],Qe=Ue*Re,be=Ue*Te,He=j/(-Re+Te),ot=He*-Re;if(O.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ot),k.translateZ(He),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Q[10]===-1)k.projectionMatrix.copy(O.projectionMatrix),k.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let et=Ue+He,P=L+He,C=Qe-ot,J=be+(j-ot),re=Xe*L/P*et,ue=Fe*L/P*et;k.projectionMatrix.makePerspective(C,J,re,ue,et,P),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function q(k,O){O===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(O.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let O=k.near,z=k.far;d.texture!==null&&(d.depthNear>0&&(O=d.depthNear),d.depthFar>0&&(z=d.depthFar)),I.near=g.near=y.near=O,I.far=g.far=y.far=z,(D!==I.near||F!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,F=I.far),I.layers.mask=k.layers.mask|6,y.layers.mask=I.layers.mask&3,g.layers.mask=I.layers.mask&5;let j=k.parent,Q=I.cameras;q(I,j);for(let le=0;le<Q.length;le++)q(Q[le],j);Q.length===2?ye(I,y,g):I.projectionMatrix.copy(y.projectionMatrix),ce(k,I,j)};function ce(k,O,z){z===null?k.matrix.copy(O.matrixWorld):(k.matrix.copy(z.matrixWorld),k.matrix.invert(),k.matrix.multiply(O.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(O.projectionMatrix),k.projectionMatrixInverse.copy(O.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ds*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(k){c=k,p!==null&&(p.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(k){return f[k]};let xe=null;function V(k,O){if(u=O.getViewerPose(l||a),_=O,u!==null){let z=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let j=!1;z.length!==I.cameras.length&&(I.cameras.length=0,j=!0);for(let L=0;L<z.length;L++){let Xe=z[L],Fe=null;if(m!==null)Fe=m.getViewport(Xe);else{let Te=h.getViewSubImage(p,Xe);Fe=Te.viewport,L===0&&(e.setRenderTargetTextures(x,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(x))}let Re=b[L];Re===void 0&&(Re=new nn,Re.layers.enable(L),Re.viewport=new Pt,b[L]=Re),Re.matrix.fromArray(Xe.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Xe.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),L===0&&(I.matrix.copy(Re.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),j===!0&&I.cameras.push(Re)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let L=h.getDepthInformation(z[0]);L&&L.isValid&&L.texture&&d.init(L,s.renderState)}if(Q&&Q.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<z.length;L++){let Xe=z[L].camera;if(Xe){let Fe=f[Xe];Fe||(Fe=new Dr,f[Xe]=Fe);let Re=h.getCameraImage(Xe);Fe.sourceTexture=Re}}}}for(let z=0;z<v.length;z++){let j=E[z],Q=v[z];j!==null&&Q!==void 0&&Q.update(j,O,l||a)}xe&&xe(k,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),_=null}let ae=new td;ae.setAnimationLoop(V),this.setAnimationLoop=function(k){xe=k},this.dispose=function(){}}},ns=new jt,hx=new lt;function ux(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,oc(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,T,w,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(d,f):f.isMeshToonMaterial?(r(d,f),h(d,f)):f.isMeshPhongMaterial?(r(d,f),u(d,f)):f.isMeshStandardMaterial?(r(d,f),p(d,f),f.isMeshPhysicalMaterial&&m(d,f,x)):f.isMeshMatcapMaterial?(r(d,f),_(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),M(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?c(d,f,T,w):f.isSpriteMaterial?l(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Qt&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Qt&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let T=e.get(f),w=T.envMap,x=T.envMapRotation;w&&(d.envMap.value=w,ns.copy(x),ns.x*=-1,ns.y*=-1,ns.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),d.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(ns)),d.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,T,w){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*T,d.scale.value=w*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function h(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,T){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qt&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=T.texture,d.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,f){f.matcap&&(d.matcap.value=f.matcap)}function M(d,f){let T=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(T.matrixWorld),d.nearDistance.value=T.shadow.camera.near,d.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,w){let x=w.program;n.uniformBlockBinding(T,x)}function l(T,w){let x=s[T.id];x===void 0&&(_(T),x=u(T),s[T.id]=x,T.addEventListener("dispose",d));let v=w.program;n.updateUBOMapping(T,v);let E=e.render.frame;r[T.id]!==E&&(p(T),r[T.id]=E)}function u(T){let w=h();T.__bindingPointIndex=w;let x=i.createBuffer(),v=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function h(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){let w=s[T.id],x=T.uniforms,v=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,A=x.length;E<A;E++){let R=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,g=R.length;y<g;y++){let b=R[y];if(m(b,E,y,v)===!0){let I=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],F=0;for(let B=0;B<D.length;B++){let G=D[B],ne=M(G);typeof G=="number"||typeof G=="boolean"?(b.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,I+F,b.__data)):G.isMatrix3?(b.__data[0]=G.elements[0],b.__data[1]=G.elements[1],b.__data[2]=G.elements[2],b.__data[3]=0,b.__data[4]=G.elements[3],b.__data[5]=G.elements[4],b.__data[6]=G.elements[5],b.__data[7]=0,b.__data[8]=G.elements[6],b.__data[9]=G.elements[7],b.__data[10]=G.elements[8],b.__data[11]=0):(G.toArray(b.__data,F),F+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,w,x,v){let E=T.value,A=w+"_"+x;if(v[A]===void 0)return typeof E=="number"||typeof E=="boolean"?v[A]=E:v[A]=E.clone(),!0;{let R=v[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return v[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function _(T){let w=T.uniforms,x=0,v=16;for(let A=0,R=w.length;A<R;A++){let y=Array.isArray(w[A])?w[A]:[w[A]];for(let g=0,b=y.length;g<b;g++){let I=y[g],D=Array.isArray(I.value)?I.value:[I.value];for(let F=0,B=D.length;F<B;F++){let G=D[F],ne=M(G),X=x%v,oe=X%ne.boundary,ye=X+oe;x+=oe,ye!==0&&v-ye<ne.storage&&(x+=v-ye),I.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=ne.storage}}}let E=x%v;return E>0&&(x+=v-E),T.__size=x,T.__cache={},this}function M(T){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function d(T){let w=T.target;w.removeEventListener("dispose",d);let x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Jo=class{constructor(e={}){let{canvas:t=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),M=new Int32Array(4),d=null,f=null,T=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,v=!1;this._outputColorSpace=xn;let E=0,A=0,R=null,y=-1,g=null,b=new Pt,I=new Pt,D=null,F=new We(0),B=0,G=t.width,ne=t.height,X=1,oe=null,ye=null,q=new Pt(0,0,G,ne),ce=new Pt(0,0,G,ne),xe=!1,V=new Bs,ae=!1,k=!1,O=new lt,z=new H,j=new Pt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function Ue(){return R===null?X:1}let L=n;function Xe(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",fe,!1),L===null){let N="webgl2";if(L=Xe(N,S),L===null)throw Xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Fe,Re,Te,Qe,be,He,ot,et,P,C,J,re,ue,ee,Le,me,Ie,Oe,ve,Ee,ke,Ae,Se,te;function U(){Fe=new Im(L),Fe.init(),Ae=new ox(L,Fe),Re=new Sm(L,Fe,e,Ae),Te=new rx(L,Fe),Re.reversedDepthBuffer&&p&&Te.buffers.depth.setReversed(!0),Qe=new Dm(L),be=new qg,He=new ax(L,Fe,Te,be,Re,Ae,Qe),ot=new Tm(x),et=new Rm(x),P=new Bf(L),Se=new bm(L,P),C=new Pm(L,P,Qe,Se),J=new Um(L,C,P,Qe),ve=new Nm(L,Re,He),me=new wm(be),re=new Xg(x,ot,et,Fe,Re,Se,me),ue=new ux(x,be),ee=new Zg,Le=new ex(Fe),Oe=new ym(x,ot,et,Te,J,m,c),Ie=new ix(x,J,Re),te=new dx(L,Qe,Re,Te),Ee=new Mm(L,Fe,Qe),ke=new Lm(L,Fe,Qe),Qe.programs=re.programs,x.capabilities=Re,x.extensions=Fe,x.properties=be,x.renderLists=ee,x.shadowMap=Ie,x.state=Te,x.info=Qe}U();let pe=new wc(x,L);this.xr=pe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=Fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(G,ne,!1))},this.getSize=function(S){return S.set(G,ne)},this.setSize=function(S,N,Y=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,ne=N,t.width=Math.floor(S*X),t.height=Math.floor(N*X),Y===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(G*X,ne*X).floor()},this.setDrawingBufferSize=function(S,N,Y){G=S,ne=N,X=Y,t.width=Math.floor(S*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(q)},this.setViewport=function(S,N,Y,$){S.isVector4?q.set(S.x,S.y,S.z,S.w):q.set(S,N,Y,$),Te.viewport(b.copy(q).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,N,Y,$){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,N,Y,$),Te.scissor(I.copy(ce).multiplyScalar(X).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(S){Te.setScissorTest(xe=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){ye=S},this.getClearColor=function(S){return S.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,Y=!0){let $=0;if(S){let W=!1;if(R!==null){let we=R.texture.format;W=we===mo||we===po||we===fo}if(W){let we=R.texture.type,Ne=we===zn||we===Pi||we===Gs||we===Xs||we===co||we===ho,Ve=Oe.getClearColor(),Be=Oe.getClearAlpha(),Je=Ve.r,$e=Ve.g,Ge=Ve.b;Ne?(_[0]=Je,_[1]=$e,_[2]=Ge,_[3]=Be,L.clearBufferuiv(L.COLOR,0,_)):(M[0]=Je,M[1]=$e,M[2]=Ge,M[3]=Be,L.clearBufferiv(L.COLOR,0,M))}else $|=L.COLOR_BUFFER_BIT}N&&($|=L.DEPTH_BUFFER_BIT),Y&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Oe.dispose(),ee.dispose(),Le.dispose(),be.dispose(),ot.dispose(),et.dispose(),J.dispose(),Se.dispose(),te.dispose(),re.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",ze),pe.removeEventListener("sessionend",nt),Ze.stop()};function Me(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let S=Qe.autoReset,N=Ie.enabled,Y=Ie.autoUpdate,$=Ie.needsUpdate,W=Ie.type;U(),Qe.autoReset=S,Ie.enabled=N,Ie.autoUpdate=Y,Ie.needsUpdate=$,Ie.type=W}function fe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Z(S){let N=S.target;N.removeEventListener("dispose",Z),Ce(N)}function Ce(S){K(S),be.remove(S)}function K(S){let N=be.get(S).programs;N!==void 0&&(N.forEach(function(Y){re.releaseProgram(Y)}),S.isShaderMaterial&&re.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Y,$,W,we){N===null&&(N=Q);let Ne=W.isMesh&&W.matrixWorld.determinant()<0,Ve=Yt(S,N,Y,$,W);Te.setMaterial($,Ne);let Be=Y.index,Je=1;if($.wireframe===!0){if(Be=C.getWireframeAttribute(Y),Be===void 0)return;Je=2}let $e=Y.drawRange,Ge=Y.attributes.position,st=$e.start*Je,xt=($e.start+$e.count)*Je;we!==null&&(st=Math.max(st,we.start*Je),xt=Math.min(xt,(we.start+we.count)*Je)),Be!==null?(st=Math.max(st,0),xt=Math.min(xt,Be.count)):Ge!=null&&(st=Math.max(st,0),xt=Math.min(xt,Ge.count));let Lt=xt-st;if(Lt<0||Lt===1/0)return;Se.setup(W,$,Ve,Y,Be);let St,vt=Ee;if(Be!==null&&(St=P.get(Be),vt=ke,vt.setIndex(St)),W.isMesh)$.wireframe===!0?(Te.setLineWidth($.wireframeLinewidth*Ue()),vt.setMode(L.LINES)):vt.setMode(L.TRIANGLES);else if(W.isLine){let Ye=$.linewidth;Ye===void 0&&(Ye=1),Te.setLineWidth(Ye*Ue()),W.isLineSegments?vt.setMode(L.LINES):W.isLineLoop?vt.setMode(L.LINE_LOOP):vt.setMode(L.LINE_STRIP)}else W.isPoints?vt.setMode(L.POINTS):W.isSprite&&vt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))vt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ye=W._multiDrawStarts,Ct=W._multiDrawCounts,ht=W._multiDrawCount,fn=Be?P.get(Be).bytesPerElement:1,ds=be.get($).currentProgram.getUniforms();for(let pn=0;pn<ht;pn++)ds.setValue(L,"_gl_DrawID",pn),vt.render(Ye[pn]/fn,Ct[pn])}else if(W.isInstancedMesh)vt.renderInstances(st,Lt,W.count);else if(Y.isInstancedBufferGeometry){let Ye=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ct=Math.min(Y.instanceCount,Ye);vt.renderInstances(st,Lt,Ct)}else vt.render(st,Lt)};function se(S,N,Y){S.transparent===!0&&S.side===an&&S.forceSinglePass===!1?(S.side=Qt,S.needsUpdate=!0,gt(S,N,Y),S.side=oi,S.needsUpdate=!0,gt(S,N,Y),S.side=an):gt(S,N,Y)}this.compile=function(S,N,Y=null){Y===null&&(Y=S),f=Le.get(Y),f.init(N),w.push(f),Y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),S!==Y&&S.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let $=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let we=W.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let Ve=we[Ne];se(Ve,Y,W),$.add(Ve)}else se(we,Y,W),$.add(we)}),f=w.pop(),$},this.compileAsync=function(S,N,Y=null){let $=this.compile(S,N,Y);return new Promise(W=>{function we(){if($.forEach(function(Ne){be.get(Ne).currentProgram.isReady()&&$.delete(Ne)}),$.size===0){W(S);return}setTimeout(we,10)}Fe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let he=null;function _e(S){he&&he(S)}function ze(){Ze.stop()}function nt(){Ze.start()}let Ze=new td;Ze.setAnimationLoop(_e),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(S){he=S,pe.setAnimationLoop(S),S===null?Ze.stop():Ze.start()},pe.addEventListener("sessionstart",ze),pe.addEventListener("sessionend",nt),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(N),N=pe.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,N,R),f=Le.get(S,w.length),f.init(N),w.push(f),O.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V.setFromProjectionMatrix(O,kn,N.reversedDepth),k=this.localClippingEnabled,ae=me.init(this.clippingPlanes,k),d=ee.get(S,T.length),d.init(),T.push(d),pe.enabled===!0&&pe.isPresenting===!0){let we=x.xr.getDepthSensingMesh();we!==null&&At(we,N,-1/0,x.sortObjects)}At(S,N,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(oe,ye),le=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,le&&Oe.addToRenderList(d,S),this.info.render.frame++,ae===!0&&me.beginShadows();let Y=f.state.shadowsArray;Ie.render(Y,S,N),ae===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=d.opaque,W=d.transmissive;if(f.setupLights(),N.isArrayCamera){let we=N.cameras;if(W.length>0)for(let Ne=0,Ve=we.length;Ne<Ve;Ne++){let Be=we[Ne];_t($,W,S,Be)}le&&Oe.render(S);for(let Ne=0,Ve=we.length;Ne<Ve;Ne++){let Be=we[Ne];ut(d,S,Be,Be.viewport)}}else W.length>0&&_t($,W,S,N),le&&Oe.render(S),ut(d,S,N);R!==null&&A===0&&(He.updateMultisampleRenderTarget(R),He.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(x,S,N),Se.resetDefaultState(),y=-1,g=null,w.pop(),w.length>0?(f=w[w.length-1],ae===!0&&me.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?d=T[T.length-1]:d=null};function At(S,N,Y,$){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||V.intersectsSprite(S)){$&&j.setFromMatrixPosition(S.matrixWorld).applyMatrix4(O);let Ne=J.update(S),Ve=S.material;Ve.visible&&d.push(S,Ne,Ve,Y,j.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||V.intersectsObject(S))){let Ne=J.update(S),Ve=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),j.copy(S.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),j.copy(Ne.boundingSphere.center)),j.applyMatrix4(S.matrixWorld).applyMatrix4(O)),Array.isArray(Ve)){let Be=Ne.groups;for(let Je=0,$e=Be.length;Je<$e;Je++){let Ge=Be[Je],st=Ve[Ge.materialIndex];st&&st.visible&&d.push(S,Ne,st,Y,j.z,Ge)}}else Ve.visible&&d.push(S,Ne,Ve,Y,j.z,null)}}let we=S.children;for(let Ne=0,Ve=we.length;Ne<Ve;Ne++)At(we[Ne],N,Y,$)}function ut(S,N,Y,$){let W=S.opaque,we=S.transmissive,Ne=S.transparent;f.setupLightsView(Y),ae===!0&&me.setGlobalState(x.clippingPlanes,Y),$&&Te.viewport(b.copy($)),W.length>0&&Gt(W,N,Y),we.length>0&&Gt(we,N,Y),Ne.length>0&&Gt(Ne,N,Y),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function _t(S,N,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new Yn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Ws:zn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let we=f.state.transmissionRenderTarget[$.id],Ne=$.viewport||b;we.setSize(Ne.z*x.transmissionResolutionScale,Ne.w*x.transmissionResolutionScale);let Ve=x.getRenderTarget(),Be=x.getActiveCubeFace(),Je=x.getActiveMipmapLevel();x.setRenderTarget(we),x.getClearColor(F),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),le&&Oe.render(Y);let $e=x.toneMapping;x.toneMapping=di;let Ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),ae===!0&&me.setGlobalState(x.clippingPlanes,$),Gt(S,Y,$),He.updateMultisampleRenderTarget(we),He.updateRenderTargetMipmap(we),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let xt=0,Lt=N.length;xt<Lt;xt++){let St=N[xt],vt=St.object,Ye=St.geometry,Ct=St.material,ht=St.group;if(Ct.side===an&&vt.layers.test($.layers)){let fn=Ct.side;Ct.side=Qt,Ct.needsUpdate=!0,hn(vt,Y,$,Ye,Ct,ht),Ct.side=fn,Ct.needsUpdate=!0,st=!0}}st===!0&&(He.updateMultisampleRenderTarget(we),He.updateRenderTargetMipmap(we))}x.setRenderTarget(Ve,Be,Je),x.setClearColor(F,B),Ge!==void 0&&($.viewport=Ge),x.toneMapping=$e}function Gt(S,N,Y){let $=N.isScene===!0?N.overrideMaterial:null;for(let W=0,we=S.length;W<we;W++){let Ne=S[W],Ve=Ne.object,Be=Ne.geometry,Je=Ne.group,$e=Ne.material;$e.allowOverride===!0&&$!==null&&($e=$),Ve.layers.test(Y.layers)&&hn(Ve,N,Y,Be,$e,Je)}}function hn(S,N,Y,$,W,we){S.onBeforeRender(x,N,Y,$,W,we),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(x,N,Y,$,S,we),W.transparent===!0&&W.side===an&&W.forceSinglePass===!1?(W.side=Qt,W.needsUpdate=!0,x.renderBufferDirect(Y,N,$,W,S,we),W.side=oi,W.needsUpdate=!0,x.renderBufferDirect(Y,N,$,W,S,we),W.side=an):x.renderBufferDirect(Y,N,$,W,S,we),S.onAfterRender(x,N,Y,$,W,we)}function gt(S,N,Y){N.isScene!==!0&&(N=Q);let $=be.get(S),W=f.state.lights,we=f.state.shadowsArray,Ne=W.state.version,Ve=re.getParameters(S,W.state,we,N,Y),Be=re.getProgramCacheKey(Ve),Je=$.programs;$.environment=S.isMeshStandardMaterial?N.environment:null,$.fog=N.fog,$.envMap=(S.isMeshStandardMaterial?et:ot).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Je===void 0&&(S.addEventListener("dispose",Z),Je=new Map,$.programs=Je);let $e=Je.get(Be);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===Ne)return un(S,Ve),$e}else Ve.uniforms=re.getUniforms(S),S.onBeforeCompile(Ve,x),$e=re.acquireProgram(Ve,Be),Je.set(Be,$e),$.uniforms=Ve.uniforms;let Ge=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=me.uniform),un(S,Ve),$.needsLights=ei(S),$.lightsStateVersion=Ne,$.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMap.value=W.state.directionalShadowMap,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotShadowMap.value=W.state.spotShadowMap,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMap.value=W.state.pointShadowMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=$e,$.uniformsList=null,$e}function zt(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=$s.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function un(S,N){let Y=be.get(S);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Yt(S,N,Y,$,W){N.isScene!==!0&&(N=Q),He.resetTextureUnits();let we=N.fog,Ne=$.isMeshStandardMaterial?N.environment:null,Ve=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zi,Be=($.isMeshStandardMaterial?et:ot).get($.envMap||Ne),Je=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!Y.morphAttributes.position,st=!!Y.morphAttributes.normal,xt=!!Y.morphAttributes.color,Lt=di;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Lt=x.toneMapping);let St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vt=St!==void 0?St.length:0,Ye=be.get($),Ct=f.state.lights;if(ae===!0&&(k===!0||S!==g)){let Zt=S===g&&$.id===y;me.setState($,S,Zt)}let ht=!1;$.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ct.state.version||Ye.outputColorSpace!==Ve||W.isBatchedMesh&&Ye.batching===!1||!W.isBatchedMesh&&Ye.batching===!0||W.isBatchedMesh&&Ye.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ye.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ye.instancing===!1||!W.isInstancedMesh&&Ye.instancing===!0||W.isSkinnedMesh&&Ye.skinning===!1||!W.isSkinnedMesh&&Ye.skinning===!0||W.isInstancedMesh&&Ye.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ye.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ye.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ye.instancingMorph===!1&&W.morphTexture!==null||Ye.envMap!==Be||$.fog===!0&&Ye.fog!==we||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==me.numPlanes||Ye.numIntersection!==me.numIntersection)||Ye.vertexAlphas!==Je||Ye.vertexTangents!==$e||Ye.morphTargets!==Ge||Ye.morphNormals!==st||Ye.morphColors!==xt||Ye.toneMapping!==Lt||Ye.morphTargetsCount!==vt)&&(ht=!0):(ht=!0,Ye.__version=$.version);let fn=Ye.currentProgram;ht===!0&&(fn=gt($,N,W));let ds=!1,pn=!1,ar=!1,Rt=fn.getUniforms(),Sn=Ye.uniforms;if(Te.useProgram(fn.program)&&(ds=!0,pn=!0,ar=!0),$.id!==y&&(y=$.id,pn=!0),ds||g!==S){Te.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Rt.setValue(L,"projectionMatrix",S.projectionMatrix),Rt.setValue(L,"viewMatrix",S.matrixWorldInverse);let tn=Rt.map.cameraPosition;tn!==void 0&&tn.setValue(L,z.setFromMatrixPosition(S.matrixWorld)),Re.logarithmicDepthBuffer&&Rt.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Rt.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),g!==S&&(g=S,pn=!0,ar=!0)}if(W.isSkinnedMesh){Rt.setOptional(L,W,"bindMatrix"),Rt.setOptional(L,W,"bindMatrixInverse");let Zt=W.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Rt.setValue(L,"boneTexture",Zt.boneTexture,He))}W.isBatchedMesh&&(Rt.setOptional(L,W,"batchingTexture"),Rt.setValue(L,"batchingTexture",W._matricesTexture,He),Rt.setOptional(L,W,"batchingIdTexture"),Rt.setValue(L,"batchingIdTexture",W._indirectTexture,He),Rt.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(L,"batchingColorTexture",W._colorsTexture,He));let wn=Y.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&ve.update(W,Y,fn),(pn||Ye.receiveShadow!==W.receiveShadow)&&(Ye.receiveShadow=W.receiveShadow,Rt.setValue(L,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Sn.envMap.value=Be,Sn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),pn&&(Rt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&dn(Sn,ar),we&&$.fog===!0&&ue.refreshFogUniforms(Sn,we),ue.refreshMaterialUniforms(Sn,$,X,ne,f.state.transmissionRenderTarget[S.id]),$s.upload(L,zt(Ye),Sn,He)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&($s.upload(L,zt(Ye),Sn,He),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Rt.setValue(L,"center",W.center),Rt.setValue(L,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(L,"normalMatrix",W.normalMatrix),Rt.setValue(L,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Zt=$.uniformsGroups;for(let tn=0,ol=Zt.length;tn<ol;tn++){let Bi=Zt[tn];te.update(Bi,fn),te.bind(Bi,fn)}}return fn}function dn(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function ei(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,N,Y){let $=be.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),be.get(S.texture).__webglTexture=N,be.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let Y=be.get(S);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0};let hs=L.createFramebuffer();this.setRenderTarget=function(S,N=0,Y=0){R=S,E=N,A=Y;let $=!0,W=null,we=!1,Ne=!1;if(S){let Be=be.get(S);if(Be.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Be.__webglFramebuffer===void 0)He.setupRenderTarget(S);else if(Be.__hasExternalTextures)He.rebindTextures(S,be.get(S.texture).__webglTexture,be.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ge=S.depthTexture;if(Be.__boundDepthTexture!==Ge){if(Ge!==null&&be.has(Ge)&&(S.width!==Ge.image.width||S.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(S)}}let Je=S.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ne=!0);let $e=be.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($e[N])?W=$e[N][Y]:W=$e[N],we=!0):S.samples>0&&He.useMultisampledRTT(S)===!1?W=be.get(S).__webglMultisampledFramebuffer:Array.isArray($e)?W=$e[Y]:W=$e,b.copy(S.viewport),I.copy(S.scissor),D=S.scissorTest}else b.copy(q).multiplyScalar(X).floor(),I.copy(ce).multiplyScalar(X).floor(),D=xe;if(Y!==0&&(W=hs),Te.bindFramebuffer(L.FRAMEBUFFER,W)&&$&&Te.drawBuffers(S,W),Te.viewport(b),Te.scissor(I),Te.setScissorTest(D),we){let Be=be.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Be.__webglTexture,Y)}else if(Ne){let Be=N;for(let Je=0;Je<S.textures.length;Je++){let $e=be.get(S.textures[Je]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Je,$e.__webglTexture,Y,Be)}}else if(S!==null&&Y!==0){let Be=be.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,Y)}y=-1},this.readRenderTargetPixels=function(S,N,Y,$,W,we,Ne,Ve=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be){Te.bindFramebuffer(L.FRAMEBUFFER,Be);try{let Je=S.textures[Ve],$e=Je.format,Ge=Je.type;if(!Re.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-$&&Y>=0&&Y<=S.height-W&&(S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ve),L.readPixels(N,Y,$,W,Ae.convert($e),Ae.convert(Ge),we))}finally{let Je=R!==null?be.get(R).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(S,N,Y,$,W,we,Ne,Ve=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be)if(N>=0&&N<=S.width-$&&Y>=0&&Y<=S.height-W){Te.bindFramebuffer(L.FRAMEBUFFER,Be);let Je=S.textures[Ve],$e=Je.format,Ge=Je.type;if(!Re.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,we.byteLength,L.STREAM_READ),S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ve),L.readPixels(N,Y,$,W,Ae.convert($e),Ae.convert(Ge),0);let xt=R!==null?be.get(R).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,xt);let Lt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cu(L,Lt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,we),L.deleteBuffer(st),L.deleteSync(Lt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,Y=0){let $=Math.pow(2,-Y),W=Math.floor(S.image.width*$),we=Math.floor(S.image.height*$),Ne=N!==null?N.x:0,Ve=N!==null?N.y:0;He.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,Ne,Ve,W,we),Te.unbindTexture()};let Oi=L.createFramebuffer(),us=L.createFramebuffer();this.copyTextureToTexture=function(S,N,Y=null,$=null,W=0,we=null){we===null&&(W!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=W,W=0):we=0);let Ne,Ve,Be,Je,$e,Ge,st,xt,Lt,St=S.isCompressedTexture?S.mipmaps[we]:S.image;if(Y!==null)Ne=Y.max.x-Y.min.x,Ve=Y.max.y-Y.min.y,Be=Y.isBox3?Y.max.z-Y.min.z:1,Je=Y.min.x,$e=Y.min.y,Ge=Y.isBox3?Y.min.z:0;else{let wn=Math.pow(2,-W);Ne=Math.floor(St.width*wn),Ve=Math.floor(St.height*wn),S.isDataArrayTexture?Be=St.depth:S.isData3DTexture?Be=Math.floor(St.depth*wn):Be=1,Je=0,$e=0,Ge=0}$!==null?(st=$.x,xt=$.y,Lt=$.z):(st=0,xt=0,Lt=0);let vt=Ae.convert(N.format),Ye=Ae.convert(N.type),Ct;N.isData3DTexture?(He.setTexture3D(N,0),Ct=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(He.setTexture2DArray(N,0),Ct=L.TEXTURE_2D_ARRAY):(He.setTexture2D(N,0),Ct=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let ht=L.getParameter(L.UNPACK_ROW_LENGTH),fn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ds=L.getParameter(L.UNPACK_SKIP_PIXELS),pn=L.getParameter(L.UNPACK_SKIP_ROWS),ar=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Je),L.pixelStorei(L.UNPACK_SKIP_ROWS,$e),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge);let Rt=S.isDataArrayTexture||S.isData3DTexture,Sn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let wn=be.get(S),Zt=be.get(N),tn=be.get(wn.__renderTarget),ol=be.get(Zt.__renderTarget);Te.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,ol.__webglFramebuffer);for(let Bi=0;Bi<Be;Bi++)Rt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.get(S).__webglTexture,W,Ge+Bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.get(N).__webglTexture,we,Lt+Bi)),L.blitFramebuffer(Je,$e,Ne,Ve,st,xt,Ne,Ve,L.DEPTH_BUFFER_BIT,L.NEAREST);Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||be.has(S)){let wn=be.get(S),Zt=be.get(N);Te.bindFramebuffer(L.READ_FRAMEBUFFER,Oi),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,us);for(let tn=0;tn<Be;tn++)Rt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wn.__webglTexture,W,Ge+tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wn.__webglTexture,W),Sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zt.__webglTexture,we,Lt+tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,we),W!==0?L.blitFramebuffer(Je,$e,Ne,Ve,st,xt,Ne,Ve,L.COLOR_BUFFER_BIT,L.NEAREST):Sn?L.copyTexSubImage3D(Ct,we,st,xt,Lt+tn,Je,$e,Ne,Ve):L.copyTexSubImage2D(Ct,we,st,xt,Je,$e,Ne,Ve);Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Sn?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Ct,we,st,xt,Lt,Ne,Ve,Be,vt,Ye,St.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,we,st,xt,Lt,Ne,Ve,Be,vt,St.data):L.texSubImage3D(Ct,we,st,xt,Lt,Ne,Ve,Be,vt,Ye,St):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,we,st,xt,Ne,Ve,vt,Ye,St.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,we,st,xt,St.width,St.height,vt,St.data):L.texSubImage2D(L.TEXTURE_2D,we,st,xt,Ne,Ve,vt,Ye,St);L.pixelStorei(L.UNPACK_ROW_LENGTH,ht),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ds),L.pixelStorei(L.UNPACK_SKIP_ROWS,pn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ar),we===0&&N.generateMipmaps&&L.generateMipmap(Ct),Te.unbindTexture()},this.initRenderTarget=function(S){be.get(S).__webglFramebuffer===void 0&&He.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?He.setTextureCube(S,0):S.isData3DTexture?He.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?He.setTexture2DArray(S,0):He.setTexture2D(S,0),Te.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,Te.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var{PI:yt,sin:yn,cos:on}=Math,Ut=[-1,1],en=16756244,Ec=12679207,bn=16773072,Li=16775922,rs=8602399,ad=300458;function od({round:i,bud:e,opening:t,blossoms:n,lampGlass:s}){let r=(v,E,A,R,y,g,b,I=16,D=1)=>v.stamp(i(I,D),E,A,R,y,g,b,g),a=(v,E,A,R,y=1)=>{r(v,Ec,E,A+.09*y,R,.036*y,.21*y,8),v.oval(en,E,A+.18*y,R,.087*y,.136*y,.087*y),r(v,en,E,A+.327*y,R,.04*y,.138*y,7,0)};function o(v,E,A,R,y,g,b,I){for(let F=0;F<4;F++){let B=1-.241*F;r(v,I[F%I.length],E,A+g*(F+.5)/4,R,y*B,g/4+.014,b,Math.max(0,B-.279)/B)}a(v,E,A+g-.05,R,.9)}function c(v){let{stamp:E,box:A,local:R,oval:y}=v;for(let b=0;b<7;b++){let I=b*.18+.108;A(b%2?11293728:11952427,0,I,0,1.94,.175,1.52);for(let D of Ut)for(let F of Ut)E(i(8),15575654,D*.91,I,F*.794,.085,.16,.085,yt/2)}E(i(3),10309413,0,1.69,0,1.13,1.52,.83,-yt/2);let g=15268095;for(let b of Ut){let I=-b*.722;A(rs,.592*b,1.971,0,1.716,.156,1.925,0,0,I),A(g,.577*b,2.062,0,1.695,.144,1.975,0,0,I);for(let D=0;D<8;D++){let F=(D-3.5)*.241;y(g,b*1.16,1.52,F,.174,.145+.05*on(D),.197,0,0,I)}R(b*.971,0,0,b*yt/2,0,()=>t(v,.436,.596,.659))}R(0,0,.767,0,0,()=>{t(v,.163,.54,.97,!0);for(let b of Ut)R(b*.611,0,0,0,0,()=>t(v,.532,.306,.552));t(v,1.442,.476,.596),A(14667431,0,.115,.207,1,.188,.375),A(g,0,.068,.366,1.23,.135,.285),A(rs,0,1.309,0,1.89,.088,.122)});for(let b=0;b<4;b++)A(b%2?14923669:bn,.615,2.04+.167*b,-.36,.304,.17,.32);A(g,.615,2.706,-.36,.421,.09,.421),A(6895899,.615,2.754,-.36,.257,.01,.257);for(let b=0;b<14;b++){let I=b*yt/7;on(I)>.8||y(g,1.031*yn(I),.1,.852*on(I),.432,.133+.05*yn(b),.308,0,I)}R(-.945,0,.818,.33,0,()=>l(v))}function l(v){let{stamp:E,box:A,oval:R,dot:y}=v;R(15268095,0,.209,0,.238,.23,.227),R(16777215,0,.519,0,.183,.177,.18),r(v,13514298,0,.392,0,.178,.056,12),A(14235447,.087,.327,.163,.068,.164,.052,-.37,0,.3),r(v,2377060,0,.675,0,.204,.045,12),r(v,2442857,0,.758,0,.131,.135,12),r(v,13847860,0,.719,0,.134,.042,12);for(let g of Ut)y(2634049,.063*g,.539,.151,.02),A(6767145,g*.234,.298,0,.027,.27,.027,0,0,-g*.758);for(let g=0;g<2;g++)y(3420732,0,.186+g*.094,.214,.021);E(i(6,0),16742912,0,.49,.205,.04,.152,.04,yt/2)}function u(v){let{stamp:E,box:A,dot:R}=v,y=15087122,g=6431006;for(let b of Ut){let I=b*.878;r(v,8749963,I,.069,0,.237,.136,8,.88),r(v,2567748,I,.257,0,.172,.249,10),E(i(12,.96),y,I*.95,1.143,0,.112,1.709,.117,0,0,.048*b);for(let F of[.382,1.89])r(v,en,I*(F<1?1:.91),F,0,.128,.055,12);A(y,I*.9,1.897,0,.334,.129,.273);let D=b*1.119;A(y,D,2.059,0,.677,.156,.325,0,0,b*.217),A(3090488,D,2.188,0,.732,.143,.385,0,0,b*.217),A(g,b*1.096,1.441,0,.024,.253,.035),s(v,b*1.096,1.204,0,.706),A(en,b*1.461,2.257,0,.056,.139,.381,0,0,b*.217)}A(2567748,0,2.11,0,1.612,.139,.384),A(y,0,1.988,0,1.62,.156,.324),A(y,0,1.579,0,2.468,.119,.136),A(en,0,1.781,0,.277,.405,.195),A(g,0,1.781,0,.231,.365,.209);for(let b of Ut)R(en,0,1.781,b*.119,.055)}function h(v){let{box:E,oval:A,local:R}=v,y=16767891;E(y,0,.674,0,1.804,1.348,1.597),E(bn,0,1.335,0,1.904,.148,1.72),E(Ec,0,1.256,0,1.935,.047,1.739);function g(b,I,D,F){r(v,bn,b,I,D,.739*F,.205*F,24),r(v,en,b,I+.131*F,D,.774*F,.085*F,24),A(ad,b,I+.179*F,D,.726*F,.787*F,.726*F);for(let B=0;B<12;B++){let G=B*yt/6;for(let ne=0;ne<3;ne++){let X=(ne+.5)*yt/6;R(b,I+.18*F,D,G,0,()=>E(4045498,0,yn(X)*.777*F,on(X)*.726*F,.024*F,.432*F,.029*F,-X))}}a(v,b,I+.939*F,D,Math.sqrt(F))}g(0,1.495,0,1);for(let b of Ut){let I=b*.94,D=-.638;r(v,bn,I,1.092,D,.225,2.184,12,.768),r(v,Ec,I,1.945,D,.259,.077),r(v,bn,I,2.083,D,.232,.182),g(I,2.16,D,.32),R(b*.902,0,0,b*yt/2,0,()=>t(v,.34,.43,.714)),r(v,bn,b*.746,.611,.813,.11,1.221,10),r(v,en,b*.746,1.15,.813,.144,.069,10),R(b*.944,0,.589,b*yt/2,0,()=>{E(y,0,.306,0,.484,.612,.389),g(0,.669,0,.35)})}for(let b of[0,yt])R(0,0,0,b,0,()=>{R(0,0,.801,0,0,()=>t(v,.156,.677,1.052,b===0)),E(bn,0,.089,1.012,.981,.165,.345),E(y,0,.046,1.207,1.035,.081,.134)})}function p(v){let{box:E,local:A}=v,R=[ad,955038,43959,1610929];function y(g,b,I,D){r(v,bn,g,I/2,b,D,I,18,.946),r(v,15119207,g,I-.128,b,1.11*D,.12,18),r(v,Li,g,I-.036,b,1.19*D,.124,18);for(let F=0;F<4;F++){let B=F*yt/2;A(g,0,b,B,0,()=>A(0,0,.938*D,0,0,()=>t(v,I-.851,D*.5,.451)))}o(v,g,I,b,D*1.363,D*1.926,16,R)}for(let g of Ut)y(.729*g,-.438,2.684,.557),y(1.139*g,.608,1.693,.408);E(bn,0,.877,0,1.973,1.754,1.785),E(14920787,0,1.73,0,2.033,.087,1.845),E(Li,0,1.809,0,2.091,.115,1.902),y(0,.333,2.161,.505);for(let g of[0,yt])A(0,0,0,g,0,()=>{A(0,0,.902,0,0,()=>t(v,.206,.696,1.257,g===0)),E(bn,0,.135,1.103,1.154,.152,.288),E(Li,0,.056,1.261,1.219,.112,.212);for(let b of Ut){r(v,Li,b*.581,.891,.957,.085,1.755,10);for(let I=0;I<3;I++)v.oval(I===1?5409300:8040230,b*(.57+I*.165),.23,1.085,.213,.19,.201),n(v,b*(.54+I*.171),.357,1.176,.078,16472982)}})}function m(v){let{box:E,stamp:A,dot:R,local:y}=v;E(bn,0,1.393,0,1.242,2.79,1.242);for(let g of[.166,1.348,2.654])E(14328163,0,g,0,1.347,.206,1.347),E(16772265,0,g+.087,0,1.408,.061,1.408);for(let g=0;g<4;g++)y(0,0,0,g*yt/2,0,()=>{y(0,0,.621,0,0,()=>t(v,.188,.466,.947,g===0));for(let b of Ut)E(16768418,b*.527,1.386,.621,.098,2.426,.096);A(i(28),rs,0,2.037,.629,.501,.09,.501,yt/2),A(i(28),en,0,2.037,.672,.475,.076,.475,yt/2),A(i(28),16775388,0,2.037,.702,.432,.068,.432,yt/2);for(let b=0;b<12;b++){let I=b*yt/6;E(rs,.36*yn(I),2.037+.36*on(I),.737,.028,b%3?.058:.103,.017,0,0,-I)}E(4531744,-.097,2.122,.756,.05,.286,.038,0,0,.83),E(4531744,.12,2.144,.756,.045,.353,.036,0,0,-.846),R(11159300,0,2.037,.781,.058)});y(0,0,0,yt/4,0,()=>o(v,0,2.777,0,1.151,1.083,4,[12141850,15626546,13127715])),E(en,.194,4.174,0,.371,.172,.053,0,0,-.163)}function _(v){let{box:E,stamp:A}=v;E(9459253,0,.034,0,1.252,.072,1.056);for(let R=0;R<7;R++)for(let y=0;y<6;y++){let g=R*6+y,b=.572+.079*on(g*1.25),I=(R-3)*.166+.031*yn(g*1.56),D=(y-2.5)*.173,F=.232*on(R+y*2.416);A(i(5,.36),y%2?15048994:15250714,I,b*.51,D,.092,b,.088,0,0,F*.24),A(e,y%2?16758060:16764476,I,b,D,.076,.196,.072,0,0,F),A(i(4,0),16772458,I-yn(F)*.202,b+.18,D,.036,.148,.027,0,0,F)}for(let R of[0,yt])v.local(0,0,0,R,0,()=>{for(let y of Ut)E(rs,y*.574,.191,.55,.074,.383,.073);for(let y of[.117,.281])E(13072690,0,y,.592,1.284,.061,.041)})}function M(v){let{box:E,oval:A,local:R,stamp:y}=v;for(let g=0;g<=12;g++){let b=(g-6)*.188,I=.233*yn(2.61*b),D=.49-.075*on(g*1.56);if(A(g%2?2808031:4381918,I,.028,b,D,.065,.438),A(g%2?1423315:2015188,I,.064,b,D*.773,.042,.346),g<4||g>8){for(let F of Ut){let B=I+F*D;y(e,g%2?14927518:16771511,B,.074,b,.132,.103,.173),g%3!==2&&A(6593566,B+F*.138,.109,b,.132,.133,.128)}g%2===0&&A(12320767,I+.096,.111,b,.046,.008,.107,0,.5)}}for(let g of Ut){let b=g*.11,I=1.18*g;r(v,7844394,b,.106,I,.143,.031,12),n(v,b,.166,I,.059,16739743)}for(let g=0;g<13;g++){let b=(g-6)*.159,I=Math.atan(-b*.551),D=.411-b*b*.281,F=.16/on(I);R(b,D,0,0,I,()=>{E(g%2?13728296:15245890,0,0,0,F*.97,.09,.824);for(let B of Ut)E(rs,0,-.049,B*.35,F,.123,.089),g%2===0&&E(rs,0,.177,B*.386,.047,.372,.05)});for(let B of Ut)E(16102232,b,D+.324,B*.388,F*1.02,.076,.084,0,0,I)}for(let g of Ut)for(let b of Ut)E(bn,g*.986,.21,b*.393,.153,.42,.151),E(en,g*.986,.422,b*.393,.186,.054,.183),s(v,g*.986,.612,b*.393,.424)}function d(v){let{box:E,local:A,dot:R}=v;r(v,bn,0,.061,0,1.455,.122,32),r(v,16760885,0,.136,0,1.351,.034,32),r(v,Li,0,.22,0,1.254,.149,32),r(v,16039249,0,.303,0,1.065,.044,32),r(v,11782739,0,.33,0,.967,.025,32);for(let y=0;y<8;y++){let g=(y-3.5)*yt/7+yt;A(1.265*yn(g),0,1.265*on(g),g,0,()=>{r(v,Li,0,.726,0,.084,1.217,12);for(let b of[.202,1.264])r(v,en,0,b,0,.129,.123,12);E(Li,0,1.368,0,.297,.131,.307),R(en,0,1.504,0,.094)}),y<7&&A(1.231*yn(g+yt/14),1.269,1.231*on(g+yt/14),g+yt/14,0,()=>{for(let b=0;b<5;b++){let I=(b-2)*.57;E(Li,.272*yn(I),.255*on(I),0,.164,.116,.188,0,0,-I),E(en,.333*yn(I),.326*on(I),0,.203,.04,.192,0,0,-I)}})}}function f(v,E){r(v,4935520,0,.085,0,.723,.171,18,.928),r(v,E,0,.184,0,.675,.054,18),r(v,5199203,0,.273,0,.616,.146,18,.91),r(v,E,0,.347,0,.596,.052,18),v.box(E,0,.238,.646,.34,.202,.041)}function T(v){f(v,en),r(v,13664517,0,.806,0,.149,.908,11,.609);for(let E=0;E<8;E++){let A=E*yt/4;v.local(0,.769,0,A,0,()=>{v.stamp(i(6,.486),15046149,.192,.231,0,.084,.643,.084,0,0,-.758),v.oval(E%2?16764474:16758544,.353,.568+yn(A*5)*.075,0,.38,.309,.362)})}v.oval(16768844,0,1.636,0,.5,.371,.484),a(v,0,1.948,0,.58)}function w(v){f(v,12439278);for(let A=0;A<3;A++){let R=.721-.184*A,y=.54+.42*A;if(r(v,8164803,0,y-.191,0,.122,.389,14),r(v,12439278,0,y-.037,0,R*.75,.167,20,1.299),r(v,15726847,0,y+.077,0,R,.069,20),r(v,6018815,0,y+.119,0,R*.925,.046,20),A>0)for(let g=0;g<10;g++){let b=g*yt/5;v.local(0,y,0,b,0,()=>{v.oval(12710911,R-.022,.09,0,.081,.071,.04),v.oval(g%2?8776703:6540779,R+.071,-.088,0,.061,.237,.039,0,0,.266)})}}v.dot(14678783,0,1.621,0,.169)}function x(v){let{oval:R,dot:y}=v;f(v,13663291),R(13663291,0,.819,-.073,.342,.523,.356);for(let g of Ut)R(13663291,g*.295,.604,-.128,.209,.283,.308),R(13663291,g*.202,.666,.215,.136,.287,.123),R(14787430,g*.201,.454,.297,.151,.083,.158);R(9719846,0,1.308,0,.521,.516,.393);for(let g=0;g<11;g++){let b=g*yt*2/11;R(g%2?9719846:12479785,.403*on(b),1.321+.403*yn(b),.105,.195,.197,.206)}R(13663291,0,1.355,.321,.378,.348,.292);for(let g of Ut)y(13663291,.297*g,1.617,.286,.104),y(5650212,.165*g,1.413,.577,.042),R(15706722,.1*g,1.264,.556,.135,.104,.103);R(9719846,0,1.319,.641,.089,.048,.061)}return{lodge:c,snowman:l,gate:u,palace:h,castle:p,clock:m,wheat:_,brook:M,goldtree:d,trophy1:T,trophy2:w,trophy3:x}}var{sin:Cn,cos:Rn,PI:Hn}=Math,pi=2*Hn,Gn=(i,e,t)=>new H(i,e,t),Ht=(i,e,t)=>Gn(Rn(i)*e,t,Cn(i)*e),Qs=(i,e)=>new We(i).multiplyScalar(e);function Ac(i){let e=[],t=[],n=[],s=731,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function a(T,w,x,v=!1){let E=0;for(let A=0;A<=T;A++){let R=e.length/3,y=v&&A===T,g=v&&A===1,b=v&&(y||A===0);for(let I=0;I<(b?1:w);I++){let[D,F]=x(A/T,pi*I/w,A);e.push(D.x,D.y,D.z),t.push(F.r,F.g,F.b)}if(A)for(let I=0;I<w;I++){let D=(I+1)%w;g||n.push(E+I,y?R:R+I,E+D),y||n.push(g?E:E+D,R+I,R+D)}E=R}}function o(T,w,x,v,E,A=0,R=0,y=7,g=4,b=0){let I=Ht(A,1,0),D=Ht(A,Cn(R),Rn(R)),F=Ht(A+Hn/2,1,0);I.multiplyScalar(Rn(R)).setY(-Cn(R)),a(g,y,(B,G)=>{let ne=-Rn(Hn*B),X=Cn(Hn*B)*(1-b*ne),oe=T.clone().addScaledVector(I,w*X*Rn(G)).addScaledVector(F,v*X*Cn(G)).addScaledVector(D,x*ne);return[oe,Qs(E,.85+.28*(oe.y-T.y)/Math.max(.001,Math.hypot(x*D.y,w*I.y)))]},!0)}function c(T,w,x=8,v=0){let E=T.map(([g,b,I])=>Gn(g,b,I)),A=E[1].clone().sub(E[0]).normalize(),R=Math.abs(A.z)<.93?Gn(0,0,1):Gn(1,0,0),y=Gn();a(T.length-1,x,(g,b,I)=>{if(b===0){let G=E[Math.min(T.length-1,I+1)].clone().sub(E[Math.max(0,I-1)]).normalize();y.crossVectors(R,G).normalize(),R.crossVectors(G,y).normalize()}let D=Cn(b*5+I*.22)+Rn(b*8-I*.19),F=T[I][3]*(1+v*D*.05);return[E[I].clone().addScaledVector(R,F*Rn(b)).addScaledVector(y,F*Cn(b)),Qs(w,(T[I][4]??1)*(1+D*v*.203))]})}function l(){let T={oak:[13595421,2588688,10083850],maple:[10111012,14034691,16757248],dreamtree:[6763639,5314951,9668863],goldtree:[15110169,14845443,16775298],sakura:[11553574,15020917,16763105],sapling:[13595421,4822272,14349838]},[w,x,v]=T[i]||T.sapling,E=i==="oak"?1.15:.855;c([[0,-.04,0,.47*E,.54],[0,.14,0,.35*E,.85],[-.03,.38,.01,.26*E,1.1],[-.06,.67,.04,.22*E],[-.01,.93,.03,.215*E],[.105,1.19,0,.209*E,.85],[.19,1.46,-.02,.157*E,.76],[.13,1.87,-.08,.105,.63],[.065,2.6,-.11,.05,.62]],w,22,1);for(let g=0;g<7;g++){let b=pi*g/7+.24,I=.61+r()*.2,D=(F,B,G,ne,X=0)=>[Rn(b+X)*F,B,Cn(b+X)*F,G,ne];c([D(I,-.05,.04,.5,.13),D(I*.73,.046,.097,.9),D(.305,.152,.14,1),D(.19,.306,.134,.94),D(.12,.538,.089,.65,.19)],w,9,.9)}for(let g=0;g<6;g++){let b=Hn+g*pi/6+.01,I=(F,B,G,ne=0)=>[.025+Rn(b+ne)*F,B,Cn(b+ne)*F,G],D=g%2*.17;c([I(.01,1.02+D,.128),I(.33,1.32+D,.112),I(.6,1.39+D,.094,.09),I(.84,1.52+D,.09),I(1.1,1.85+D,.069,-.13),I(1.15,2.29,.041,-.2)],Qs(w,.83),9,.65),c([I(.59,1.39+D,.091,.09),I(.69,1.61+D,.059,.22),I(.74,2.12+D,.031,.33)],Qs(w,.72),6)}let A=new We(x),R=new We(v);o(Gn(0,2.68,0),1.26,.81,1.31,A,0,0,12,7);let y=(g,b,I,D,F)=>{let B=Ht(g,b,I),G=A.clone().lerp(R,Math.max(0,(I-2.4)/1.7));o(B,D,D*.87,D,G.clone().multiplyScalar(.77),0,0,8,5);for(let ne=0;ne<F;ne++){let X=g+ne*2.39996,oe=(ne+.5)/F*1.65-.66,ye=Ht(X,Math.sqrt(1-oe*oe),oe);if(ye.dot(B.clone().setY(I-2.75))<-.35)continue;let q=B.clone().addScaledVector(ye,D*.83),ce=A.clone().lerp(R,rc.clamp((q.y-2.44)*.61+r()*.155,0,1)),xe=D*(.37+r()*.14);o(q,xe*.84,xe*1.14,xe,ce,X,Math.acos(oe)+.32,6,4,.28)}};for(let g=0;g<10;g++)y(pi*g/10,1.053+r()*.067,2.52+r()*.133,.48+r()*.085,13);for(let g=0;g<7;g++)y(.32+pi*g/7,.79,2.82+r()*.24,.51+r()*.09,15);for(let g=0;g<4;g++)y(.17+pi*g/4,.392,3.345+r()*.12,.47,14);y(.25,.08,3.65,.32,13)}function u(){c([[0,-.03,0,.22],[0,.35,0,.14],[0,3.33,0,.034]],11560744,11,.86);for(let T=0;T<5;T++){let w=11-T,x=.54+T*.54,v=1.12-T*.193,E=new We(746536).lerp(new We(10803225),T*.19);o(Gn(0,x+.4,0),v*.81,.69,v*.81,E,0,0,11,6,.57);for(let A=0;A<w;A++){let R=pi*A/w+T;o(Ht(R,v*.57,x+.35+r()*.1),v*.28,Math.hypot(v*.53,.56),v*.255,Qs(E,.86+r()*.26),R,-Math.atan(v),6,5,.1)}}}function h(){let w=x=>.31*(x/2.42)**2;for(let x=0;x<13;x++){let v=2.42*x/13,E=.21-x*.0062;c([[w(v),v,0,E,.67],[w(v+.126),v+.126,0,E+.033],[w(v+.206),v+.206,0,E*.85]],x%2?13534519:11758377,9,.6)}for(let x=0;x<12;x++){let v=x*2.4+.19,E=x<7?1.45:1.06,A=x<7?.43:1.04,R=new We(x<7?4232724:9554198).multiplyScalar(.8+r()*.38);a(18,6,(y,g,b)=>{let I=2.42+A*(1-(1-1.8*y)**2)-(x<7?.796:.423)*y*y,D=.355*(.081+Cn(Hn*y)**.65)*(b%2?1:.78),F=Ht(v,y*E+D*Math.abs(Rn(g))*.22,I);return F.x+=w(2.42),F.add(Ht(v+Hn/2,D*Rn(g),D*(Cn(g)*.176-Math.abs(Rn(g))*.4))),[F,Qs(R,.7+.33*y+.21*Cn(g)+.23*(b%2))]})}for(let x=0;x<4;x++){let v=Ht(Hn*x/2+.5,.207,2.322-r()*.14);v.x+=w(2.42),o(v,.127,.164,.126,10507542,x*Hn/2,.3)}for(let x=0;x<7;x++)o(Ht(x*.89,.21,.13),.084,.275,.1,9153043,x*.89,.96,5,3,.46)}function p(T){for(let w=0;w<15;w++){let x=w*2.4;o(Ht(x,.23,.13),.085,.244,.075,w%2?10145311:5543442,x,.95+r()*.44,5,3,.32)}for(let w=0;w<T;w++){let x=w*2.4,v=Ht(x,w===0?0:.31,w===0?.495:.235+r()*.163);c([[v.x*.69,.023,v.z*.69,.012],[v.x,v.y,v.z,.012]],5281815,4);let E=new On().setFromAxisAngle(Ht(x+Hn/2,1,0),w===0?-.19:-.63);for(let A=0;A<8;A++){let R=pi*A/8,y=Ht(R,.115,.015).applyQuaternion(E);o(v.clone().add(y),.022,.084,.046,16776954,Math.atan2(y.z,y.x),Math.acos(y.y/y.length()),5,3)}o(v,.078,.076,.078,16757258)}}function m(){p(4);for(let[T,w,x,v,E]of[[.055,1.08,-.26,.67,1.08],[-.28,.823,.132,1.92,.7],[.265,.73,.19,2.75,.81]]){let A=Gn(T,w,x);o(A,.022*E,.116*E,.021*E,1134977,v,.91,5,3);for(let R of[1,-1]){let y=v+R*Hn/2;for(let g=0;g<2;g++){let b=A.clone().add(Ht(y,.093*E,.081*E)).add(Ht(v,g?-.071*E:.074*E,g?-.055*E:.071*E)),I=(g?.116:.153)*E;o(b,.023,I,.091*E,820216,y,.78,6,4),o(b,.028,I*.86,.075*E,5500927,y,.78,6,4)}}}}function _(){for(let[T,w,x]of[[-.145,-.16,1],[.244,.17,.66],[-.26,.234,.433]]){let v=E=>Gn(T,E*x,w);o(v(.272),.159*x,.35*x,.159*x,16768692,0,0,8,6,.285),o(v(.543),.413*x,.074*x,.413*x,11534333,0,0,11),o(v(.647),.394*x,.213*x,.394*x,10112767,0,0,12,7,.41);for(let E=0;E<9;E++){let A=v(E?.724:.858);E&&A.add(Ht(pi*E/8,x*.289,0)),o(A,.057*x,.05*x,.057*x,16775387,0,0,6,4)}}}i==="palm"?h():i==="pine"?u():i==="daisy"?p(6):i==="butterfly"?m():i==="mushroom"?_():i==="rock"?(o(Gn(-.116,.18,-.064),.402,.425,.324,16769724,1.22,.36,8,5,.153),o(Gn(.29,.077,.161),.229,.181,.223,16773070,.6,.78,7,4)):l();let M=new bt;M.setAttribute("position",new Ke(e,3)),M.setAttribute("color",new Ke(t,3)),M.setIndex(n),M.computeVertexNormals();let d=new Tt(M,new _n({vertexColors:!0}));d.castShadow=!0,d.receiveShadow=!0,i==="oak"&&d.scale.set(1.08,1.1,1.1),i==="sakura"&&d.scale.set(.945,.88,.957),i==="pine"&&(d.scale.y=.95),i==="dreamtree"&&(d.material.emissive.setHex(8148735),d.material.emissiveIntensity=.18,d.scale.set(1,.925,1)),i==="maple"&&d.scale.set(.91,.82,.91),i==="goldtree"&&(d.scale.set(1.06,.85,1.06),d.position.y=.29,d.material.emissive.setHex(16755482),d.material.emissiveIntensity=.24);let f=new It;return f.add(d),f}var Et=Math.PI,ln=[-1,1],In=10310435,Xn=13928251,Wn=6829592,jo=16772555,Ko=[13323811,14508071,15038005,12402974,14179370],fx=new kr(1,.14,6,16),cd=new Ei,Rc=new Vs(1,8,6),as=new Vs(1,5,4),Cc=new Map;function dt(i,e=1){let t=i+":"+e;return Cc.has(t)||Cc.set(t,new Nr(e,1,1,i)),Cc.get(t)}function px(){let i=new Map,e=new H,t=new H,n=new We,s=new lt,r=new je,a=new lt,o="solid";function c(M,d,f,T,w,x){let v=a;a=new lt().makeRotationFromEuler(new jt(0,T,w)),a.setPosition(M,d,f).premultiply(v),x(),a=v}function l(M,d){let f=o;o=M,d(),o=f}function u(M,d,f,T,w,x,v,E,A=0,R=0,y=0){i.has(o)||i.set(o,{positions:[],normals:[],colors:[],faces:[]});let g=i.get(o),b=g.positions.length/3;s.makeRotationFromEuler(new jt(A,R,y)),s.scale(e.set(x,v,E)).setPosition(f,T,w).premultiply(a),r.getNormalMatrix(s),n.setHex(d);let I=M.attributes;for(let D=0;D<I.position.count;D++){e.fromBufferAttribute(I.position,D).applyMatrix4(s),t.fromBufferAttribute(I.normal,D).applyNormalMatrix(r),g.positions.push(e.x,e.y,e.z),g.normals.push(t.x,t.y,t.z);let F=o==="solid"?.78+Math.min(.22,Math.max(0,e.y*.85)):1;g.colors.push(n.r*F,n.g*F,n.b*F)}for(let D of M.index.array)g.faces.push(b+D)}function h(M=[0,2.05,.82]){let d=new It;for(let[f,T]of i){let w=new bt;w.setAttribute("position",new Ke(T.positions,3)),w.setAttribute("normal",new Ke(T.normals,3)),w.setAttribute("color",new Ke(T.colors,3)),w.setIndex(T.faces);let x=new _n({vertexColors:!0});x.name=f,f==="glow"&&(x.emissive.setHex(16758340),x.emissiveIntensity=.15);let v=new Tt(w,x);v.name=f,f==="rotor"&&v.position.set(...M),v.castShadow=v.receiveShadow=f!=="glow",d.add(v)}return d}return{stamp:u,box:(...M)=>u(cd,...M),oval:(...M)=>u(Rc,...M),dot:(M,d,f,T,w)=>u(as,M,d,f,T,w,w,w),local:c,part:l,finish:h}}function Qo({stamp:i,dot:e},t,n,s,r,a){for(let o=0;o<5;o++){let c=o*2*Et/5;i(as,a,t+r*Math.cos(c),n+r*Math.sin(c)*.8,s-r*Math.sin(c)*.6,r*.86,r*.82,r*.7)}e(16761884,t,n+.25*r,s+.5*r,r*.8)}function mx(i){i.box(In,0,.46,.12,.78,.19,.21),i.box(Xn,0,.54,.12,.84,.05,.24);for(let e=0;e<9;e++){let t=(e-4)*.092;i.stamp(as,e%2?8039212:4756258,t,.59,.17,.125,.113,.135),e%2===0&&Qo(i,t,.64+.03*Math.cos(e),.267,.045,e%4?16748441:16775384)}}function er({box:i,stamp:e,dot:t,part:n},s,r,a,o=!1){let c=r/2,l=s+a-c;function u(h,p,m){i(m,0,(l+s)/2,p,2*h,l-s,.095),e(dt(16),m,0,l,p+.002,h,.096,h,Et/2)}if(u(c+.075,0,o?14925192:Xn),u(c,.032,Wn),o){u(c*.887,.052,10835750);for(let h=-2;h<=2;h++){let p=h*.298*c,m=l-s+Math.sqrt(c*c*.78-p*p);i(Wn,p,s+m/2,.1,c*.035,m,.008)}for(let h of ln)t(7881505,h*.57*c,l-c*.62,.106,.073),t(16758575,h*.57*c,l-c*.62,.15,.06)}else n("glow",()=>u(c*.84,.048,16764772)),i(In,0,s+a/2,.105,.045,a,.041),i(In,0,l-.04,.106,r,.045,.042),i(Xn,0,s,.074,r+.18,.065,.16)}function hd(i,e,t,n,s,r,a){let o=Math.atan2(n,t),c=Math.hypot(t,n),l=s/a,u=c/r;for(let h of ln){i.box(9649180,h*t/2,e-n/2,0,c,.11,s,0,0,-h*o);for(let p=0;p<r;p++){let m=(p+.5)/r;for(let _=0;_<a;_++){let M=Ko[(_*7+p*3+p*_)%Ko.length];i.stamp(dt(8,.86),M,h*t*m,e-m*n+.066,l*(_+.5)-s/2,l*.39,u*1.075,l*.54,0,0,h*(Et/2-o))}}}for(let h=0;h<a;h++)i.stamp(dt(8,.92),Ko[(h+1)%3],0,e+.09,(h+.5)*l-s/2,l*.48,l*1.012,l*.48,Et/2)}function gx(i){let{box:e,stamp:t,dot:n,local:s}=i;e(16773073,0,.732,0,2.04,1.465,1.56),t(dt(3),16773073,0,1.7,0,1.185,1.559,.536,-Et/2),e(14599066,0,.095,0,2.13,.19,1.62);for(let r of ln)for(let a of ln)for(let o=0;o<6;o++)e(o%2?16046761:15189647,r*.939,.29+o*.2,a*.713,o%2?.25:.218,.186,o%2?.191:.224);s(0,0,.78,0,0,()=>{er(i,.22,.74,1.11,!0),e(14995380,0,.15,.145,1.02,.15,.29),e(16771789,0,.05,.245,1.13,.105,.38),t(dt(12),Xn,0,1.655,.026,.197,.091,.197,Et/2),i.part("glow",()=>t(dt(12),16764518,0,1.655,.08,.137,.034,.137,Et/2)),e(In,0,1.655,.101,.036,.28,.025),e(In,0,1.655,.102,.28,.036,.025),e(Wn,.731,1.236,.16,.032,.035,.304),Ic(i,.731,1,.28,.726);for(let r of ln){e(5272358,r*.69,.77,.057,.033,1.13,.035,0,0,r*.222);for(let a=0;a<9;a++){let o=r*(.83-a*.034+Math.cos(a)*.056);t(as,a%2?7252516:4621602,o,.2+a*.151,.072,.079,.125,.066,0,0,Math.sin(a)*.85)}n(4161308,r*.88,.13,.135,.23),n(7776558,r*.726,.1,.15,.163),Qo(i,r*.81,.275,.256,.07,16745126)}});for(let r of ln)s(r*1.02,0,0,r*Et/2,0,()=>{er(i,.56,.62,.705);for(let a of ln){e(Xn,.475*a,.847,.042,.17,.534,.068);for(let o=0;o<3;o++)e(In,.475*a,.664+o*.18,.078,.155,.03,.024)}mx(i)});s(0,0,-.78,Et,0,()=>er(i,.55,.68,.72)),hd(i,2.153,1.21,.826,1.915,4,7);for(let r=0;r<4;r++)e(r%2?jo:15717541,-.61,1.859+r*.158,-.32,.29,.153,.302);e(14589538,-.61,2.446,-.32,.378,.134,.382),e(5649186,-.61,2.516,-.32,.206,.014,.221)}function xx(i){let{box:e,stamp:t,local:n}=i;t(dt(20,.656),jo,0,.985,0,.75,1.97,.75),t(dt(20),13739894,0,.092,0,.768,.184,.768),n(0,0,.69,0,0,()=>er(i,.01,.464,.75,!0));for(let s=0;s<4;s++)n(0,0,0,s*Et/2,0,()=>{n(0,0,.52,0,0,()=>er(i,1.084,.325,.47))});t(dt(20),Wn,0,1.88,0,.677,.15,.677);for(let s=0;s<4;s++){let r=.795-s*.184;t(dt(20,1-.19/r),Ko[s],0,2.006+s*.169,0,r,.182,r)}i.dot(14849331,0,2.644,0,.103),t(dt(10),Wn,0,2.05,.673,.099,.46,.099,Et/2),i.part("rotor",()=>{for(let s=0;s<4;s++)n(0,0,0,0,s*Et/2+Et*.25,()=>{e(In,0,.67,0,.067,1.31,.079);for(let r of ln)e(In,r*.14,.795,0,.037,1.061,.056,0,0,-r*.092);for(let r=0;r<5;r++)e(Xn,0,.279+r*.257,0,.215+r*.048,.046,.06)});t(dt(12),Wn,0,0,.068,.164,.132,.164,Et/2),t(dt(12),16757569,0,0,.148,.086,.047,.086,Et/2)});for(let s=0;s<44;s++){let r=s%22*.212-.57,a=s<22?.826:.995,o=Math.cos(r)*a,c=-Math.sin(r)*a,l=.346+.084*Math.cos(s*1.33);t(dt(4,.35),s%3===0?13798434:15117867,o,l/2,c,.073,l,.066),t(as,s%3?16765764:16760118,o,l,c,.053,.142,.054,0,0,Math.cos(s)*.53)}}function _x({box:i,stamp:e}){for(let t of[.18,.496])i(15056782,0,t,-.045,1.45,.116,.096);for(let t=-2;t<=2;t++){let n=.315*t;i(jo,n,.303,.039,.168,.606,.124),e(dt(3),jo,n,.65,.039,.097,.124,.089,-Et/2);for(let s of[.18,.496])e(dt(6),11898467,n,s,.103,.018,.012,.018,Et/2)}}function vx({box:i,stamp:e}){for(let t=0;t<3;t++)i(t%2?Xn:15310412,0,.441,(t-1)*.193,1.602,.069,.174),i(t%2?Xn:15310412,0,.625+t*.172,-.26-t*.024,1.596,.139,.068,-.142);for(let t of ln){let n=t*.613;i(Wn,n,.376,0,.154,.092,.592);for(let s of ln)i(In,n,.183,s*.207,.124,.384,.134,-s*.117);i(Wn,n,.711,-.343,.125,.649,.087,-.142);for(let s=0;s<3;s++)e(dt(7),9391136,n,.625+s*.172,-.227-s*.024,.024,.02,.024,Et/2)}}function yx({stamp:i}){i(dt(8),14332555,0,.025,0,.396,.05,.365,0,.36),i(dt(8,.923),16770750,0,.065,0,.397,.036,.365,0,.36)}function bx(i){let{stamp:e,oval:t}=i;e(dt(32),3196371,0,.044,0,1.009,.078,.934),e(dt(28),1881034,-.026,.081,-.019,.772,.012,.697);for(let n=0;n<21;n++){let s=n*2*Et/21,r=1+.023*Math.cos(5*s),a=[14269337,15588278,13285282,14207405][n%4];e(Rc,a,r*Math.sin(s),.059,r*.927*Math.cos(s),.182,.129+Math.sin(n*2.84)*.037,.151,0,s)}for(let[n,s]of[[.38,-.31],[.53,.029],[-.351,.385]])e(dt(12,.97),8436774,n,.108,s,.195,.033,.154),Qo(i,n,.16,s,.084,16747205);for(let n=0;n<3;n++)t(12844537,-.453+.143*n,.091,-.405+.092*n,.139,.006,.018);for(let n=0;n<8;n++){let s=n*.148-.363;e(dt(4,0),n%2?6919715:10205993,Math.sin(s),.233,-.925*Math.cos(s),.089,.412+Math.sin(n)*.169,.063,-.193,0,Math.cos(n)*.48)}}function Mx({oval:i,dot:e}){i(16775139,0,.213,-.059,.219,.235,.275),i(16776169,0,.438,.12,.197,.18,.181),i(16775139,0,.215,-.33,.093,.096,.091);for(let n of ln)i(16775139,n*.151,.147,-.11,.118,.14,.166),i(16775139,n*.082,.053,.195,.062,.067,.104),i(16776694,n*.102,.665,.073,.071,.201,.049,-.21,0,-n*.246),i(16557732,n*.102,.676,.105,.041,.147,.024,-.21,0,-n*.246),i(2498074,n*.097,.468,.27,.035,.042,.034),e(16777215,n*.097-.009,.483,.299,.012),i(16775139,n*.045,.39,.283,.054,.043,.042);e(15957621,0,.422,.317,.028)}function Ic({box:i,stamp:e,part:t,dot:n},s,r,a,o){t("glow",()=>i(16767857,s,r,a,.249*o,.312*o,.249*o));for(let c of ln)for(let l of ln)i(5057318,s+c*o*.12,r,a+l*o*.12,.031*o,.32*o,.031*o);i(5318434,s,r-.176*o,a,.321*o,.067*o,.321*o),e(dt(4,.134),5582890,s,r+.224*o,a,.263*o,.154*o,.263*o,0,Et/4),n(14258471,s,r-.222*o,a,.043*o)}function Sx(i){let{box:e,dot:t}=i;e(In,-.186,.794,0,.112,1.588,.112),e(Wn,-.186,.126,0,.168,.252,.168),e(Xn,.005,1.515,0,.574,.081,.114,0,0,.183),e(Wn,.219,1.475,0,.045,.198,.045),t(16758093,-.186,1.482,.066,.036),Ic(i,.219,1.142,0,1)}function wx(i){let{stamp:e,box:t,local:n}=i;for(let s=0;s<3;s++)for(let r=0;r<12;r++){let a=(r+s/2)*Et/6;n(Math.sin(a)*.464,.105+.199*s,Math.cos(a)*.464,a,0,()=>{t(s===2?16769455:r%2?14070936:15190694,0,0,0,.256,.192,s===2?.239:.191)})}e(dt(16),1745079,0,.231,0,.43,.036,.43);for(let s of ln)t(In,s*.492,.887,0,.121,.82,.146);e(dt(8),Wn,0,.997,0,.061,1.328,.061,0,0,Et/2),e(dt(12),14393960,0,.994,0,.097,.222,.097,0,0,Et/2),t(Xn,0,.7,.086,.027,.565,.026),t(In,.673,.9,0,.063,.244,.062),e(dt(8),Xn,.756,.798,0,.038,.158,.038,0,0,Et/2),hd(i,1.51,.683,.353,1.033,2,5)}var ld={...od({round:dt,bud:as,opening:er,blossoms:Qo,lampGlass:Ic}),cottage:gx,mill:xx,fence:_x,path:yx,bench:vx,pond:bx,rabbit:Mx,lantern:Sx,well:wx};function ud(i){if(["maple","palm","dreamtree","sapling","oak","pine","sakura","daisy","butterfly","mushroom","rock"].includes(i))return Ac(i);let e=px();if(!ld[i]){let n={bud:as,orb:Rc,box:cd,ring:fx},s;for(let r of rh(ft[i])){let a=n[r.shape]??dt(10,r.shape);r.pivot&&(s=r.pivot);let[o,c,l]=r.pivot??[0,0,0];e.part(r.part,()=>e.stamp(a,r.color,r.x-o,r.y-c,r.z-l,r.w,r.h,r.d,r.pitch,r.yaw,r.roll))}return e.finish(s)}ld[i](e);let t=e.finish();return i==="goldtree"&&t.add(...Ac(i).children),i==="snowman"&&t.children[0].scale.setScalar(1.92),t}function el(i,e,t,n=!1){let s=[],r=[],a=[],o=new We;function c(h,p,m,_,M=1,d=1){return s.push(h,p,m),o.setHex(_),r.push(o.r*M,o.g*M,o.b*M),t.transparent&&r.push(d),s.length/3-1}function l(h,p,m,_){a.push(h,p,m,h,m,_)}function u(h,p=0,m=0){let _=new bt;_.setAttribute("position",new Ke(s,3)),_.setAttribute("color",new Ke(r,t.transparent?4:3)),_.setIndex(a),_.rotateY(h),_.translate(p,0,m),_.computeVertexNormals();let M=new Tt(_,t);return M.name=e,M.castShadow=M.receiveShadow=n,i.add(M),M}return{vertex:c,face:l,end:u}}function Tx(i,e,t){let n=el(i,"bridge",new _n({vertexColors:!0}),!0),s=new _n({vertexColors:!0,emissive:16758340,emissiveIntensity:.15});s.name="glow";let r=el(i,"lamps",s);function a(A,R,y,g,b,I,D,F=0,B=1,G=n){let ne=Math.min(g*.14,b*.23,I*.14,.023),X=Math.cos(F),oe=Math.sin(F);function ye(k,O,z,j){return G.vertex(A+k,R+X*O+oe*z,y+X*z-oe*O,D,j)}let q=[[-1,-1],[-1,1],[1,1],[1,-1]];function ce(k,O,z,j){return q.map(([Q,le])=>ye(Q*(g*O*.5-z),k,le*(I*O*.5-z),j))}let xe=ce(-b*.5,1,0,.79),V=ce(b*.5-ne,B,0,1),ae=ce(b*.5,B,ne,1.08);for(let k=0;k<4;k++){let O=(k+1)%4;G.face(xe[k],xe[O],V[O],V[k]),G.face(V[k],V[O],ae[O],ae[k])}G.face(...ae),G.face(...xe.reverse())}function o(A,R){a(A,.02,R,.41,.22,.41,14528905);for(let y=0;y<3;y++)a(A,.22+y*.195,R,.347,.195,.347,[15846557,16769981,16772041][y]);a(A,.717,R,.42,.13,.42,16771778),a(A,.801,R,.34,.059,.34,16773071),a(A,.857,R,.215,.072,.215,7684644),a(A,.918,R,.118,.09,.118,5649188),a(A,.985,R,.273,.058,.273,9916699),a(A,1.132,R,.218,.25,.218,16770716,0,1,r);for(let y of[-1,1])for(let g of[-1,1])a(A+y*.11,1.132,R+g*.11,.025,.265,.025,7355418);a(A,1.28,R,.331,.044,.331,6501662),a(A,1.356,R,.337,.13,.337,9982754,0,.19),a(A,1.444,R,.066,.075,.066,15970630)}let c=Math.hypot(e.x,e.z),l=4.59*t,u=c-4.49*e.scale,h=u-l,p=Math.max(10,Math.min(45,Math.round(h/.32))),m=A=>.044+Math.min(3.2,.26*h)*A*(1-A);function _(A,R){let y=1/R,g=h*y,b=m(A+y*.5)-m(A-y*.5);return[l+A*h,m(A),Math.atan2(b,g),Math.hypot(b,g)]}let M=[15177540,16037996,15377236,16232547,16300393];for(let A=0;A<p;A++){let[R,y,g,b]=_((A+.5)/p,p);a(0,y,R,1.44,.106,b-.009,M[A%5],g),a(0,y-.083,R,1.22,.1,b+.026,10044181,g)}for(let A of[-1,1]){let R=A*.645;for(let y=0;y<8;y++){let[g,b,I,D]=_((y+.5)/8,8);a(R,b-.067,g,.179,.232,D+.035,11491611,I),a(R,b+.104,g,.098,.115,D+.026,13334053,I),a(R,b+.484,g,.156,.119,D+.024,16365143,I)}for(let y of[.24,.5,.76])a(R,m(y)+.283,l+y*h,.123,.394,.126,13071657);o(R,l+.075),o(R,u-.075)}let d=Math.atan2(e.x,e.z),f=n.end(d);r.end(d);let T=new H(0,1,0);i.userData.lamps=[];for(let A of[-.645,.645])for(let R of[l+.075,u-.075])i.userData.lamps.push(new H(A,1.132,R).applyAxisAngle(T,d));let w=f.geometry.getAttribute("position"),x=new H,v=[];for(let A=0;A<w.count;A++){x.fromBufferAttribute(w,A);let R=0;for(let g of i.userData.lamps)R+=Math.exp(-1.25*x.distanceToSquared(g));let y=Math.min(1,R*(x.y>.845?.045:.43));v.push(.25+y*.5,.5)}f.geometry.setAttribute("uv",new Ke(v,2));let E=new Ai(new Uint8Array([0,0,0,255,255,255,255,255]),2,1);E.magFilter=E.minFilter=$t,E.needsUpdate=!0,f.material.name="glow",f.material.emissive.copy(s.emissive),f.material.emissiveIntensity=s.emissiveIntensity,f.material.emissiveMap=E}function Ex(i,e,t){let n=el(i,"stream bank",new _n({vertexColors:!0}),!0),s=el(i,"waterfall",new Or({vertexColors:!0,side:an,transparent:!0,depthWrite:!1,shininess:35,specular:10284799,emissive:353146,emissiveIntensity:.64}));function r(l,u,h,p,m,_,M){let d;for(let f of[-1.56,-.49,.43,1.53]){let T=[];for(let w=0;w<8;w++){let x=w*Math.PI/4+u,v=Math.cos(f)*(1+.09*Math.cos(x*3+l));T.push(n.vertex(l+p*v*Math.sin(x),u+m*Math.sin(f),h+_*v*Math.cos(x),M,.89+.12*Math.sin(f)))}if(d)for(let w=0;w<8;w++){let x=(w+1)%8;n.face(d[w],d[x],T[x],T[w])}d=T}}for(let l of[-1,1])for(let u=0;u<5;u++){let h=l*(.64+.07*Math.sin(u*2)),p=1.71+u*.24,m=.156+.057*Math.cos(u*8+l);r(h,.052,p,.215,m,.212,u%2?15846302:16771527),u%2===0&&r(h*1.1,m+.032,p,.131,.065,.166,10999352)}let a,o=[[1.31,.042,.14,1416618,1],[1.59,.058,.51,1095868,1],[1.99,.071,.58,1627342,1],[2.58,.099,.55,3400166,1],[2.82,.134,.54,11927544,1],[2.93,.115,.53,7269119,1],[3.019,.055,.53,5494015,.99],[3.086,-.056,.515,1816045,.99],[3.132,-.212,.49,2144743,.99],[3.18,-.59,.46,3590389,.96],[3.219,-1.49,.444,5823225,.91],[3.252,-2.35,.448,9564927,.78],[3.3,-2.88,.481,14614527,.32],[3.342,-3.59,.505,15794175,0]];for(let[l,u,h,p,m]of o){let _=[];for(let M=0;M<=32;M++){let d=M/16-1,f=Math.sin(M*7.91),T=M%7===2||M===0||M===32||M===26,w=h*d+.012*Math.sin(4*u+M),x=l+(T?.021:0)+.024*f-.066*d*d,v=u+.011*f+(u<-2?.17*f:0);_.push(s.vertex(w,v,x,T?13828091:p,1+.23*f,m)),a&&M>0&&s.face(a[M-1],_[M-1],_[M],a[M])}a=_}for(let l=0;l<15;l++)r(.495*Math.cos(l*2.44),.124+.032*Math.sin(l*9.77),2.87+.105*Math.sin(l*4.94),.088,.043,.072,14286847);for(let l=0;l<23;l++){let u=l%13/13;r((l%2===0?-1:1)*(.487+.14*Math.sin(l*8.7)),-.35-u*2.79,3.18+.155*u,.021,.028+.044*u,.025,12320767)}let c=e.scale/.54;for(let l of[n.end(0),s.end(0)]){if(!t){l.position.set(e.x,0,e.z),l.rotation.y=.4,l.scale.set(c,Math.sqrt(c),c);continue}let u=-t.turn*Math.PI/4,h=Math.cos(u),p=Math.sin(u),m=t.x*p+t.z*h,_=t.x*h-t.z*p,M=l.geometry.attributes.position;for(let d=0;d<M.count;d++){let f=M.getX(d)*.94+.046,T=M.getY(d),w=M.getZ(d),x=Math.sqrt(Math.max(0,(5.32*e.scale)**2-(_+f)**2))-m,v=Math.min(1,(w-1.31)/1.51),E=1.24+v*(x-1.24)+Math.max(0,w-2.82);M.setXYZ(d,f,T<0?T*Math.sqrt(c):T+.048*(1-v),E)}l.geometry.computeVertexNormals(),l.position.set(e.x+t.x,0,e.z+t.z),l.rotation.y=u}}function dd(i,e){let t=new It;return Tx(t,i,e),t}function Pc(i,e){let t=new It;Ex(t,i,e);let n=t.getObjectByName("waterfall"),s=n.geometry.attributes.position,r=new H().fromBufferAttribute(s,s.count-17);return t.userData.tip=n.localToWorld(r),t}function Ax(i,e){let{position:t,normal:n,color:s}=i.attributes;if(!i.index||!n||!s||s.itemSize!==3||i.index.count<3e3)return i;i.computeBoundingBox();let r=i.boundingBox.getSize(new H),a=e/Math.max(r.x,r.y,r.z);if(!Number.isFinite(a))return i;let o=i.boundingBox.min,c=new Map,l=[],u=[],h=[],p=[],m=new Uint32Array(t.count);for(let T=0;T<t.count;T++){let w=t.getX(T),x=t.getY(T),v=t.getZ(T),E=Math.round((w-o.x)*a)+64*Math.round((x-o.y)*a)+4096*Math.round((v-o.z)*a),A=c.get(E);A===void 0&&(A=l.length,c.set(E,A),l.push(0),u.push(0,0,0),h.push(0,0,0),p.push(0,0,0)),m[T]=A,l[A]++;for(let R=0;R<3;R++)u[A*3+R]+=t.array[T*3+R],h[A*3+R]+=s.array[T*3+R],p[A*3+R]+=n.array[T*3+R]}let _=[],M=new Set,d=i.index.array;for(let T=0;T<d.length;T+=3){let w=m[d[T]],x=m[d[T+1]],v=m[d[T+2]];if(w===x||x===v||w===v)continue;let E=Math.min(w,x,v),A=Math.max(w,x,v),R=(E*l.length+(w+x+v-E-A))*l.length+A;M.has(R)||(M.add(R),_.push(w,x,v))}if(_.length<30||_.length>d.length*.76)return i;for(let T=0;T<u.length;T++){let w=l[Math.floor(T/3)];u[T]/=w,h[T]/=w}let f=new bt;return f.setAttribute("position",new Ke(u,3)),f.setAttribute("color",new Ke(h,3)),f.setAttribute("normal",new Ke(p,3)),f.normalizeNormals(),f.setIndex(_),f}function fd(i,e){let t=i.clone();return t.traverse(n=>{n.isMesh&&(n.geometry=Ax(n.geometry,e))}),t}function pd(i){let e=new It;i.add(e);let t=new Map,n=new lt().makeScale(0,0,0);function s(){for(let o of e.children)o.dispose();e.clear(),t.clear()}function r(o){let c=t.get(o);if(c){o.visible&&o.updateMatrixWorld(!0);for(let{mesh:l,batch:u,index:h}of c)u.setMatrixAt(h,o.visible?l.matrixWorld:n),u.instanceMatrix.needsUpdate=!0}}function a(o,c){s();let l=new Map;for(let u of o.values()){u.updateMatrixWorld(!0);let h=c.some(p=>p.node===u);u.traverse(p=>{if(!p.isMesh||(p.visible=!0,h))return;let m=l.get(p.geometry);m||(m=[],l.set(p.geometry,m)),m.push({node:u,mesh:p})})}for(let u of l.values()){if(u.length<3)continue;let h=u[0].mesh,p=new Ji(h.geometry,h.material,u.length);p.castShadow=h.castShadow,p.receiveShadow=h.receiveShadow;for(let m=0;m<u.length;m++){let{node:_,mesh:M}=u[m];p.setMatrixAt(m,M.matrixWorld),M.visible=!1,t.has(_)||t.set(_,[]),t.get(_).push({mesh:M,batch:p,index:m})}p.computeBoundingSphere(),e.add(p)}}return{clear:s,rebuild:a,sync:r}}var md=[[11131685,15662946,5214733,16773070,16762427],[15377970,16768360,12471564,16768958,16744741],[15923967,16777215,8238030,13098991,6858195],[11198304,16773545,6522154,16770008,16738475],[16765042,16773543,8426518,16760703,16742481],[9952587,14942034,1480523,16771785,16742721],[7913104,11337678,1074270,11903948,16477183],[8017507,16751933,4467783,7626871,16739376],[8953568,11992575,5458822,11379163,7598847],[13493896,16777146,10327873,16772559,16762166]],tr=2*Math.PI,Dt=(i,e,t)=>new H(i,e,t),Cx=Dt(0,1,0),Mn=(i,e,t=0)=>Dt(Math.sin(i)*e,t,Math.cos(i)*e),Qn=(i,e)=>i.clone().multiplyScalar(e),Pn=(i,e,t)=>i.clone().lerp(e,t),nr=i=>5.12+.18*Math.sin(3*i+.7)+.14*Math.sin(6*i-2)+.085*Math.sin(10*i+1)+.048*Math.sin(17*i);function Rx(i,e){let n=new Uint8Array(1048576),s=Float32Array.from({length:1024},i),r=(o,c)=>s[(c&31)*32+(o&31)];for(let o=0;o<512;o++)for(let c=0;c<512;c++){let l=4*(c+o*512),u=c>>3,h=o>>3,p=c%8/8,m=o%8/8,_=(1-m)*((1-p)*r(u,h)+p*r(u+1,h))+m*((1-p)*r(u,h+1)+p*r(u+1,h+1)),M=c<64&&o<64?205+40*i():Math.min(255,Math.round(143+53*_+117*i()));n[l]=n[l+1]=n[l+2]=M,n[l+3]=255}for(let[o,c,l,u]of e){let h=(.5+o.x/11.4)*512,p=(.5+o.z/11.4)*512,m=c/11.4*512,_=l/11.4*512;for(let M=Math.max(0,Math.floor(p-_));M<Math.min(512,p+_);M++)for(let d=Math.max(0,Math.floor(h-m));d<Math.min(512,h+m);d++){let f=1-u*Math.max(0,1-((d-h)/m)**2-((M-p)/_)**2)**2,T=4*(d+M*512);n[T]*=f*.99,n[T+1]*=f,n[T+2]*=f}}let a=new Ai(n,512,512);return a.wrapS=a.wrapT=Ps,a.magFilter=$t,a.minFilter=Kn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function gd(i=0,e=!1,t){let n=e?54:144,s=4245,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,[a,o,c,l,u]=(md[i]||md[0]).map(q=>new We(q)),h=new We(16776946),p=new It,m=!0,_=[],M=[],d=[],f=[],T=[],w=[];function x(q,ce,xe=Cx,V){return M.push(q.x,q.y,q.z),f.push(ce.r,ce.g,ce.b),d.push(xe.x,xe.y,xe.z),m?T.push(.5+q.x/11.4,.5+q.z/11.4):V?T.push(...V):T.push(.06+.009*(q.x+.25*q.y),.06+.009*q.y+.004*q.z),M.length/3-1}function v(q,ce,xe,V){w.push(q,ce,xe,xe,V,q)}function E(q,ce){for(let xe=0;xe<q.length;xe++){let V=(xe+1)%q.length;v(q[xe],ce[xe],ce[V],q[V])}}let A;for(let[q,ce,xe,V]of[[.15,0,0,1.1],[.4,0,0,1.09],[.65,0,0,1.07],[.85,0,0,1],[.945,0,0,.95],[.985,-.015,.3,.94],[1,-.065,.9,.95],[1.003,-.155,1.42,.67],[1,-.23,1.75,.46],[.963,-.29,2.13,.29]]){let ae=Array.from({length:n},(k,O)=>{let z=tr*O/n,j=ce+ce*(r()-.5)*.44,Q=Pn(a,c,Math.max(0,(q-.84)*2));return x(Mn(z,nr(z)*q,j),Qn(Q,V*(.975+.064*Math.cos(6*z+q*6)+r()*.05)),Mn(z,Math.sin(xe),Math.cos(xe)))});if(A)E(A,ae);else{let k=x(Dt(0,0,0),Qn(a,1.16));for(let O=0;O<ae.length;O++)w.push(k,ae[O],ae[(O+1)%ae.length])}A=ae}m=!1;function R(q,ce,xe){let V=q.reduce((z,j)=>z.add(j),Dt(0,0,0)).divideScalar(q.length),ae=new Fn(q[0],q[1],q[2]).getNormal(Dt()),k=q.map((z,j)=>{let Q=q[(j+1)%q.length];return Pn(z,Q,.04+r()*.09)}),O;for(let[z,j,Q]of[[0,.59,0],[.045,.92,.57],[.13,1,1]]){if(e&&z===.045)continue;let le=k.map((Ue,L)=>{let Xe=z?Pn(Ue,V,z+r()*.06).addScaledVector(ae,xe*Q):q[L],Fe=Pn(ae,Ue.clone().sub(V).normalize(),z===.13?.073:.41).normalize(),Re=.053*(1-z);return x(Xe,Qn(ce,j*(.95+.09*r())),Fe,[.062+(L>1?Re:-Re),.062+(L===0||L===3?Re:-Re)])});O&&E(le,O),O=le}v(...O)}let y=20,g;for(let[q,ce,xe]of[[-.16,.986,.015],[-1.36,.91,.43],[-2.53,.72,.43],[-3.59,.47,.36],[-4.53,.222,.24],[-5.07,.025,.08]]){let V=Array.from({length:y},(ae,k)=>{let O=(k+(q<-.2?(r()-.5)*.7:0))*tr/y;return Mn(O,ce*(nr(O)+(q<-.2?(r()-.5)*.46:0)),q+(r()-.5)*2*xe).add(Dt(q*.105,0,-q*.019))});if(g)for(let ae=0;ae<y;ae++){let k=(ae+1)%y;R([g[ae],V[ae],V[k],g[k]],Qn(l,.85+.32*r()),.065+.14*r())}g=V}let b=x(Dt(-.54,-5.18,.1),Qn(l,.68),Dt(0,-1,0)),I=g.map(q=>x(q,Qn(l,.77),Dt(0,-1,0)));for(let q=0;q<y;q++)w.push(I[q],b,I[(q+1)%y]);let D=new Ur(1,1);function F(q,ce,xe,V,ae,k){let O=D.attributes.position;for(let z=0;z<O.count;z+=3){let j=[0,1,2].map(Ue=>{let L=Dt().fromBufferAttribute(O,z+Ue);return Dt(L.x*V,L.y*ae,L.z*k).multiplyScalar(1+.11*Math.sin(6*L.x+3*L.z+L.y))}),Q=new Fn(...j).getNormal(Dt()),le=Qn(l,.97+.1*r());for(let Ue of j){let L=Pn(Q,Ue.clone().normalize(),.46).normalize();w.push(x(Ue.add(Dt(q,ce,xe)),le,L))}}}_.push([Dt(-3.16,0,-1.29),.94,.8,.83],[Dt(-2.7,0,-1.05),.59,.49,.7]),F(-3.22,.07,-1.29,.48,.34,.36),F(-2.72,.02,-1.05,.26,.21,.24),F(-2.3,-4.55,1.95,.3,.24,.24),F(-1.86,-4.9,1.83,.14,.12,.14),D.dispose();function B(q,ce,xe,V,ae,k,O,z){let j=Mn(ce,V,ae),Q=Mn(ce+Math.PI/2,xe),le=Pn(q,q.clone().add(j),.51);le.y+=k;let Ue=Mn(ce,-ae*.34,Math.max(V,.13)).normalize(),L=Pn(O,z,.54),Xe=x(q,O,Ue),Fe=x(le.clone().sub(Q),L,Ue),Re=x(le.clone().add(Q),L,Ue),Te=x(q.clone().add(j),z,Ue);if(xe<.036)w.push(Xe,Fe,Te,Te,Re,Xe);else{let Qe=Q.multiplyScalar(.78),be=q.clone().addScaledVector(j,.78);be.y+=k*.85;let He=x(be.clone().sub(Qe),Pn(L,z,.46),Ue),ot=x(be.clone().add(Qe),Pn(L,z,.62),Ue),et=x(le.add(Dt(0,.25*xe,0)),Qn(L,1.31),Ue);w.push(Xe,Fe,et,et,Re,Xe,Fe,He,et,et,ot,Re,He,Te,et,et,Te,ot)}}let G=Qn(c,.5);function ne(q,ce){_.push([q,ce*1.12,ce*1.02,.57]);let xe=tr*r();for(let V=0;V<(e?4:10);V++){let ae=V/(e?4:10);B(q,xe+V*2.4,ce*(.125+.045*r()),ce*(.27+ae*.66),ce*(1-ae*.86),ce*.22,G,Pn(o,a,ae))}}for(let q=0;q<(e?345:2450);q++){let ce=r()*tr,xe=r(),V=Mn(ce,nr(ce)-xe*.3,-.07*(1-xe)),ae=.11+.16*r();B(V,ce+(r()-.5)*3,.016+r()*.02,ae,ae*(xe-.56),ae*.43,c,Pn(c,o,.32+xe*.68))}for(let q=0;q<25;q++){let ce=tr*(q+r())/25;ne(Mn(ce,nr(ce)-.21,-.025),.17+r()*.33)}ne(Dt(-3.54,0,-1.17),.43),ne(Dt(-2.5,0,-1.1),.28);function X(q){for(let ce=0;ce<(e?1:3);ce++){let xe=q.clone().add(Mn(ce*2.06,.16)),V=.115+r()*.07;ne(xe,V);let ae=xe.clone().add(Dt(0,V*1.46,0));B(xe,0,.02,.015,V*1.46,0,c,a);let k=x(ae.clone().add(Dt(0,V*.23,0)),u),O=[];for(let z=0;z<8;z++){let j=z*tr/8,Q=ae.clone().add(Mn(j,V*.32));O.push(x(Q,u)),B(Q,j,V*.27,V*.7,-V*.07,V*.17,h,h)}for(let z=0;z<8;z++)w.push(k,O[z],O[(z+1)%8])}}for(let q of[-2.55,-1.91,-1.28,-.91,-.43,.12,.81,1.33,2.03,2.79])X(Mn(q,nr(q)-.29));X(Dt(-3.58,0,-1.7));for(let q of[-2.46,-1.16,-.64,.67,1.83,2.66]){let ce=nr(q);ne(Mn(q,ce-.07,-.04),.37);let xe=1+r()*.45;for(let V=0;V<11;V++){let ae=V/11,k=Mn(q+Math.sin(ae*6)*.009,ce+.045-.41*ae+.035*Math.sin(ae*3),-ae*xe-.095),O=q+(V%2?1:-1)*1.27;B(k,q,.024,-.04,-xe/10,0,c,c),B(k,O,.106-.05*ae,.22-.128*ae,-.22+.064*ae,.032,Qn(c,.73),Pn(a,c,ae*.6))}}let oe=new bt;for(let[q,ce,xe]of[["position",M,3],["color",f,3],["normal",d,3],["uv",T,2]])oe.setAttribute(q,new Ke(ce,xe));oe.setIndex(w);let ye=new Tt(oe,new _n({vertexColors:!0,map:t||Rx(r,_),side:an}));return ye.receiveShadow=!0,p.add(ye),p}var ir=(i,e,t)=>new H(i,e,t),Ix=new Set(["butterfly","mill","watermill","ladybug","bird","firefly","cloud","balloon","trail"]),Px=Math.PI*2,Lx={day:[16776174,15255728,1.85,16776175,2.15,-6,10,5],dawn:[16771830,15975090,1.69,16761228,2.5,-8,6,3],sunset:[16770271,15310248,1.28,16757094,2.86,8,5,2],night:[10732543,9017343,1.18,13162751,1.52,-4,8,3]};function tl(...i){let e=new Set;for(let t of i)t?.traverse(n=>{n.geometry&&e.add(n.geometry);for(let s of[n.material].flat())s&&(s.map&&e.add(s.map),s.emissiveMap&&e.add(s.emissiveMap),e.add(s))});e.forEach(t=>t.dispose())}function Dx(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);for(let[n,s]of[[0,1],[.12,.83],[.32,.47],[.7,.12],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,64,64),new Pr(i)}function nl(i,e,t,n){let s=new Cr,r=new Ki(-6,6,6,-6,.1,480),a=new Jo({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"});a.shadowMap.enabled=!0,a.shadowMap.type=Wr,a.shadowMap.autoUpdate=!1;let o=new Vr,c=new Hr;s.add(o,c,c.target),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.2,far:57}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.028,c.shadow.bias=-25e-5;let l=new Gr,u=new En(ir(0,1,0),0),h=Dx(),p=new Tt(new Ci(1,1),new hi({map:h,transparent:!0,color:4008211,opacity:.51,depthWrite:!1}));p.rotation.x=-Math.PI/2;let m=new Tt(new Fr(.91,1,56),new hi({color:11665333,transparent:!0,depthWrite:!1,depthTest:!1,opacity:.95}));m.rotation.x=-Math.PI/2,m.renderOrder=6,m.visible=!1,s.add(m);let _=new Ji(new Ci(1,1),new hi({map:h,transparent:!0,blending:Hs,depthWrite:!1,color:16755784,opacity:.78}),54),M=[],d=new lt,f=ir(1,1,1);_.frustumCulled=!1;function T(){_.count=M.length;for(let K=0;K<M.length;K++){let{position:se,size:he}=M[K];d.compose(se,r.quaternion,f.setScalar(he)),_.setMatrixAt(K,d)}_.count&&(_.instanceMatrix.needsUpdate=!0)}let w=new Map,x=new Map,v=new It;s.add(v);let E=new It,A=new It,R,y=new Map,g=new Map,b=[];s.add(E,A);let I=pd(s),D=new It;s.add(D);let F=new bt;F.setAttribute("position",new Ke(Array.from({length:28},(K,se)=>{let he=se*2.4,_e=2+2.25*Math.sin(21*he);return[_e*Math.sin(he),.25+se%8*.17,_e*Math.cos(he)]}).flat(),3));let B=new Ir(F,new zs({map:h,color:16770384,size:10,sizeAttenuation:!1,transparent:!0,depthWrite:!1,blending:Hs}));D.add(B,_);let G=matchMedia("(prefers-reduced-motion: reduce)"),ne,X,oe,ye=0,q=0,ce,xe=0,V,ae,k,O=-1,z=[],j="",Q=0,le=11,Ue,L,Xe=!1,Fe,Re=!1,Te=[],Qe=K=>[z[K.site].x+K.x,0,z[K.site].z+K.z],be=K=>O<0||K===O;function He(K){if(clearTimeout(Fe),G.matches||Re||ce==="edit"||document.hidden)return;let se=!1,he=K/1e3;D.visible&&(B.rotation.y=he*.062,B.position.y=.11*Math.sin(he*.77),B.material.opacity=.82+.17*Math.cos(he*1.28),se=!0);let _e=ir(0,0,0);for(let{node:ze,rotor:nt}of Te)if(_e.copy(ze.position).project(r),!(Math.abs(_e.x)>1.24||Math.abs(_e.y)>1.25)){if(nt)nt.rotation.z=.42*Math.cos(ze.position.x)-he*.56;else{let Ze=.11+.1*Math.sin(he*2.75+ze.position.x);ze.children[0].position.y=Ze;let At=ze.getObjectByName("glow");At&&(At.position.y=Ze)}se=!0}se&&(Fe=setTimeout(me,65))}function ot(K){Re=K,clearTimeout(Fe),K||me()}function et(K){return w.has(K)||w.set(K,ud(K)),w.get(K)}function P(K,se=0){let he=K.kind+"-"+se;se&&!w.has(he)&&w.set(he,fd(et(K.kind),se));let _e=(se?w.get(he):et(K.kind)).clone();_e.userData.detail=se,_e.userData.site=K.site,_e.name=K.kind;let ze=p.clone();ze.position.y=.044;let nt=ft[K.kind].r;return ze.scale.set(nt*3.5,nt*3.2,1),_e.add(ze),_e.traverse(Ze=>Ze.userData.copy=K.id),_e}function C(K,se){K.userData.site=se.site,K.position.set(...Qe(se)),K.rotation.y=-se.turn*Px/8}function J(){b.length=0,v.clear(),tl(E),E.clear();let K=z[Math.max(0,O)];le=0;for(let he=0;he<z.length;he++){if(!be(he))continue;let _e=z[he],ze=O<0&&k>=3&&he>0,nt=_e.theme+"-"+ze;if(!y.has(nt)){let At=gd(_e.theme,ze,g.get(ze));g.set(ze,At.children[0].material.map),y.set(nt,At)}let Ze=y.get(nt).clone();Ze.position.set(_e.x,0,_e.z),Ze.scale.set(_e.scale,Math.sqrt(_e.scale),_e.scale),Ze.children[0].userData.site=he,b.push(Ze),v.add(Ze),he&&O<0&&E.add(dd(_e,z[0].scale)),(he===5||he===2&&k===2&&_e.theme===0)&&E.add(Pc(_e)),le=Math.max(le,Math.hypot(_e.x-K.x,_e.z-K.z)+5.7*_e.scale+2)}let se=le;Object.assign(c.shadow.camera,{left:-se,right:se,bottom:-se,top:se,far:se*5+35}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=Math.min(.13,se*.003),c.target.position.set(K.x,0,K.z),B.position.set(K.x,0,K.z)}function re(K){let se=new Map;for(let _e of K){if(ft[_e.kind].shape!=="brook"||se.has(_e.site)||_e.site===5)continue;let ze=-_e.turn*Math.PI/4,nt=z[_e.site].scale*5;_e.x*Math.sin(ze)+_e.z*Math.cos(ze)>.3*nt&&Math.hypot(_e.x,_e.z)>Math.max(nt*.5,nt-4.5)&&se.set(_e.site,_e)}let he=j+JSON.stringify([...se.values()]);if(R!==he){R=he,tl(A),A.clear();for(let[_e,ze]of se)A.add(Pc(z[_e],ze))}}function ue(){let[K,se,he,_e,ze,nt,Ze,At]=Lx[oe];o.color.set(K),o.groundColor.set(se),o.intensity=he,c.color.set(_e),c.intensity=ze,c.position.set(nt,Ze,At).normalize().multiplyScalar(le*2+12).add(c.target.position),Te.length=0;for(let ut of x.values()){if(Te.length===5)break;Ix.has(ft[ut.name].shape)&&Te.push({node:ut,rotor:ut.getObjectByName("rotor")})}if(M.length=0,D.visible=oe==="night"||oe==="sunset",s.traverse(ut=>{ut.material?.name==="glow"&&ut.material.emissive&&(ut.material.emissive.set(16755778),ut.material.emissiveIntensity=D.visible?2:.15)}),!!D.visible){for(let ut of E.children)for(let _t of ut.userData.lamps||[])M.push({position:_t,size:1.5});for(let ut of x.values()){let _t=ft[ut.name].shape;if(M.length>=_.instanceMatrix.count)break;if(!["cottage","lantern","mill","castle","clock","lodge","palace","gate"].includes(_t))continue;let Gt=ut.position.clone();Gt.y=_t==="lantern"?1.28:.92,_t!=="lantern"&&Gt.add(ir(0,0,.98).applyQuaternion(ut.quaternion)),M.push({position:Gt,size:2.25})}}}function ee(){let K=Math.cos(ne.angle),se=Math.sin(ne.angle),_e=O<0&&k>0?k>3?.704:.68:.558,ze=Math.sqrt(1-_e*_e),nt=1/0,Ze=-1/0,At=-1/0,ut=1/0;for(let un=0;un<z.length;un++){if(!be(un))continue;let Yt=z[un],dn=Yt.x*K-Yt.z*se,ei=-(Yt.x*se+Yt.z*K)*_e,hs=5.76*Yt.scale,Oi=5.38*Yt.scale*_e,us=Math.max(Oi,4.95*Math.sqrt(Yt.scale)*ze+Yt.scale*1.98*_e);nt=Math.min(nt,dn-hs),Ze=Math.max(Ze,dn+hs),At=Math.max(At,ei+Math.max(Oi,2.3*Yt.scale*_e+ze*4.37)),ut=Math.min(ut,ei-us)}if(ce==="photo")for(let un of[E,A])for(let{userData:Yt}of un.children){let dn=Yt.tip;if(!dn)continue;let ei=dn.x*K-dn.z*se;nt=Math.min(nt,ei-.6),Ze=Math.max(Ze,ei+.6),ut=Math.min(ut,dn.y*ze-(dn.x*se+dn.z*K)*_e)}let _t=ye/q,Gt=ce==="photo"?.955:ce==="edit"&&_t>1?.94:1,hn=Math.max((Ze-nt)/_t,At-ut)/ne.zoom/Gt,gt=(Ze+nt)/2,zt=(At+ut)/2;r.position.set(se*ze*170,_e*170,K*ze*170),r.lookAt(0,0,0),r.left=gt-hn*_t/2,r.right=gt+hn*_t/2,r.top=zt+hn/2,r.bottom=zt-hn/2,r.updateProjectionMatrix(),r.updateMatrixWorld(),T()}function Le(K){if(xe=0,!(!ye||Xe||document.hidden)){if(He(K),V){let se=Math.min(1,Math.max(0,(K-V.start)/270)),he=x.get(V.id);he&&(he.scale.setScalar(1-.24*(1-se)**2+.1*Math.sin(Math.PI*se*1.75)*(1-se)),he.position.y=.38*(1-se)**3,I.sync(he)),se===1||!he?(V=null,a.shadowMap.needsUpdate=!0):me()}if(m.visible){let se=m.position.clone().add(ir(.88*m.scale.x,.45,0).applyQuaternion(r.quaternion)).project(r);t.style.transform="translate("+Math.round((se.x+1)*ye/2-11)+"px,"+Math.round((1-se.y)*q/2-11)+"px)"}a.render(s,r)}}function me(){!xe&&!Xe&&(xe=requestAnimationFrame(Le))}function Ie(){if(!X||Xe)return;let K=i.getBoundingClientRect(),se=K.width,he=K.height;if(!se||!he)return;let _e=x.size>110||O<0&&k>4,ze=Math.min(devicePixelRatio||1,_e?1.65:2,Math.sqrt((_e?99e4:15e5)/(se*he))),nt=Math.round(se*ze),Ze=Math.round(he*ze);(ye!==se||q!==he||i.width!==nt||i.height!==Ze)&&(ye=se,q=he,a.setSize(nt,Ze,!1),ee(),me()),(e.width!==nt||e.height!==Ze||e.dataset.id!==oe+ae)&&(e.width=nt,e.height=Ze,oa(e,oe,ae),e.dataset.id=oe+ae)}function Oe(K){ne=K,ee(),me()}function ve(K,se=!0){m.visible=!!K,t.hidden=!K,K&&(m.position.set(...Qe(K)),m.position.y=.07,m.scale.setScalar(ft[K.kind].r*1.14),m.material.color.set(se?12255133:16732497),t.dataset.invalid=String(!se),t.textContent=se?"\u2713":"\xD7"),me()}function Ee(){L&&(s.remove(L),L=null);for(let K of x.values())K.visible||(K.visible=!0,I.sync(K));ve(Ue)}function ke(K,se){if(!L){L=P(K),L.traverse(_e=>_e.castShadow=!1),s.add(L);let he=x.get(K.id);he&&(he.visible=!1,I.sync(he))}C(L,K),L.position.y=.18,ve(K,se)}function Ae(K,se,he,_e){Ee();let ze=fs(K),nt=Number.isInteger(K.focus)&&ze[K.focus]?K.focus:-1,Ze=nt+"|"+ze.map(_t=>_t.theme+","+_t.scale).join("|"),At=j!==Ze,ut=At||X?.items!==K.items||se!==oe;if(j=Ze,z=ze,X=K,ne=K.view,O=nt,oe=se,ae=z[Math.max(0,O)].theme,k=K.sides,ce=he,At&&J(),ut){let _t=X.items.filter(gt=>be(gt.site)),Gt=new Map(_t.map(gt=>[gt.id,gt.kind]));Q=_t.length>240?7:_t.length>90?20:0;for(let[gt,zt]of x)(Gt.get(gt)!==zt.name||zt.userData.detail!==Q)&&(s.remove(zt),x.delete(gt));for(let gt of _t){if(!x.has(gt.id)){let zt=P(gt,Q);s.add(zt),x.set(gt.id,zt)}C(x.get(gt.id),gt)}re(_t),ue(),I.rebuild(x,Te);let hn=new Set(Gt.values());if(w.size>hn.size*2+24){let gt=[];for(let[zt,un]of w)hn.has(zt.replace(/-(7|20)$/,""))||(gt.push(un),w.delete(zt));tl(...gt)}a.shadowMap.needsUpdate=!0}Ue=X.items.find(_t=>_t.id===_e&&be(_t.site)),ve(Ue),Ie(),ye&&ee(),me()}function Se(K,se){let he=i.getBoundingClientRect();l.setFromCamera({x:2*(K-he.left)/he.width-1,y:1-2*(se-he.top)/he.height},r)}function te(K,se){Se(K,se);let he=l.ray.intersectPlane(u,ir(0,0,0));if(O>=0){let _e=z[O];return{site:O,x:Math.round((he.x-_e.x)*10)/10,z:Math.round((he.z-_e.z)*10)/10}}return ra(he.x,he.z,X)}function U(K,se){Se(K,se);let he=l.intersectObjects([...x.values()],!0).find(ze=>ze.object.material!==p.material);if(he)return he.object.userData.copy;let _e=te(K,se);return X.items.find(ze=>be(ze.site)&&ze.site===_e.site&&Math.hypot(ze.x-_e.x,ze.z-_e.z)<ft[ze.kind].r+.09)?.id}function pe(K,se){let he=U(K,se);return x.has(he)?x.get(he).userData.site:l.intersectObjects(b,!0)[0]?.object.userData.site??-1}function Me(K,se){return x.get(U(K,se))?.name}function De(K){if(!G.matches){if(V){let se=x.get(V.id);se&&(se.position.y=0,se.scale.setScalar(1),I.sync(se))}V={id:K,start:performance.now()},me()}}function fe(K,se){let he=document.createElement("canvas");he.width=K,he.height=se;let _e=he.getContext("2d");if(!_e)throw new Error("canvas");_e.drawImage(e,0,0,K,se);let{width:ze,height:nt}=i;try{a.setSize(K,se,!1),a.render(s,r),_e.drawImage(i,0,0,K,se)}finally{a.setSize(ze,nt,!1),me()}if(X.stamp||X.brand){_e.textAlign="center",_e.fillStyle="#fff",_e.shadowColor="#143539cc",_e.shadowBlur=K*.012;let Ze=Math.min(K,se);_e.font="700 "+Math.round(.048*Ze)+"px Nunito, sans-serif",X.stamp&&_e.fillText(X.name,K/2,se-Ze*(X.brand?.102:.055),K*.91),_e.font="700 "+Math.round(.028*Ze)+"px Nunito, sans-serif",X.brand&&_e.fillText("ADACIK",K/2,se-Ze*.05)}return new Promise((Ze,At)=>he.toBlob(ut=>{he.width=he.height=1,ut?Ze(ut):At(new Error("export"))},"image/png"))}let Z=new ResizeObserver(Ie);Z.observe(i);function Ce(){document.hidden||me()}return document.addEventListener("visibilitychange",Ce),i.addEventListener("webglcontextlost",n),{update:Ae,preview:ke,cancelGhost:Ee,setView:Oe,ground:te,hit:U,hitInfo:Me,siteAt:pe,pop:De,capture:fe,pause:ot,dispose(){Xe=!0,clearTimeout(Fe),cancelAnimationFrame(xe),Z.disconnect(),document.removeEventListener("visibilitychange",Ce),i.removeEventListener("webglcontextlost",n),I.clear(),tl(s,...w.values(),...y.values(),p,_),y.clear(),g.clear(),c.shadow.dispose(),_.dispose(),a.dispose(),a.getContext().isContextLost()||a.forceContextLoss(),e.width=e.height=1}}}function xd(i,e,t){let n=new Map,s,r=0,a,o,c,l=()=>{let[T,w]=[...n.values()];return Math.max(1,Math.hypot(T.x-w.x,T.y-w.y))};function u(){c&&(t.current.camera(c),c=null,clearTimeout(a))}function h(T){let w=t.current;if(T.button!==0||w.blocked)return;let x=T.target.matches("[data-orbit]"),v=T.target.closest("[data-decor]");if(!x&&!v||v&&!w.rights.available.has(v.dataset.decor))return;u(),clearTimeout(o);let E=T.clientX,A=T.clientY,R={x:E,y:A};if(n.set(T.pointerId,R),(v||T.target).setPointerCapture(T.pointerId),n.size>1){e.cancelGhost();let D=s?.view||w.state.view;s={pinching:!0,dist:l(),base:D,view:D};return}let y=w.editing&&!v&&!w.tool&&e.hit(E,A),g=y&&w.state.items.find(D=>D.id===y),b=v?{id:0,kind:v.dataset.decor,turn:0}:w.tool||g;s={x:E,y:A,view:w.state.view,base:w.state.view,item:b,card:v,picked:y,object:g,touch:T.pointerType==="touch"};let I=!w.editing&&w.inspect;if((b||I)&&(!w.tool||v)){let D=s;o=setTimeout(()=>{if(D!==s||s.moved||t.current.blocked)return;let F=I?e.hitInfo(E,A):b.kind;F&&(n.clear(),s=null,t.current.suppress.current=performance.now()+500,t.current.similar(F))},530)}if(g){let D=e.ground(E,A);D.site===g.site&&(s.offset={x:g.x-D.x,z:g.z-D.z})}}function p(T,w){let x=s,v=e.ground(T,w-(x.touch&&!x.object?22:0));x.offset&&(v.x=+(v.x+x.offset.x).toFixed(1),v.z=+(v.z+x.offset.z).toFixed(1)),x.pending={...x.item,...v},e.preview(x.pending,eh(x.pending,t.current.state))}function m(T){if(!s||!n.has(T.pointerId))return;let w=T.clientX,x=T.clientY,v=s;if(n.set(T.pointerId,{x:w,y:x}),v.pinching){n.size===2&&(v.view={...v.base,zoom:hl(v.base.zoom*l()/v.dist,.66,2.3)},e.setView(v.view));return}!v.moved&&Math.hypot(w-v.x,x-v.y)<6||(clearTimeout(o),v.moved=!0,v.item?p(w,x):(v.view={...v.base,angle:v.base.angle-(w-v.x)*5/i.clientWidth},e.setView(v.view)))}function _(T){if(!s||!n.delete(T.pointerId))return;clearTimeout(o);let w=t.current,x=s;if(!(x.pinching&&n.size)){if(s=null,T.type==="pointercancel"){e.cancelGhost(),e.setView(w.state.view);return}x.card&&(w.suppress.current=x.moved?performance.now()+360:0),x.pinching||x.moved&&!x.item?w.camera(x.view):x.moved&&x.item?(e.cancelGhost(),w.drop(x.pending)):x.card||(w.tool?w.drop({...w.tool,...e.ground(T.clientX,T.clientY)}):w.editing?w.select(x.picked||null):w.hidden?w.show():w.tap(T.clientX,T.clientY)?r=0:performance.now()-r<330&&r?(w.reset(),r=0):r=performance.now())}}function M(T){if(!T.target.matches("[data-orbit]")||t.current.blocked)return;T.preventDefault();let w=c||t.current.state.view;c={...w,zoom:hl(w.zoom*Math.exp(-T.deltaY*.0013),.66,2.3)},e.setView(c),clearTimeout(a),a=setTimeout(u,130)}function d(){clearTimeout(o),n.clear(),s=null,e.cancelGhost(),e.setView(t.current.state.view)}let f={pointerdown:h,pointermove:m,pointerup:_,pointercancel:_,wheel:M};for(let[T,w]of Object.entries(f))i.addEventListener(T,w,{passive:!1});return window.addEventListener("blur",d),()=>{clearTimeout(o),clearTimeout(a),window.removeEventListener("blur",d);for(let[T,w]of Object.entries(f))i.removeEventListener(T,w)}}var Di=Ln(gi(),1),_d={compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.5 7.5l-3 6-6 3 3-6zM10.5 10.5l3 3",camera:"M2 9q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0",edit:"m15 5 4 4M4 16 17 3l4 4L8 20l-5 1z",close:"m5 5 14 14M5 19 19 5",eye:"M1 12Q12 -3 23 12Q12 27 1 12ZM15 12a3 3 0 1 0 -6 0 3 3 0 0 0 6 0",moon:"M20.5 14.2a9 9 0 0 1-10.7-10.7 9 9 0 1 0 10.7 10.7ZM18 3v5m-2.5-2.5h5",sun:"M18 12a6 6 0 1 0-12 0 6 6 0 0 0 12 0M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5",seed:"M12 21v-9q-1-9-10-9 0 10 10 10M12 17q0-11 10-11 0 10-10 10",hammer:"M9.5 4.5 13 2q2-1 4 1l5 5-4 4-1-1-2 2-4-4-1 1-3-3ZM12 10 2 20l2 2 10-10",copy:"M8 8h13v13H8ZM4 16H3V3h13v1",move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",trash:"M3 6h18m-13 0V3h8v3M5 6l1 15h12l1-15M10 10v7m4-7v7",share:"M12 14V2M8 6l4-4 4 4M5 10H3v11h18V10h-2",downfile:"M12 15V2M8 11l4 4 4-4M3 16v5h18v-5",center:"M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0"};function at({name:i}){return _d[i]?(0,Di.jsx)("svg",{className:"gi gi-"+i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Di.jsx)("path",{d:_d[i]})}):(0,Di.jsx)(qc,{name:i})}function qn({icon:i,label:e,click:t,children:n}){return(0,Di.jsx)("button",{className:"gr","aria-label":e,title:e,onClick:t,children:n||(0,Di.jsx)(at,{name:i})})}function vd(){return(0,Di.jsx)("svg",{"aria-hidden":"true",className:"g-swipe",viewBox:"0 0 108 52",fill:"none",stroke:"white",strokeWidth:"3.1",strokeLinecap:"round",strokeLinejoin:"round",children:(0,Di.jsx)("path",{d:"M6 12q48-18 96 0M12 3l-6 9 11 2M96 3l6 9-11 2M49 32V16c0-5 7-5 7 0v10q3-5 6 0 4-4 7 2 6-1 5 6l-2 9q-2 6-11 6-9 1-14-7l-6-9q-2-5 3-4l5 6"})})}var mt=Ln(ll(),1);var ge=Ln(gi(),1),Ui="\xD6d\xFCller",bd=[Ui,"Do\u011Fa","Yap\u0131lar","Hayvanlar","Adalar",...Yc.filter(i=>![Ui,"Do\u011Fa","Yap\u0131lar","Hayvanlar","Adalar"].includes(i))],Nx=["T\xFCm\xFC","S\xFCreli","Kal\u0131c\u0131","Yar\u0131\u015Fma"],yd=["compact","half","full"],os=24,kc=Object.values(ft),Lc=i=>i.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("\u0131","i").trim(),Dc=new Map,Nc=new Map;for(let i of kc){let e=Lc(i.name),t=Lc([i.category,i.group,i.slot?xi[i.world].name:Ui].join(" "));Dc.set(i.kind,{name:e,text:e+" "+t}),Nc.set(i.base,(Nc.get(i.base)||0)+1)}var Ux=Object.fromEntries(bd.map(i=>[i,["T\xFCm\xFC",...new Set(kc.filter(e=>e.category===i&&e.group).map(e=>e.group))]])),Uc=i=>i.temporary||i.category===Ui||i.contest||i.trophy,Md={\u00D6d\u00FCller:"M3 11h18v10H3zM2 7h20v4H2zM12 7v14M12 7c-8 0-8-5-5-5s5 5 5 5c8 0 8-5 5-5s-5 5-5 5",Hayvanlar:"M7 13q5-7 10 0c6 6 2 10-3 7q-2-1-4 0c-5 3-9-1-3-7M4 12a2 2.7 0 1 0 0-5.4A2 2.7 0 1 0 4 12M20 12a2 2.7 0 1 1 0-5.4A2 2.7 0 1 1 20 12M9 7.5a2 2.8 0 1 0 0-5.6 2 2.8 0 1 0 0 5.6M15 7.5a2 2.8 0 1 0 0-5.6 2 2.8 0 1 0 0 5.6",Do\u011Fa:"M12 21v-7Q2 14 2 4q10 0 10 10v3q10 0 10-10-10 0-10 10",Yap\u0131lar:"M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9",heart:"M12 21C8 18 2 13 2 8A5.4 5.4 0 0 1 12 5a5.4 5.4 0 0 1 10 3q0 5-10 13Z",search:"M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M15.3 15.3 22 22",filter:"M2 7h11m6 0h3M2 17h3m6 0h11M19 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M11 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0",clock:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",layers:"m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"};function Ni({name:i,fill:e}){return(0,ge.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:e?"currentColor":"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2.15",children:(0,ge.jsx)("path",{d:Md[i]})})}var il=new Map;function Fc(i){try{let e=il.get(i)||JSON.parse(localStorage.getItem(i));if(Array.isArray(e))return e.filter(t=>Object.prototype.hasOwnProperty.call(ft,t))}catch{}return il.get(i)||[]}function Sd(i,e){try{localStorage.setItem(i,JSON.stringify(e)),il.delete(i)}catch{il.set(i,e)}}function wd(i,e){let t=i+":recent";Sd(t,[e,...Fc(t).filter(n=>n!==e)].slice(0,15))}function Fx(i){let e=Math.ceil(i/6e4);return e>1440?Math.ceil(e/1440)+" g\xFCn":e>60?Math.ceil(e/60)+" sa.":Math.max(1,e)+" dk."}function kx({kind:i,hub:e}){let t=(0,mt.useRef)(null);return(0,mt.useEffect)(()=>{let n=t.current,s,r=!1;function a(){clearTimeout(s);let c=r&&!document.hidden;n.classList.toggle("g-pop",c),c&&(s=setTimeout(()=>e.seen(i),1020))}let o=new IntersectionObserver(([c])=>{r=c.intersectionRatio>=.63,a()},{threshold:.63});return o.observe(n),document.addEventListener("visibilitychange",a),()=>{o.disconnect(),clearTimeout(s),document.removeEventListener("visibilitychange",a)}},[i,e]),(0,ge.jsxs)("span",{ref:t,className:"g-reveal","aria-hidden":"true",children:[(0,ge.jsx)("i",{children:(0,ge.jsx)(at,{name:"lock"})}),(0,ge.jsx)("i",{children:(0,ge.jsx)(at,{name:"lock"})})]})}function Ox({item:i,count:e,showFamily:t,reward:n,pending:s,hub:r,open:a,favorite:o,like:c,active:l,pick:u}){return(0,ge.jsxs)("div",{className:"g-card"+(l?" g-picked":""),children:[(0,ge.jsxs)("button",{className:"g-tile"+(a?"":" g-locked"),"aria-label":i.name,title:i.name,"aria-pressed":l,"data-decor":i.kind,onClick:u,children:[(0,ge.jsx)("span",{className:"g-art",children:(0,ge.jsx)(oh,{kind:i.kind})}),(0,ge.jsx)("span",{className:"g-card-label",children:i.name}),!!Uc(i)&&(0,ge.jsx)("small",{children:n&&!n.permanent?n.active?(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsx)(Ni,{name:"clock"}),Fx(n.remaining)]}):"S\xFCre doldu":i.temporary&&!n&&!a?i.kind.startsWith("day")?"G\xFCnl\xFCk":"Haftal\u0131k":i.trophy||i.contest?"Yar\u0131\u015Fma":"Kal\u0131c\u0131"}),!a&&(0,ge.jsx)("span",{className:"g-lock",children:(0,ge.jsx)(at,{name:"lock"})}),s&&(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsx)("b",{className:"g-fresh",children:"Yeni"}),(0,ge.jsx)(kx,{kind:i.kind,hub:r})]})]}),(0,ge.jsx)("button",{className:"g-like","aria-pressed":o,"aria-label":i.name+(o?" favorilerden \xE7\u0131kar":" favorilere ekle"),onClick:c,children:(0,ge.jsx)(Ni,{name:"heart",fill:o})}),e>1&&(0,ge.jsxs)("button",{className:"g-styles","aria-label":i.name+" g\xF6r\xFCn\xFCmleri \xB7 "+e,onClick:t,children:[(0,ge.jsx)(Ni,{name:"layers"}),e]})]})}function Bx({reward:i,restore:e,place:t}){return(0,ge.jsxs)("footer",{className:"g-ownership",children:[(0,ge.jsxs)("div",{children:[(0,ge.jsx)("span",{children:"Kal\u0131c\u0131 sahiplik"}),(0,ge.jsxs)("strong",{children:[i.count,"/5"]})]}),(0,ge.jsx)("div",{className:"g-checks","aria-hidden":"true",children:[1,2,3,4,5].map(n=>(0,ge.jsx)("i",{className:i.count>=n?"checked":"",children:i.count>=n&&(0,ge.jsx)(at,{name:"check"})},n))}),i.active?(0,ge.jsxs)("div",{className:"g-reward-controls",children:[(0,ge.jsx)("button",{className:"gp",onClick:t,children:"Yerle\u015Ftir"}),e&&(0,ge.jsx)("button",{className:"g-restore",onClick:e,children:"Eski yerine koy"})]}):(0,ge.jsx)("span",{children:"Tekrar kazan"})]})}function Oc({storage:i,demo:e,hub:t,rewards:n,pending:s,recover:r,rights:a,category:o,tab:c,dock:l,resize:u,similar:h,suggest:p,busy:m,previous:_,canUndo:M,done:d,suppress:f,tool:T,selected:w,setTool:x,clear:v,tell:E,children:A,actions:R}){let[y,g]=(0,mt.useState)(()=>Fc(i+":favorites")),[b,I]=(0,mt.useState)(""),[D,F]=(0,mt.useState)(""),[B,G]=(0,mt.useState)(""),[ne,X]=(0,mt.useState)(e&&o===Ui?"S\xFCreli":"T\xFCm\xFC"),[oe,ye]=(0,mt.useState)(""),[q,ce]=(0,mt.useState)(""),[xe,V]=(0,mt.useState)(!1),[ae,k]=(0,mt.useState)(""),[O,z]=(0,mt.useState)(0),[j]=(0,mt.useState)(()=>new Map(s.map((te,U)=>[te,U]))),Q=(0,mt.useMemo)(()=>new Set(s),[s]),le=(0,mt.useRef)(),Ue=(0,mt.useRef)(),L=(0,mt.useRef)(),Xe=(0,mt.useRef)(!1),Fe=(0,mt.useRef)(),Re=Lc(B),Te=!!oe&&o===Ui,Qe=!!(Re||b||D||h||Te),be=l==="compact",He=o==="Adalar",ot=o===Ui?Nx:Ux[o],{available:et}=a;function P(){v(),p(""),k(""),F(""),X("T\xFCm\xFC"),z(0)}function C(){P(),V(!1),I(""),G(""),ye(""),ce("")}(0,mt.useEffect)(()=>{h&&(G(""),F(""),I(""),ye(""),ce(""),V(!1),X("T\xFCm\xFC"),k(""),z(0))},[h]);function J(te){C(),c(te),te==="Adalar"?u("compact"):be&&u("half")}function re(te){let U=y.includes(te)?y.filter(pe=>pe!==te):[te,...y];Sd(i+":favorites",U),g(U)}function ue(){P(),V(!1),G(""),I(b==="Favoriler"?"":"Favoriler")}let ee=(0,mt.useMemo)(()=>{let te=b==="Son kullan\u0131lanlar"?Fc(i+":recent"):[],U=ft[h],pe=Re.split(/\s+/),Me=kc.filter(Z=>{let{kind:Ce}=Z;return D?Z.base===D:b==="Son kullan\u0131lanlar"&&!te.includes(Ce)||b==="Favoriler"&&!y.includes(Ce)||b==="Yeni"&&!j.has(Ce)&&!Q.has(Ce)||oe&&(!Z.slot||Z.world!==Number(oe))||q&&et.has(Ce)!==(q==="open")?!1:U?Z.shape===U.shape||Z.group===U.group:Re&&!pe.every(K=>Dc.get(Ce).text.includes(K))?!1:Qe?!0:o!==Ui?Z.category===o&&(ne==="T\xFCm\xFC"||Z.group===ne):Uc(Z)?ne==="S\xFCreli"?Z.temporary&&!n[Ce]?.permanent:ne==="Kal\u0131c\u0131"?(!Z.temporary||n[Ce]?.permanent)&&!Z.trophy&&!Z.contest:ne==="Yar\u0131\u015Fma"?Z.trophy||Z.contest:!0:!1});function De(Z){return D?Z.style:te.length?te.indexOf(Z.kind):h===Z.kind?-4:j.has(Z.kind)?-3+j.get(Z.kind)/j.size:Q.has(Z.kind)||Re&&Dc.get(Z.kind).name===Re?-2:et.has(Z.kind)?n[Z.kind]?.active?-1:0:n[Z.kind]?1:2}Me.sort((Z,Ce)=>De(Z)-De(Ce));let fe=new Map;for(let Z of Me)Qe||Uc(Z)?fe.set(Z.kind,{item:Z,count:1}):fe.has(Z.base)?(j.has(Z.kind)||Q.has(Z.kind))&&fe.set("new-"+Z.kind,{item:Z,count:1}):fe.set(Z.base,{item:Z,count:Nc.get(Z.base)});return[...fe.values()]},[o,ne,Re,b,D,oe,q,h,n,et,j,y,Q,i,Qe]),Le=Math.min(O,Math.floor(Math.max(0,ee.length-1)/os)*os),me=ee.slice(Le,Le+os),Ie=me.find(({item:te})=>te.kind===ae)?.item||me[0]?.item,Oe=Ie&&n[Ie.kind];function ve(te){if(!et.has(te.kind)){E(lr(te,a));return}x({id:0,kind:te.kind,turn:0})}function Ee(te,U){te.detail&&performance.now()<f.current||(v(),k(U.kind),U.temporary&&n[U.kind]?(et.has(U.kind)||E(lr(U,a)),be&&u("half")):ve(U))}(0,mt.useLayoutEffect)(()=>{le.current&&(le.current.scrollTop=0,le.current.scrollLeft=0),Fe.current&&(Fe.current.scrollLeft=0)},[o,Re,b,h,D,oe,q,Le]),(0,mt.useLayoutEffect)(()=>{le.current&&(le.current.scrollTop=0,le.current.scrollLeft=0)},[ne]),(0,mt.useLayoutEffect)(()=>{L.current?.querySelector('.g-cats [aria-pressed="true"]')?.scrollIntoView({block:"nearest",inline:"nearest"})},[o,Qe]);function ke(te){u(te),te==="compact"&&V(!1)}function Ae(te){if(!Ue.current)return;let U=Ue.current.y-te.clientY,pe=yd.indexOf(l);if(Ue.current=null,Xe.current=Math.abs(U)>24,Xe.current){let Me=Math.abs(U)>205?2:1;ke(yd[Math.min(2,Math.max(0,pe+Math.sign(U)*Me))])}}function Se(te){z(Le+te*os),k("")}return(0,ge.jsxs)("section",{className:"g-sheet","aria-label":"Dekorasyon paneli",ref:L,onWheel:te=>{let U=te.target.closest(".g-cats, .g-sub, .g-items, .g-locations");U&&U.scrollWidth>U.clientWidth&&!te.deltaX&&!te.shiftKey&&(U.scrollLeft+=te.deltaY)},children:[(0,ge.jsxs)("header",{onPointerDown:te=>{te.button!==0||te.target.closest("button:not(.g-handle)")||(Ue.current={y:te.clientY},te.target.setPointerCapture(te.pointerId))},onPointerUp:Ae,onPointerCancel:()=>{Ue.current=null},children:[(0,ge.jsx)("button",{className:"g-handle","aria-label":l==="full"?"Paneli k\xFC\xE7\xFClt":"Paneli geni\u015Flet",onClick:te=>{(!te.detail||!Xe.current)&&ke(l==="compact"?"half":l==="half"?"full":"half")}}),(0,ge.jsx)("h2",{children:"Dekorasyonlar"}),e&&!be&&(0,ge.jsx)("small",{className:"g-demo",children:"Deneme"}),be&&!He&&(0,ge.jsx)("button",{"aria-label":"Dekor ara",className:"g-enlarge",onClick:()=>u("half"),children:(0,ge.jsx)(Ni,{name:"search"})}),(0,ge.jsx)("button",{"aria-label":"D\xFCzenlemeyi geri al",className:"g-revert",disabled:!M,onClick:_,children:(0,ge.jsx)(at,{name:"undo"})}),(0,ge.jsx)("button",{className:"gp",onClick:d,children:"Bitti"})]}),!be&&!He&&(0,ge.jsxs)("div",{className:"g-search",children:[(0,ge.jsxs)("label",{children:[(0,ge.jsx)(Ni,{name:"search"}),(0,ge.jsx)("input",{type:"search","aria-label":"Dekor ara",placeholder:"Dekor ara",autoComplete:"off",value:B,onChange:te=>{P(),G(te.target.value),V(!1)}})]}),(0,ge.jsx)("button",{className:"gr","aria-pressed":b==="Favoriler","aria-label":"Favoriler",onClick:ue,children:(0,ge.jsx)(Ni,{name:"heart",fill:b==="Favoriler"})}),(0,ge.jsxs)("button",{className:"gr","aria-pressed":xe,"aria-label":"Filtreler",onClick:()=>V(!xe),children:[(0,ge.jsx)(Ni,{name:"filter"}),(q||oe||b)&&(0,ge.jsx)("i",{className:"g-new-dot"})]})]}),xe&&!He&&(0,ge.jsxs)("div",{className:"g-filters",children:[(0,ge.jsx)("div",{children:["Son kullan\u0131lanlar","Yeni"].map(te=>(0,ge.jsx)("button",{"aria-pressed":b===te,onClick:()=>{P(),I(b===te?"":te),G(""),V(!1)},children:te},te))}),(0,ge.jsxs)("select",{"aria-label":"D\xFCnya",value:oe,onChange:te=>{P(),ye(te.target.value),V(!1)},children:[(0,ge.jsx)("option",{value:"",children:"T\xFCm d\xFCnyalar"}),xi.map(({name:te},U)=>(0,ge.jsx)("option",{value:U,children:te},te))]}),(0,ge.jsxs)("select",{"aria-label":"Kilit durumu",value:q,onChange:te=>{P(),ce(te.target.value),V(!1)},children:[(0,ge.jsx)("option",{value:"",children:"T\xFCm dekorlar"}),(0,ge.jsx)("option",{value:"open",children:"A\xE7\u0131k"}),(0,ge.jsx)("option",{value:"locked",children:"Kilitli"})]}),(0,ge.jsxs)("div",{children:[(0,ge.jsx)("button",{onClick:C,children:"Temizle"}),(0,ge.jsx)("button",{className:"gp",onClick:()=>V(!1),children:"Uygula"})]})]}),(0,ge.jsx)("div",{className:"g-cats","aria-label":"Kategoriler",children:bd.map(te=>(0,ge.jsxs)("button",{"aria-pressed":!Qe&&o===te,onClick:()=>J(te),children:[Md[te]?(0,ge.jsx)(Ni,{name:te}):te==="Adalar"?(0,ge.jsx)(at,{name:"island"}):null,te,s.some(U=>ft[U].category===te)&&(0,ge.jsx)("i",{className:"g-new-dot"})]},te))}),He?A:(0,ge.jsxs)(ge.Fragment,{children:[Qe?(0,ge.jsxs)("div",{className:"g-sub g-results",children:[(0,ge.jsx)("button",{"aria-label":"Listeye d\xF6n",onClick:C,children:(0,ge.jsx)(at,{name:"back"})}),(0,ge.jsxs)("span",{children:[D?ft[D].name+" \xB7 G\xF6r\xFCn\xFCmler":h?"Benzer dekorlar":b||(Te?xi[Number(oe)].name:"Arama")," ","\xB7 ",ee.length]}),(Le>0||ee.length>os)&&(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsx)("button",{"aria-label":"\xD6nceki sayfa",onClick:()=>Se(-1),disabled:!Le,children:(0,ge.jsx)(at,{name:"back"})}),(0,ge.jsx)("button",{"aria-label":"Sonraki sayfa",onClick:()=>Se(1),disabled:Le+os>=ee.length,children:(0,ge.jsx)(at,{name:"next"})})]})]}):!be&&(0,ge.jsx)("div",{className:"g-sub",ref:Fe,children:ot.map(te=>(0,ge.jsx)("button",{"aria-pressed":ne===te,onClick:U=>{P(),X(te),U.currentTarget.scrollIntoView({block:"nearest",inline:"nearest"})},children:te==="\xC7i\xE7ekler"?"K\u0131r bitkileri":te},te))}),(0,ge.jsxs)("div",{ref:le,className:"g-items",children:[!Qe&&Le>0&&(0,ge.jsxs)("button",{className:"g-pages",onClick:()=>Se(-1),children:[(0,ge.jsx)(at,{name:"back"}),"\xD6nceki"]}),me.map(({item:te,count:U})=>(0,ge.jsx)(Ox,{item:te,count:U,open:et.has(te.kind),pending:!m&&!xe&&Q.has(te.kind),hub:t,active:(T?.kind||w?.kind||ae||Oe&&Ie?.kind)===te.kind,reward:n[te.kind],favorite:y.includes(te.kind),like:()=>re(te.kind),showFamily:()=>{P(),F(te.base),be&&u("half")},pick:pe=>Ee(pe,te)},te.kind)),!Qe&&Le+os<ee.length&&(0,ge.jsxs)("button",{className:"g-pages",onClick:()=>Se(1),children:["Sonraki",(0,ge.jsx)(at,{name:"next"})]}),!me.length&&(0,ge.jsxs)("div",{className:"g-empty",children:[b==="Favoriler"?"Sevdi\u011Fin dekorlar\u0131 kalbe dokunarak ekle.":b==="Son kullan\u0131lanlar"?"Kulland\u0131\u011F\u0131n son 15 dekor burada g\xF6r\xFCnecek.":b==="Yeni"?"T\xFCm yeni dekorlar\u0131n\u0131 g\xF6rd\xFCn.":"E\u015Fle\u015Fen dekor yok.",(0,ge.jsx)("button",{onClick:C,children:"Temizle"})]})]})]}),R||(!be&&Oe?(0,ge.jsx)(Bx,{reward:Oe,place:()=>ve(Ie),restore:t?.recoverable(Ie.kind)>0?()=>r(Ie.kind):null}):(0,ge.jsx)("div",{className:"g-actions",children:(0,ge.jsx)("span",{children:D?"Bir g\xF6r\xFCn\xFCm se\xE7ip adana ekle.":l==="full"?"Benzerlerini g\xF6rmek i\xE7in bir dekora bas\u0131l\u0131 tut.":"Dekoru adaya s\xFCr\xFCkle veya se\xE7ip bir yere dokun."})}))]})}var Mt=Ln(ll(),1);var sr=(i,...e)=>e.map(t=>[i,...t]),cn=(...i)=>sr("daisy",...i),Fi=(...i)=>sr("lantern",...i),Ot=(...i)=>sr("path",...i);function cs(i,e,...t){let n=ps(),s={...ia(),name:i,time:e,sides:t.length-1,items:[],next:1};s.theme=t[0].theme;for(let[r,{theme:a,size:o=0}]of t.entries())s.themes[r]=a,s.sizes[r]=o;for(let[r,{layout:a}]of t.entries())for(let[o,c,l,u=0]of a)s=sa(s,{id:0,kind:o,x:c,z:l,turn:u,site:r},n)??s;return s}function zx(){return cs("Bulutk\xF6y","day",{theme:0,size:1,layout:[["oak",-2.9,-4.5],["clock",1.65,-4.45],["sakura",4.5,-3.5],["sapling",-5.1,-3.25],["cottage",-.65,-3.45,7],["cottage",-4.35,-.95,7],["cottage",4.45,-.5,1],["cottage",.78,3.74,1],["brook",3.8,3.6],["well",-3.85,2.95],["bench",.85,5.95],["rabbit",-1.55,5.15,7],["rabbit",-.75,5.35,1],...cn([0,0],[.76,-.26],[-.76,-.26],[.43,.66],[-.43,.66]),...Ot([-1.5,-.1],[-1.25,-.85],[-.7,-1.38],[0,-1.53],[.7,-1.38],[1.25,-.85],[1.5,-.1],[1.38,.6],[.83,1.31],[0,1.36],[-.83,1.31],[-1.38,.6]),...Ot([-2.2,.1],[-2.91,.28],[-3.48,.76],[-4.21,.8],[-4.95,.85],[-5.7,.7],[-6.4,.42]),...Ot([2.22,.14],[2.89,.45],[3.46,.95],[4.14,1.24],[4.92,1.28],[5.65,1.1],[6.32,.72]),...Ot([-.35,2],[-.98,2.4],[-1.55,2.87],[-2.05,3.44],[-2.59,3.93],[-3.1,4.48],[-3.71,4.9]),...Ot([.88,2.01],[1.59,1.94],[2.21,2.32]),...Ot([1.89,-1.32],[2.37,-1.9],[2.71,-2.55],[2.86,-3.27],[3.2,-3.92],[3.39,-4.65],[3.65,-5.35]),...Ot([-1.89,-1.3],[-2.43,-1.81],[-2.88,-2.41],[-3.35,-3],[-3.9,-3.49],[-4.1,-4.2],[-4.2,-4.93]),...Fi([-2.08,1.06],[2.09,1.1],[-2.67,-.74],[2.65,-.43],[-1.92,-2.25],[1.59,-2.12],[-2.61,2.48],[-1.05,3.51]),...cn([-5.48,1.7],[-4.96,2.32],[-1.66,-4.92],[.89,-2.52],[3.51,-2.14],[5.7,-1.76],[6.18,-.11],[-2.58,5.3],[2.39,4.99],[2.91,5.62]),["butterfly",-4.9,3.9]]},{theme:1,layout:[["maple",-.4,-.48],["maple",1.43,-1.1,4],["bench",-1.57,.94,7],["bench",.55,1.26,1],["rock",1.9,.3],["rock",-1.83,-.55,2],...cn([1.78,1.3],[-2.56,.14],[0,2.45])]},{theme:3,layout:[["sakura",.93,-1.24],["gate",-.77,.07],["lantern",1.43,.46],...Ot([-.63,1.63],[.11,1.84],[.57,2.41]),["rock",1.13,1.58],["rock",-1.41,-1.59],...cn([-1.88,1.27],[-1.56,2.02],[2.17,1.12],[2.24,-.54])]},{theme:2,layout:[["lodge",0,.18],["pine",-1.94,-.9],["pine",1.78,-1.15,3],["pine",-.45,-1.95],["fence",-1.3,1.74,1],["lantern",-1.61,.75],["rock",1.32,1.53],["snowman",2.07,.48],...Ot([0,1.88],[0,2.6])]},{theme:0,layout:[["mill",.21,-1.35],["wheat",-1.12,.34],["wheat",.58,.7],["fence",-1.05,1.98],["fence",.36,2.23],["rock",-1.75,-1.06],["lantern",1.77,0],...cn([-2.16,1.07],[1.88,1.57],[1.99,-1.15])]},{theme:5,layout:[["pond",.4,.85],["palm",-1.54,-.32,3],["palm",-.18,-1.52],["palm",1.43,-.74,6],["rock",-1.28,1.33],["rock",1.96,.51,2],["rock",-.41,2.22],...cn([-1.99,.86],[1.86,1.58],[-1.36,2.17])]},{theme:6,layout:[["dreamtree",-.35,-1.02],["dreamtree",1.48,-.53,3],...sr("mushroom",[-1.84,-.9],[-1.36,.62],[-.8,1.69,6],[1.22,1.23,4],[2.3,.64]),["lantern",-.5,.42],["butterfly",-2.35,.1],...Ot([.3,.81],[.13,1.58],[.15,2.36]),...cn([.97,2.19],[-1.89,1.51])]},{theme:4,layout:[["palace",.02,-1.21],["palm",-2.06,-.54,5],["palm",2.02,-.54],["pond",0,1.48],["rock",1.6,1.16],["rock",-1.91,.72],...cn([-1.52,1.76],[2.33,.43])]},{theme:9,size:1,layout:[["goldtree",0,-.5],...Fi([-1,2.45],[1,2.45],[-2.43,-.53],[2.43,-.53]),...Ot([0,1.36],[0,2.11],[0,2.86],[-.74,1.36],[.74,1.36],[-1.42,1.04],[1.42,1.04],[-1.93,.48],[1.93,.48]),...cn([-2.66,.93],[2.66,.93],[-2.07,1.85],[2.07,1.85],[-1.7,2.56],[1.7,2.56])]})}function Vx(){return cs("\xC7i\xE7ekli","day",{theme:0,size:2,layout:[["mill",-2.83,-6.15],["wheat",-4.39,-4.61],["wheat",-2.78,-3.94],["fence",-4.54,-3.02],["fence",-3.16,-2.4],["oak",-6.57,-1.6],["butterfly",-5.22,-1.4],["sakura",4.53,-4.99],["pond",3.72,-3.11],["rock",2.07,-3.79],["cottage",-4.55,1.13,7],["cottage",-.11,-2.13,7],["cottage",5.91,.39],["cottage",.9,2.92,1],["well",-1.48,1.44],["brook",3.85,2.78],["fence",-4.86,3.2],["fence",-3.43,3.2],["rabbit",.49,5.59,7],["rabbit",1.29,5.74,1],["bench",2.55,6.19,1],["rock",4.63,4.68],...Ot([-1.93,-4.74],[-1.45,-4.16],[-1.34,-3.43],[-1.72,-2.83],[-2.01,-2.16],[-2.11,-1.4],[-1.94,-.69],[-1.35,-.24],[-.63,-.05],[.11,.06],[.88,.13],[1.62,.42],[2.13,.99],[2.33,1.68]),...Ot([-1.99,.09],[-2.58,.55],[-2.8,1.25],[-2.68,2.02],[-2.23,2.61],[-2.05,3.37],[-1.82,4.06],[-1.26,4.59],[-.48,4.71],[.26,4.62],[1.01,4.63]),...Ot([5.74,2.21],[6.33,2.7],[6.98,3.05]),...Fi([-1.04,-5.41],[-2.8,-1.02],[-.64,.64],[-2.75,4.03],[-.93,3.36],[2.95,.87],[5.29,3.99]),...cn([-6.47,.12],[-6.01,-2.95],[-6.39,1.13],[-5.99,2.24],[-5.94,3.48],[-3.75,-.76],[-4,4.16],[-2.56,5.03],[1.68,-2.24],[1.49,-1.41],[.42,-4.07],[-.25,-4.68],[2.25,4.28],[2.98,4.62],[5.19,5.38],[5.5,-1.61],[6.81,-1.39],[7.26,1.57],[6.31,3.61],[-4.76,-5.76]),["sapling",-.65,-6.74],["rock",6.44,-2.67]]})}function Hx(){return cs("Kirazl\u0131","day",{theme:3,layout:[["sakura",1.71,-2.37],["sakura",-.9,-3.5,5],["sakura",3.82,-1,3],["gate",-1.64,-.12],["pond",.61,3.24],["rock",-2.05,-2.64],["rock",-1.12,3.53],["rock",3.21,2.65],["bench",2.84,.68,1],...Fi([-3.35,-.3],[.12,.12],[2.41,3.31],[-2.44,2.8]),...Ot([-1.35,-1.82],[-.62,-1.98],[.14,-1.86],[.72,-1.39],[-1.67,1.44],[-.97,1.83],[-.24,1.69],[.47,1.48],[1.15,1.15],[1.64,.57]),...cn([-3.31,.75],[-4.12,.46],[-4.18,1.48],[-2.91,1.6],[-3.49,2.51],[-2.49,-1.76],[1.23,-.52],[2.38,-.84],[4.16,.45],[4.43,1.31],[3.59,1.82],[1.95,4.21],[-1.09,4.59],[-1.98,3.99]),["butterfly",.87,.33]]})}function Gx(){return cs("G\xF6kova","day",{theme:9,layout:[["castle",.64,-1.59],["well",-2.64,1.01,7],["brook",1.71,3.29],["oak",-2.66,-2.94],["bench",-4.07,-1.52,7],["sapling",3.52,-2.4],["rock",-.98,3.35],["rock",3.85,1.7,4],...Fi([-1.98,-.12],[-1.17,2.1],[2.56,.42],[3.61,2.82]),...Ot([.64,.45],[.13,1.02],[-.62,1.13],[-1.36,1.27],[-1.95,1.99],[-2.15,2.69],[-2.62,3.28],[-3.16,3.81]),...cn([-3.77,.12],[-4.45,.82],[-4.03,1.61],[-3.72,2.41],[-1.84,-1.21],[-1.06,-.35],[1.65,.33],[1.83,1.21],[2.56,1.56],[3.32,.98],[4.16,.69],[3.52,-.25],[2.84,-1.24],[4.61,-1],[-1.56,4.16],[-.7,4.53]),["butterfly",4.57,-.07]]})}function Wx(){return cs("G\xFCz Yeli","day",{theme:1,layout:[["mill",-.8,-1.73],["cottage",2.35,.62,1],["maple",-3.58,-.65],["maple",1.85,-2.64,3],["maple",4.03,-1.56,6],["wheat",-2.78,1.31],["wheat",-4.33,1.84],["bench",-1.98,3.22,7],["fence",2.68,3.58,7],["fence",3.78,2.55,7],["rock",.52,4.27],...Fi([-1.78,.16],[.65,-.65],[2.2,2.65]),...Ot([-.84,-.04],[-.76,.71],[-.26,1.27],[.27,1.78],[.98,1.98],[.66,2.66],[.01,3.15],[-.69,3.45],[-.86,4.17]),...cn([-3.67,2.9],[-2.61,-.01],[-2.62,-1.94],[-1.69,1.98],[.45,.33],[4.3,.56],[4.09,1.35],[1.54,3.81],[.76,5.13],[-1.55,4.59])]})}function Xx(){return cs("Papatya","sunset",{theme:0,layout:[["oak",-2.83,-2.23],["sapling",3.3,-2.64],["cottage",1.05,-2.94,1],["cottage",-.99,-.36,7],["cottage",-3.67,1.23,7],["well",3.52,.05,1],["brook",1.51,3.13],["fence",-3.28,3.27,1],["fence",-2.06,4.01],...Fi([-1.73,2.47],[2.28,.13],[.34,-1.4]),...Ot([1.26,-1.16],[1.48,-.45],[1.43,.27],[.94,.84],[.26,1.18],[-.41,1.49],[-.88,2.1],[-.91,2.85],[-.62,3.53]),...cn([-4.43,-1.44],[-3.8,-.57],[-2.73,-.95],[2.81,-1.45],[4.58,-.92],[4.69,.65],[3.88,1.5],[3.25,2.11],[3.72,2.93],[3.32,3.86],[-.25,4.58],[-.93,5.08],[-4.66,2.84])]})}function qx(){return cs("Ayaz","night",{theme:2,layout:[["lodge",.86,-1.02],["lodge",-2.62,.73,7],["snowman",2.47,2.51,1],...sr("pine",[-4.27,-1.14],[-3.01,-2.95,1],[-1.16,-3.57],[1.01,-3.86,7],[3.09,-3.01],[3.87,.33,3]),...sr("fence",[-3.56,3.05,1],[-2.49,4.01,1],[2.24,4.15,7],[3.4,3.32,7],[4.33,2.21,7]),...Fi([-1.41,-1.28],[2.72,.58],[-.65,1.04],[-1.66,3.34],[1.24,3.42]),...Ot([.84,.68],[.46,1.29],[-.19,1.66],[-.91,1.82],[-.05,2.37],[.18,3.08],[.1,3.82],[-.24,4.49],[-.89,4.87]),["rock",-4.42,1.81],["rock",3.18,1.52],["rabbit",1.94,1.56]]})}var ls=(i,e)=>({id:i,name:e.name,world:e}),sl=[ls("legend",zx()),ls("village",Vx()),ls("kiraz",Hx()),ls("gokova",Gx()),ls("guz",Wx()),ls("papatya",Xx()),ls("ayaz",qx())];var Yx="https://adacik-kesfet.theyasin522757.chatgpt.site/api/gallery",Td="adacik-gallery-device-v1",Ad="adacik-gallery-prizes-v1",Zx=ps(),rl;function Jx(){try{let i=localStorage.getItem(Td);if(/^[a-f0-9]{64}$/.test(i))return i;let e=Array.from(crypto.getRandomValues(new Uint8Array(32)),t=>t.toString(16).padStart(2,"0")).join("");return localStorage.setItem(Td,e),e}catch{return""}}function zc(){if(rl)return rl;try{let i=JSON.parse(localStorage.getItem(Ad));if(Array.isArray(i))return i.filter(e=>[1,2,3].includes(e))}catch{}return[]}function Bc(i){let e=nh(JSON.stringify(i.world),Zx);return{...i,name:e.name,world:e}}function Ed(i){let e=new Map((i.examples||[]).map(n=>[n.id,n])),t=sl.map(n=>{let s=e.get(n.id);return{...n,example:!0,image:"./gallery-"+n.id+".webp",created:0,likes:s?.likes||0,total:s?.total||0,liked:!!s?.liked}});return{...i,entries:[...i.entries.map(Bc),...t].sort((n,s)=>s.likes-n.likes),winners:i.winners.map(Bc),archive:i.archive.map(n=>({...n,winners:n.winners.map(Bc)}))}}async function Cd(i="list",e={}){let t=Jx();if(!t&&i!=="list")throw Error("Oylamak veya payla\u015Fmak i\xE7in cihaz kayd\u0131n\u0131 a\xE7.");if(i==="publish"){let{name:a,version:o,items:c,sizes:l,sides:u,themes:h,theme:p,time:m}=e.world;e={world:{name:a,version:o,items:c,sizes:l,sides:u,themes:h,theme:p,time:m}}}let n=new AbortController,s=setTimeout(()=>n.abort(),7500),r;try{let a=await fetch(Yx,{method:"POST",credentials:"omit",cache:"no-store",headers:{"Content-Type":"text/plain"},signal:n.signal,body:JSON.stringify({...e,action:i,device:t})});if(r=await a.json(),!a.ok||r.error||!Array.isArray(r.entries))throw Error();rl=r.awards;try{localStorage.setItem(Ad,JSON.stringify(rl))}catch{}return Ed(r)}catch{if(i!=="list")throw Error(r?.error||"\u0130\u015Flem kaydedilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip tekrar dene.");let a=Qr(Date.now());return Ed({...cl(a),prevWeek:cl(a-ea).week,entries:[],winners:[],archive:[],awards:zc(),error:"Ba\u011Flant\u0131 yok. \xD6rnek adalar\u0131 gezebilirsin."})}finally{clearTimeout(s)}}var rr=new Map;function Rd(i,{image:e,x:t,y:n,span:s}){let r=i.getContext("2d");r&&(r.clearRect(0,0,i.width,i.height),r.drawImage(e,t,n,s,s,0,0,i.width,i.height))}function $x(i){let e=document.createElement("canvas"),t=e.width=e.height=i.width,n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0);let s=n.getImageData(0,0,t,t).data,r=t,a=t,o=-1,c=-1;for(let u=0;u<t;u++)for(let h=0;h<t;h++)s[(u*t+h)*4+3]&&(r=Math.min(r,h),o=Math.max(o,h),a=Math.min(a,u),c=Math.max(c,u));if(o<r)return null;let l=Math.max(o-r+1,c-a+1)/.96;return{image:e,x:(r+o+1-l)/2,y:(a+c+1-l)/2,span:l}}function Id(i,e,t){let n=[];for(let[d,{world:f}]of i.slice(0,3).entries()){let T=e[d];if(!T||!f)continue;let w=na(f.time),x=w+JSON.stringify(f);rr.has(x)?Rd(T,rr.get(x)):(t(T,f),n.push({canvas:T,world:f,time:w,key:x}))}if(!n.length)return;let s,r,a,o,c,l=!1,u=window.requestIdleCallback&&window.cancelIdleCallback,h=new Set,p=()=>n.find(d=>h.has(d.canvas));function m(){l||(l=!0,a?.disconnect(),document.removeEventListener("visibilitychange",_),o!=null&&(u?window.cancelIdleCallback(o):clearTimeout(o)),c!=null&&cancelAnimationFrame(c),s?.dispose(),r&&(r.remove(),r.width=r.height=1),s=r=null,n.length=0,h.clear())}function _(){l||document.hidden||c!=null||o!=null||!p()||(o=u?window.requestIdleCallback(M,{timeout:600}):setTimeout(M,65))}function M(){o=null;let d=p();if(!(l||document.hidden||!d))try{if(!s){if(r=document.createElement("canvas"),r.setAttribute("aria-hidden","true"),r.style.cssText="position:fixed;left:0;top:0;opacity:0;pointer-events:none",r.style.width=r.style.height=Math.ceil(240/Math.min(devicePixelRatio||1,2))+"px",!r.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return m();document.body.append(r),s=nl(r,document.createElement("canvas"),document.createElement("span"),m),s.pause(!0)}s.update({...d.world,focus:-1,view:{angle:0,zoom:1}},d.time,"photo",null),c=requestAnimationFrame(()=>{if(c=null,!(l||document.hidden)){try{let f=$x(r);f&&(rr.size>=3&&rr.delete(rr.keys().next().value),rr.set(d.key,f),Rd(d.canvas,f))}catch{}n.splice(n.indexOf(d),1),n.length?_():m()}})}catch{m()}}if(document.addEventListener("visibilitychange",_),window.IntersectionObserver){a=new IntersectionObserver(d=>{for(let{target:f,isIntersecting:T}of d)T?h.add(f):h.delete(f);_()});for(let{canvas:d}of n)a.observe(d)}else{for(let{canvas:d}of n)h.add(d);_()}return m}var de=Ln(gi(),1),Kx=["Pop\xFCler","Yeni","Favorilerim"],Dd="adacik-discovery-stars-v1",Hc=new Set,ki=null;function jx(){try{let i=JSON.parse(localStorage.getItem(Dd));Array.isArray(i)&&(Hc=new Set(i.filter(e=>typeof e=="string")))}catch{}return Hc}function mi({name:i,filled:e=!1}){let t={bookmark:"M7 3h10a2 2 0 0 1 2 2v16l-7-5-7 5V5a2 2 0 0 1 2-2Z",heart:"M12 21C9 18 2 13 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-7 10-10 13Z",trophy:"M7 3h10v5c0 4-2 7-5 7s-5-3-5-7ZM7 5H2q0 7 6 7m9-7h5q0 7-6 7m-4 3v5m-4 1h8"};return t[i]?(0,de.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:e?"currentColor":"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round",children:(0,de.jsx)("path",{d:t[i]})}):(0,de.jsx)(at,{name:i})}function Pd(){return(0,de.jsxs)("svg",{className:"ex-laurel",viewBox:"0 0 30 46","aria-hidden":"true",children:[(0,de.jsx)("path",{d:"M26 44Q-2 27 13 6",stroke:"#c9860a",strokeWidth:"1.7",fill:"none"}),[[14,8,47],[7,14,-23],[13,17,42],[6,23,-37],[14,26,28],[9,32,-56],[17,34,10],[16,40,-72]].map(([i,e,t])=>(0,de.jsxs)("g",{transform:"translate("+i+" "+e+") rotate("+t+")",children:[(0,de.jsx)("path",{fill:"#eda211",d:"M0-7Q-5 0 0 6Q5 0 0-7"}),(0,de.jsx)("path",{fill:"#ffdb49",d:"M0-7Q-5 0 0 6Z"})]},e))]})}function Qx(){return(0,de.jsxs)("svg",{className:"ex-crown","aria-hidden":"true",viewBox:"0 0 64 44",children:[(0,de.jsx)("defs",{children:(0,de.jsxs)("linearGradient",{id:"ex-crown",x2:"0",y2:"1",children:[(0,de.jsx)("stop",{stopColor:"#ffe56c"}),(0,de.jsx)("stop",{offset:".52",stopColor:"#ffb200"}),(0,de.jsx)("stop",{offset:".84",stopColor:"#fff54f"}),(0,de.jsx)("stop",{offset:"1",stopColor:"#f78202"})]})}),(0,de.jsxs)("g",{fill:"url(#ex-crown)",stroke:"#eb8703",strokeWidth:"1.2",children:[(0,de.jsx)("path",{d:"M6 10 Q25 27 32 5Q41 27 58 10L52 35Q32 39 12 35Z"}),(0,de.jsx)("ellipse",{cx:"32",cy:"35.5",rx:"20.5",ry:"4.7"}),[6,32,58].map(i=>(0,de.jsx)("circle",{cx:i,cy:i===32?5:10,r:"4"},i))]}),(0,de.jsx)("path",{d:"M8 12l5 16m17-18q-5 12-15 8m1 16q16-5 32-.5",stroke:"#fffcbe",fill:"none",strokeWidth:"2.5"})]})}function Gc(i,e){if(!e||!i)return;let t=i.getContext("2d");if(!t)return;let n=fs(e).map((_,M)=>({..._,r:_.scale*5,y:_.z*.71,i:M})),s=Math.min(...n.map(_=>_.x-_.r)),r=Math.max(...n.map(_=>_.x+_.r)),a=Math.min(...n.map(_=>_.y-_.r*.58-3.6)),o=Math.max(...n.map(_=>_.y+_.r*1.05)),c=304/Math.max(r-s,o-a);t.clearRect(0,0,320,320),t.save(),t.translate(160,165),t.scale(c,c),t.translate(-(s+r)/2,-(a+o)/2);let l=(_,M,d,f,T)=>{t.beginPath(),t.ellipse(_,M,d,f,0,0,Math.PI*2),t.fillStyle=T,t.fill()},u=(_,...M)=>{t.fillStyle=_,t.beginPath();for(let d=0;d<M.length;d+=2)t.lineTo(M[d],M[d+1]);t.closePath(),t.fill()},h=(_,M,d,...f)=>{let T=t.createLinearGradient(_,M,_+d*.21,M+d);return f.forEach((w,x)=>T.addColorStop(x/(f.length-1),w)),T},p=(_,M,d,f,T,w)=>{t.beginPath(),t.moveTo(_,M),t.lineTo(d,f),t.strokeStyle=T,t.lineWidth=w,t.stroke()},m="#76412c";for(let _ of n.slice(1))p(0,0,_.x,_.y,m,1),p(0,0,_.x,_.y,"#f3b365",.74);for(let{x:_,y:M,r:d,i:f,theme:T}of n.sort((w,x)=>w.y-x.y)){t.save(),t.translate(_,M);let w=["#90cb26","#ffae33","#e6f4ff","#a9d45a","#f3c573","#89d64c","#9584d9","#64465c","#768be6","#d2eb82"][T]||"#94d336",x=h(0,0,d,"#ac8654","#ffe3bc","#b6a597");u(x,-d,0,-.85*d,.51*d,-.39*d,.81*d,.04*d,d,.39*d,.89*d,.82*d,.55*d,d,0),u("#77636133",-.87*d,.35*d,-.39*d,.81*d,.04*d,d,-.19*d,.45*d),l(0,.08*d,d,.54*d,"#5b881e"),l(0,0,d,.54*d,h(0,-.54*d,1.1*d,"#fff8bf",w,w));for(let v=0;v<21;v++){let E=v*2.4;l(Math.cos(E)*d*.96,Math.sin(E)*d*.51,.07*d,.046*d,w)}for(let v of e.items.filter(E=>E.site===f).sort((E,A)=>E.z-A.z)){t.save();let E=ft[v.kind]?.shape;if(t.translate(v.x,v.z*.53),l(.11,0,.65,.24,"#32271735"),["oak","sakura","maple","pine","palm","sapling","goldtree","mushroom"].includes(E)){t.fillStyle=m,t.fillRect(-.17,-2,.34,2);let A={sakura:"#ff7eb7",maple:"#fb7620",goldtree:"#ffba1b",mushroom:"#a570ff"}[E]||"#7fbe0a";for(let[R,y]of[[-.6,-1.9],[.47,-2],[0,-2.61]])l(R,y,.97,.84,h(R,y-.87,1.6,"#ffffae",A,A,"#315b1b"))}else if(["cottage","lodge","palace","mill","castle","clock","gate","well"].includes(E)){let A=["palace","castle"].includes(E)?"#00a5b4":E==="lodge"?"#abc8ef":"#d35524";if(t.fillStyle="#ffedc9",t.fillRect(-1,-1.6,2,1.6),u(h(0,-2.7,1.5,"#fffabb",A,A),-1.3,-1.22,0,-2.72,1.32,-1.22),t.fillStyle=m,t.fillRect(-.2,-.84,.42,.84),t.fillStyle="#ffe774",t.fillRect(.49,-.84,.34,.4),E==="mill")for(let R of[-1,1])p(-1,-1.6-R,1,-1.6+R,m,.18)}else["brook","pond"].includes(E)?(l(0,0,1.18,.6,"#fffbd0"),l(0,0,1,.48,"#39d9e0")):E==="lantern"?(p(0,0,0,-1.2,m,.12),l(0,-1.2,.22,.27,"#ffdf67")):["bench","fence"].includes(E)?(t.fillStyle=m,t.fillRect(-.72,-.36,1.44,.34)):l(0,-.16,.34,.27,E==="path"?"#f4d89b":"#fff9dd");t.restore()}t.restore()}t.restore()}function Nd({entry:i}){let[e,t]=(0,Mt.useState)(!1),n=(0,Mt.useRef)(null),s=!e&&i.image;return(0,Mt.useEffect)(()=>{if(s)return;let r=n.current;if(!window.IntersectionObserver){Gc(r,i.world);return}let a=new IntersectionObserver(o=>{o.some(c=>c.isIntersecting)&&(a.disconnect(),Gc(r,i.world))},{rootMargin:"100px"});return a.observe(r),()=>a.disconnect()},[i.world,s]),s?(0,de.jsx)("img",{src:s,alt:"",loading:"lazy",draggable:"false",decoding:"async",onError:()=>t(!0)}):(0,de.jsx)("canvas",{"aria-hidden":"true",ref:n,width:"320",height:"320"})}function Ld({entries:i,open:e,examples:t=!1,featured:n=!1}){let s=(0,Mt.useRef)([]),r=n&&!t;(0,Mt.useEffect)(()=>{if(r)return Id(i,s.current,Gc)},[r,i]);let a=i.length===3?[1,0,2]:i.map((o,c)=>c);return(0,de.jsx)("div",{className:"ex-trio "+(t?"ex-samples":""),children:a.map(o=>{let c=i[o];return(0,de.jsxs)("button",{className:"ex-slot ex-rank"+(o+1),onClick:()=>e(c),"aria-label":c.name+" adas\u0131n\u0131 ziyaret et"+(t?"":" \xB7 "+(o+1)+". s\u0131ra"),children:[(0,de.jsxs)("span",{className:"ex-figure",children:[o===0&&(0,de.jsx)(Qx,{}),r&&!c.image?(0,de.jsx)("canvas",{ref:l=>{s.current[o]=l},width:"320",height:"320","aria-hidden":"true"}):(0,de.jsx)(Nd,{entry:c}),!t&&(0,de.jsx)("span",{className:"ex-medal","aria-hidden":"true",children:(0,de.jsx)("b",{children:o+1})})]}),(0,de.jsx)("span",{className:"ex-truncate",children:c.name})]},c.id)})})}function Vc({title:i,close:e,children:t}){let n=(0,Mt.useRef)();return(0,Mt.useEffect)(()=>{let s=n.current;s.showModal?.();let r=a=>{a.key==="Escape"&&(a.stopImmediatePropagation(),a.preventDefault(),e())};return window.addEventListener("keydown",r,!0),()=>{window.removeEventListener("keydown",r,!0),s.close?.()}},[]),(0,de.jsx)("div",{className:"ex-dim",onClick:s=>{s.currentTarget===s.target&&e()},children:(0,de.jsxs)("dialog",{ref:n,className:"ex-dialog","aria-label":i,onCancel:s=>{s.preventDefault(),e()},onClick:s=>{let{left:r,top:a,bottom:o,right:c}=s.currentTarget.getBoundingClientRect();s.clientX&&(s.clientX<r||s.clientX>c||s.clientY<a||s.clientY>o)&&e()},children:[(0,de.jsxs)("header",{children:[(0,de.jsx)("h2",{children:i}),(0,de.jsx)("button",{"aria-label":"Kapat",className:"ex-icon",onClick:e,children:(0,de.jsx)(mi,{name:"close"})})]}),t]})})}function Wc({exit:i,visit:e,owned:t,rights:n,trial:s,hub:r}){let[a,o]=(0,Mt.useState)(null),[c,l]=(0,Mt.useState)(jx),[u,h]=(0,Mt.useState)(ki?.tab||0),[p,m]=(0,Mt.useState)(ki?.limit||12),[_,M]=(0,Mt.useState)(ki?.panel||""),[d,f]=(0,Mt.useState)("list"),[T,w]=(0,Mt.useState)(""),[x,v]=(0,Mt.useState)(""),[E,A]=(0,Mt.useState)(()=>navigator.onLine!==!1),R=(0,Mt.useRef)(),y=(0,Mt.useRef)(),g=(0,Mt.useRef)(0),b=a?.entries||[],I=a?.winners||[],D=b.find(V=>V.mine),F=["gokova","kiraz","guz"].map(V=>b.find(ae=>ae.id===V)).filter(Boolean),B=!E||!!a?.error||!!T&&!a,G=!I.length,ne=u===2?b.filter(V=>c.has(V.id)):u===1?[...b].sort((V,ae)=>+!!V.example-+!!ae.example||ae.created-V.created):b;function X(V){ki={panel:_,limit:p,tab:u,y:R.current.scrollTop},!s&&!V.mine&&r?.event("visit",{id:V.id}),e(V)}function oe(V,ae=!1){h(V),m(12),y.current&&(ae||R.current.scrollTop>y.current.offsetTop)&&(R.current.scrollTop=y.current.offsetTop-6)}function ye(V){let ae=new Set(c);ae.has(V)?ae.delete(V):(ae.add(V),s||r?.event("favorite",{id:V})),Hc=ae,l(ae);try{localStorage.setItem(Dd,JSON.stringify([...ae]))}catch{v("Favoriler bu oturum i\xE7in sakland\u0131.")}}async function q(V="list",ae={}){let k=++g.current;f(ae.id||V),w("");try{let O=await Cd(V,ae);if(k!==g.current)return;if(o(O),!s&&!O.error&&r){let z=O.entries.find(Q=>Q.mine),j=r.event("gallery",{published:!!z,likes:z?.total||0,awards:O.awards,rankCounts:O.rankCounts});j.length&&v("Yeni dekor \xB7 "+r.name(j[0]))}(V==="publish"||V==="remove")&&(M(""),v(V==="publish"?"Adan ke\u015Ffe a\xE7\u0131ld\u0131.":"Adan yay\u0131ndan kald\u0131r\u0131ld\u0131."))}catch(O){k===g.current&&w(O.message||"Ba\u011Flant\u0131 kurulamad\u0131.")}finally{k===g.current&&f("")}}(0,Mt.useEffect)(()=>{let V=()=>{A(!0),q()},ae=()=>A(!1);return q(),window.addEventListener("online",V),window.addEventListener("offline",ae),()=>{g.current++,window.removeEventListener("online",V),window.removeEventListener("offline",ae)}},[]),(0,Mt.useEffect)(()=>{if(!E||d)return;let V=Date.now(),ae=Qr(V)+ea-3*36e5,k=()=>{!document.hidden&&Date.now()>=ae&&q()},O=setTimeout(k,Math.max(1e3,ae-V+1e3));return document.addEventListener("visibilitychange",k),()=>{clearTimeout(O),document.removeEventListener("visibilitychange",k)}},[E,d,a]),(0,Mt.useEffect)(()=>{a&&ki&&(R.current.scrollTop=ki.y,ki=null)},[a]),(0,Mt.useEffect)(()=>{if(!x)return;let V=setTimeout(()=>v(""),2300);return()=>clearTimeout(V)},[x]);let ce=()=>{M(""),a&&w("")},xe=T||a?.error||!E&&"Oylama ve yay\u0131n i\xE7in internete ba\u011Flan.";return(0,de.jsxs)("main",{className:"explore",ref:R,children:[(0,de.jsxs)("section",{className:"ex-sky",children:[(0,de.jsxs)("header",{className:"ex-head",children:[(0,de.jsx)("button",{className:"ex-icon",onClick:()=>{ki=null,i()},"aria-label":"Benim D\xFCnyam\u2019a d\xF6n",children:(0,de.jsx)(mi,{name:"back"})}),(0,de.jsx)("h1",{children:"Adalar\u0131 Ke\u015Ffet"}),(0,de.jsx)("button",{className:"ex-icon",onClick:()=>oe(2,!0),"aria-label":"Favorilerimi a\xE7",children:(0,de.jsx)(mi,{name:"bookmark",filled:u===2})})]}),a&&(0,de.jsxs)("div",{className:"ex-feature",children:[(0,de.jsxs)("h2",{children:[(0,de.jsx)(Pd,{}),G?"Adac\u0131k \xF6rnekleri":a.prevWeek+(I.length===3?". Haftan\u0131n En \u0130yi \xDC\xE7\xFC":". Haftan\u0131n En \u0130yileri"),(0,de.jsx)(Pd,{})]}),(0,de.jsx)(Ld,{featured:!0,open:X,entries:G?F:I,examples:G})]})]}),!a&&!T?(0,de.jsx)("div",{className:"ex-loading",role:"status",children:"Adalar y\xFCkleniyor\u2026"}):(0,de.jsxs)("section",{className:"ex-sheet",ref:y,children:[(0,de.jsxs)("header",{className:"ex-controls",children:[(0,de.jsx)("h2",{children:a?a.week+". Hafta Oylamas\u0131":"Adalar"}),(0,de.jsx)("button",{className:"ex-icon","aria-label":"\u015E\xF6hretler Salonu",onClick:()=>M("archive"),children:(0,de.jsx)(mi,{name:"trophy"})}),a&&(0,de.jsxs)("button",{className:"ex-share",onClick:()=>M("publish"),children:[(0,de.jsx)(mi,{name:D?"edit":"share"}),D?"Yay\u0131n\u0131m":"Yay\u0131mla"]})]}),(0,de.jsx)("nav",{className:"ex-tabs","aria-label":"Adalar\u0131 s\u0131rala",children:Kx.map((V,ae)=>(0,de.jsx)("button",{"aria-pressed":ae===u,onClick:()=>oe(ae),children:V},ae))}),xe&&(0,de.jsxs)("div",{className:"ex-error",role:"status",children:[xe,(0,de.jsx)("button",{disabled:!!d,onClick:()=>q(),children:"Yenile"})]}),a&&(0,de.jsx)("div",{className:"ex-cards",children:ne.slice(0,p).map(V=>{let ae=c.has(V.id),k=V.likes||0,O=V.id==="papatya"?"sunset":V.id==="ayaz"?"night":V.world?.time;return(0,de.jsxs)("article",{className:"ex-card",children:[(0,de.jsxs)("button",{className:"ex-open","aria-label":V.name+" adas\u0131n\u0131 ziyaret et",onClick:()=>X(V),children:[(0,de.jsxs)("span",{className:"ex-view","data-sky":O,children:[(0,de.jsx)(Nd,{entry:V}),(V.example||V.mine)&&(0,de.jsx)("small",{children:V.mine?"Benim":"\xD6rnek"})]}),(0,de.jsx)("span",{className:"ex-truncate",children:V.name})]}),(0,de.jsx)("button",{className:"ex-icon ex-bookmark","aria-label":V.name+(ae?" favorilerden \xE7\u0131kar":" favorilere ekle"),"aria-pressed":ae,onClick:()=>ye(V.id),children:(0,de.jsx)(mi,{name:"bookmark",filled:ae})}),(0,de.jsx)("button",{className:"ex-vote","aria-label":V.name+(V.mine?" benim adam":V.liked?" be\u011Feniyi geri al":" be\u011Fen")+" \xB7 "+k,title:"T\xFCm zamanlarda "+(V.total||0)+" be\u011Feni","aria-pressed":!!V.liked,disabled:!!d||B||!!V.mine,onClick:()=>q("vote",{id:V.id,value:!V.liked}),children:(0,de.jsxs)("span",{children:[(0,de.jsx)(mi,{name:"heart",filled:!!V.liked}),d===V.id?"\u2026":k.toLocaleString("tr-TR")]})})]},V.id)})}),!ne.length&&a&&(0,de.jsx)("p",{className:"ex-empty",children:u===2?"Adalar\u0131n sa\u011F \xFCst\xFCndeki yer imiyle favorilerini buraya ekleyebilirsin.":"Bu hafta hen\xFCz payla\u015F\u0131lan ada yok."}),ne.length>p&&(0,de.jsx)("button",{className:"ex-show",onClick:()=>m(V=>V+12),children:"Daha fazla g\xF6ster"}),(0,de.jsx)("p",{className:"ex-foot",children:"Yeni oylama her pazartesi ba\u015Flar. \xD6rnek adalar s\u0131ralamaya girmez."}),(0,de.jsxs)("button",{className:"ex-show",onClick:()=>M("archive"),children:[(0,de.jsx)(mi,{name:"trophy"})," \u015E\xF6hretler Salonu"]})]}),x&&(0,de.jsx)("aside",{className:"ex-message",role:"status",children:x}),_==="publish"&&(0,de.jsx)(Vc,{title:D?"Yay\u0131n\u0131m":"Adan\u0131 yay\u0131mla",close:ce,children:s?(0,de.jsx)("p",{children:"Deneme adalar\u0131 yay\u0131mlanamaz. Kendi adan\u0131 oyundaki Benim D\xFCnyam ekran\u0131ndan payla\u015Fabilirsin."}):n.unlocked?(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)("p",{children:[(0,de.jsx)("strong",{children:t.name})," ad\u0131n\u0131 ve yerle\u015Ftirdi\u011Fin dekorlar\u0131 herkes g\xF6rebilir. Ada ad\u0131nda ki\u015Fisel bilgi kullanma. Taray\u0131c\u0131 verilerini silersen yay\u0131n\u0131 y\xF6netme eri\u015Fimini kaybedersin."]}),(0,de.jsx)("p",{children:"Yeni oylama her pazartesi ba\u015Flar. D\xFCzenlemelerini g\xF6stermek i\xE7in adan\u0131 tekrar yay\u0131mla."}),xe&&(0,de.jsx)("p",{role:"alert",children:xe}),(0,de.jsxs)("button",{className:"ex-action",disabled:!!d||B,onClick:()=>q("publish",{world:t}),children:[(0,de.jsx)(mi,{name:"share"}),d==="publish"?"Yay\u0131mlan\u0131yor\u2026":D?"Yay\u0131n\u0131 g\xFCncelle":"Herkese a\xE7\u0131k yay\u0131mla"]}),D&&(0,de.jsx)("button",{disabled:!!d||B,className:"ex-delete",onClick:()=>M("remove"),children:"Yay\u0131ndan kald\u0131r"})]}):(0,de.jsx)("p",{children:"Adan\u0131 yay\u0131mlamak i\xE7in ilk 10 b\xF6l\xFCm\xFC tamamla."})}),_==="remove"&&(0,de.jsxs)(Vc,{title:"Yay\u0131ndan kald\u0131r",close:ce,children:[(0,de.jsx)("p",{children:"Adan ke\u015Fiften kalkacak. Cihaz\u0131ndaki d\xFCzenin korunacak."}),xe&&(0,de.jsx)("p",{role:"alert",children:xe}),(0,de.jsx)("button",{className:"ex-action ex-remove",disabled:!!d||B,onClick:()=>q("remove"),children:"Yay\u0131ndan kald\u0131r"}),(0,de.jsx)("button",{className:"ex-delete",onClick:ce,children:"Vazge\xE7"})]}),_==="archive"&&(0,de.jsxs)(Vc,{title:"\u015E\xF6hretler Salonu",close:ce,children:[(0,de.jsx)("p",{children:"Her hafta en \xE7ok be\u011Fenilen \xFC\xE7 oyuncu adas\u0131 burada yer al\u0131r."}),!a?.archive?.length&&(0,de.jsx)("p",{className:"ex-empty",children:"\u0130lk sonu\xE7lar hen\xFCz a\xE7\u0131klanmad\u0131."}),a?.archive?.map(V=>(0,de.jsxs)("section",{className:"ex-history",children:[(0,de.jsxs)("h3",{children:[V.year," \xB7 ",V.week,". Hafta"]}),(0,de.jsx)(Ld,{open:X,entries:V.winners})]},V.year+"-"+V.week))]})]})}var ie=Ln(gi(),1),e1=Object.fromEntries([["day0",6,3],["day1",2,1],["week0",26,2]].map(([i,e,t])=>[i,{kind:i,count:t,active:!0,permanent:!1,remaining:e*864e5}])),Xc={"9:16":[900,1600],"1:1":[1200,1200],"16:9":[1600,900]};function t1(i){let[e,t]=(0,qe.useState)(null),[n,s]=(0,qe.useState)(null);return n?(0,ie.jsx)(Ud,{...i,visitor:n,exit:()=>s(null)},"visit"):e?(0,ie.jsx)(Wc,{exit:()=>t(null),visit:s,owned:e.world,rights:e.rights,trial:!!i.trial,hub:i.trial||i.example?void 0:i.hub}):(0,ie.jsx)(Ud,{...i,discover:(r,a)=>t({world:r,rights:a})})}var al=i=>i?"Ada "+i:"Ana ada";function Ud({visitor:i,hub:e,onTunes:t,onTheme:n,discover:s,trial:r,save:a,feedback:o,exit:c,play:l,example:u,loading:h,notice:p}){let m=r||u||i?void 0:e,[_,M]=(0,qe.useState)(0),d=(0,qe.useMemo)(()=>r||u?ps():Qc(a,zc(),e),[r,u,a,e,_]),f=(0,qe.useMemo)(()=>r?e1:m?.tasks.rewards()||{},[m,_,r]),T=(0,qe.useMemo)(()=>(m?.unseen()||[]).filter(S=>d.available.has(S)),[m,d]),[w,x]=(0,qe.useState)("half"),[v,E]=(0,qe.useState)(""),A=r&&sl.find(S=>S.id===r),[R,y]=(0,qe.useState)(!1),g=r?or+"-try-"+r:u?or+"-preview-"+Number(R):or,[b,I]=(0,qe.useState)(()=>i?.world||ul(g,d,A?()=>A.world:void 0)),[D,F]=(0,qe.useState)("watch"),[B,G]=(0,qe.useState)(""),[ne,X]=(0,qe.useState)("Do\u011Fa"),[oe,ye]=(0,qe.useState)(null),[q,ce]=(0,qe.useState)(null),[xe,V]=(0,qe.useState)(""),[ae,k]=(0,qe.useState)(!1),[O,z]=(0,qe.useState)(!1),[j,Q]=(0,qe.useState)(!0),[le,Ue]=(0,qe.useState)(!1),[L,Xe]=(0,qe.useState)(!1),[Fe,Re]=(0,qe.useState)(0),[Te,Qe]=(0,qe.useState)("9:16"),[be,He]=(0,qe.useState)(null),[ot,et]=(0,qe.useState)(!1),[P,C]=(0,qe.useState)(null),[J,re]=(0,qe.useState)(new Date().getHours()),ue=(0,qe.useRef)(),ee=(0,qe.useRef)(),Le=(0,qe.useRef)(),me=(0,qe.useRef)(),Ie=(0,qe.useRef)(),Oe=(0,qe.useRef)(),ve=(0,qe.useRef)(0),Ee=(0,qe.useRef)([]),ke=D==="photo",Ae=D==="edit",Se=d.unlocked&&!i,te=Math.max(0,b.focus),U=b.sizes[te],pe=b.themes[te];(0,qe.useEffect)(()=>{n?.(pe)},[n,pe]);let Me=ne==="Adalar",De=na(P||b.time,J),fe=De==="night",Z=b.items.find(S=>S.id===oe);function Ce(S,N){let Y=m?.event(S,N);if(Y?.length){let $=Y.length>1?" +"+(Y.length-1):"";V("Yeni dekor \xB7 "+ft[Y[0]].name+$)}}(0,qe.useEffect)(()=>{if(!m)return;let S=()=>M($=>$+1),N=m.subscribe(S),Y=()=>{document.hidden||S()};return document.addEventListener("visibilitychange",Y),()=>{N(),document.removeEventListener("visibilitychange",Y)}},[m]),(0,qe.useEffect)(()=>{if(!m||!Se)return;let S=Object.values(f).filter(N=>N.active&&!N.permanent);if(S.length){let N=Math.min(...S.map($=>$.expires))-Date.now(),Y=setTimeout(()=>M($=>$+1),Math.max(1e3,Math.min(N+25,6e4)));return()=>clearTimeout(Y)}},[m,f,Se]),(0,qe.useEffect)(()=>{if(!m||!Se)return;let S=m.manageTimed(b);S.items.length!==b.items.length&&(Ee.current=[],_e(),se(S),V("S\xFCresi dolan dekorlar\u0131n yerleri sakland\u0131.")),q&&!d.available.has(q.kind)&&ce(null)},[m,d]);function K(S){let N=m.restorePositions(b,S,d),Y=N.items.length-b.items.length;Y>0&&se(N,!0),V(Y>0?Y+" dekor eski yerine d\xF6nd\xFC.":"Eski yerler dolu. \xD6nce yer a\xE7.")}function se(S,N=!1){N&&(Ee.current=[...Ee.current.slice(-19),{sides:b.sides,items:b.items,next:b.next,focus:b.focus,sizes:b.sizes,themes:b.themes,theme:b.theme,view:b.view}]),(Se||!i&&S.name!==b.name)&&k(!ih(g,S,!Se)),I(S)}function he(S){Q(!1),se({...b,view:S})}function _e(){ye(null),ce(null),V("")}function ze(S="watch"){_e(),S==="edit"&&(x("half"),E(""),X(ft[T[0]]?.category||(Object.keys(f).length?"\xD6d\xFCller":"Do\u011Fa"))),G(""),F(S),z(!1),Q(!1),C(null)}function nt(){be?He(null):B?G(""):O?z(!1):q||Z?_e():Ae&&w==="full"?x("half"):ke||Ae?ze():b.focus>=0?Ze(-1):c()}function Ze(S){_e(),Q(!1),se({...b,focus:S,view:ms})}function At(S,N){if(ke||Ae&&!Me)return!1;let Y=Ie.current;if(b.focus<0&&b.sides>0){let $=Y.siteAt(S,N);if($>=0)return Ze($),!0}if(i){let $=Y.hitInfo(S,N),W=ft[$];if(W)return V(W.name+" \xB7 "+(d.available.has($)?"Envanterinde":lr(W,d))),!0}return!1}function ut(){let S=$c(b,te,d);S&&(_e(),se({...S,focus:te,view:ms},!0),o.touch(),o.preview())}function _t(){let S=Kc(b,d);S&&(_e(),se({...S,focus:-1,view:ms},!0),V(al(S.sides)+" k\xF6pr\xFCyle ba\u011Fland\u0131."),Ce("site",{sides:S.sides,themes:S.themes}),o.touch(),o.preview())}function Gt(){let S=!R,N=or+"-preview-"+Number(S),Y=ul(N,d,S?()=>u(d):void 0);ze(),y(S),k(!1),Ee.current=[],I(Y)}function hn(S){let N=sa(b,S,d);if(!N){V("Buraya s\u0131\u011Fm\u0131yor. \xC7imenlerde bo\u015F bir yer se\xE7.");return}se(N,!0),_e(),ye(S.id||b.next),S.id||(x("compact"),wd(g,S.kind),Ce("place",{kind:S.kind,category:ft[S.kind].category,night:fe,theme:b.themes[S.site]??pe})),Ie.current.pop(S.id||b.next),o.touch(),o.preview()}function gt(S){x("compact"),ce(S),ye(null),Q(!1),V("")}function zt(){let S=Ee.current.pop();if(!S)return;_e();let N={...b,...S};se(m?m.manageTimed(N):N)}function un({action:S}){S==="move"&&gt(Z),S==="copy"&&gt({...Z,id:0}),S==="reset"&&hn({...Z,turn:(Z.turn+1)%8}),S==="trash"&&(se({...b,items:b.items.filter(N=>N.id!==Z.id)},!0),_e())}Oe.current={state:b,editing:Ae&&!Me,tap:At,blocked:!!B||!!be||ot||L,inspect:Se&&!ke&&!Ae,similar(S){!Se||ke||(ze("edit"),X(ft[S].category),E(S),o.touch())},tool:q,rights:d,suppress:ve,drop:hn,select:ye,hidden:O,show:()=>z(!1),camera:he,reset:()=>he(ms),back:nt},(0,qe.useLayoutEffect)(()=>{if(L)return;let S;try{if(!le&&!Le.current.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"})){Ue(!0);return}let N=Ie.current=le?fh(Le.current,ee.current,me.current):nl(Le.current,ee.current,me.current,()=>Ue(!0));S=xd(ue.current,N,Oe)}catch(N){le?(console.error(N),Xe(!0)):Ue(!0)}return()=>{S?.(),Ie.current?.dispose(),Ie.current=null}},[Fe,L,le]),(0,qe.useLayoutEffect)(()=>{if(Ie.current)try{Ie.current.update(b,De,D,oe)}catch(S){le?(console.error(S),Xe(!0)):Ue(!0)}},[b,De,D,oe,Fe,Te,le]),(0,qe.useLayoutEffect)(()=>{Ae&&Me&&ue.current?.querySelector('.g-locations [aria-pressed="true"]')?.scrollIntoView({block:"nearest",inline:"nearest"})},[Ae,Me,b.focus,b.sides]),(0,qe.useEffect)(()=>{Ie.current?.pause(!!B||!!be||ot||Ae&&w==="full")},[B,be,ot,Fe,le,Ae,w]),(0,qe.useEffect)(()=>{if(!xe)return;let S=setTimeout(()=>V(""),2550);return()=>clearTimeout(S)},[xe]),(0,qe.useEffect)(()=>{let S=$=>{$.key==="Escape"&&Oe.current.back()},N=()=>{document.hidden||re(new Date().getHours())},Y=setInterval(N,6e4);return document.addEventListener("visibilitychange",N),window.addEventListener("keydown",S),()=>{clearInterval(Y),window.removeEventListener("keydown",S),document.removeEventListener("visibilitychange",N)}},[]),(0,qe.useEffect)(()=>()=>{be&&URL.revokeObjectURL(be.href)},[be]),(0,qe.useEffect)(()=>{let S=document.querySelector('meta[name="theme-color"]'),N=S?.content;return S&&(S.content=fe?"#102559":"#9bdafb"),()=>{S&&(S.content=N)}},[fe]);async function Yt(){if(!ot){et(!0);try{let[S,N]=Xc[Te],Y=await Ie.current.capture(S,N),$=new File([Y],"Adacik-"+Te.replace(":","x")+".png",{type:"image/png"}),W=!1;try{W=!!navigator.share&&!!navigator.canShare?.({files:[$]})}catch{}He({href:URL.createObjectURL(Y),file:$,share:W}),Ce("photo",{theme:pe})}catch{V("Foto\u011Fraf haz\u0131rlanamad\u0131. Tekrar dene.")}finally{et(!1)}}}if(L)return(0,ie.jsxs)("main",{className:"garden g-error",children:[(0,ie.jsx)("h1",{children:"Benim D\xFCnyam"}),(0,ie.jsx)("p",{children:"Ada g\xF6r\xFCn\xFCm\xFC y\xFCklenemedi. Tekrar deneyebilirsin."}),(0,ie.jsx)("button",{className:"gp",onClick:()=>{Xe(!1),Ue(!1),Re(S=>S+1)},children:"Tekrar dene"}),(0,ie.jsx)("button",{onClick:c,children:"Geri d\xF6n"})]});let[dn,ei]=Xc[Te],hs=Math.abs(b.view.angle)>.02||Math.abs(b.view.zoom-1)>.01,Oi=fe?"moon":"sun",us=xe||p||(ae?"Cihaz kayd\u0131 kapal\u0131. Bu d\xFCzen oturum boyunca saklan\u0131r.":"");return(0,ie.jsxs)("main",{ref:ue,className:["garden","g-"+D,fe?"g-dark":"",O?"g-hidden":""].join(" "),style:{"--frame":dn/ei},"data-dock":Ae?w:void 0,onContextMenu:S=>{S.target.tagName!=="INPUT"&&S.preventDefault()},children:[(0,ie.jsx)("section",{className:"g-window",children:(0,ie.jsxs)("div",{className:"g-view",children:[(0,ie.jsx)("canvas",{ref:ee,"aria-hidden":"true",className:"g-sky"}),(0,ie.jsx)("canvas",{ref:Le,"data-renderer":le?"2d":"3d","data-orbit":"",className:"g-gl","aria-label":"Adan\u0131 s\xFCr\xFCkleyerek \xE7evir, iki parmakla yak\u0131nla\u015F. \xC7ift dokunarak ba\u015Flang\u0131\xE7 a\xE7\u0131s\u0131na d\xF6n."},Fe+(le?"-2d":"-3d")),(0,ie.jsx)("span",{ref:me,className:"g-mark",hidden:!0}),ke&&(b.stamp||b.brand)&&(0,ie.jsxs)("div",{className:"g-sign",children:[b.stamp&&b.name,b.brand&&(0,ie.jsx)("small",{children:"ADACIK"})]})]})}),!O&&(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsxs)("header",{className:"g-head",children:[(0,ie.jsx)(qn,{icon:ke?"close":u&&!Ae?"island":"back",label:ke?"Foto\u011Fraf modundan \xE7\u0131k":u&&!Ae?"\xD6rnekler":"Geri",click:u&&!ke&&!Ae?()=>G("examples"):nt}),(0,ie.jsx)("h1",{children:ke?"Foto\u011Fraf modu":i?"Ada ziyareti":"Benim D\xFCnyam"}),ke?(0,ie.jsx)(qn,{icon:"eye",label:"Ara\xE7lar\u0131 gizle",click:()=>z(!0)}):(0,ie.jsx)(qn,{icon:"camera",label:"Foto\u011Fraf modu",click:()=>ze("photo")})]}),!ke&&(0,ie.jsxs)("div",{className:"g-namebar",children:[t&&!Ae&&(0,ie.jsx)("button",{className:"gr g-audio","aria-label":"D\xFCnya m\xFCzikleri",onClick:t,children:(0,ie.jsx)(at,{name:"music"})}),(0,ie.jsxs)("div",{className:"g-name-group",children:[(0,ie.jsxs)("button",{className:"g-chip g-name",disabled:!!i,title:i?b.name:"Adan\u0131n ad\u0131n\u0131 de\u011Fi\u015Ftir",onClick:()=>G("name"),children:[(0,ie.jsx)("span",{children:b.name}),!i&&(0,ie.jsx)(at,{name:"edit"})]}),b.focus>=0&&b.sides>0&&(0,ie.jsxs)("button",{className:"g-chip g-all",onClick:()=>Ze(-1),children:[(0,ie.jsx)(at,{name:"island"}),al(te)," \xB7 T\xFCm\xFC"]})]}),hs&&(0,ie.jsx)(qn,{icon:"center",label:"A\xE7\u0131y\u0131 s\u0131f\u0131rla",click:()=>he(ms)})]}),!Ae&&!ke&&(0,ie.jsxs)("footer",{className:"g-main",children:[j&&Se&&!b.sides&&(0,ie.jsx)(vd,{}),i?(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsx)("p",{className:"g-guide",children:b.sides&&b.focus<0?"Yak\u0131ndan g\xF6rmek i\xE7in bir adaya dokun.":"Bir dekora dokun, nas\u0131l kazan\u0131ld\u0131\u011F\u0131n\u0131 g\xF6r."}),i.example&&(0,ie.jsx)("a",{className:"gp",href:"?deneme="+i.id,children:"D\xFCzenlemeyi dene"}),(0,ie.jsxs)("button",{className:"g-discover g-chip",onClick:c,children:[(0,ie.jsx)(at,{name:"compass"})," Ke\u015Ffet\u2019e d\xF6n"]})]}):Se?(0,ie.jsxs)("div",{className:"g-nav",children:[(0,ie.jsx)(qn,{label:"D\xFCnya temas\u0131",icon:"seed",click:()=>G("theme")}),(0,ie.jsxs)("button",{className:"gp",onClick:()=>ze("edit"),children:[(0,ie.jsx)(at,{name:"hammer"})," D\xFCzenle",!!T.length&&(0,ie.jsx)("i",{className:"g-new-dot","aria-hidden":"true"})]}),(0,ie.jsx)(qn,{label:"G\xFCn\xFCn saati",icon:Oi,click:()=>G("time")})]}):(0,ie.jsxs)("div",{className:"g-gate",children:[(0,ie.jsxs)("p",{children:[(0,ie.jsx)(at,{name:"lock"})," \u0130lk 10 b\xF6l\xFCm\xFC bitir, adan\u0131 d\xFCzenle."]}),(0,ie.jsxs)("button",{className:"gp",disabled:h,onClick:l,children:[h?"A\xE7\u0131l\u0131yor\u2026":"Oyna \xB7 "+d.done+" / 10"," ",(0,ie.jsx)(at,{name:"next"})]})]}),!u&&!i&&(0,ie.jsxs)("button",{className:"g-discover g-chip",onClick:()=>s(b,d),children:[(0,ie.jsx)(at,{name:"compass"})," Ke\u015Ffet"]}),r&&!i&&(0,ie.jsxs)("button",{className:"g-trial",onClick:()=>G("trial"),children:["Deneme alan\u0131 \xB7 \xD6rnekleri de\u011Fi\u015Ftir ",(0,ie.jsx)(at,{name:"next"})]}),u&&(0,ie.jsxs)("button",{className:"g-switch",onClick:Gt,children:[R?"Ba\u015Flang\u0131\xE7 adas\u0131na d\xF6n":"\xD6rnek k\xF6y\xFC a\xE7",(0,ie.jsx)(at,{name:"next"})]})]}),Ae&&(0,ie.jsx)(Oc,{storage:g,demo:!!r,hub:m,rewards:f,pending:T,recover:K,rights:d,category:ne,tab:X,dock:w,resize:x,similar:v,suggest:E,busy:!!B,previous:zt,canUndo:!!Ee.current.length,done:()=>ze(),suppress:ve,tool:q,selected:Z,setTool:gt,clear:_e,tell:V,actions:(Z||q||Me)&&(0,ie.jsx)("div",{className:"g-actions",children:Z?[["move","Ta\u015F\u0131"],["reset","D\xF6nd\xFCr"],["copy","\xC7o\u011Falt"],["trash","Kald\u0131r"]].map(([S,N])=>(0,ie.jsxs)("button",{onClick:()=>un({action:S}),children:[(0,ie.jsx)(at,{name:S}),N]},S)):q?(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsxs)("span",{children:[ft[q.kind].name," i\xE7in bir yer se\xE7"]}),(0,ie.jsx)("button",{onClick:_e,children:"Vazge\xE7"})]}):d.maxSides===0?(0,ie.jsxs)("span",{children:["Yan adalar \xB7 Bahar\u2019da ",d.stars," / 1.000 y\u0131ld\u0131z"]}):b.sides<d.maxSides?(0,ie.jsxs)("button",{className:"g-add",onClick:_t,children:["+ Yan ada ekle \xB7 ",b.sides," / 8"]}):(0,ie.jsx)("span",{children:"8 yan ada ba\u011Fl\u0131 \xB7 D\xFCzenlemek i\xE7in birini se\xE7."})}),children:Me&&(0,ie.jsxs)("div",{className:"g-land",children:[(0,ie.jsxs)("div",{className:"g-locations",children:[b.sides>0&&(0,ie.jsx)("button",{"aria-pressed":b.focus<0,onClick:()=>Ze(-1),children:"T\xFCm\xFC"}),Array.from({length:b.sides+1},(S,N)=>(0,ie.jsxs)("button",{"aria-pressed":b.focus===N||!b.sides,onClick:()=>Ze(N),children:[(0,ie.jsx)("i",{style:{background:xi[b.themes[N]].sky}}),al(N)]},N))]}),(0,ie.jsxs)("div",{className:"g-growth",children:[(0,ie.jsxs)("div",{children:[(0,ie.jsxs)("b",{children:[al(te)," \xB7 ",ta[U].toLocaleString("tr-TR"),"\xD7"]}),(0,ie.jsx)("small",{children:U===ta.length-1?"En geni\u015F alan":U<d.maxSize?"Yeni alan \xB7 "+ta[U+1].toLocaleString("tr-TR")+"\xD7":d.total.toLocaleString("tr-TR")+" / "+Jc[U+1].toLocaleString("tr-TR")+" y\u0131ld\u0131z"})]}),(0,ie.jsx)("button",{className:"g-theme-btn",onClick:()=>G("theme"),children:"Tema"}),(0,ie.jsx)("button",{className:"gp",disabled:U>=d.maxSize,onClick:ut,children:"B\xFCy\xFCt"})]})]})}),ke&&(0,ie.jsxs)("footer",{className:"g-camera",children:[(0,ie.jsx)("div",{children:Object.keys(Xc).map(S=>(0,ie.jsx)("button",{"aria-pressed":S===Te,onClick:()=>Qe(S),children:S},S))}),(0,ie.jsxs)("section",{children:[(0,ie.jsx)(qn,{label:"Foto\u011Fraf \u0131\u015F\u0131\u011F\u0131",icon:Oi,click:()=>G("time")}),(0,ie.jsx)("button",{className:"g-shutter",onClick:Yt,"aria-label":"Foto\u011Fraf \xE7ek",disabled:ot}),(0,ie.jsx)(qn,{label:"Foto\u011Fraf imzas\u0131",click:()=>G("sign"),children:"Aa"})]})]})]}),B&&(0,ie.jsx)("div",{className:"g-dim",onClick:S=>{S.target===S.currentTarget&&G("")},children:(0,ie.jsxs)("section",{role:"dialog","aria-modal":"true",className:"g-panel",children:[(0,ie.jsxs)("header",{children:[(0,ie.jsx)("h2",{children:{name:"Adan\u0131n ad\u0131",theme:"D\xFCnya temas\u0131",time:"G\xFCn\xFCn saati",sign:"Foto\u011Fraf imzas\u0131",examples:"\xD6rnek adalar",trial:"Deneme alan\u0131",resetTrial:"\xD6rnek s\u0131f\u0131rlans\u0131n m\u0131?"}[B]}),(0,ie.jsx)(qn,{icon:"close",label:"Kapat",click:()=>G("")})]}),B==="name"&&(0,ie.jsxs)("form",{onSubmit:S=>{S.preventDefault();let N=th(S.currentTarget.elements.namedItem("islandName").value);if(!N){V("Adana bir isim ver.");return}se({...b,name:N}),G("")},children:[(0,ie.jsx)("input",{autoFocus:!0,onFocus:S=>S.target.select(),"aria-label":"Adan\u0131n ad\u0131",name:"islandName",autoComplete:"off",enterKeyHint:"done",autoCapitalize:"words",required:!0,maxLength:22,defaultValue:b.name}),(0,ie.jsx)("button",{className:"gp",children:"Kaydet"})]}),B==="theme"&&(0,ie.jsx)("div",{className:"g-themes",children:xi.map((S,N)=>(0,ie.jsxs)("button",{"aria-pressed":N===b.themes[te],onClick:()=>{if(!d.themes[N]){V(xi[N-1].name+" \xB7 500 y\u0131ld\u0131z gerekli.");return}let Y=jc(b,te,N,d);se(Y,Ae),N!==b.themes[te]&&Ce("theme",{theme:N,sides:Y.sides,themes:Y.themes}),G("")},children:[(0,ie.jsx)("i",{style:{background:S.sky}}),S.name,!d.themes[N]&&(0,ie.jsx)(at,{name:"lock"})]},N))}),B==="time"&&Zc.map(([S,N])=>(0,ie.jsxs)("button",{className:"g-option","aria-pressed":(P||b.time)===S,onClick:()=>{ke?C(S):se({...b,time:S}),G("")},children:[N,(P||b.time)===S&&(0,ie.jsx)(at,{name:"check"})]},S)),B==="sign"&&[["stamp","Ada ad\u0131"],["brand","Adac\u0131k logosu"]].map(([S,N])=>(0,ie.jsxs)("button",{className:"g-option","aria-pressed":b[S],onClick:()=>se({...b,[S]:!b[S]}),children:[N,b[S]&&(0,ie.jsx)(at,{name:"check"})]},S)),B==="trial"&&(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsx)("p",{children:"Her \xF6rne\u011Fi ayr\u0131 d\xFCzenleyebilirsin. Bu de\u011Fi\u015Fiklikler kendi adan\u0131 etkilemez."}),[["start","Ba\u015Flang\u0131\xE7 adas\u0131"],["village","\xC7i\xE7ekli \xB7 Geli\u015Fmi\u015F k\xF6y"],["legend","Bulutk\xF6y \xB7 8 yan ada"],["ayaz","Ayaz \xB7 Gece"]].map(([S,N])=>(0,ie.jsxs)("a",{className:"g-option",href:"?deneme="+S,children:[N,(0,ie.jsx)(at,{name:r===S?"check":"next"})]},S)),(0,ie.jsx)("button",{className:"g-option",onClick:()=>G("resetTrial"),children:"Bu \xF6rne\u011Fi s\u0131f\u0131rla"}),(0,ie.jsxs)("a",{className:"g-option",href:"./",children:["Oyuna d\xF6n",(0,ie.jsx)(at,{name:"next"})]})]}),B==="resetTrial"&&(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsx)("p",{children:"Bu \xF6rnekte yapt\u0131\u011F\u0131n de\u011Fi\u015Fiklikler silinecek."}),(0,ie.jsx)("button",{className:"g-option",onClick:()=>{se(A?.world||ia()),Ee.current=[],G("")},children:"S\u0131f\u0131rla"})]}),B==="examples"&&(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsx)("p",{children:"Bu denemede t\xFCm dekorlar a\xE7\u0131k. \u0130ki adadaki de\u011Fi\u015Fiklikler ayr\u0131 saklan\u0131r."}),(0,ie.jsxs)("button",{className:"g-option",onClick:Gt,children:[R?"Ba\u015Flang\u0131\xE7 adas\u0131na d\xF6n":"\xD6rnek k\xF6y\xFC a\xE7",(0,ie.jsx)(at,{name:"next"})]})]})]})}),be&&(0,ie.jsxs)("div",{className:"g-dim g-shot",children:[(0,ie.jsx)("img",{src:be.href,alt:"Adan\u0131n kaydedilecek foto\u011Fraf\u0131"}),(0,ie.jsxs)("div",{children:[(0,ie.jsx)(qn,{icon:"close",label:"Foto\u011Fraf\u0131 kapat",click:()=>He(null)}),(0,ie.jsxs)("a",{href:be.href,className:"gp",download:be.file.name,children:[(0,ie.jsx)(at,{name:"downfile"})," Kaydet"]}),be.share&&(0,ie.jsxs)("button",{className:"gp",onClick:async()=>{try{await navigator.share({files:[be.file]})}catch(S){S.name!=="AbortError"&&V("Payla\u015F\u0131m a\xE7\u0131lamad\u0131. Foto\u011Fraf\u0131 kaydedebilirsin.")}},children:[(0,ie.jsx)(at,{name:"share"})," Payla\u015F"]})]})]}),us&&(0,ie.jsx)("p",{role:"status",className:"g-notice",children:us})]})}export{t1 as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
