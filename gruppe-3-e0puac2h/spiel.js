// ===== Entenland – Spielcode =====
// C = Zeichenfläche, T = Größe eines Bodenstücks, G = Höhe des Bodens
const C=document.getElementById('c'),X=C.getContext('2d'),T=40,G=360,$=id=>document.getElementById(id);
// Ältere iPads kennen roundRect noch nicht: dann einfach ein normales Rechteck
if(!X.roundRect)X.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};

// ----- Figuren: Farbe, Tempo (sp), Sprungkraft (j), OP-Figuren kosten Münzen -----
const CH=[{n:'Pip',c:'#e63946',a:'#ffd23f',sp:3.2,j:10.8,d:'Ausgewogen'},{n:'Zuri',c:'#2a9d8f',a:'#264653',sp:4.2,j:10,d:'Schnell'},{n:'Bruno',c:'#7b4fd1',a:'#3c096c',sp:2.8,j:12.6,d:'Springt hoch'},{n:'Luna',c:'#4895ef',a:'#fff',sp:3.6,j:11.2,d:'Leichtfüßig'},{n:'Max',c:'#f77f00',a:'#333',sp:3.4,j:10.4,d:'Starker Kerl'},{n:'Rosi',c:'#ff5d8f',a:'#7b2cbf',sp:3.0,j:12,d:'Hüpferin'},{n:'Finn',c:'#2d6a4f',a:'#95d5b2',sp:4.0,j:10.6,d:'Sprinter'},{n:'Nova',c:'#9d4edd',a:'#ffd23f',sp:3.8,j:11.6,d:'Allrounder'},{n:'Tilo',c:'#6c757d',a:'#e63946',sp:2.6,j:13.2,d:'Riesensprung'},{n:'Kiki',c:'#ffb703',a:'#e63946',sp:4.4,j:9.8,d:'Blitzschnell'},{n:'Mia',c:'#e76f51',a:'#2a9d8f',sp:3.7,j:11.4,d:'Mutig'},{n:'Otto',c:'#264653',a:'#e9c46a',sp:3.1,j:11.8,d:'Zuverlässig'},{n:'Zack',c:'#06d6a0',a:'#073b4c',sp:3.5,j:12.2,d:'Springer'},{n:'Lilo',c:'#c77dff',a:'#fff',sp:3.3,j:11,d:'Fröhlich'},{n:'Titan',c:'#d00000',a:'#ffd60a',sp:4.6,j:13,hp:2,op:1,cost:100,d:'OP'},{n:'Goldi',c:'#ffd60a',a:'#d00000',sp:5.4,j:14.5,hp:4,op:1,cost:200,d:'MEGA OP'}];
// ----- Looks (Farbwelten) -----
const TH=[{n:'Wiese',h:200,d:'#8a5a2b',e:'#b97a3a',g:'#4caf50'},{n:'Wüste',h:40,d:'#c98a3c',e:'#d9a05b',g:'#e9c46a',cost:40},{n:'Schnee',h:195,d:'#8aa4b8',e:'#a9c0d0',g:'#fff',cost:60},{n:'Vulkan',h:5,d:'#6b2a1a',e:'#8a3a22',g:'#444',cost:80},{n:'Nacht',h:250,d:'#293241',e:'#3d5a80',g:'#98c1d9',cost:100},{n:'Zuckerland',h:320,d:'#b5838d',e:'#d4a5a5',g:'#ff8fab',cost:120}];
// ----- Upgrades: [Kürzel, Name, Grundpreis, Aufpreis pro Stufe, höchste Stufe] -----
const UP=[['j','⬆️ Sprung',15,10,5],['s','💨 Tempo',15,10,5],['h','❤️ Extra-Herz',25,15,5]];
let S={ch:0,w:0,coins:0,up:{j:0,s:0,h:0},mode:'menu',th:0,own:[0],kills:0},L,P,cam=0,cs=0,keys={},fr=0;
// Zufallszahlen mit "Samen": jede Welt sieht jedes Mal gleich aus
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;

