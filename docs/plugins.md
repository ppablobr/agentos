# Plugins

Um **plugin** é um pacote pronto que ensina tarefas novas à sua IA, conecta outro sistema, ou os dois. Você instala pelo aplicativo, sem programar.

**Você não precisa de nenhum para usar o AgentOS.** Instale só quando faltar algo, e um de cada vez.

## Qual instalar

Conferidos nos catálogos em janeiro de 2027. Os catálogos mudam: se não achar um deles, procure pelo nome do sistema.

### Conectar e-mail, agenda e arquivos

| Preciso de | Claude | ChatGPT, com o Codex | Antigravity | GitHub Copilot |
|:--|:--|:--|:--|:--|
| Gmail, Google Agenda e Drive | [Connectors](skills-e-mcps.md#mcps) | `gmail`, `google-calendar`, `google-drive` | Google Docs (só documentos) | – |
| Outlook, Teams e SharePoint | [Connectors](skills-e-mcps.md#mcps) | `outlook-email`, `outlook-calendar`, `teams`, `sharepoint` | – | `workiq` (exige liberação da TI e pode ter custo) |
| Notion | [Connectors](skills-e-mcps.md#mcps) | `notion` | Notion | – |
| Clientes e vendas | Plugin `sales`, abaixo | `hubspot`, `pipedrive`, `zoho` | – | – |

O traço quer dizer que não encontramos uma opção para recomendar, e não que ela não exista.

### Tarefas da sua área, no Claude

Pacotes da própria Anthropic, do catálogo [Knowledge Work](https://github.com/anthropics/knowledge-work-plugins):

| Área | Plugin | Ajuda com |
|:--|:--|:--|
| Atendimento | `customer-support` | Triagem de chamados, respostas e base de conhecimento |
| Finanças | `finance` | Conciliação, fechamento do mês e análise de variações |
| Jurídico | `legal` | Revisão de contratos e de acordos de confidencialidade |
| Marketing | `marketing` | Conteúdo, campanhas e relatórios de resultado |
| Operações | `operations` | Processos, fornecedores, riscos e relatórios de status |
| RH | `human-resources` | Recrutamento, integração de novos funcionários e avaliações |
| Vendas | `sales` | Preparar reuniões, acompanhar clientes e prever vendas |

> [!IMPORTANT]
> Eles foram escritos em inglês. Peça as respostas em português. O de finanças e o jurídico partem de regras **dos Estados Unidos**: no Brasil, confira tudo com o contador ou o advogado.

## Como instalar

| Aplicativo | Onde clicar |
|:--|:--|
| **Claude** | **Plugins** na barra lateral (ou **Customize** → **Plugins**) → escolha um → **Add** |
| **ChatGPT**, com o Codex | **Plugins** → escolha um → **+** |
| **Antigravity** | **Plugins** → **Marketplace** → escolha um → **Add** |
| **GitHub Copilot**, no VS Code | **Customizations** → **Plugins** → **Browse Marketplace** → escolha um → **Install** |

Depois, faça login no sistema, se ele pedir, e comece uma conversa nova na pasta do AgentOS. Para tirar um plugin, volte ao mesmo lugar.

Se a tela estiver diferente, veja a página oficial: [Claude](https://claude.com/docs/plugins/overview) · [ChatGPT e Codex](https://learn.chatgpt.com/docs/plugins) · [Antigravity](https://antigravity.google/docs/marketplace) · [GitHub Copilot](https://code.visualstudio.com/docs/agent-customization/agent-plugins)

## Antes de instalar

- **Quem fez?** Prefira os da empresa dona do aplicativo ou do sistema que será conectado. Não instale um plugin recebido por mensagem ou de um endereço que você não conhece.
- **O que ele acessa?** Um plugin pode rodar programas no seu computador e, com o seu login, ler e até alterar ou enviar coisas. Dê o menor acesso possível.
- **É da empresa?** Pergunte à TI antes. Ela também pode ter bloqueado a instalação.

## Plugin ou passo a passo do time?

Um plugin vale só para quem o instalou, naquele aplicativo. Já os processos que você cria com o AgentOS ficam na pasta do projeto e funcionam para todo o time, em qualquer aplicativo. Por isso, guarde no AgentOS o jeito da sua empresa de trabalhar e use plugins para o que é genérico.
