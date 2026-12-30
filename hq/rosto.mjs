// Logo Rosto: silhueta de papel, olho de robô, olho de controle e boca de batimento. Funções puras.
const T='#15121C',CR='#F4EDE0',MG='#E0327F',AM='#F0B93A';
const k=(n,o)=>`@keyframes ${n}{${Object.entries(o).map(([p,v])=>p.split(',').map(x=>x+'%').join(',')+`{transform:${v}}`).join('')}}`;
// t0: segundo em que o rosto aparece
export const rostoCss=(t0=0)=>k('rz-in',{0:'scale(0)',30:'scale(.7) rotate(-14deg)',60:'scale(1.12) rotate(6deg)',100:'none'})
+k('rz-tudo',{'0,44,100':'none',12:'rotate(-3deg)',24:'rotate(-1deg)',56:'rotate(3deg)',74:'rotate(1deg)'})
+k('rz-olho',{'0,31,36,38,43,100':'none','32,35,39,42':'scaleY(.45)','33.5,40.5':'scaleY(.12)'})
+k('rz-pup',{'0,46,100':'none',12:'translate(-22px,0)',24:'translate(18px,-8px)',60:'translate(20px,10px)',80:'translate(-10px,14px)'})
+k('rz-dir',{'0,100':'none',50:'rotate(30deg)',52:'rotate(60deg)',54:'rotate(90deg)',76:'rotate(90deg) scale(1.2)','79':'rotate(90deg)'})
+k('rz-boca',{'0,64,100':'none',46:'scaleY(1.45)',50:'scaleY(.5)',54:'scaleY(1.3)',59:'scaleY(.8)'})
+`.rz-in{transform-origin:512px 540px;animation:rz-in .5s step-end ${t0}s backwards}`
+[['tudo','512px 900px',6],['olho','352px 520px',7],['pup','352px 520px',7],['dir','688px 520px',8],['boca','512px 742px',5]].map(([n,o,s])=>`.rz-${n}{transform-origin:${o};animation:rz-${n} ${s}s step-end infinite}`).join('');
export const rosto=({cx=512,cy=512,t=1024,rot=0}={})=>`<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${(t/1024).toFixed(4)}) translate(-510 -502)"><g class="rz-in"><g class="rz-tudo"><path d="M176 420 150 196 336 318 470 92 596 304 826 150 842 420 866 700 700 896 360 912 168 730Z" fill="${AM}"/><path d="M470 92 596 304 826 150 842 420 866 700 700 896 536 904 570 640 500 420Z" fill="${MG}"/><g class="rz-olho"><circle cx="352" cy="520" r="92" fill="none" stroke="${T}" stroke-width="46"/><circle class="rz-pup" cx="352" cy="520" r="26" fill="${T}"/></g><path class="rz-dir" d="M656 426h64v62h62v64h-62v62h-64v-62h-62v-64h62z" fill="${CR}"/><path class="rz-boca" d="M286 744H430L490 664 562 820 618 744H752" fill="none" stroke="${T}" stroke-width="56"/></g></g></g>`;