// ----- Welt bauen: Boden, Lücken, Münzen, Gegner, Stacheln, Enten, Kisten -----
function gen(w){
 const r=rng(w*977+13),n=70+w*14,d=Math.min(w,9)/9,o={sol:[],coin:[],en:[],sp:[],duck:[],box:[]};
 let x=0,nd=20;
 const gr=k=>o.sol.push({x:x*T,y:G,w:k*T,h:90});
 gr(8);x=8;
 while(x<n){
  const run=Math.max(3,4+Math.floor(r()*5*(1-d*.5))),a=x*T;
  gr(run);
  if(x>=nd){o.duck.push({x:a+T,y:G-34,w:34,h:34,got:0});nd+=22}
  else if(run>=4&&r()<.4+d*.5){const v=1+d*.9;o.en.push({x:a+T*1.5,y:G-26,w:30,h:26,d:1,v,min:a+T*.5,max:a+run*T-40})}
  else if(w>=3&&run>=5&&r()<.3+d*.3)o.sp.push({x:a+T*(run>>1),y:G-22,w:36,h:22});
  // Schwebende Plattform nur, wenn danach noch Boden frei ist (sonst stößt man sich vor der Lücke den Kopf)
  if(r()<.4&&run>=5){const py=G-(r()<.5?110:150);o.sol.push({x:a+T,y:py,w:T*3,h:16});for(let i=0;i<3;i++)o.coin.push({x:a+T*1.5+i*T,y:py-24})}
  else if(r()<.6)for(let i=0;i<3;i++)o.coin.push({x:a+T*(1+i),y:G-60});
  if(r()<.22)o.box.push({x:a+T*2,y:G-130-r()*30,w:28,h:28,t:Math.floor(r()*3)});x+=run;
  const gw=1+(r()<.3+d*.6?1:0);
  for(let i=0;i<3;i++)o.coin.push({x:x*T+(gw*T)*(i+.5)/3,y:G-90-(i==1?30:0)});
  x+=gw;
 }
 gr(12);o.duck.push({x:(x+7)*T,y:G-60,w:60,h:60,got:0,fin:1,slime:w==10});o.len=(x+12)*T;
 return o;
}
// Spielfigur erzeugen (cx/cy = Rücksetzpunkt nach einem Sturz)
function mk(cx=60,cy=G-60){return{x:cx,y:cy,w:36,h:52,vx:0,vy:0,on:0,face:1,hp:3+S.up.h+(CH[S.ch].hp||0),inv:0,cx,cy}}

// ----- Bildschirme (Intro, Menü, Shop, Verloren) -----
const $o=$('ov');
function show(h){$o.style.background='';$o.innerHTML=h;$o.style.display='flex'}
function intro(){S.mode='intro';S.it=0;show('<button class=b style="position:absolute;right:8px;bottom:8px;margin:0" onclick="menu()">Überspringen ▶</button>');$o.style.background='transparent'}
function start(w){S.w=w;L=gen(w);cs=S.coins;P=mk();S.mode='play';$o.style.display='none'}
function cost(u){return u[2]+u[3]*S.up[u[0]]}
function shop(){S.mode='shop';
 if(S.w==10){show(`<h1>🏆 Du hast das Schloss erobert und den Schleim gerettet!</h1><p>🪙 ${S.coins} Münzen</p><button class="b go" onclick="S.w=0;menu()">Nochmal spielen</button>`);return}
 show(`<h2>🚩 Welt ${S.w+1} geschafft!</h2><p>Upgrade-Shop · 🪙 ${S.coins}</p>${UP.map((u,i)=>{const l=S.up[u[0]],off=l>=u[4]||S.coins<cost(u);return`<button class=b ${off?'disabled':''} onclick="buy(${i})">${u[1]} · Stufe ${l}/${u[4]} · ${l>=u[4]?'MAX':cost(u)+' 🪙'}</button>`}).join('')}<button class=b onclick="S.w++;menu()">🎨 Figuren & Looks</button><button class="b go" onclick="start(${S.w+1})">${S.w==9?'Weiter zum Schloss 🏰':'Weiter zu Welt '+(S.w+2)} →</button>`)}
