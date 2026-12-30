// Letras, texturas e símbolo GW. Funções puras, sem dependências.
const INK='#09090D',PANEL='#19151F',MAG='#F00078',PUR='#7928CA',CY='#00D9F5',PAP='#F2EEE8';
const SIG='M174.6 530.9L193.4 314.9L427.1 135.3L688.7 158.2L875.8 309.9L667.3 229.4L455.9 226.5L285.4 365.1L269.8 510.3L353.4 660.2L460.7 420.1L520.6 277.2L534.1 440.5L533.8 441.4L546 461.1L637.8 688L734.7 544.6L739.9 471.6L634.2 466.4L572.2 468.1L609.9 394.2L749.6 390.8L749.4 389.1L792.3 389.1L819.6 389.1L822.5 389L822.5 389.1L931.7 389L823.2 416.4L827.6 574L668 791.6L659.9 937.7L583.3 791.1L495.7 537L366.1 862.6Z';
let sd=1;const semear=v=>{sd=v};const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R(),f=v=>+v.toFixed(1);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const poly=p=>'M'+p.map(q=>f(q[0])+' '+f(q[1])).join('L')+'Z';

// ---------- letras (traços em uma grade 4 x 6) ----------
const O='1,0 3,0 4,1.2 4,4.8 3,6 1,6 0,4.8 0,1.2 z',P='0,6 0,0 3,0 4,1 4,2.4 3,3.4 0,3.4';
const G={A:'0,6 2,0 4,6|.9,4.2 3.1,4.2',B:'0,3 3,3 4,2 4,1 3,0 0,0 0,6 3,6 4,5 4,4 3,3',C:'4,0 1,0 0,1.2 0,4.8 1,6 4,6',D:'0,0 2.6,0 4,1.5 4,4.5 2.6,6 0,6 z',E:'4,0 0,0 0,6 4,6|0,3 3.3,3',F:'4,0 0,0 0,6|0,3 3.3,3',G:'4,0 1,0 0,1.2 0,4.8 1,6 4,6 4,3 2,3',H:'0,0 0,6|4,0 4,6|0,3 4,3',I:'0,0 0,6',J:'3,0 3,4.8 2,6 0,6',K:'0,0 0,6|4,0 .7,3 4,6',L:'0,0 0,6 3.6,6',M:'0,6 0,0 2.4,3.6 4.8,0 4.8,6',N:'0,6 0,0 4,6 4,0',O,P,Q:O+'|2.4,4.2 4.3,6.6',R:P+'|1.9,3.4 4,6',S:'4,0 1,0 0,1 0,2 1,3 3,3 4,4 4,5 3,6 0,6',T:'0,0 4,0|2,0 2,6',U:'0,0 0,4.8 1,6 3,6 4,4.8 4,0',V:'0,0 2,6 4,0',W:'0,0 1.3,6 2.8,1.5 4.3,6 5.6,0',X:'0,0 4,6|4,0 0,6',Y:'0,0 2,3 4,0|2,3 2,6',Z:'0,0 4,0 0,6 4,6',
0:O+'|1.2,4.4 2.8,1.6',1:'0,1.2 1.4,0 1.4,6',2:'0,0 3,0 4,1 4,2.2 0,6 4,6',3:'0,0 4,0 2,2.6 3,2.6 4,3.6 4,5 3,6 0,6',4:'3,6 3,0 0,4.2 4,4.2',5:'4,0 0,0 0,2.6 3,2.6 4,3.6 4,5 3,6 0,6',6:'4,0 1,0 0,1.2 0,4.8 1,6 3,6 4,5 4,3.8 3,2.8 0,2.8',7:'0,0 4,0 1.4,6',8:'1,3 0,2 0,1 1,0 3,0 4,1 4,2 3,3 1,3 0,4 0,5 1,6 3,6 4,5 4,4 3,3',9:'0,6 3,6 4,4.8 4,1.2 3,0 1,0 0,1 0,2.2 1,3.2 4,3.2',
'.':'0,5.1 0,6.1',',':'.5,5 0,7',':':'0,1.4 0,2.4|0,4.4 0,5.4',';':'.4,1.4 .4,2.4|.6,4.4 0,6.4','!':'0,0 0,4|0,5.1 0,6.1','?':'0,0 3,0 4,1 4,2 2,3.2 2,4.2|2,5.1 2,6.1','-':'0,3.2 2.4,3.2','–':'0,3.2 3,3.2','—':'0,3.2 4,3.2',_:'0,6 4,6','/':'0,6.4 2.6,-.4','+':'0,3.2 3.2,3.2|1.6,1.6 1.6,4.8','#':'1.2,.4 .6,5.8|3.4,.4 2.8,5.8|0,2 4,2|0,4.2 4,4.2','(':'1.2,-.4 0,1.2 0,4.8 1.2,6.4',')':'0,-.4 1.2,1.2 1.2,4.8 0,6.4',"'":'0,0 0,1.6','"':'0,0 0,1.6|1.4,0 1.4,1.6','&':'4,6 .8,1.6 1.4,0 2.6,0 3,1.4 0,3.8 0,5 1,6 2.4,6 4,3.6','@':'3,4.2 1.2,4.2 1.2,2 3,2 3,4.2 4,4.2 4,1 3,0 1,0 0,1.2 0,4.8 1,6 3.6,6','%':'0,6 4,0|0,.4 1.2,.4 1.2,1.6 0,1.6 z|2.8,4.4 4,4.4 4,5.6 2.8,5.6 z','>':'0,1 3,3.2 0,5.4'};
const AC={'\u0301':'1.5,-1 2.8,-2.1','\u0300':'2.5,-1 1.2,-2.1','\u0302':'.8,-.9 2,-2 3.2,-.9','\u0303':'-.1,-1.1 1,-2 3,-1.1 4.1,-2','\u0308':'1,-1.6 1,-.8|3,-1.6 3,-.8','\u0327':'2.2,6 2.2,7 1.2,7.6'};
const faltando=new Set();
const larg=c=>Math.max(...G[c].match(/[\d.]+(?=,)/g).map(Number));
let folga=0;const comFolga=(g,fn)=>{folga=g;const r=fn();folga=0;return r}; // letras mais afastadas, para títulos grandes
function letras(txt,x,y,t,w=1){ // t = altura; devolve {d, largura, sw}
 const k=t/6,gap=1.75+folga;let d='',cx=0;for(const ch of String(txt).toUpperCase().normalize('NFD')){
  if(ch===' '){cx+=2.7;continue}const ac=AC[ch];if(!ac&&!G[ch]){faltando.add(ch);continue}
  const ox=ac?AC._x:cx;for(const s of (ac||G[ch]).split('|')){const z=s.endsWith('z');d+='M'+s.replace(' z','').split(' ').map(p=>{const[a,b]=p.split(',').map(Number);return f(x+(ox+a)*k)+' '+f(y+b*k)}).join('L')+(z?'Z':'')}
  if(!ac){AC._x=cx+(larg(ch)-4)/2;cx+=larg(ch)+gap}}
 return{d,largura:Math.max(0,(cx-gap))*k,sw:k*w}}
