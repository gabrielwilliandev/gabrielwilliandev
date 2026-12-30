// Faz tudo: procura projetos, recorta o que mudou e monta a página. Uso: node hq/atualizar.mjs
import{spawnSync}from'node:child_process';import{fileURLToPath}from'node:url';import{readFileSync,existsSync}from'node:fs';import{carregar,chave}from'./config.mjs';
const roda=(...a)=>spawnSync(process.execPath,[fileURLToPath(new URL(a[0],import.meta.url)),...a.slice(1)],{stdio:'inherit'}).status;
if(roda('projetos.mjs')&&process.env.CI)process.exit(1);
const j=new URL('foto/pagina.json',import.meta.url);if(!existsSync(j)||JSON.parse(readFileSync(j,'utf8')).chave!==chave(carregar())){if(roda('foto/criar.mjs','pagina'))process.exit(1)}else console.log('Papéis já estão em dia.');
process.exit(roda('gerar.mjs')||0);