function buy(i,m){const u=UP[i];if(S.up[u[0]]<u[4]&&S.coins>=cost(u)){S.coins-=cost(u);S.up[u[0]]++}m?menu():shop()}
function over(){S.mode='over';show(`<h2>Aua! 💥</h2><p>Welt ${S.w+1}</p><button class="b go" onclick="S.coins=cs;start(S.w)">Nochmal versuchen</button><button class=b onclick="S.coins=cs;menu()">Figur wechseln</button>`)}
// Berühren sich zwei Rechtecke?
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function hurt(){if(P.inv||(P.bt>0&&P.bk==2))return;P.hp--;P.inv=90;P.vy=-8;if(P.hp<=0)over()}

// ----- Ein Spielschritt (60 Mal pro Sekunde): laufen, springen, treffen -----
function upd(){
 if(S.mode!='play')return;fr++;
 const c=CH[S.ch],sp=(c.sp+S.up.s*.35)*(P.bt>0&&P.bk==0?1.5:1),jp=(c.j+S.up.j*.6)*(P.bt>0&&P.bk==1?1.25:1),dir=(keys.r?1:0)-(keys.l?1:0);
 P.vx=dir*sp;if(dir)P.face=dir;
 // Kurz nach der Kante darf man noch springen (coy), und ein zu früh gedrückter Sprung zählt noch (jb)
 if(P.on)P.coy=7;else if(P.coy>0)P.coy--;if(keys.j&&!P.jh)P.jb=7;P.jh=keys.j;if(P.jb>0)P.jb--;if(P.jb>0&&P.coy>0){P.vy=-jp;P.on=0;P.coy=0;P.jb=0}
 P.vy+=.55;if(!keys.j&&P.vy<-3)P.vy+=.6;if(P.vy>14)P.vy=14;
 P.x+=P.vx;
 for(const s of L.sol)if(hit(P,s)){if(P.vx>0)P.x=s.x-P.w;else if(P.vx<0)P.x=s.x+s.w}
 if(P.x<0)P.x=0;if(L.def&&P.x<L.len-480)P.x=L.len-480;if(P.x>L.len-P.w)P.x=L.len-P.w;
 P.y+=P.vy;P.on=0;
 for(const s of L.sol)if(hit(P,s)){if(P.vy>0){P.y=s.y-P.h;P.on=1}else P.y=s.y+s.h;P.vy=0}
 if(P.inv)P.inv--;if(P.bt>0)P.bt--;if(P.atk>0)P.atk--;
 L.coin=L.coin.filter(k=>{if(hit(P,{x:k.x-10,y:k.y-10,w:20,h:20})){S.coins++;return 0}return 1});
 for(const e of L.en){if(e.dead)continue;e.x+=e.d*e.v;if(e.x<e.min||e.x>e.max)e.d*=-1;
  if(hit(P,e)){if(P.vy>0&&P.y+P.h-P.vy<=e.y+10){e.dead=1;P.vy=-8;S.coins+=2}else hurt()}}
 for(const s of L.sp)if(hit(P,{x:s.x+6,y:s.y+6,w:s.w-12,h:s.h-6}))hurt();
 // Enten mit Flagge: Frage beantworten = Rücksetzpunkt. Letzte Ente = Statue beschützen
 for(const d of L.duck){if(d.cool>0)d.cool--;if(S.mode=='play'&&!d.got&&!d.cool&&hit(P,d)){if(d.slime){if(L.en.every(e=>e.dead)){d.got=1;S.mode='win';setTimeout(shop,700)}else{L.msg=120;d.cool=90}}else{Q={d};quiz()}}}
 if(P.y>520&&S.mode=='play'){P.hp--;if(P.hp<=0)over();else{P.x=P.cx;P.y=P.cy;P.vy=0;P.inv=60}}
 xtra();cam=L.def?L.len-800:Math.max(0,Math.min(L.len-800,P.x-300));
}

