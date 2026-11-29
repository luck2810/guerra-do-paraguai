(function(G){const M=G.Missions,WW=360,WH=600,LO=-62,LA=-15,PX=30,DIF=['','Fácil','Normal','Difícil'],
FN={BR:['Império do Brasil','#5fd07a'],PY:['Paraguai','#ff7a6a'],AR:['Argentina','#8cc4f0'],UY:['Uruguai','#7f9ff0']};
const P=(lo,la)=>[(lo-LO)*PX,(LA-la)*PX],Sv=()=>G.Save.data.campaign,rw=m=>[0,150,300,500][m.df];
const BOL=[[-62,-15],[-60.2,-15],[-58.4,-16.9],[-57.7,-19],[-58.2,-20.1],[-62,-20.1]],
PAR=[[-54.6,-25.6],[-54.8,-26.4],[-55.4,-27.1],[-55.9,-27.35],[-56.9,-27.4],[-57.6,-27.3],[-58.5,-27.3],[-58.2,-26.8],[-57.9,-26.2],[-57.6,-25.3],[-58.5,-25.3],[-60,-24.5],[-62,-22.2],[-62,-20.1],[-58.2,-20.1],[-57.95,-21.5],[-57.9,-22.1],[-56.5,-22.1],[-55.75,-22.55],[-55.1,-23.5],[-54.3,-24.05]],
BRA=[[-60.2,-15],[-50,-15],[-50,-29.3],[-52.1,-32],[-53.4,-33.7],[-53.4,-32.6],[-54.6,-31.5],[-55.5,-30.9],[-56.5,-30.2],[-57.6,-30.2],[-57.1,-29.75],[-56,-28.66],[-55,-27.8],[-53.6,-27.1],[-53.8,-26.4],[-53.9,-25.9],[-54.6,-25.6],[-54.3,-24.05],[-55.1,-23.5],[-55.75,-22.55],[-56.5,-22.1],[-57.9,-22.1],[-58.15,-20.2],[-57.7,-19],[-58.4,-16.9]],
URU=[[-57.6,-30.2],[-56.5,-30.2],[-55.5,-30.9],[-54.6,-31.5],[-53.4,-32.6],[-53.4,-33.7],[-54.9,-34.95],[-56.2,-34.9],[-57.4,-34.45],[-58.4,-34.3],[-58.3,-33.5],[-58.1,-32.3],[-58,-31.4],[-58.1,-31.1],[-57.6,-30.3]],
SEA=[[-50,-29.3],[-52.1,-32],[-53.4,-33.7],[-54.9,-34.95],[-56.2,-34.9],[-57.4,-34.45],[-58.4,-34.3],[-58.4,-35],[-50,-35]],
RIV=[[[-57.5,-15.5],[-57.5,-17.2],[-57.6,-18.6],[-57.65,-19],[-57.8,-19.9],[-57.9,-21.7],[-57.4,-23.4],[-57.4,-24.5],[-57.6,-25.3],[-57.9,-26.2],[-58.2,-26.8],[-58.5,-27.3]],
[[-52,-22.2],[-53.1,-22.9],[-54.2,-24.05],[-54.6,-25.6],[-54.8,-26.4],[-55.4,-27.1],[-55.9,-27.35],[-56.9,-27.4],[-57.6,-27.3],[-58.5,-27.3],[-58.85,-27.5],[-59.1,-28.5],[-59.3,-29.5],[-60.4,-31.7],[-60.6,-33],[-59,-34],[-58.4,-34.2]],
[[-53.6,-27.1],[-55,-27.8],[-56,-28.66],[-56.8,-29.3],[-57.1,-29.75],[-57.6,-30.3],[-58.1,-31.1],[-58,-31.4],[-58.1,-32.3],[-58.3,-33.5],[-58.4,-34.3]],
[[-56,-22.4],[-57,-22.3],[-57.9,-22.1]],[[-62,-23.7],[-60,-24.5],[-58.5,-25.3],[-57.7,-25.35]]],
CITY=[["Cuiabá",-56.1,-15.6],["Assunção",-57.63,-25.28],["Humaitá",-58.3,-27.07],["Corrientes",-58.83,-27.47],["Montevidéu",-56.19,-34.9],["Buenos Aires",-58.4,-34.6],["Porto Alegre",-51.2,-30.03]],
LBL=[["BRASIL",-53.3,-21.5,12],["PARAGUAI",-57,-23.4,9],["ARGENTINA",-61,-31,12],["URUGUAI",-55.8,-33.3,8],["BOLÍVIA",-60.8,-17.5,10],["MATO GROSSO",-56.2,-18.5,7],["CHACO",-60.8,-25,8],["Pantanal",-57.3,-17.4,6],["Rio Paraguai",-57.1,-21.4,5],["Rio Paraná",-56.5,-27.15,5],["Rio Uruguai",-56.4,-29.15,5],["OCEANO ATLÂNTICO",-51.9,-33.7,6]];
function path(x,pts,close){x.beginPath();pts.forEach((p,i)=>{const q=P(p[0],p[1]);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]);});if(close)x.closePath();}
let terr=null,t=0,sel=0,origin='map';
function build(){terr=document.createElement('canvas');terr.width=WW;terr.height=WH;const x=terr.getContext('2d');x.fillStyle='#b9a874';x.fillRect(0,0,WW,WH);
[[BOL,'#a58b62'],[PAR,'#8aa05a'],[BRA,'#6f9a4a'],[URU,'#c2b36a'],[SEA,'#3f78a8']].forEach(a=>{path(x,a[0],1);x.fillStyle=a[1];x.fill();});
const d=x.getImageData(0,0,WW,WH),a=d.data;for(let i=0;i<a.length;i+=4){const h=((i*2654435761)>>>0)%11;if(h<2){const v=h?9:-9;a[i]+=v;a[i+1]+=v;a[i+2]+=v;}}x.putImageData(d,0,0);
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
for(let k=0;k<500;k++){const q=P(-58.3+rnd()*2.4,-16.5-rnd()*5);x.fillStyle='#5f9a8a';x.fillRect(q[0]|0,q[1]|0,2,1);}
for(let k=0;k<350;k++){const q=P(-62+rnd()*3,-20.5-rnd()*8);x.fillStyle='#8f7448';x.fillRect(q[0]|0,q[1]|0,2,1);}
for(let k=0;k<500;k++){const q=P(-56+rnd()*5,-23-rnd()*3);x.fillStyle='#3d6b35';x.fillRect(q[0]|0,q[1]|0,2,2);}
x.setLineDash([3,2]);x.strokeStyle='#4a2a1a';x.lineWidth=1;[BOL,PAR,BRA,URU].forEach(p=>{path(x,p,1);x.stroke();});x.setLineDash([]);
x.lineWidth=2.2;x.strokeStyle='#3f78a8';x.lineCap='round';x.lineJoin='round';RIV.forEach(r=>{path(x,r);x.stroke();});
x.textAlign='center';LBL.forEach(l=>{const q=P(l[1],l[2]);x.font=(l[3]>=8?'bold ':'italic ')+l[3]+'px Georgia';x.fillStyle=l[3]>=8?'rgba(40,25,10,.55)':'rgba(15,40,70,.8)';x.fillText(l[0],q[0],q[1]);});
x.font='6px Georgia';CITY.forEach(c=>{const q=P(c[1],c[2]);x.fillStyle='#2a1a0a';x.fillRect(Math.round(q[0])-1,Math.round(q[1])-1,3,3);x.fillStyle='#2a1a0a';x.textAlign='left';x.fillText(c[0],q[0]+3,q[1]+2);});}
const st=i=>Sv().completed.includes(i)?'done':(i===1||Sv().completed.includes(i-1))?'open':'lock';
const lose=m=>({a:'Derrota: a força é rechaçada e perde o ataque em ',d:'Derrota: o ponto defendido é capturado em ',n:'Derrota: os navios principais são perdidos em ',s:'Derrota: a operação perde coesão e suprimentos em '}[m.t])+m.l+'.';
function pos(m){const p=P(m.lo,m.la),C=G.Camera;return{x:(p[0]-C.x)*C.zoom,y:(p[1]-C.y)*C.zoom};}
function center(m,z){const p=P(m.lo,m.la),C=G.Camera;if(z)C.zoom=Math.max(C.zoom,z);C.x=p[0]-C.vw/C.zoom/2;C.y=p[1]-C.vh/C.zoom/2;C.clamp();}
const $=s=>document.querySelector(s),rm=s=>{const e=$(s);if(e)e.remove();};
function bar(){rm('#mbar');const c=Sv();G.UI.r.insertAdjacentHTML('beforeend','<div id="mbar"><button data-c="exit">← Menu</button><button data-c="list">Lista</button><span>'+c.completed.length+'/40 · '+c.gold+' moedas</span></div>');}
function panel(m,extra){rm('#mp');const s=st(m.i),f=FN[m.f];let b=s==='lock'?'<p class="lock">🔒 Conclua a missão '+(m.i-1)+' para desbloquear.</p>':'<button class="go" data-c="start" data-i="'+m.i+'">'+(s==='done'?'Jogar novamente':'Iniciar missão')+'</button>';
G.UI.r.insertAdjacentHTML('beforeend','<div id="mp" data-i="'+m.i+'"><button class="x" data-c="close" aria-label="Fechar">✕</button><h2>'+m.i+'. '+m.n+'</h2><p class="meta">'+m.d+' · '+m.l+'</p><p><span class="tag '+(m.r?'real':'fict')+'">'+(m.r?'Batalha histórica':'Operação fictícia')+'</span>'+(s==='done'?' <span class="tag real">✔ Concluída</span>':'')+'</p><p><b>Facção:</b> <span style="color:'+f[1]+'">'+f[0]+'</span> · <b>Dificuldade:</b> '+DIF[m.df]+'</p><p>'+m.s+'</p><p><b>Objetivo principal:</b> '+m.o+'.</p><p><b>Objetivos secundários:</b></p><ul>'+m.c.map(c=>'<li>'+c+'</li>').join('')+'</ul><p><b>Recompensa:</b> '+rw(m)+' moedas</p><p><b>Vitória:</b> '+m.o+' antes do fim do tempo.</p><p><b>Derrota:</b> '+lose(m).slice(9)+'</p>'+b+'</div>');sel=m.i;}
function battle(m){rm('#mp');G.UI.r.insertAdjacentHTML('beforeend','<div id="mp" data-i="'+m.i+'" data-b="1"><h2>'+m.i+'. '+m.n+'</h2><p class="txt">O sistema de batalha chega nas Etapas 5 e 6. Por enquanto, escolha o resultado para testar a progressão da campanha.</p><button class="go" data-c="win" data-i="'+m.i+'">Vitória (teste)</button><button class="go" data-c="lose" data-i="'+m.i+'">Derrota (teste)</button><button class="go" data-c="close">Abandonar</button></div>');}
function finish(i,win){const d=G.Save.data,c=d.campaign,m=M[i-1];if(win){d.stats.wins++;if(!c.completed.includes(i)){c.completed.push(i);c.gold+=rw(m);c.current=Math.min(40,i+1);}}else d.stats.losses++;G.Save.save();}
function list(mode){rm('#ui .box');const a=M.filter(m=>mode==='camp'||m.r);G.UI.r.insertAdjacentHTML('afterbegin','<div class="box" data-s="list"><h2>'+(mode==='camp'?'Missões':'Batalhas históricas')+'</h2><div class="lst">'+a.map(m=>'<button class="row" data-c="pick" data-i="'+m.i+'">'+({done:'✔',open:'▶',lock:'🔒'})[st(m.i)]+' '+m.i+'. '+m.n+' <small>('+m.d+')</small></button>').join('')+'</div><div class="btns"><button data-c="'+(mode==='camp'?'closelist':'main')+'">← Voltar</button></div></div>');}
const C={origin:'map',openMap(){origin='map';rm('#ui .box');rm('#mp');G.Game.setScene('map');bar();const c=Sv(),m=M[Math.min(40,c.completed.length+1)-1];center(m,3);},
openList(mode){origin=mode;rm('#mp');list(mode);},pinPos:i=>pos(M[i-1]),status:st,finish,lose,
exit(){rm('#mbar');rm('#mp');rm('#ui .box');G.Game.setScene('menu');G.Menu.go('main');}};
G.Campaign=C;
G.MapScene={cam:true,enter(){if(!terr)build();const C=G.Camera;C.setWorld(WW,WH);C.maxZoom=6;this.resize();C.zoom=Math.max(C.minZoom,3);C.clamp();},
resize(){const C=G.Camera,g=G.Game;C.minZoom=Math.min(g.w/WW,g.h/WH)*0.95;C.zoom=Math.max(C.zoom,C.minZoom);C.clamp();},
update(dt){t+=dt;},
onTap(sx,sy){let b=null,bd=26;M.forEach(m=>{const p=pos(m),d=Math.hypot(p.x-sx,p.y-sy+7);if(d<bd){bd=d;b=m;}});if(b){rm('#ui .box');panel(b);}else rm('#mp');},
render(c){const g=G.Game,C=G.Camera;c.fillStyle='#16222e';c.fillRect(0,0,g.w,g.h);c.save();C.apply(c);c.drawImage(terr,0,0);
c.lineWidth=1.1;c.strokeStyle='rgba(200,230,255,.85)';c.setLineDash([3,6]);c.lineDashOffset=-t*8;RIV.forEach(r=>{path(c,r);c.stroke();});c.setLineDash([]);
c.fillStyle='rgba(255,255,255,.13)';for(let k=0;k<4;k++){const cx=((k*140+t*5*(1+k*.3))%(WW+80))-40,cy=60+k*140;c.fillRect(cx,cy,34,6);c.fillRect(cx+6,cy-4,20,4);}
c.restore();
const L=M.map(m=>m).sort((a,b)=>(st(a.i)==='lock'?0:1)-(st(b.i)==='lock'?0:1)||(a.i===sel)-(b.i===sel));
L.forEach(m=>{const p=pos(m),s=st(m.i),col=s==='done'?'#4caf50':s==='open'?'#f2c200':'#7a7a7a',x=Math.round(p.x),y=Math.round(p.y);
if(x<-20||y<-20||x>g.w+20||y>g.h+20)return;
if(s==='open'){c.strokeStyle='rgba(242,194,0,'+(0.8-0.3*Math.sin(t*4))+')';c.lineWidth=2;c.strokeRect(x-8-Math.sin(t*4)*2,y-8-Math.sin(t*4)*2,16+Math.sin(t*4)*4,16+Math.sin(t*4)*4);}
if(m.i===sel){c.strokeStyle='#fff';c.lineWidth=2;c.strokeRect(x-10,y-10,20,20);}
c.fillStyle='#e8e0c8';c.fillRect(x-1,y-14,2,14);c.fillStyle=col;c.strokeStyle='#000';c.lineWidth=1;
if(m.r){c.fillRect(x+1,y-14,10,7);c.strokeRect(x+1.5,y-13.5,10,7);}else{c.beginPath();c.moveTo(x+1,y-14);c.lineTo(x+11,y-10);c.lineTo(x+1,y-7);c.closePath();c.fill();c.stroke();}
c.font='bold 10px monospace';c.textAlign='left';c.lineWidth=3;c.strokeStyle='#000';c.strokeText(m.i,x+13,y-4);c.fillStyle='#fff';c.fillText(m.i,x+13,y-4);});}};
document.addEventListener('click',e=>{const el=e.target.closest('#ui [data-c]');if(!el)return;const a=el.dataset.c,i=+el.dataset.i,m=M[i-1];G.Audio.click();
if(a==='close')rm('#mp');else if(a==='exit')C.exit();else if(a==='list')list('camp');else if(a==='closelist')rm('#ui .box');
else if(a==='pick'){if(G.Game.scene===G.MapScene){rm('#ui .box');center(m,4);}panel(m);}
else if(a==='start')battle(m);
else if(a==='win'||a==='lose'){const was=Sv().completed.includes(i+1)||i===40;finish(i,a==='win');rm('#mp');if(G.Game.scene===G.MapScene){bar();panel(m);}else list('hist');
G.UI.toast(a==='win'?(i<40&&!was?'Vitória! Missão '+(i+1)+' desbloqueada.':'Vitória!'):'Derrota registrada.');}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('#mp')){rm('#mp');return;}const b=$('#ui .box[data-s=list]');if(b){if(G.Game.scene===G.MapScene)b.remove();else G.Menu.go('main');return;}if(G.Game.scene===G.MapScene)C.exit();});})(window.GDP=window.GDP||{});
