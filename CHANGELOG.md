# Histórico de mudanças

O que mudou em cada versão do AgentOS, para quem usa. O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), e os números seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não publicado]

### Adicionado

- [Site do AgentOS](https://ppablobr.github.io/agentos/) com simulações de estoque, reunião e atendimento. Você pode ajustar os exemplos e copiar o pedido para a sua IA.
- [Guia de atendimento](https://ppablobr.github.io/agentos/pt-br/guia/) com cinco reclamações fictícias, as regras da loja e as decisões que precisam de aprovação.
- [Guia de plugins](docs/plugins.md): quais valem a pena para e-mail, agenda e cada área, onde clicar em cada aplicativo e o que conferir antes.
- A IA sugere um plugin quando o pedido depende de um sistema que não está conectado. Ela nunca instala sozinha e sempre oferece um caminho sem plugin.

### Modificado

- O site abre em [inglês](https://ppablobr.github.io/agentos/). No menu de idiomas, você pode mudar para [português do Brasil](https://ppablobr.github.io/agentos/pt-br/) ou [espanhol](https://ppablobr.github.io/agentos/es/). O guia, as simulações e os pedidos para copiar acompanham a escolha.
- O README ganhou um novo banner e atalhos para experimentar o AgentOS e consultar o histórico de mudanças.

## [3.1.0] - 2027-01-02

### Adicionado

- Comando `implantar`: conduz você em 5 etapas para colocar a IA em um processo do trabalho, do mapeamento ao uso.
- Exemplo pronto de tratamento de reclamações, com empresa e dados fictícios. Funciona antes mesmo do setup.
- Espaços por área e equipe, para guardar e reutilizar processos e conhecimento.
- Comando `sync`: envia e recebe mudanças pelo repositório da organização.
- Criação de arquivos de Excel, Word, PowerPoint e PDF.
- Setup para projetos pessoais, e não só para empresas.
- Guias para usar em equipe, pelo terminal e com o Microsoft 365 Copilot.

### Modificado

- Ao personalizar um especialista, você escolhe se a mudança vale só para você ou para o time. Quem personalizou em versões anteriores não perde nada: o AgentOS oferece converter para o formato novo.
- Especialistas personalizados agora continuam recebendo as melhorias do catálogo.
- README e conversas em linguagem simples, para quem nunca programou.
- O setup termina com três caminhos: ver um exemplo, colocar a IA em um processo ou pedir algo.

### Segurança

- Arquivos de senha e de conexão (`.env` e configurações de MCP) ficam fora do Git e da leitura do Gemini CLI.
- Os trabalhos pontuais, em `output/`, ficam fora do Git.

## [3.0.0] - 2026-12-29

### Adicionado

- Funciona também no Codex, Antigravity, Gemini CLI e GitHub Copilot, além do Claude Code.
- Instruções para Windows e Mac e solução de problemas comuns.
- Licença MIT.

### Modificado

- As instruções principais passaram para o `AGENTS.md`, e os comandos, para `.agents/skills/`.
- O comando `agents` virou `list-agents`.

### Removido

- Cópias dos especialistas em `.claude/agents/`. Eles agora são lidos direto de `agents/`.

## [2.0.0] - 2026-03-19

### Adicionado

- Catálogo de especialistas, com comandos para ver, ativar e desativar.
- Criação de um especialista sob medida, com 5 perguntas.

## [1.0.0] - 2026-03-18

### Adicionado

- Primeira versão, para o Claude Code, com 8 especialistas e os comandos `setup` e `evolve`.

[Não publicado]: https://github.com/ppablobr/agentos/compare/v3.1.0...main
[3.1.0]: https://github.com/ppablobr/agentos/compare/8607320...v3.1.0
[3.0.0]: https://github.com/ppablobr/agentos/compare/2e0077f...8607320
[2.0.0]: https://github.com/ppablobr/agentos/compare/fac04ed...2e0077f
[1.0.0]: https://github.com/ppablobr/agentos/commit/fac04ed
