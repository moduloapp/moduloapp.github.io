/* «Come funziona»: dispositivi disegnati che ripetono i gesti veri. Tutto dipende dal secondo del capitolo, quindi un passo si può rivedere toccandolo. */
{
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches,stretto=matchMedia('(max-width:960px)'),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),dolce=t=>{t=cl(t);return t*t*(3-2*t)},esce=t=>1-(1-cl(t))**4,mix=(a,b,t)=>a+(b-a)*t;
/* forma dei dispositivi: rapporto dello schermo, bordo e arrotondamenti in parti della larghezza */
const TIPI={pc:{n:'Computer',ar:1280/742,b:.016,r:.02,ri:.008},tv:{n:'TV',ar:16/9,b:.01,r:.012,ri:.004},tel:{n:'Telefono',ar:390/844,b:.036,r:.15,ri:.118},tab:{n:'Tablet',ar:1180/820,b:.026,r:.04,ri:.018}};
const lui={nome:'Bianchi',ruolo:'Attaccante',club:'Italia',q:25};
/* Un passo: d secondi, p dove stanno i dispositivi [centro x %, centro y %, larghezza %] largo/stretto, q che cosa si vede [secondo, dispositivo, schermata, come arriva],
   k dove si tocca [secondo, dispositivo, schermata.punto], z dove ci si avvicina [secondo, dispositivo, x, y, quanto largo, quanto stretto] */
