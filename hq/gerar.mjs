// Gera a página de HQ do perfil. Uso: edite hq.config.json e rode "node hq/gerar.mjs" (ou "node hq/gerar.mjs manga"). Sem dependências.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import{INK,PAP,f,esc,poly,rasgo,semear,faltando}from'./arte.mjs';
import{carregar}from'./config.mjs';
import{ESTILOS,montar}from'./estilos.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)),RAIZ=path.join(AQUI,'..'),SAIDA=path.join(RAIZ,'assets','hq');
const cfg=carregar();
const estilo=process.argv[2]||cfg.estilo||'classico';if(!Object.hasOwn(ESTILOS,estilo)){console.error('Estilo desconhecido:',estilo,'| opções:',Object.keys(ESTILOS).join(', '));process.exit(1)}
// ---------- página: linhas compostas inteiras e fatiadas em imagens clicáveis ----------
const L=1280,V=12,pg=montar(cfg,estilo),linhas=pg.linhas;
fs.rmSync(SAIDA,{recursive:true,force:true});fs.mkdirSync(SAIDA,{recursive:true});
let html='';linhas.forEach((ln,li)=>{let ac=0;const B=[0];ln.q.forEach(q=>B.push(ac+=q.p));B[B.length-1]=1;const inc=i=>(i===0||i===ln.q.length)?0:((i+li)%2?26:-26);
 const pan=ln.q.map((q,i)=>{semear(101+li*37+i*11);const a=B[i]*L,z=B[i+1]*L,g=i?V/2:3,e=i<ln.q.length-1?V/2:3,h=ln.h;const F=[[a+g+inc(i),6],[z-e+inc(i+1),6],[z-e-inc(i+1),h-6],[a+g-inc(i),h-6]];const id=`q${li}${i}`,M=pg.rasgado?rasgo([[a+g+4,10],[z-e-4,8],[z-e-6,h-10],[a+g+6,h-8]],3.2,9):F;
  if(pg.livre)return q.a({x:a,y:0,w:z-a,h});
  if(pg.rasgado)return `<path d="${poly(M)}" fill="${PAP}" stroke="${PAP}" stroke-width="7"/><clipPath id="${id}"><path d="${poly(M)}"/></clipPath><g clip-path="url(#${id})">${q.a({x:a,y:6,w:z-a,h:h-12})}</g>`;
  return `<clipPath id="${id}"><path d="${poly(F)}"/></clipPath><g clip-path="url(#${id})">${q.a({x:a+(i?20:0),y:6,w:z-a-(i?20:0)-(i<ln.q.length-1?20:0),h:h-12})}</g><path d="${poly(F)}" fill="none" stroke="${INK}" stroke-width="9"/><path d="${poly(F)}" fill="none" stroke="${PAP}" stroke-width="4"/>`});
 ln.q.forEach((q,i)=>{const a=B[i]*L,w=(B[i+1]-B[i])*L,viz=[i-1,i,i+1].filter(k=>pan[k]).map(k=>pan[k]).join('');
  fs.writeFileSync(path.join(SAIDA,q.n+'.svg'),`<svg xmlns="http://www.w3.org/2000/svg" width="${f(w)}" height="${ln.h}" viewBox="${f(a)} 0 ${f(w)} ${ln.h}">${q.css?`<style>${q.css}</style>`:''}${viz}</svg>`);
  const img=`<img src="assets/hq/${q.n}.svg" width="${+(q.p*100).toFixed(2)}%" align="top" alt="${esc(q.alt)}">`;html+=q.link?`<a href="${esc(q.link)}">${img}</a>`:img});html+='<br>\n'});
const txt=cfg.projetos.map(p=>`- **[${p.titulo}](${p.link})**: ${p.resumo}${p.tecnologias?.length?` (${p.tecnologias.join(', ')})`:''}`).join('\n');
const miolo=`<!-- HQ:INICIO (gerado por hq/gerar.mjs, não edite à mão) -->\n<p align="center">\n${html}</p>\n\n<details>\n<summary>Versão em texto</summary>\n\n**${cfg.nome}**. ${cfg.descricao}\n\n${txt}${cfg.contato.link?`\n- **[${cfg.contato.titulo}](${cfg.contato.link})** ${cfg.contato.texto}`:''}\n\n</details>\n<!-- HQ:FIM -->`;
const RD=path.join(RAIZ,'README.md');let rd=fs.existsSync(RD)?fs.readFileSync(RD,'utf8'):'';const re=/<!-- HQ:INICIO[\s\S]*?HQ:FIM -->/;
fs.writeFileSync(RD,re.test(rd)?rd.replace(re,()=>miolo):rd.trimEnd()+'\n\n'+miolo+'\n');
if(faltando.size)console.warn('Sem desenho para estes caracteres (foram ignorados):',[...faltando].join(' '));
if(JSON.stringify(cfg).includes('SEU-USUARIO'))console.warn('Atenção: ainda há "SEU-USUARIO" no hq.config.json.');
console.log('Página gerada:',linhas.reduce((s,l)=>s+l.q.length,0),'quadros.');