// ----- Alles zeichnen -----
function draw(){$('pad').style.visibility=S.mode=='play'?'visible':'hidden';if(S.mode!='play')keys={};if(S.mode=='intro'){S.it++;drawIntro();if(S.it>500)menu();return}
 const w=S.w,TC=w==10?{h:270,d:'#4a4e69',e:'#5c617d',g:'#9a8c98'}:TH[S.th],h=TC.h-(S.th||w==10?0:w*22);
 X.fillStyle=`hsl(${h} 65% ${72-w*4}%)`;X.fillRect(0,0,800,450);
 X.fillStyle=`hsl(${h+20} 40% ${60-w*3}%)`;
 for(let i=0;i<8;i++){const x=((i*260-cam*.3)%2080+2080)%2080-250;X.beginPath();X.arc(x,420,130,0,7);X.fill()}
 if(w==10){X.fillStyle='rgba(20,15,40,.55)';for(let i=0;i<6;i++){const x=((i*230-cam*.4)%1380+1380)%1380-150;X.fillRect(x,200,70,250);for(let k=0;k<3;k++)X.fillRect(x+k*26,185,18,16)}}
 if(!L)return;
 X.save();X.translate(-cam,0);
 for(const s of L.sol){if(s.x+s.w<cam||s.x>cam+800)continue;X.fillStyle=s.h>50?TC.d:TC.e;X.fillRect(s.x,s.y,s.w,s.h);X.fillStyle=TC.g;X.fillRect(s.x,s.y,s.w,10)}
 for(const k of L.coin){X.fillStyle='#ffd23f';X.beginPath();X.ellipse(k.x,k.y+Math.sin(fr/8+k.x)*3,Math.abs(Math.cos(fr/15+k.x))*7+3,9,0,0,7);X.fill()}
 for(const s of L.sp){X.fillStyle='#ccc';for(let i=0;i<3;i++){X.beginPath();X.moveTo(s.x+i*12,s.y+s.h);X.lineTo(s.x+i*12+6,s.y);X.lineTo(s.x+i*12+12,s.y+s.h);X.fill()}}
 for(const e of L.en){if(e.dead)continue;X.fillStyle='#7a2e8e';X.beginPath();X.ellipse(e.x+15,e.y+17,16,11,0,0,7);X.fill();X.fillStyle='#fff';X.fillRect(e.x+8,e.y+8,5,6);X.fillRect(e.x+18,e.y+8,5,6)}
 for(const d of L.duck){if(d.slime){drawSlime(d);continue}const b=d.fin?1.6:1,cx=d.x+d.w/2,cy=d.y+d.h/2;
  X.fillStyle='#fff';X.fillRect(cx+14*b,cy-48*b,3,48*b);
  X.fillStyle=d.got?'#e63946':'#aaa';X.beginPath();X.moveTo(cx+17*b,cy-48*b);X.lineTo(cx+37*b,cy-40*b);X.lineTo(cx+17*b,cy-32*b);X.fill();
  X.fillStyle='#ffd23f';X.beginPath();X.ellipse(cx,cy+6*b,17*b,13*b,0,0,7);X.fill();X.beginPath();X.arc(cx-6*b,cy-9*b,10*b,0,7);X.fill();
  X.fillStyle='#ff8a1f';X.fillRect(cx-22*b,cy-8*b,10*b,5*b);X.fillStyle='#000';X.fillRect(cx-8*b,cy-12*b,3*b,3*b)}
 for(const b of L.box){const yy=b.y+Math.sin(fr/15+b.x)*4;X.fillStyle=['#ff8a1f','#4cc9f0','#80ed99'][b.t];X.fillRect(b.x,yy,28,28);X.fillStyle='#fff';X.font='18px system-ui';X.fillText(['⚡','🦘','🛡️'][b.t],b.x+3,yy+21)}
 if(L.def)drawDef();if(!(P.inv&&fr%6<3))drawP();
 X.restore();
 X.fillStyle='#fff';X.font='bold 18px system-ui';X.shadowColor='#000';X.shadowBlur=4;
 X.fillText(`${w==10?'Schloss 🏰':'Welt '+(w+1)+'/10'}   🪙 ${S.coins}   ${'❤️'.repeat(Math.max(0,P.hp))}  ${['👊','🗡️','🔱'][S.kills>=25?2:S.kills>=8?1:0]}${P.bt>0?['⚡','🦘','🛡️'][P.bk]:''}`,14,28);hudDef();
 X.fillStyle='rgba(0,0,0,.4)';X.fillRect(14,38,200,8);X.fillStyle='#ffd23f';X.fillRect(14,38,200*Math.min(1,P.x/L.len),8);X.shadowBlur=0;
}
function thm(i){if(S.own.includes(i))S.th=i;else if(S.coins>=TH[i].cost){S.coins-=TH[i].cost;S.own.push(i);S.th=i}menu()}
function drawP(){const c=CH[S.ch],x=P.x,y=P.y,f=P.face,w=P.w,cx=x+w/2,mv=Math.abs(P.vx)>.1&&P.on,ph=mv?Math.sin(fr*.5):0,air=!P.on;
 if(P.bt>0&&P.bk==2){X.strokeStyle='#80ed99';X.lineWidth=3;X.beginPath();X.arc(cx,y+P.h/2,P.h*.7,0,7);X.stroke()}
 X.fillStyle='#222';X.fillRect(cx-11+(air?7:ph*10),y+P.h-16,10,16);X.fillRect(cx+1+(air?-7:-ph*10),y+P.h-16,10,16);
 X.fillStyle=c.c;X.beginPath();X.roundRect(x,y+22,w,P.h-36,9);X.fill();X.fillRect(cx-4+(air?f*8:-ph*9),y+28,8,17);
 X.fillStyle='#ffd7b0';X.beginPath();X.arc(cx,y+13,14,0,7);X.fill();
 X.fillStyle=c.a;X.fillRect(cx-15,y-3,30,9);X.fillRect(f>0?cx:cx-20,y+3,20,4);
 X.fillStyle='#000';X.fillRect(cx+f*6-2,y+10,4,5);
 if(P.atk>0){const t=S.kills>=25?2:S.kills>=8?1:0,rg=[55,85,120][t];X.fillStyle='rgba(255,255,255,.5)';X.fillRect(f>0?x+w:x-rg,y+14,rg,10);X.font='22px system-ui';X.fillText(['👊','🗡️','🔱'][t],f>0?x+w+rg-20:x-rg,y+28)}}
