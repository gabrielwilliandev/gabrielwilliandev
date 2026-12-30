// Lê hq.config.json e junta os projetos encontrados no GitHub (projetos.auto.json, criado por projetos.mjs)
import{readFileSync,existsSync}from'node:fs';
const ler=n=>{const u=new URL(n,import.meta.url);return existsSync(u)?JSON.parse(readFileSync(u,'utf8')):null};
export function carregar(){const cfg=ler('hq.config.json'),a=cfg.automatico||{},auto=a.ligado===false?[]:ler('projetos.auto.json')||[],id=l=>String(l).toLowerCase().replace(/\/+$/,''),tem=new Set(cfg.projetos.map(p=>id(p.link)));
 cfg.projetos=[...cfg.projetos,...auto.filter(p=>!tem.has(id(p.link)))].slice(0,Math.max(cfg.projetos.length,a.maximo||6));return cfg}
export const chave=cfg=>JSON.stringify([3,cfg.projetos,cfg.contato]);