const PC1={pc:[[50,46,90],[50,47,90]]},PCTV={pc:[[34,76,56],[50,73.5,72]],tv:[[62,24,74],[50,23.5,100]]};
const TT={tv:[[37,46,74],[50,21,100]],tel:[[88,50,24],[50,70.5,28]]},TTT={tv:[[37,24,74],[50,21,100]],tel:[[88,50,24],[83,70.5,28]],tab:[[37,77,50],[32,65,62]]};
const C={
prepara:[
 {d:4,p:PC1,q:[[0,'pc','pc0']],k:[[2.6,'pc','pc0.v']],z:[[1.2,'pc',.8,.52,1.15,1.7]]},
 {d:5.4,p:PC1,q:[[0,'pc','pc1','lato'],[2,'pc','pc1b'],[2.5,'pc','pc1n']],k:[[1.5,'pc','pc1.nome']],z:[[0,'pc',.5,.5,1,1],[.9,'pc',.68,.42,1.25,1.75]]},
 {d:6.4,p:PC1,q:[[.9,'pc','pc2'],[3,'pc','pc3']],k:[[.75,'pc','pc1n.listone'],[2.7,'pc','pc2.file']],z:[[0,'pc',.68,.3,1.25,1.75]]},
 {d:7,p:PCTV,q:[[0,'tv','spenta'],[1.7,'pc','pc4','lato'],[3.9,'tv','tv0']],k:[[1.4,'pc','pc3.apri'],[3.6,'pc','pc4.tv']],z:[[.3,'pc',.7,.8,1.2,1.35]],chi:[[4.3,'tv']]}],
entra:[
 {d:5.6,p:TT,q:[[0,'tv','tv3'],[0,'tel','cam'],[2.9,'tel','ph0','sale']],chi:[[1.5,'tel']],cam:1},
 {d:7.4,p:TT,q:[[.9,'tel','ph1','lato'],[2.4,'tel','ph1b'],[2.9,'tel','ph2'],[4.5,'tel','ph3','lato'],[4.6,'tv','tv4']],k:[[.6,'tel','ph0.v'],[1.9,'tel','ph1.nome'],[4.2,'tel','ph2.v']],chi:[[5.4,'tv']]},
 {d:6,p:TTT,q:[[0,'tab','ta0'],[2,'tab','ta1'],[3.8,'tab','ta3','lato'],[3.9,'tv','tv5']],k:[[1.3,'tab',.72,.45],[3.5,'tab',.72,.58]],z:[[.4,'tab',.75,.5,1,1.3],[3.6,'tab',.5,.5,1,1]],chi:[[4.8,'tv']]},
 {d:6,p:{tv:TTT.tv,pc:[[50,76,56],[50,68,72]]},q:[[0,'pc','pc5'],[.6,'tv','tv8'],[3,'tv','tvs','sale']],k:[[2.7,'pc','pc5.v']],z:[[1,'pc',.7,.85,1.15,1.4]],chi:[[3.4,'tv']]}],
rilancia:[
 {d:11.4,p:TTT,q:[[0,'tv','at0'],[0,'tel','ap0'],[0,'tab','aa0']],walk:9.6,fermo:6.4},
 {d:4.4,p:TTT,q:[[1.7,'tv','at1'],[1.7,'tel','ap1'],[1.7,'tab','aa1']],k:[[1.6,'tel','ap0.v']],chi:[[2.7,'tv']]},
 {d:5.8,p:TTT,q:[[1.6,'tab','aa1b'],[3.4,'tv','at2'],[3.4,'tel','ap2'],[3.4,'tab','aa2']],k:[[1.4,'tab','aa1.cinque'],[3.3,'tab','aa1b.v']],chi:[[4.3,'tv']]},
 {d:9.4,p:TTT,q:[[1.3,'tv','at3'],[1.3,'tel','ap3'],[1.3,'tab','aa3'],[4,'tv','at3g'],[4,'tel','ap3g'],[4,'tab','aa3g'],[6.2,'tv','vt','sale'],[6.2,'tel','vp','sale'],[6.2,'tab','va','sale']],k:[[1.2,'tel','ap2.v']],o:[[1.3,11],[4,3],[6.2,.01]],chi:[[6.4,'tel']]}],
spalti:[
 {d:8,p:TT,q:[[0,'tv','st0'],[0,'tel','sp0'],[1.8,'tel','sf0','sale'],[3.9,'tel','sf0b'],[6.5,'tel','sp0b','scende']],k:[[1.6,'tel','sp0.apri'],[3.8,'tel','sf0.fascia'],[6.3,'tel','sf0b.chiudi']],o:[[0,15],[8,7]]},
 {d:7.4,p:TT,ri:.6,q:[[.6,'tv','st1'],[.6,'tel','sp1'],[2.1,'tel','sf1','sale'],[3.9,'tel','sp1','scende']],k:[[1.9,'tel','sp1.apri'],[3.7,'tel','sf1.parola']],bo:[4.1,'sb0'],chi:[[4.6,'tv']]},
 {d:9.4,p:TT,ri:.5,q:[[.5,'tv','st2'],[.5,'tel','sp2'],[1.7,'tel','sf2','sale'],[3.1,'tel','sn0'],[4,'tel','sn1'],[4.5,'tel','sn2'],[6,'tel','sp2','scende']],k:[[1.5,'tel','sp2.apri'],[2.9,'tel','sf2.piu'],[5.8,'tel','sn2.v']],bo:[6.2,'sb1'],chi:[[6.7,'tv']]},
 {d:7.6,p:TT,ri:.4,q:[[.4,'tv','st3'],[.4,'tel','sp3'],[1.9,'tel','sf3','sale'],[3.9,'tel','sf3b'],[3.9,'tv','st3b']],k:[[1.7,'tel','sp3.apri'],[3.7,'tel','sf3.tifo']],chi:[[4.9,'tv']]}],
conduci:[
 {d:5.6,p:PCTV,q:[[0,'pc','ac0'],[0,'tv','at0'],[2.1,'pc','pp'],[2.1,'tv','tp']],k:[[1.9,'pc','ac0.pausa']],z:[[.3,'pc',.5,.8,1,1.25],[2.2,'pc',.5,.5,1,1]],chi:[[3,'tv']]},
 {d:7.4,p:PC1,q:[[0,'pc','vc'],[2.2,'pc','vcc'],[4,'pc','vcd'],[6.2,'pc','vc2']],k:[[1.9,'pc','vc.correggi'],[3.8,'pc','vcc.meno'],[5.9,'pc','vcd.v']],z:[[.6,'pc',.5,.8,1,1.5],[2.3,'pc',.95,.6,1.2,1.9],[6.2,'pc',.5,.5,1,1]]},
 {d:6.4,p:{pc:[[42,24,68],[50,21.5,84]],tab:[[62,77,50],[50,72,60]]},q:[[0,'pc','ca'],[0,'tab','cam2'],[2.8,'tab','cb','sale']],chi:[[1.2,'tab']],cam:1}],
fine:[
 {d:7.4,p:{tv:[[50,46,98],[50,46,100]]},q:[[0,'tv','immagini/schermi/xf6'],[2.4,'tv','immagini/schermi/xf0','scopre'],[4.8,'tv','immagini/schermi/xf4','scopre']]},
 {d:6.4,p:TT,q:[[0,'tel','fp'],[.1,'tv','ft','sale'],[2.1,'tel','fr'],[4,'tel','frr','sale']],k:[[1.9,'tel','fp.rose'],[3.8,'tel','fr.mia']]},
 {d:5,p:PC1,q:[[0,'pc','fc']],k:[[2.6,'pc','fc.v']],z:[[1,'pc',.5,.85,1.2,1.7]],file:2.9}],
};
const via=n=>(n.startsWith('immagini/schermi/')?n:'immagini/guida/'+n)+'.webp',punto=k=>typeof k[2]==='number'?[k[2],k[3]]:(([n,q])=>PUNTI[n][q])(k[2].split('.'));
const FRECCIA='<svg viewBox="0 0 24 34"><path d="M2 2v25l6-6 4 10 5-2-4-10h9z" fill="#000" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>';
const MIRINO='<svg viewBox="0 0 100 100" fill="none" stroke="#FFE500" stroke-width="4" stroke-linecap="round"><path d="M4 24V12a8 8 0 0 1 8-8h12M76 4h12a8 8 0 0 1 8 8v12M96 76v12a8 8 0 0 1-8 8H76M24 96H12a8 8 0 0 1-8-8V76"/></svg>';
/* lo sfondo che mette il QR della schermata esattamente nel riquadro */
const inquadra=n=>{const[x,y,w,h]=PUNTI[n].qr;return`background-size:${100/w}% ${100/h}%;background-position:${100*x/(1-w)}% ${100*y/(1-h)}%`};
/* quale valore vale adesso in un elenco [secondo, …] ordinato */
const adesso=(L,t)=>{let i=-1;while(i<L.length-1&&t>=L[i+1][0])i++;return i};