function drawDef(){const s=L.def.s;X.fillStyle='#9aa0a6';X.fillRect(s.x,s.y+50,s.w,22);X.fillRect(s.x+8,s.y+14,s.w-16,38);X.beginPath();X.arc(s.x+s.w/2,s.y+10,12,0,7);X.fill();X.fillStyle='#ffd23f';X.fillRect(s.x+s.w/2-3,s.y-8,6,6);
 for(const e of L.def.en){X.fillStyle='#b5179e';X.beginPath();X.ellipse(e.x+15,e.y+18,16,14,0,0,7);X.fill();X.fillStyle='#fff';X.fillRect(e.x+7,e.y+9,6,6);X.fillRect(e.x+18,e.y+9,6,6);X.fillStyle='#000';X.fillRect(e.x+9,e.y+11,3,3);X.fillRect(e.x+20,e.y+11,3,3)}}
function hudDef(){if(L.msg>0){L.msg--;X.font='bold 20px system-ui';X.fillText('Besiege erst alle Wachen!',270,90)}if(S.w==10){X.font='bold 16px system-ui';X.fillText('Wachen: '+L.en.filter(e=>!e.dead).length,14,64)}if(!L.def)return;const D=L.def;X.fillStyle='rgba(0,0,0,.4)';X.fillRect(560,14,220,12);X.fillStyle='#e63946';X.fillRect(560,14,220*Math.max(0,D.s.hp)/10,12);X.fillStyle='#fff';X.font='bold 14px system-ui';X.fillText(`🗿 Beschütze die Statue! ${D.sp-D.en.length}/${D.need}`,560,44)}