const texto=(t,x,y,h,cor,o={})=>{const l=letras(t,x,y,h,o.w||1.05),dx=o.meio?-l.largura/2:0,b=(c,sw,a=0,e=0)=>`<path d="${l.d}" transform="translate(${f(dx+a)} ${e})" fill="none" stroke="${c}" stroke-width="${f(sw)}" stroke-miterlimit="3"/>`;
 return `<g${o.rot?` transform="rotate(${o.rot} ${x} ${y})"`:''}>${o.borda?(o.sombra?b(o.sombra,l.sw+o.borda,o.borda*.38,o.borda*.38):'')+b(o.borda2||INK,l.sw+o.borda):''}${b(cor,l.sw)}</g>`};
const quebra=(t,h,max)=>{const L=[];let a='';for(const p of String(t).split(/\s+/)){const n=a?a+' '+p:p;if(a&&letras(n,0,0,h).largura>max){L.push(a);a=p}else a=n}if(a)L.push(a);return L};
const cabe=(t,h,max,linhas)=>{const serve=(k,n)=>{const L=quebra(t,k,max);return L.length<=n&&L.every(l=>letras(l,0,0,k).largura<=max)?{h:k,L}:null};
 if(linhas===2)for(let k=h;k>=h*.62;k--){const r=serve(k,1);if(r)return r}
 for(;h>=14;h--){const r=serve(h,linhas);if(r)return r}
 const L=quebra(t,14,max).slice(0,linhas);let u=L[L.length-1]||'';while(u&&letras(u+'...',0,0,14).largura>max)u=u.slice(0,-1);L[L.length-1]=u.trimEnd()+'...';return{h:14,L}};
