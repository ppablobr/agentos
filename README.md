<p align="center">
  <img src="assets/banner.svg" alt="AgentOS: um time de especialistas em IA para quem não programa" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-f4b740?style=flat-square&labelColor=12231f"></a>
  <a href="https://agents.md"><img alt="Padrão AGENTS.md" src="https://img.shields.io/badge/padr%C3%A3o-AGENTS.md-2f6f5e?style=flat-square&labelColor=12231f"></a>
  <a href="https://agentskills.io"><img alt="Padrão Agent Skills" src="https://img.shields.io/badge/padr%C3%A3o-Agent%20Skills-2f6f5e?style=flat-square&labelColor=12231f"></a>
  <img alt="Idioma: português do Brasil" src="https://img.shields.io/badge/idioma-pt--BR-2f6f5e?style=flat-square&labelColor=12231f">
</p>

<p align="center">
  <a href="#comece-em-3-passos"><b>Começar</b></a> ·
  <a href="#especialistas">Especialistas</a> ·
  <a href="#comandos">Comandos</a> ·
  <a href="#skills-e-mcps">Skills e MCPs</a> ·
  <a href="#em-equipe-ou-em-um-hackathon">Hackathon</a> ·
  <a href="#problemas-comuns">Ajuda</a>
</p>

O AgentOS transforma a ferramenta de IA que você já usa em um time de especialistas. Você conta o que precisa, em português, e ele chama o especialista certo. Se faltar algum, você cria o seu respondendo a 5 perguntas.

**Você escreve:**

> Preciso de um checklist curto para a conferência de carga

**O AgentOS responde:**

> ⚙️ Quem assume aqui é o **Operacional**.
>
> **Antes de descarregar**
> - [ ] Nota fiscal confere com o pedido (fornecedor, itens, quantidades)
> - [ ] Placa e motorista conferem com o agendamento
> - [ ] …
>
> Se me contar o tipo de carga e onde os erros mais acontecem hoje, ajusto os itens à sua rotina.

## Comece em 3 passos

### 1. Instale uma ferramenta de IA

Escolha **uma**, de preferência a que sua empresa já contratou, e clique para ver como instalar.

<details>
<summary><b>Claude Code</b> (Anthropic): exige conta paga</summary>

Conta Claude Pro, Max, Team ou Enterprise, ou conta do Console. O plano gratuito não inclui o Claude Code.

Windows (PowerShell):

```powershell
irm https://claude.ai/install.ps1 | iex
```

Mac:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