// ----- Kisten, Angriff ⚔️ und Statue verteidigen -----
function xtra(){
 for(let i=L.box.length-1;i>=0;i--)if(hit(P,L.box[i])){P.bk=L.box[i].t;P.bt=420;L.box.splice(i,1)}
 const t=S.kills>=25?2:S.kills>=8?1:0,rg=[55,85,120][t],dm=(t?2:1)+(CH[S.ch].op?1:0),D=L.def;
 if(keys.a&&!P.atk){P.atk=18;const ar={x:P.face>0?P.x+P.w:P.x-rg,y:P.y-5,w:rg,h:P.h+10};
  for(const e of L.en.concat(D?D.en:[]))if(!e.dead&&hit(ar,e)){e.hp=(e.hp||2)-dm;if(e.hp<=0){e.dead=1;S.kills++;S.coins++}}}
 if(!D)return;D.t++;
 if(D.sp<D.need&&D.t%100==0){D.en.push({x:D.sp%2?L.len-40:L.len-470,y:G-32,w:30,h:32,hp:2,v:1.1+S.w*.08});D.sp++}
 for(const e of D.en){if(e.dead)continue;e.x+=(D.s.x+20>e.x?1:-1)*e.v;
  if(hit(e,D.s)){if(fr%50==0)D.s.hp--}
  else if(hit(P,e)){if(P.vy>0&&P.y+P.h-P.vy<=e.y+12){e.dead=1;P.vy=-8;S.kills++;S.coins++}else hurt()}}
 D.en=D.en.filter(e=>!e.dead);
 if(S.mode!='play')return;
 if(D.s.hp<=0)over();else if(D.sp>=D.need&&!D.en.length){S.mode='win';setTimeout(shop,600)}}

// ----- Hauptmenü mit Figuren, Looks und Upgrades -----
function menu(){S.mode='menu';S.oc=S.oc||[];S.ups=S.ups||{0:S.up};const t=S.tab|0;let c='';
 if(t==0)c=CH.map((x,i)=>{const u=S.ups[i],lv=u?u.j+u.s+u.h:0;return`<button class="b ch${i==S.ch?' sel':''}" onclick="pick(${i})"><i style="background:${x.c}"></i>${x.n}<small>${!x.cost||S.oc.includes(i)?x.d+(lv?' ★'+lv:''):x.cost+' 🪙'}</small></button>`}).join('');
 else if(t==1)c=TH.map((x,i)=>`<button class="b${i==S.th?' go':''}" onclick="thm(${i})">${x.n}${S.own.includes(i)?'':' '+x.cost+'🪙'}</button>`).join('');
 else c=`<p style="width:100%">Upgrades für <b>${CH[S.ch].n}</b></p>`+UP.map((u,i)=>{const l=S.up[u[0]],off=l>=u[4]||S.coins<cost(u);return`<button class=b ${off?'disabled':''} onclick="buy(${i},1)">${u[1]} ${l}/${u[4]} · ${l>=u[4]?'MAX':cost(u)+' 🪙'}</button>`}).join('');
 show(`<h2>🦆 Entenland · 🪙 ${S.coins}</h2><div class=row>${['🎭 Figuren','🎨 Looks','⬆️ Upgrades'].map((n,i)=>`<button class="b${i==t?' go':''}" onclick="S.tab=${i};menu()">${n}</button>`).join('')}</div><div class=row style="flex:1;min-height:0;overflow:auto;align-content:flex-start;width:100%">${c}</div><button class="b go start" onclick="start(${S.w})">Start ➤</button>`)}
