---
name: sync
description: Envia e recebe mudanças do AgentOS pelo repositório da organização. Use quando o usuário pedir para enviar, compartilhar ou publicar o que documentou, para receber o que os outros fizeram ou para atualizar o projeto ou o AgentOS.
---

# Enviar e receber mudanças

O usuário não precisa conhecer Git. Execute os comandos por ele e fale em "enviar", "receber" e "mudanças", sem jargão. Mostre nomes de documentos, não saídas de comando.

**Nunca** use `push --force`, `reset --hard`, `clean`, `checkout` ou `restore` para descartar mudanças, nem apague arquivos para resolver um problema. Se algo não sair como descrito aqui, pare, explique e pergunte.

## Antes de começar

1. Confirme que a pasta é um repositório próprio: `git rev-parse --show-toplevel` deve mostrar a pasta do AgentOS. Se não for, ela veio de um ZIP: não há como enviar nem receber por aqui. Para receber, siga "Como atualizo o AgentOS?" no `README.md`. Para enviar, a organização precisa de um repositório: "Compartilhar na organização", em `docs/em-equipe.md`. Não rode `git init`.
2. Veja o destino com `git remote -v` e a situação com `git status`. Se houver um conflito ou uma junção pela metade, resolva isso primeiro (veja "Conflitos").

## Enviar

1. **Confira o destino (`origin`).**
   - Se for `ppablobr/agentos`, é o repositório público do AgentOS: **não envie**. Explique que a organização precisa de um repositório privado e aponte "Compartilhar na organização" em `docs/em-equipe.md`.
   - Nos demais, confirme que é privado. Se for público, não envie. Se não der para confirmar, pergunte.
2. **Liste o que será enviado**, em linguagem simples: documentos novos, alterados e apagados em `spaces/`, `agents/user/` e `.agents/skills/`. Inclua o que já foi gravado no Git e ainda não enviado (`git log --stat @{u}..`), porque vai junto. Se houver mudanças fora dessas pastas, avise que elas ficam de fora.
3. **Leia o conteúdo dessas mudanças** procurando senhas, chaves, dados pessoais ou resultados sensíveis. Se achar, mostre onde e não envie até resolver. O que já foi gravado continua no histórico mesmo depois de apagado do arquivo: nesse caso, pare e recomende ajuda da TI.
4. Peça o sim. Lembre que tudo ali será visto por quem tem acesso ao repositório. Ajustes em `agents/user/` mudam o especialista de todos.
5. Grave só essas pastas, citando apenas as que têm mudanças: `git add -- [pastas]` e `git commit -m "[resumo]" -- [pastas]`. Nunca use `git add .` nem `-f`.
6. Receba antes de enviar: `git pull --no-rebase --no-edit`.
7. Envie com `git push` e confirme com `git status` que não ficou nada para trás. Só então diga que foi enviado.

## Receber

1. Rode `git pull --no-rebase --no-edit`.
2. Se o Git recusar porque há mudanças não gravadas nos mesmos arquivos, nada foi perdido. Ofereça gravá-las (passos 3 e 5 de "Enviar", sem enviar) e tente de novo.
3. Resuma o que chegou, começando pela área do usuário: "Chegaram 2 processos novos em Operações: ...". Se vierem mudanças em `AGENTS.md`, `.agents/skills/` ou `agents/`, sugira abrir uma conversa nova.

**Atualização do próprio AgentOS.** Se existir o remoto `agentos`, o usuário é quem mantém o repositório da organização. Pergunte se ele também quer trazer as novidades de fábrica: `git pull --no-rebase --no-edit agentos main`. Para levá-las ao time, siga "Enviar" desde o passo 1: o envio leva também o que já estava gravado e ainda não foi enviado. Nos outros casos, essa atualização chega pelo repositório da organização.

## Conflitos

Acontecem quando duas pessoas mudam o mesmo trecho. Veja os arquivos com `git status`.

- **Índices** (`README.md` das áreas e squads): mantenha as linhas dos dois lados, sem repetir.
- **Outros textos:** mostre as duas versões em linguagem simples, diga de quem é cada uma e pergunte qual vale ou se quer juntar. Não escolha sozinho.
- **Apagado de um lado e alterado do outro:** pergunte.

Confira que não sobrou nenhuma marca (`<<<<<<<`, `=======`, `>>>>>>>`), grave com `git add -- [arquivos]` e `git commit --no-edit` e siga de onde parou. Se o usuário quiser decidir depois, desfaça a junção com `git merge --abort`: as mudanças dele continuam gravadas no computador, mas ainda não foram enviadas.

## Quando não funcionar

- **Pede login ou nega acesso:** nunca peça senha ou token na conversa. Explique que falta acesso ao repositório e que quem o criou, ou a TI, pode liberar.
- **Pede nome e e-mail:** pergunte quais usar e configure só neste projeto, com `git config user.name` e `git config user.email`.
- **Recusa porque o repositório exige revisão:** não tente contornar. Pergunte se pode enviar em separado para revisão, com `git push origin HEAD:refs/heads/[area]-[assunto]`, e diga que alguém precisa aprovar no site do repositório.
- **Outra pessoa enviou no meio tempo:** receba de novo e repita o envio.
