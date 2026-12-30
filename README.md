# AgentOS

**Um time de especialistas em IA para profissionais que não programam.** Funciona no Claude Code, no Codex (ChatGPT), no Antigravity e Gemini CLI (Google) e no GitHub Copilot.

Você conversa em português e o AgentOS chama o especialista certo: processos, projetos, requisitos, estratégia e outros. Se faltar algum, você cria o seu respondendo a 5 perguntas.

> *"Preciso de um checklist para a conferência de carga"*
>
> *"Me ajuda a levantar os requisitos de um sistema de manutenção"*
>
> *"Cria um especialista em indicadores de produção"*

---

## Comece em 3 passos

### 1. Instale uma ferramenta de IA

Escolha **uma**, de preferência a que sua empresa já contratou.

| Ferramenta | Windows (PowerShell) | Mac | Conta necessária |
|---|---|---|---|
| [Claude Code](https://code.claude.com/docs/en/setup) | `irm https://claude.ai/install.ps1 \| iex` | `curl -fsSL https://claude.ai/install.sh \| bash` | Claude pago (Pro, Max, Team, Enterprise) ou Console. O plano gratuito não inclui |
| [Codex](https://learn.chatgpt.com/docs/codex/cli) | `irm https://chatgpt.com/codex/install.ps1 \| iex` | `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` | ChatGPT Plus, Pro, Business ou Enterprise |
| [Antigravity CLI](https://antigravity.google/docs/install) | `irm https://antigravity.google/cli/install.ps1 \| iex` | `curl -fsSL https://antigravity.google/cli/install.sh \| bash` | Conta Google, inclusive gratuita |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) | `winget install GitHub.Copilot` | `brew install --cask copilot-cli` | Assinatura do GitHub Copilot. Algumas empresas podem entrar com a conta Microsoft |
| [Gemini CLI](https://geminicli.com/docs/) | `npm install -g @google/gemini-cli` | `brew install gemini-cli` | Só para empresas com Gemini Code Assist Standard ou Enterprise. Nos demais casos, use o Antigravity |

Planos mudam: confira a página oficial de cada ferramenta. Se a sua empresa usa o Microsoft 365 Copilot (o do Teams e do Word), veja [Microsoft 365 Copilot](#microsoft-365-copilot).

### 2. Baixe o AgentOS

**Sem Git:** [baixe o ZIP](https://github.com/ppablobr/agentos/archive/refs/heads/main.zip), extraia e abra a pasta `agentos-main`.

**Com Git:**

```bash
git clone https://github.com/ppablobr/agentos.git
```

### 3. Abra a pasta e peça o setup

Abra o terminal **dentro da pasta do AgentOS**. No Windows, abra a pasta no Explorador de Arquivos, clique com o botão direito e escolha "Abrir no Terminal". No Mac, digite `cd ` no Terminal, arraste a pasta para a janela e tecle Enter.

Digite o comando da sua ferramenta:

| Ferramenta | Comando |
|---|---|
| Claude Code | `claude` |
| Codex | `codex` |
| Antigravity | `agy` |
| GitHub Copilot | `copilot` |
| Gemini CLI | `gemini` |

Na primeira vez, faça login. Se ela perguntar se você confia na pasta, aceite: sem isso, as instruções do AgentOS podem não ser carregadas. Depois escreva:

```
Quero configurar o AgentOS
```

São 3 perguntas rápidas e a escolha dos especialistas. A ferramenta pode pedir permissão para ler arquivos e gravar o seu perfil.

---

## Como usar

Converse normalmente. As frases abaixo funcionam em qualquer ferramenta:

| Para | Diga | Atalho |
|---|---|---|
| Configurar ou mudar o perfil | "configurar o AgentOS" | `setup` |
| Ver os especialistas | "ver especialistas" | `list-agents` |
| Ativar um do catálogo | "ativar design" | `install design` |
| Desativar | "desativar design" | `uninstall design` |
| Criar um sob medida | "criar um especialista" | `create-agent` |
| Personalizar | "personalizar o operacional" | `evolve` |

Se preferir os atalhos, use `/setup` no Claude Code e no Copilot, e `$setup` no Codex.

### Especialistas de fábrica

| Especialista | O que faz |
|---|---|
| ⚙️ **Operacional** | Processos, SOPs, checklists, relatórios, rotinas |
| 📊 **Projetos** | Cronogramas, riscos, stakeholders, status reports |
| 📋 **Requisitos** | Entrevistas, mapeamento de necessidades, documentação |
| 🔍 **Pesquisa** | Levantamento de informações, análise de dados, síntese de fontes |
| 🗺️ **Tático** | Planos de ação, priorização, roadmaps |
| 🧭 **Estratégico** | Visão de longo prazo, OKRs, análise de mercado |
| 📦 **Produto** | PRDs, user stories, backlog, métricas |
| 🎨 **Design** | Personas, jornada do usuário, pesquisa de UX |

---

## Usar em equipe ou em um hackathon

**Antes do evento**
- Defina uma ferramenta por grupo e confirme que todos conseguem fazer login.
- Teste a instalação em um computador da empresa: proxy, antivírus ou falta de permissão podem bloquear os instaladores.
- Combine com TI e jurídico quais dados podem ser usados. Na dúvida, use dados fictícios.

**Durante o evento**
1. Cada pessoa faz o próprio setup.
2. O grupo descreve o problema para o **Requisitos** e mapeia o processo com o **Operacional**.
3. Com o problema claro, o grupo cria um especialista próprio.

**Para compartilhar um especialista**, envie a pasta dele, que fica em `agents/user/`. Quem receber coloca no mesmo lugar e diz "ativar [nome]". Times que usam Git podem versionar essa pasta.

---

## Microsoft 365 Copilot

O Microsoft 365 Copilot não abre pastas do computador como as ferramentas acima, então o setup não roda nele. Mas dá para levar um especialista por vez:

1. No Microsoft 365 Copilot, crie um agente pelo [Agent Builder](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/copilot-studio-lite-build).
2. Na aba **Configurar**, cole em **Instruções** o conteúdo do `persona.md` do especialista, por exemplo [o Operacional](agents/registry/operacional/persona.md). Todos os de fábrica cabem no limite de 8.000 caracteres.
3. Use o nome e a descrição do `agent.json` da mesma pasta.

O recurso depende da licença e das regras da sua empresa.

---

## Problemas comuns

**A ferramenta não se comporta como o AgentOS.** Confira se o terminal está dentro da pasta do AgentOS, a que contém o arquivo `AGENTS.md`, e se você aceitou confiar na pasta. Feche e abra de novo. Se persistir, escreva: "Leia o arquivo AGENTS.md e siga as instruções".

**O setup não consegue gravar o perfil.** Aceite o pedido de permissão. No Codex, se você baixou o ZIP, a pasta pode abrir só para leitura: digite `/permissions` e libere a edição.

**Comando não encontrado depois de instalar.** Feche o terminal e abra outro.

**O Gemini CLI diz que o cliente não é mais suportado.** Contas pessoais migraram para o Antigravity CLI. Instale-o e use a mesma pasta.

**Como atualizo?** Com Git, rode `git pull`. Sem Git, baixe o novo ZIP e copie para ele as pastas `agents/user` e `.agentos` (que é oculta).

**Já usava uma versão anterior?** Seu perfil continua valendo. Os arquivos antigos em `.claude/agents/` não são mais usados. Se você não tiver outros agentes ali, pode apagá-los.

---

## Como funciona

O AgentOS é só texto: não há servidor, chave de API própria nem programa em segundo plano. A conversa é processada pela ferramenta que você escolheu, segundo os termos dela.

```
AGENTS.md            Instruções principais, lidas por todas as ferramentas
.agents/skills/      Os 6 comandos, no padrão aberto Agent Skills
agents/registry/     Especialistas de fábrica
agents/user/         Especialistas criados ou personalizados por você
.agentos/            Seu perfil (pessoal, fora do Git)

CLAUDE.md, .claude/  Adaptadores para o Claude Code
.gemini/             Adaptador para o Gemini CLI
```

Para mudar um comando, edite apenas o arquivo em `.agents/skills/`: os adaptadores só apontam para ele. Padrões usados: [AGENTS.md](https://agents.md) e [Agent Skills](https://agentskills.io).

## Contribuindo

Pull requests são bem-vindos.

## Licença

[MIT](LICENSE)