function capitolo(sez,P){
 const pal=sez.querySelector('.palco'),li=[...sez.querySelectorAll('li')],INI=[];let tot=0;for(const s of P){INI.push(tot);tot+=s.d}
 const RI=P.flatMap((s,i)=>s.ri?[INI[i]+s.ri]:[]);/* quando un rilancio fa ripartire i secondi */
 const D={};for(const s of P)for(const k in s.p)D[k]??={k,T:TIPI[k],q:[],z:[],t:[]};
 P.forEach((s,i)=>{const a=INI[i];for(const[t,k,...r]of s.q)D[k].q.push([a+t,...r]);for(const[t,k,...r]of s.z??[])D[k].z.push([a+t,...r]);for(const x of s.k??[])D[x[1]].t.push([a+x[0],...punto(x)])});
 for(const d of Object.values(D)){for(const L of[d.q,d.z,d.t])L.sort((a,b)=>a[0]-b[0]);
  const e=d.e=document.createElement('div'),T=d.T,nomi=[...new Set(d.q.map(q=>q[1]))];e.className='d '+d.k;
  e.innerHTML=(d.k==='tv'?'<i class="pie" style="left:30%;right:30%;top:104.5%;height:1.6%;border-radius:9px"></i><i class="pie" style="left:46%;width:8%;top:99%;height:6%"></i>':d.k==='pc'?'<i class="pie" style="left:-6%;right:-6%;top:100%;height:3.4%;border-radius:0 0 40% 40%/0 0 100% 100%"></i>':'')+`<div class="co"></div><div class="sc"><div class="zo">${nomi.map(n=>n==='spenta'?'<div></div>':n.startsWith('cam')?`<div class="cam"><div data-fondo="immagini/guida/${n==='cam'?'tv3':'ca'}.webp" style="${n==='cam2'?'left:29%;right:29%;':''}${inquadra(n==='cam'?'tv3':'ca')}"></div>${n==='cam2'?MIRINO.replace('<svg','<svg style="left:24%;width:52%"'):MIRINO}</div>`:`<img alt="" data-src="${via(n)}">`).join('')}${d.k==='tv'?P.filter(s=>s.bo).map(s=>`<img alt="" class="bo" data-src="immagini/guida/${s.bo[1]}.webp">`).join(''):''}<b class="se"></b><div class="ba"><i></i></div><div class="di${d.k==='pc'?'':' m'}">${d.k==='pc'?FRECCIA:''}</div></div>${P.some(s=>s.walk)?'<canvas></canvas>':''}</div><span class="no">${T.n}</span>`;
  pal.append(e);d.zo=e.querySelector('.zo');d.im=Object.fromEntries(nomi.map((n,i)=>[n,d.zo.children[i]]));d.se=e.querySelector('.se');d.ba=e.querySelector('.ba');d.di=e.querySelector('.di');d.cv=e.querySelector('canvas');d.bo=[...e.querySelectorAll('.bo')];d.no=e.querySelector('.no');d.sc=e.querySelector('.sc')}
 let W=0,H=0,S=0,t=0,ul=0,vista=false,ferma=false,gira=false,pronto=false,ora=-1;
 const misura=()=>{W=pal.clientWidth;H=pal.clientHeight;S=stretto.matches?1:0;for(const d of Object.values(D)){const T=d.T,w=d.w=Math.max(...P.map(s=>s.p[d.k]?.[S][2]??0))*W/100,b=w*T.b,sw=w-2*b,sh=d.sh=sw/T.ar,h=d.h=sh+2*b;d.sw=sw;d.e.style.width=w+'px';d.e.style.height=h+'px';d.e.style.setProperty('--b1','1.5px');d.e.querySelector('.co').style.borderRadius=T.r*w+'px';d.sc.style.cssText=`left:${b}px;top:${b}px;width:${sw}px;height:${sh}px;border-radius:${T.ri*w}px`;d.bo.forEach((x,i)=>{const[a,b,c,h]=PUNTI[P.filter(s=>s.bo)[i].bo[1]].g;x.style.cssText=`left:${a*sw}px;top:${b*sh}px;width:${c*sw}px;height:${h*sh}px`});d.no.style.marginTop=(d.k==='tv'?(S?.03:.075):d.k==='pc'?.05:.02)*h+'px'}};
 const quadro=()=>{const i=INI.findLastIndex(a=>t>=a),s=P[i],u=t-INI[i],p=i?P[i-1]:null,v=calma?1:dolce(u/.75);
  if(i!==ora){ora=i;li.forEach((e,j)=>{e.classList.toggle('ora',j===i);e.classList.toggle('fatto',j<i);const b=e.firstElementChild;j===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');if(j!==i)b.firstElementChild.style.clipPath=''})}
  li[i].firstElementChild.firstElementChild.style.clipPath=`inset(0 ${100*(1-(calma?1:u/s.d))}% 0 0)`;
  pal.style.opacity=calma?1:Math.min(cl(t/.3+.001),cl((tot-t)/.3));
  /* chi sta lavorando: chi viene toccato, oppure quello indicato */
  let attivo=null,da=-1;for(const[a,k]of[...(s.k??[]).map(x=>[x[0]-.7,x[1]]),...(s.chi??[])])if(u>=a&&a>da){attivo=k;da=a}
  for(const k in D){const d=D[k],A=p?.p[k]?.[S],B=s.p[k]?.[S],e=d.e;if(!A&&!B||!B&&v>=1){e.style.opacity=0;e.style.visibility='hidden';continue}
   const a=A??[B[0],B[1]+14,B[2]],b=B??[A[0],A[1]+14,A[2]],x=mix(a[0],b[0],v)*W/100,y=mix(a[1],b[1],v)*H/100,z=mix(a[2],b[2],v)*W/100/d.w;
   e.style.visibility='';e.style.opacity=A&&B?1:B?(i?v:1):1-v;e.style.transform=`translate(${x-d.w/2}px,${y-d.h/2}px) scale(${z})`;e.style.zIndex=k==='tel'?3:k==='tab'?2:k==='pc'?1:0;d.no.style.transform=`scale(${1/z}) translateX(-50%)`;d.no.style.transformOrigin='0 0';e.classList.toggle('fa',attivo===k);
   /* la schermata di adesso e, mentre arriva, quella di prima */
   const n=Math.max(0,adesso(d.q,t)),[q0,nome,come]=d.q[n],pr=n?d.q[n-1][1]:null,g=calma||!come?1:esce((t-q0)/.5);
   for(const m in d.im){const im=d.im[m],c=m===nome?'qui':m===pr&&g<1?'sotto':'';if(im.dataset.c!==c){im.dataset.c=c;im.className=(im.tagName==='DIV'?'cam ':'')+c}if(c==='qui'){im.style.zIndex='';im.style.transform=g<1&&come!=='scopre'&&come!=='scende'?come==='sale'?`translateY(${100*(1-g)}%)`:`translateX(${100*(1-g)}%)`:'';im.style.clipPath=g<1&&come==='scopre'?`inset(0 0 0 ${100*(1-g)}%)`:''}else{im.style.transform=c&&come==='scende'?`translateY(${100*g}%)`:'';im.style.clipPath='';im.style.zIndex=c&&come==='scende'?3:''}}
   if(nome.startsWith('cam')){const r=1+.05*Math.sin(u*5)*cl((2-u)*2);d.im[nome].lastElementChild.style.transform=`translateY(-50%) scale(${calma?1:r})`}
   /* ci si avvicina a quello che si tocca */
   const zi=adesso(d.z,t),zz=j=>j<0?[.5,.5,1]:[d.z[j][1],d.z[j][2],d.z[j][3+S]],Z0=zz(zi-1),Z1=zz(zi),zv=zi<0||calma?1:dolce((t-d.z[zi][0])/.8),zs=mix(Z0[2],Z1[2],zv),fx=cl(mix(Z0[0],Z1[0],zv),.5/zs,1-.5/zs),fy=cl(mix(Z0[1],Z1[1],zv),.5/zs,1-.5/zs);
   d.zo.style.transform=zs===1?'':`translate(${(.5-fx*zs)*d.sw}px,${(.5-fy*zs)*d.sh}px) scale(${zs})`;
   /* secondi e barra */
   const o=PUNTI[nome]?.o,vo=o&&g>=1;d.se.style.visibility=vo?'visible':'';d.ba.style.visibility=vo&&o.b?'visible':'';if(vo){let l,pieno=11;if(s.o&&u>=s.o[0][0]){pieno=Math.max(11,s.o[0][1]);const j=Math.min(adesso(s.o,u),s.o.length-2),[a0,l0]=s.o[j],[a1,l1]=s.o[j+1];l=mix(l0,l1,cl((u-a0)/(a1-a0)))}else if(RI.length){const r=RI.findLast(x=>t>=x);/* prima del primo rilancio va avanti il conto del passo prima */if(r===undefined){l=p.o.at(-1)[1]-u;pieno=p.o[0][1]}else l=11-(t-r)}else{/* si riparte quando cambia il prezzo, non quando si sceglie la cifra */let j=n;while(j&&PUNTI[d.q[j][1]]?.o&&d.q[j][1].endsWith('b'))j--;/* i secondi partono quando l'ingresso è finito */const w=P[INI.findLastIndex(a=>d.q[j][0]>=a)].walk;l=11-Math.max(0,t-d.q[j][0]-(w?w+.9:0))}l=cl(l,.01,pieno);
    const c=String(Math.ceil(l));if(d.se.textContent!==c)d.se.textContent=c;if(d.o!==nome||d.os!==d.sw){d.o=nome;d.os=d.sw;d.se.style.cssText+=`;left:${o.s[0]*d.sw}px;top:${o.s[1]*d.sh}px;font-size:${o.s[2]*d.sw}px;color:${o.c[0]}`;if(o.b)d.ba.style.cssText+=`;left:${o.b[0]*d.sw}px;top:${o.b[1]*d.sh}px;width:${o.b[2]*d.sw}px;height:${o.b[3]*d.sh}px;background:${o.c[2]}`;d.ba.firstChild.style.background=o.c[1]}d.ba.firstChild.style.transform=`scaleX(${l/pieno})`}
   /* il dito, o la freccia sul computer */
   const T=d.t.find(q=>t>q[0]-.75&&t<q[0]+.45);if(T&&!calma){const f=t-T[0],av=dolce((f+.75)/.55),X=(T[1]+(d.k==='pc'?.14*(1-av):0))*d.sw,Y=(T[2]+(d.k==='pc'?.16*(1-av):0))*d.sh,pr=f<0?0:Math.exp(-f*7);d.di.style.opacity=d.k==='pc'?cl((f+.75)/.15)*cl((.45-f)/.15):.72*cl((f+.35)/.15)*cl((.4-f)/.25);d.di.style.transform=`translate(${X}px,${Y}px) scale(${(d.k==='pc'?1-.18*pr:f<0?1.45-.55*cl((f+.35)/.35):.9)/zs/z})`}else if(d.di.style.opacity!=='0')d.di.style.opacity=0;
   /* il commento vola in TV come nell'app */
   d.bo.forEach((x,j)=>{const s1=P.filter(q=>q.bo)[j],f=(t-INI[P.indexOf(s1)]-s1.bo[0])/2.8,si=f>0&&f<1&&!(calma&&s1!==s)||calma&&s1===s&&f>0;x.style.visibility=si?'visible':'hidden';if(!si)return;const e1=esce(f/.14);x.style.opacity=calma?1:f<.14?e1:f<.78?1:1-(f-.78)/.22;x.style.transform=calma?'':f<.14?`translateY(${.083*d.sh*(1-e1)}px) scale(${.4+.6*e1})`:`translateY(${-d.sh*(f<.78?.013*(f-.14)/.64:.013+.052*((f-.78)/.22)**2)}px)`});
   /* l'ingresso del giocatore, lo stesso dell'app */
   if(d.cv){const w=s.walk&&u<s.walk+.9;d.cv.style.visibility=w?'visible':'hidden';if(w){if(calma)WALK.disegna(d.cv,s.fermo,lui,1);else if(u<s.walk)WALK.disegna(d.cv,u,lui,0);else WALK.esci(d.cv,u,lui,(u-s.walk)/.9)}}
  }};
 const giro=ms=>{if(!vista||ferma||!pronto){gira=false;return}t+=cl((ms-ul)/1000,0,.05);ul=ms;if(t>=tot)t=0;quadro();requestAnimationFrame(giro)},parti=()=>{if(!gira&&vista&&!ferma&&pronto&&!calma){gira=true;ul=performance.now();requestAnimationFrame(giro)}};
 const b=document.createElement('button');b.className='fer';b.type='button';b.textContent='Ferma';b.setAttribute('aria-label','Ferma l’animazione');b.onclick=()=>{ferma=!ferma;b.textContent=ferma?'Riprendi':'Ferma';b.setAttribute('aria-label',ferma?'Riprendi l’animazione':'Ferma l’animazione');parti()};sez.querySelector('ol').after(b);
 /* senza movimento ogni passo mostra com'è alla fine */
 const vai=i=>{t=calma?INI[i]+P[i].d-(P[i].walk?1:.35):INI[i]+(i?0:.3);if(pronto)quadro();if(ferma)b.click();parti()};
 li.forEach((e,i)=>{e.insertAdjacentHTML('afterbegin',`<button type="button" aria-label="Passo ${i+1}: ${e.querySelector('h3').textContent}">${i+1}<i aria-hidden="true">${i+1}</i></button>`);e.onclick=()=>vai(i)});li[0].classList.add('ora');
 /* le immagini si scaricano solo quando il capitolo si avvicina */let chiesto=false;const carica=()=>{if(chiesto)return;chiesto=true;for(const m of pal.querySelectorAll('[data-src]'))m.src=m.dataset.src;for(const m of pal.querySelectorAll('[data-fondo]'))m.style.backgroundImage=`url(${m.dataset.fondo})`;Promise.all([document.fonts.load('800 60px Unb'),document.fonts.load('640 20px Mona'),...[...pal.querySelectorAll('img')].map(m=>m.decode().catch(()=>{}))]).then(()=>{pronto=true;misura();if(calma)vai(0);else quadro();pal.dataset.pronto=1;parti()})};
 new IntersectionObserver(e=>{if(e[e.length-1].isIntersecting)carica()},{rootMargin:'900px 0px'}).observe(pal);
 new IntersectionObserver(e=>{vista=e[e.length-1].isIntersecting;parti()},{threshold:.3}).observe(pal);
 new ResizeObserver(()=>{misura();for(const k in D)D[k].o=null;if(pronto)quadro()}).observe(pal);
 return{vai:s=>{ferma=true;t=s;quadro()},tot,INI};
}
const CAP=window.CAPITOLI={};for(const k in C)CAP[k]=capitolo(document.getElementById(k),C[k]);
document.querySelector('.gruppo').onclick=async()=>{const url=location.href.split('#')[0],text='Così funziona l’asta con Modulo: TV, telefoni e nessuno che fa i conti a mano.',d=s=>{document.querySelector('.detto').textContent=s};
 if(navigator.share){try{await navigator.share({title:'Come funziona Modulo',text,url})}catch{}return}
 try{await navigator.clipboard.writeText(text+' '+url);d('Copiato, adesso incollalo nel gruppo.')}catch{d('Copia l’indirizzo dalla barra in alto e mandalo al gruppo.')}};
}
