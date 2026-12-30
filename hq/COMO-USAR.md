# Página de HQ

1. Edite `hq.config.json`: seu usuário do GitHub, o nome do primeiro quadro, projetos (título, resumo, tecnologias, link) e contato. Funciona melhor com 2 a 6 projetos.
2. Na raiz do perfil, rode `node hq/gerar.mjs` (Node 18 ou mais novo, sem instalar nada).
   Para trocar o visual, mude `estilo` no config para `classico`, `manga`, `zine`, `capa` ou `recorte`, ou teste direto com `node hq/gerar.mjs manga`.
3. Envie `README.md`, `assets` e `hq` para o repositório que tem o seu nome de usuário.

No estilo `recorte`, a abertura já é animada: apague do README a linha do `gw-banner-animado.svg`, para não ficar com duas aberturas.

O script só troca o trecho entre `HQ:INICIO` e `HQ:FIM` do README. O que você escrever fora dali fica como está.

## Projetos no estilo `recorte`

### Adicionar um projeto pelo GitHub

1. Abra o repositório e clique na engrenagem de **About**.
2. Escreva a descrição (vira o resumo) e adicione o tópico `destaque`.

Na próxima atualização ele entra depois dos projetos fixos. Título, resumo e linguagens vêm do repositório, e a colagem é escolhida pelo assunto. Para tirar, remova o tópico. Repositórios privados, arquivados ou sem descrição ficam de fora.

Para atualizar na hora:

```
node hq/atualizar.mjs
```

No GitHub, `.github/workflows/atualizar-projetos.yml` faz isso todo dia, ou quando você clicar em **Actions > Atualizar projetos do perfil > Run workflow**. As fontes livres usadas ficam em `hq/foto/fontes`, com as licenças (SIL Open Font License).

### Ajustes no `hq.config.json`

- `projetos`: os fixos, sempre primeiro. `destaque: true` deixa a faixa maior.
- `contato.link`: vazio esconde o bloco "Vamos conversar?".
- `automatico.contas`: contas e organizações onde procurar.
- `automatico.repositorios`: projetos em contas de outras pessoas, no formato `conta/repositorio`. Não precisam do tópico e entram antes dos marcados. Sem descrição no GitHub, escreva o `resumo` em `ajustes`.
- `automatico.maximo`: total de projetos na página.
- `automatico.ajustes`: muda um projeto automático pelo nome do repositório, por exemplo `"meu-repo": {"titulo": "Meu App", "colagem": "celular"}`.
- Colagens: `nomi`, `calendario`, `robo`, `hospital`, `web`, `codigo`, `jogo`, `celular` e `padrao`.

### Mudar o nome ou a frase da abertura

```
node hq/foto/criar.mjs
node hq/gerar.mjs
```

Precisa do Edge ou do Chrome instalado.
