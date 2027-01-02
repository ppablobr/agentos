# Outras formas de usar

O caminho mais simples é pelo aplicativo, como está no [README](../README.md#comece-em-3-passos). Esta página é para quem prefere o terminal ou só tem o Copilot do Teams e do Word.

## Terminal

| Ferramenta | Windows (PowerShell) | Mac | Para abrir |
|:--|:--|:--|:--|
| [Claude Code](https://code.claude.com/docs/en/setup) | `irm https://claude.ai/install.ps1 \| iex` | `curl -fsSL https://claude.ai/install.sh \| bash` | `claude` |
| [Codex](https://learn.chatgpt.com/docs/codex/cli) (ChatGPT Plus ou superior) | `irm https://chatgpt.com/codex/install.ps1 \| iex` | `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` | `codex` |
| [Antigravity CLI](https://antigravity.google/docs/install) | `irm https://antigravity.google/cli/install.ps1 \| iex` | `curl -fsSL https://antigravity.google/cli/install.sh \| bash` | `agy` |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) | `winget install GitHub.Copilot` | `brew install --cask copilot-cli` | `copilot` |
| [Gemini CLI](https://geminicli.com/docs/) (só licenças empresariais) | `npm install -g @google/gemini-cli` | `brew install gemini-cli` | `gemini` |

Depois de [baixar o AgentOS](../README.md#2-baixe-o-agentos), abra o terminal **dentro da pasta dele**, digite o comando da última coluna, faça login e escreva o seu pedido.

- **Windows:** abra a pasta no Explorador de Arquivos, clique com o botão direito e escolha "Abrir no Terminal".
- **Mac:** digite `cd ` no Terminal, arraste a pasta para a janela e tecle Enter.

Se usa Git, pode clonar em vez de baixar o ZIP: `git clone https://github.com/ppablobr/agentos.git`

Se o terminal disser que o comando não foi encontrado, feche e abra outro. Se o Gemini CLI disser que o cliente não é mais suportado, use o Antigravity CLI na mesma pasta: as contas pessoais migraram para ele.

## Microsoft 365 Copilot

O Microsoft 365 Copilot (Teams, Word) não abre pastas do computador, então o setup não roda nele. Mas dá para levar um especialista por vez:

1. No Microsoft 365 Copilot, crie um agente pelo [Agent Builder](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/copilot-studio-lite-build).
2. Na aba **Configurar**, cole em **Instruções** o conteúdo do `persona.md` do especialista, por exemplo [o Operacional](../agents/registry/operacional/persona.md). Todos os de fábrica cabem no limite de 8.000 caracteres.
3. Use o nome e a descrição do `agent.json` da mesma pasta.

O recurso depende da licença e das regras da sua empresa.