const bloco=(L,x,y,h,cor,o={})=>L.map((l,i)=>texto(l,x,y+i*h*(o.lh||1.62),h,cor,o)).join('');

// ---------- texturas ----------
const reticula=(x0,y0,w,h,fn,p,m,cor)=>{let o='';for(let j=0;j*p*.866<h;j++)for(let i=0;i*p<w;i++){const x=x0+(i+(j&1)/2)*p,y=y0+j*p*.866,v=fn(x,y);if(v>.1){const r=f(Math.min(m,v*m*1.15));o+=`M${f(x-r)} ${f(y)}a${r} ${r} 0 1 0 ${f(2*r)} 0a${r} ${r} 0 1 0 -${f(2*r)} 0z`}}return `<path fill="${cor}" d="${o}"/>`};
const rasgo=(pts,amp=4,st=8)=>{const o=[];pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,l/st|0);let w=0;for(let j=0;j<n;j++){w=w*.65+rr(-amp,amp);const t=j/n;o.push([p[0]+(q[0]-p[0])*t-(q[1]-p[1])/l*w,p[1]+(q[1]-p[1])*t+(q[0]-p[0])/l*w])}});return o};
const jornal=(x,y,w,h,lh,cor)=>{let o='';for(let yy=0;yy<h;yy+=lh){let xx=0;while(xx<w){const n=2+R()*7|0;for(let q=0;q<n;q++){const ww=rr(2,4),hh=R()<.25?lh*.6:lh*.42;o+=`M${f(x+xx)} ${f(y+yy+lh*.7-hh)}h${f(ww)}v${f(hh)}h-${f(ww)}z`;xx+=ww+2.6}xx+=5}}return `<path fill="${cor}" d="${o}"/>`};
const respingo=(x,y,n,q,cor)=>{let o='';for(let i=0;i<n;i++){const a=rr(0,6.28),d=q*Math.pow(R(),.7)*1.5;o+=`<circle cx="${f(x+Math.cos(a)*d)}" cy="${f(y+Math.sin(a)*d)}" r="${f(i<2?rr(4,7):rr(.8,2.6))}"/>`}return `<g fill="${cor}">${o}</g>`};
const raios=(cx,cy,n,r1,r2,cor)=>{let o='';for(let i=0;i<n;i++){const a=(i+rr(-.3,.3))/n*Math.PI*2,w=rr(.006,.028),s=r1*rr(.85,1.5);o+=poly([[cx+Math.cos(a)*s,cy+Math.sin(a)*s],[cx+Math.cos(a-w)*r2,cy+Math.sin(a-w)*r2],[cx+Math.cos(a+w)*r2,cy+Math.sin(a+w)*r2]])}return `<path fill="${cor}" d="${o}"/>`};
const estouro=(cx,cy,rx,ry,n,k=.72)=>{const o=[];for(let i=0;i<n*2;i++){const a=i/n*Math.PI,q=i%2?k*rr(.92,1.06):rr(.9,1.12);o.push([cx+Math.cos(a)*rx*q,cy+Math.sin(a)*ry*q])}return o};
const caixa=(x,y,w,h,cor,sombra,inc=5)=>{const p=[[x+rr(-2,2),y],[x+w,y-inc*.5],[x+w-inc*.6,y+h],[x+inc*.6,y+h+inc*.4]];return (sombra?`<path fill="${sombra}" d="${poly(p.map(q=>[q[0]+8,q[1]+8]))}"/>`:'')+`<path fill="${cor}" stroke="${INK}" stroke-width="4" d="${poly(p)}"/>`};
const marca=(x,y,s,cor,extra='')=>`<path d="${SIG}" fill="${cor}" transform="translate(${x-s/2} ${y-s/2}) scale(${f(s/1024*1000)/1000})" ${extra}/>`;
const gw=(x,y,s,d=s*.022)=>marca(x-d*.5,y-d*.4,s,CY)+marca(x+d,y+d*.7,s,MAG)+marca(x,y,s,PAP);

export{INK,PANEL,MAG,PUR,CY,PAP,R,rr,f,esc,poly,letras,texto,quebra,cabe,bloco,reticula,rasgo,jornal,respingo,raios,estouro,caixa,marca,gw,semear,faltando,comFolga,G};