function pick(i){const x=CH[i];S.oc=S.oc||[];S.ups=S.ups||{0:S.up};if(x.cost&&!S.oc.includes(i)){if(S.coins<x.cost)return;S.coins-=x.cost;S.oc.push(i)}S.ch=i;S.ups[i]=S.ups[i]||{j:0,s:0,h:0};S.up=S.ups[i];menu()}
function drawSlime(d){const x=d.x,y=d.y;X.fillStyle='#80ed99';X.beginPath();X.ellipse(x+30,y+44,26,20,0,0,7);X.fill();X.fillStyle='#000';X.fillRect(x+20,y+34,5,6);X.fillRect(x+36,y+34,5,6);X.strokeStyle=L.en.every(e=>e.dead)?'#80ed99':'#999';X.lineWidth=4;for(let i=0;i<5;i++){X.beginPath();X.moveTo(x+i*15,y);X.lineTo(x+i*15,y+60);X.stroke()}X.beginPath();X.moveTo(x,y);X.lineTo(x+60,y);X.stroke()}

// ----- Flaggen-Frage (die Fragen kommen aus fragen.js) -----
let Q;
function quiz(){S.mode='quiz';keys={};const R=Math.random,f=neueFrage(),n=f.loesung;
 // 3 falsche Antworten in 5°-Schritten neben der richtigen
 const o=[n];while(o.length<4){const v=n+(Math.floor(R()*9)-4)*5;if(v>0&&!o.includes(v))o.push(v)}
 o.sort(()=>R()-.5);Q.n=n;Q.e=f.erklaerung;
 show(`<h2>🦆 Flaggen-Frage</h2><p>${f.frage}</p><div class=row>${o.map(v=>`<button class=b onclick="answer(${v})">${v}°</button>`).join('')}</div>`)}
function weiter(){if(S.mode=='quiz'){S.mode='play';$o.style.display='none'}}
function answer(v){const d=Q.d;
 // Rücksetzpunkt genau auf den Boden bei der Ente (nicht im Boden, sonst fällt man immer wieder)
 if(v==Q.n){d.got=1;P.cx=d.x;P.cy=G-P.h-2;if(d.fin)defense();else weiter()}
 // Falsch: Erklärung zeigen, dann kurz warten, bevor die Ente wieder fragt
 else{d.cool=150;show(`<h2>❌ Leider falsch!</h2><p>Richtig ist <b>${Q.n}°</b>.</p><p>${Q.e}</p><button class="b go" onclick="weiter()">OK, weiter</button>`)}}
function defense(){L.def={s:{x:L.len-300,y:G-72,w:44,h:72,hp:10},en:[],t:0,sp:0,need:8+S.w};P.x=L.len-380;P.y=G-60;P.vy=0;P.cx=P.x;P.cy=P.y;
 show('<h2>🗿 Beschütze die Statue!</h2><p>Besiege alle Gegner mit ⚔️ oder hüpf auf sie.</p>');setTimeout(()=>{S.mode='play';$o.style.display='none'},1700)}

