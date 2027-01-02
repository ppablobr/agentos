# Skills e MCPs

- **Skill** é um passo a passo em texto que a IA segue quando a tarefa pede. Serve para padronizar: "nosso relatório diário é assim".
- **MCP** é uma conexão com outro sistema, como Notion, GitHub ou um banco de dados. Serve para a IA ler ou alterar informações que estão fora da pasta.
- **Plugin** é um pacote pronto com skills, conexões ou os dois. Veja [qual instalar e como](plugins.md).

Na dúvida, comece por uma skill: não exige login nem liberação da TI.

## O que é compartilhado e o que é pessoal

Pastas que começam com ponto são **ocultas**, mas isso não quer dizer que ficam fora do Git.

| Onde | Vai no Git? | Por quê |
|:--|:--|:--|
| `.agents/skills/` | Sim | É do time |
| `agents/user/` | Sim | Especialistas criados e ajustes do time |
| `spaces/` | Sim | Conhecimento das áreas |
| `output/` | Não | Trabalhos pontuais, que podem ter dados sensíveis |
| `.agentos/` | Não | Seu perfil e seus ajustes pessoais |
| `.mcp.json`, `.agents/mcp_config.json`, `.env` | Não | Podem conter senhas e chaves |

Para ver pastas ocultas no Mac, tecle `Cmd + Shift + .` no Finder. No Windows, essas pastas costumam aparecer normalmente no Explorador de Arquivos.

## Skills

### Criar uma skill do time

Para um processo inteiro, com regras, aprovações e testes, diga "quero implantar IA em um processo". Para algo simples, como um modelo de relatório, siga abaixo.

Peça à IA, dentro da pasta do AgentOS:

> Crie uma skill em `.agents/skills/relatorio-diario/SKILL.md` com o nosso padrão de relatório: [cole o modelo ou descreva as regras]

Ou crie o arquivo à mão:

```markdown
---
name: relatorio-diario
description: Padrão do relatório diário da operação. Use quando pedirem relatório diário, fechamento do dia ou resumo do turno.
---

# Relatório diário

1. Comece com uma frase dizendo se a meta do dia foi atingida.
2. Mostre uma tabela com indicador, meta, realizado e desvio.
3. Termine com pendências, responsável e prazo.

Se faltar um número, pergunte. Nunca invente.
```

O nome da pasta deve ser igual ao `name`, só com letras minúsculas sem acento, números e hífens. A `description` diz **quando** usar a skill. Depois, abra uma conversa nova e peça: "faz o relatório diário".

### Skills que já vêm no AgentOS

| Skill | Para | Exemplo de pedido |
|:--|:--|:--|
| `xlsx` | Excel | "Monte uma planilha de controle de estoque" |
| `docx` | Word | "Transforme este procedimento em um documento Word" |
| `pptx` | PowerPoint | "Faça 5 slides com o resultado do mês" |
| `pdf` | PDF | "Junte estes PDFs em um só" |

Elas usam programas como Python, Node.js e LibreOffice. Se faltar algum, a IA avisa e pede autorização para instalar. Em computador da empresa, combine antes com a TI. Confira sempre o arquivo final.

São da Anthropic, sob a licença Apache 2.0 (em `LICENSE.txt`, dentro de cada pasta), copiadas sem alterações de [anthropics/skills](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills).

### Usar uma skill pronta

1. Escolha em uma coleção conhecida, como [anthropics/skills](https://github.com/anthropics/skills) ou [github/awesome-copilot](https://github.com/github/awesome-copilot).
2. Copie a **pasta inteira** da skill para `.agents/skills/`, incluindo o arquivo de licença.
3. Abra uma conversa nova.

Algumas skills exigem programas instalados, como Python. O `SKILL.md` costuma informar.

> [!WARNING]
> Uma skill pode mandar a IA executar comandos no seu computador. Use só fontes confiáveis e leia o conteúdo antes.

### Compartilhar com o time

- **Com Git:** faça commit da pasta da skill. O time recebe com `git pull`.
- **Sem Git:** envie a pasta em um ZIP. Quem receber coloca em `.agents/skills/`.

Para um hackathon, o organizador cria um repositório privado com o AgentOS, inclui as skills do evento e dá acesso aos participantes. O passo a passo está em [Compartilhar na organização](em-equipe.md#compartilhar-na-organização).

> [!WARNING]
> Não use fork: o fork de um repositório público também é público.

## MCPs

Cada pessoa conecta o seu, com o próprio login. A conexão fica nas suas configurações pessoais, fora do projeto.

### Pelo aplicativo

| Aplicativo | Onde clicar |
|:--|:--|
| **Claude** | **+** ao lado da caixa de mensagem → **Connectors** ou **Add connectors** |
| **ChatGPT**, com o Codex | **Settings** → **MCP servers** → **Add server** |
| **Antigravity** | **Plugins** → **Installed** → **MCP Servers** → **Add MCP Server (+)** |
| **GitHub Copilot** | **Customize** → **MCP** |

Escolha o sistema na lista, faça login se ele pedir e comece uma conversa nova. Se ele não estiver na lista, peça ao fornecedor o endereço do servidor MCP.

### Pelo terminal

O exemplo usa o MCP público da documentação da Microsoft, que não pede login e serve para testar. Para outro sistema, troque o nome e o endereço pelos que o fornecedor informar.

| Ferramenta | Conectar | Conferir |
|:--|:--|:--|
| Claude Code | `claude mcp add --transport http microsoft-learn https://learn.microsoft.com/api/mcp` | `claude mcp list` |
| Codex | `codex mcp add microsoft-learn --url https://learn.microsoft.com/api/mcp` | `codex mcp list` |
| Antigravity | `agy mcp add microsoft-learn https://learn.microsoft.com/api/mcp` | `agy mcp list` |
| GitHub Copilot | `copilot mcp add --transport http microsoft-learn https://learn.microsoft.com/api/mcp` | `copilot mcp list` |
| Gemini CLI | `gemini mcp add -s user -t http microsoft-learn https://learn.microsoft.com/api/mcp` | `gemini mcp list` |

Rode no terminal, dentro da pasta do AgentOS, e abra a ferramenta de novo. Para testar, peça: "Consulte a documentação da Microsoft e me explique o que é o Power Automate".

Se o sistema exigir login, digite `/mcp` dentro da ferramenta e siga as instruções. No Codex, use `codex mcp login [nome]` no terminal.

> [!IMPORTANT]
> - Confirme com a TI antes de conectar um sistema da empresa.
> - Dê o menor acesso possível, de preferência só leitura.
> - Nunca escreva senhas ou chaves em arquivos do projeto.

Documentação oficial: [Claude Code](https://code.claude.com/docs/en/mcp) · [Codex](https://learn.chatgpt.com/docs/extend/mcp) · [Antigravity](https://antigravity.google/docs/mcp) · [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers) · [Gemini CLI](https://geminicli.com/docs/tools/mcp-server/)