[Página oficial](https://code.claude.com/docs/en/setup)
</details>

<details>
<summary><b>Codex</b> (OpenAI): incluído no ChatGPT Plus ou superior</summary>

Conta ChatGPT Plus, Pro, Business ou Enterprise.

Windows (PowerShell):

```powershell
irm https://chatgpt.com/codex/install.ps1 | iex
```

Mac:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

[Página oficial](https://learn.chatgpt.com/docs/codex/cli)
</details>

<details>
<summary><b>Antigravity CLI</b> (Google): aceita conta gratuita</summary>

Qualquer conta Google, inclusive gratuita.

Windows (PowerShell):

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

Mac:

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

[Página oficial](https://antigravity.google/docs/install)
</details>

<details>
<summary><b>GitHub Copilot CLI</b> (Microsoft): exige assinatura do Copilot</summary>

Assinatura do GitHub Copilot. Algumas empresas podem entrar com a conta Microsoft. Se a sua usa o Copilot do Teams e do Word, veja [Microsoft 365 Copilot](#microsoft-365-copilot).

Windows (PowerShell):

```powershell
winget install GitHub.Copilot
```

Mac:

```bash
brew install --cask copilot-cli
```

[Página oficial](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)
</details>

<details>
<summary><b>Gemini CLI</b> (Google): só para licenças empresariais</summary>

Empresas com Gemini Code Assist Standard ou Enterprise. Nos demais casos, use o Antigravity.

Windows (exige Node.js):

```powershell
npm install -g @google/gemini-cli
```

Mac:

```bash
brew install gemini-cli
```

[Página oficial](https://geminicli.com/docs/)
</details>

Planos mudam: confirme na página oficial antes de contratar.

### 2. Baixe o AgentOS

**[Baixar o ZIP](https://github.com/ppablobr/agentos/archive/refs/heads/main.zip)**, extrair e abrir a pasta `agentos-main`. Se você usa Git:

```bash
git clone https://github.com/ppablobr/agentos.git
```

### 3. Abra a pasta e peça o setup

Abra o terminal **dentro da pasta do AgentOS**:

- **Windows:** abra a pasta no Explorador de Arquivos, clique com o botão direito e escolha "Abrir no Terminal".
- **Mac:** digite `cd ` no Terminal, arraste a pasta para a janela e tecle Enter.

Digite o comando da sua ferramenta (`claude`, `codex`, `agy`, `copilot` ou `gemini`), faça login e escreva:

```
Quero configurar o AgentOS
```

São 3 perguntas rápidas e a escolha dos especialistas.

> [!IMPORTANT]
> Se a ferramenta perguntar se você confia na pasta, aceite. Sem isso, as instruções do AgentOS podem não ser carregadas. Ela também pode pedir permissão para ler arquivos e gravar o seu perfil.

## Especialistas

| Especialista | Chame para |
|:--|:--|
| ⚙️ **Operacional** | Processos, SOPs, checklists, relatórios, rotinas |
| 📊 **Projetos** | Cronogramas, riscos, stakeholders, status reports |
| 📋 **Requisitos** | Entrevistas, mapeamento de necessidades, documentação |
| 🔍 **Pesquisa** | Levantamento de informações, análise de dados, síntese de fontes |
| 🗺️ **Tático** | Planos de ação, priorização, roadmaps |
| 🧭 **Estratégico** | Visão de longo prazo, OKRs, análise de mercado |
| 📦 **Produto** | PRDs, user stories, backlog, métricas |
| 🎨 **Design** | Personas, jornada do usuário, pesquisa de UX |
| ➕ **O seu** | O que faltar: diga "criar um especialista" |

## Comandos

Não é preciso decorar nada: as frases funcionam em qualquer ferramenta. Se preferir atalhos, use `/setup` no Claude Code e no Copilot, e `$setup` no Codex.

| Para | Diga | Atalho |
|:--|:--|:--|
| Configurar ou mudar o perfil | "configurar o AgentOS" | `setup` |
| Ver os especialistas | "ver especialistas" | `list-agents` |
| Ativar um do catálogo | "ativar design" | `install design` |
| Desativar | "desativar design" | `uninstall design` |
| Criar um sob medida | "criar um especialista" | `create-agent` |
| Personalizar | "personalizar o operacional" | `evolve` |

## Skills e MCPs

O time pode ir além dos especialistas:

| | O que é | Exemplo | Como compartilhar |
|:--|:--|:--|:--|
| **Skill** | Um passo a passo que a IA segue | O padrão de relatório da empresa | Fica em `.agents/skills/` e vai junto com o projeto |
| **MCP** | Uma conexão com outro sistema | Notion, GitHub, banco de dados | Cada pessoa conecta o seu, porque usa o próprio login |

O AgentOS já vem com skills para **Excel, Word, PowerPoint e PDF**. É só pedir o arquivo.

**[Como adicionar skills e MCPs em cada ferramenta](docs/skills-e-mcps.md)**

## Em equipe ou em um hackathon

**Antes do evento**

- [ ] Definir uma ferramenta por grupo e confirmar que todos conseguem fazer login
- [ ] Testar a instalação em um computador da empresa: proxy, antivírus ou falta de permissão podem bloquear os instaladores
- [ ] Combinar com TI e jurídico quais dados podem ser usados. Na dúvida, usar dados fictícios

**Durante o evento**

1. Cada pessoa faz o próprio setup.
2. O grupo descreve o problema para o **Requisitos** e mapeia o processo com o **Operacional**.
3. Com o problema claro, o grupo cria um especialista próprio.

> [!TIP]
> Para compartilhar um especialista, envie a pasta dele, que fica em `agents/user/`. Quem receber coloca no mesmo lugar e diz "ativar [nome]". Times que usam Git podem versionar essa pasta.

## Microsoft 365 Copilot

O Microsoft 365 Copilot (Teams, Word) não abre pastas do computador, então o setup não roda nele. Mas dá para levar um especialista por vez:

1. No Microsoft 365 Copilot, crie um agente pelo [Agent Builder](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/copilot-studio-lite-build).
2. Na aba **Configurar**, cole em **Instruções** o conteúdo do `persona.md` do especialista, por exemplo [o Operacional](agents/registry/operacional/persona.md). Todos os de fábrica cabem no limite de 8.000 caracteres.
3. Use o nome e a descrição do `agent.json` da mesma pasta.

O recurso depende da licença e das regras da sua empresa.

## Problemas comuns

<details>
<summary><b>A ferramenta não se comporta como o AgentOS</b></summary>

Confira se o terminal está dentro da pasta que contém o arquivo `AGENTS.md` e se você aceitou confiar nela. Feche e abra de novo. Se persistir, escreva: "Leia o arquivo AGENTS.md e siga as instruções".
</details>

<details>
<summary><b>O setup não consegue gravar o perfil</b></summary>

Aceite o pedido de permissão. No Codex, se você baixou o ZIP, a pasta pode abrir só para leitura: digite `/permissions` e libere a edição.
</details>

<details>
<summary><b>Comando não encontrado depois de instalar</b></summary>

Feche o terminal e abra outro.
</details>

<details>
<summary><b>O Gemini CLI diz que o cliente não é mais suportado</b></summary>

Contas pessoais migraram para o Antigravity CLI. Instale-o e use a mesma pasta.
</details>

<details>
<summary><b>Como atualizo o AgentOS?</b></summary>

Com Git, rode `git pull`. Sem Git, baixe o novo ZIP e copie para ele as pastas `agents/user` e `.agentos` (que é oculta).
</details>

<details>
<summary><b>Eu já usava uma versão anterior</b></summary>

Seu perfil continua valendo. Os arquivos antigos em `.claude/agents/` não são mais usados. Se você não tiver outros agentes ali, pode apagá-los.
</details>

## Como funciona

```mermaid
flowchart LR
    voce([Você]) --> os[AgentOS]
    perfil[(Seu perfil)] -.-> os
    os --> esp[Especialista]
    os -->|falta alguém| criar[Criador]
    criar -->|5 perguntas| esp
    esp --> entrega([Resultado])
```

O AgentOS é só texto: não há servidor, chave de API própria nem programa em segundo plano. A conversa é processada pela ferramenta que você escolheu, segundo os termos dela.

<details>
<summary><b>Estrutura do repositório</b></summary>

```
AGENTS.md            Instruções principais, lidas por todas as ferramentas
.agents/skills/      Comandos e skills do time, no padrão aberto Agent Skills
docs/                Guia de skills e MCPs
agents/registry/     Especialistas de fábrica
agents/user/         Especialistas criados ou personalizados por você
.agentos/            Seu perfil (pessoal, fora do Git)

CLAUDE.md, .claude/  Adaptadores para o Claude Code
.gemini/             Adaptador para o Gemini CLI
```

Para mudar um comando, edite apenas o arquivo em `.agents/skills/`: os adaptadores só apontam para ele.
</details>

## Contribuir

Encontrou um problema ou tem uma ideia? [Abra uma issue](https://github.com/ppablobr/agentos/issues) ou envie um pull request.

Distribuído sob a [licença MIT](LICENSE). As skills `docx`, `xlsx`, `pptx` e `pdf` são da Anthropic, sob a licença Apache 2.0.
