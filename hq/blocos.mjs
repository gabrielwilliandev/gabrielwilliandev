// Logo Blocos: quatro peças que se encaixam (três projetos e o W). Funções puras.
const T='#15121C',CR='#F4EDE0',MG='#E0327F',RX='#6A35B5',AM='#F0B93A',VD='#1FA3A8';
const k=(n,o)=>`@keyframes ${n}{${Object.entries(o).map(([p,v])=>p.split(',').map(x=>x+'%').join(',')+`{${v}}`).join('')}}`,t=v=>'transform:'+v;
const Q=[['307px 306px',-260,-200],['720px 306px',260,-180],['307px 734px',-240,220],['718px 730px',250,210]];
// as peças entram uma por uma; depois cada uma dá um pulinho na sua vez e o desenho dela se mexe
export const blocosCss=(t0=0)=>Q.map(([o,x,y],i)=>k('bz-i'+i,{0:t(`translate(${x}px,${y}px) rotate(${i%2?24:-24}deg)`)+';opacity:0',20:t(`translate(${x*.6}px,${y*.6}px) rotate(${i%2?14:-14}deg)`)+';opacity:1',50:t(`translate(${x*.25}px,${y*.25}px) rotate(${i%2?6:-6}deg)`),75:t(`translate(${-x*.04}px,${-y*.04}px)`),100:t('none')})+`.bz-i${i}{transform-origin:${o};animation:bz-i${i} .5s step-end ${(t0+i*.35).toFixed(2)}s backwards}.bz-p${i}{transform-origin:${o};animation:bz-p 8s step-end ${(t0+2.4+i*.45).toFixed(2)}s infinite}`).join('')
+k('bz-p',{'0,8,100':t('none'),1.5:t('scale(1.05) rotate(-3deg)'),3.5:t('scale(1.09) rotate(3deg)'),6:t('scale(.97) rotate(-1deg)')})
+k('bz-o',{'0,56,100':t('none'),50:t('scaleY(.4)'),51.5:t('scaleY(.1)'),53.5:t('scaleY(.5)')})+k('bz-m',{'0,100':t('none'),62:t('rotate(30deg)'),64:t('rotate(60deg)'),66:t('rotate(90deg)')})
+k('bz-e',{'0,100':'stroke-dashoffset:0',70:'stroke-dashoffset:100',72:'stroke-dashoffset:80',74:'stroke-dashoffset:60',76:'stroke-dashoffset:40',78:'stroke-dashoffset:20',80:'stroke-dashoffset:0'})+k('bz-w',{'0,90,100':t('none'),84:t('translateY(-18px)'),86:t('translateY(-30px)'),88:t('translateY(8px)')})
+`.bz-o{transform-origin:307px 306px;animation:bz-o 8s step-end infinite}.bz-m{transform-origin:722px 312px;animation:bz-m 8s step-end infinite}.bz-e{stroke-dasharray:100;animation:bz-e 8s step-end infinite}.bz-w{animation:bz-w 8s step-end infinite}`;
export const blocos=({cx=512,cy=512,t=1024,rot=0}={})=>`<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${(t/1024).toFixed(4)}) translate(-510 -512)">${[
[AM,'M112 128 492 108 500 500 122 492Z',`<circle class="bz-o" cx="307" cy="306" r="96" fill="none" stroke="${T}" stroke-width="58"/>`],
[RX,'M532 122 900 136 912 488 540 504Z',`<path class="bz-m" d="M684 200h76v74h74v76h-74v74h-76v-74h-74v-76h74z" fill="${CR}"/>`],
[VD,'M128 532 496 540 488 916 108 904Z',`<path class="bz-e" pathLength="100" d="M118 736H226L276 626 344 838 392 736H491" fill="none" stroke="${T}" stroke-width="56"/>`],
[MG,'M536 540 908 524 896 900 530 916Z',`<path class="bz-w" d="M600 624 656 820 718 680 780 820 836 624" fill="none" stroke="${CR}" stroke-width="58"/>`]].map(([c,d,x],i)=>`<g class="bz-i${i}"><g class="bz-p${i}"><path d="${d}" fill="${c}"/>${x}</g></g>`).join('')}</g>`;