// ----- Intro-Film: der Held rettet den Schleim aus der Burg -----
function hero(x,y,c,ph,air){const cx=x+18;X.fillStyle='#222';X.fillRect(cx-11+(air?7:ph*10),y+36,10,16);X.fillRect(cx+1+(air?-7:-ph*10),y+36,10,16);X.fillStyle=c.c;X.beginPath();X.roundRect(x,y+22,36,16,9);X.fill();X.fillRect(cx-4+(air?8:-ph*9),y+28,8,17);X.fillStyle='#ffd7b0';X.beginPath();X.arc(cx,y+13,14,0,7);X.fill();X.fillStyle=c.a;X.fillRect(cx-15,y-3,30,9);X.fillRect(cx,y+3,20,4);X.fillStyle='#000';X.fillRect(cx+4,y+10,4,5)}
function drawIntro(){const t=S.it,c=CH[S.ch],g=X.createLinearGradient(0,0,0,450);g.addColorStop(0,'#2b2d6e');g.addColorStop(1,'#f4a261');X.fillStyle=g;X.fillRect(0,0,800,450);
 X.fillStyle='#fff';for(let i=0;i<30;i++)X.fillRect((i*97)%800,(i*53)%190,2,2);
 X.fillStyle='#3a3558';X.fillRect(0,360,800,90);
 X.fillStyle='#4a4e69';X.fillRect(500,150,260,210);X.fillRect(480,100,60,260);X.fillRect(720,100,60,260);
 for(let k=0;k<6;k++)X.fillRect(500+k*46,130,28,24);for(let k=0;k<3;k++){X.fillRect(480+k*24,82,16,20);X.fillRect(720+k*24,82,16,20)}
 X.fillStyle='#1d1a2f';X.fillRect(600,270,70,90);X.beginPath();X.arc(635,270,35,Math.PI,0);X.fill();
 const hx=Math.min(520,-40+t*3.4),jt=t>=150&&t<200?Math.sin((t-150)/50*Math.PI)*70:0;
 if(t<250){const u=Math.max(0,t-185);X.fillStyle='#b5179e';X.beginPath();X.ellipse(595+u*8,345-u*6+u*u*.08,18,16,0,0,7);X.fill();if(t<185){X.fillStyle='#fff';X.fillRect(587,336,6,6);X.fillRect(598,336,6,6)}}
 const open=t>270,sy=345-(open?Math.abs(Math.sin((t-270)/8))*28:0);
 X.fillStyle='#80ed99';X.beginPath();X.ellipse(635,sy,22,17,0,0,7);X.fill();X.fillStyle='#000';X.fillRect(626,sy-7,5,6);X.fillRect(639,sy-7,5,6);
 if(!open){X.strokeStyle='#bbb';X.lineWidth=4;for(let i=0;i<5;i++){X.beginPath();X.moveTo(600+i*17.5,285);X.lineTo(600+i*17.5,360);X.stroke()}X.beginPath();X.moveTo(600,285);X.lineTo(670,285);X.stroke()}
 hero(hx,308-jt,c,t<150?Math.sin(t*.5):0,jt>0);
 if(t>=175&&t<195){X.fillStyle='rgba(255,255,255,.6)';X.fillRect(hx+36,308-jt+14,60,10)}
 if(t>285){X.font='28px system-ui';X.fillStyle='#fff';X.fillText('❤️',655,300-((t-285)%50))}
 X.textAlign='center';X.shadowColor='#000';X.shadowBlur=6;X.fillStyle='#fff';X.font='bold 22px system-ui';
 X.fillText(t<180?'Ein lieber Schleim ist in der Burg gefangen!':t<270?'Der Held kämpft sich vor…':'Gerettet! Jetzt beginnt dein Abenteuer.',400,425);
 if(t>340){X.globalAlpha=Math.min(1,(t-340)/40);X.font='bold 60px system-ui';X.fillText('🦆 Entenland',400,80);X.globalAlpha=1}
 X.textAlign='left';X.shadowBlur=0}

// ----- Spielschleife: immer gleich schnell, auch auf schnellen iPads (120 Hz) -----
let last=0,acc=0;
function loop(t){acc+=Math.min(50,t-last);last=t;while(acc>=16.67){upd();acc-=16.67}draw();requestAnimationFrame(loop)}
// Tastatur (falls vorhanden) und Touch-Knöpfe
const km={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'j',w:'j',' ':'j',x:'a',f:'a'};
addEventListener('keydown',e=>{const k=e.key.length>1?e.key:e.key.toLowerCase();if(S.mode=='menu'&&k=='Enter'){start(S.w);return}if(km[k]){keys[km[k]]=1;e.preventDefault()}});
addEventListener('keyup',e=>{const k=e.key.length>1?e.key:e.key.toLowerCase();if(km[k])keys[km[k]]=0});
for(const [id,k] of [['bl','l'],['br','r'],['bj','j'],['ba','a']]){const b=$(id);
 b.addEventListener('pointerdown',e=>{keys[k]=1;e.preventDefault()});
 for(const ev of['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>keys[k]=0);
 b.addEventListener('contextmenu',e=>e.preventDefault())}
L=gen(0);P=mk();intro();requestAnimationFrame(loop);
