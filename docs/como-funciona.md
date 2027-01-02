# Como funciona por dentro

Para quem tem curiosidade ou quer contribuir.

```mermaid
flowchart LR
    voce([Você]) --> os[AgentOS]
    perfil[(Seu perfil)] -.-> os
    spaces[(Espaços por área)] <--> os
    os --> esp[Especialista]
    os -->|falta alguém| criar[Criador]
    criar -->|5 perguntas| esp
    esp --> entrega([Resultado])
```

O AgentOS é um conjunto de instruções em texto, mais os scripts das skills de Excel, Word, PowerPoint e PDF. Não há servidor, chave de API própria nem programa em segundo plano. A conversa é processada pela ferramenta que você escolheu, segundo os termos dela.

Segue os padrões abertos [AGENTS.md](https://agents.md) e [Agent Skills](https://agentskills.io), por isso funciona em aplicativos de empresas diferentes.

## Estrutura do repositório

```
AGENTS.md            Instruções principais, lidas por todas as ferramentas
.agents/skills/      Comandos e skills do time, no padrão aberto Agent Skills
docs/                Guia de skills e MCPs
agents/registry/     Especialistas de fábrica
agents/user/         Especialistas criados e ajustes do time
exemplos/            Processos prontos para testar e adaptar
spaces/knowledge/    Conhecimento por área e squad, criado no setup
output/              Trabalhos pontuais (fora do Git)
.agentos/            Seu perfil e seus ajustes (pessoal, fora do Git)

CLAUDE.md, .claude/  Adaptadores para o Claude Code
.gemini/             Adaptador para o Gemini CLI
.github/             Verificação e revisão dos pull requests
CHANGELOG.md         O que mudou em cada versão
```

Para mudar um comando, edite apenas o arquivo em `.agents/skills/`: os adaptadores só apontam para ele.

## Registrar mudanças e publicar uma versão

Todo pull request que muda `AGENTS.md`, `.agents/`, `agents/` ou `exemplos/` inclui uma linha no [CHANGELOG.md](../CHANGELOG.md), em "Não publicado". Escreva para quem usa, e não para quem programa: o que a pessoa passa a poder fazer ou o que deixou de dar errado. Sem isso, a verificação não passa.

Para publicar:

1. Escolha o número: o primeiro muda se algo que a pessoa já usava deixa de funcionar, o segundo se há novidades e o terceiro se há só correções.
2. Em um pull request, passe os itens de "Não publicado" para a nova versão, com a data, e ajuste os links do fim do arquivo.
3. Depois do merge, crie a versão no GitHub com o nome `v[número]` e o texto dela no CHANGELOG.
