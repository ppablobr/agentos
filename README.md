<p align="center">
  <img src="assets/banner.svg" alt="AgentOS, um time de especialistas em IA para quem não programa. Exemplo: você pede um checklist de carga e o especialista Operacional responde com itens de conferência." width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-f4b740?style=flat-square&labelColor=12231f"></a>
  <a href="https://agents.md"><img alt="Padrão AGENTS.md" src="https://img.shields.io/badge/padr%C3%A3o-AGENTS.md-2f6f5e?style=flat-square&labelColor=12231f"></a>
  <a href="https://agentskills.io"><img alt="Padrão Agent Skills" src="https://img.shields.io/badge/padr%C3%A3o-Agent%20Skills-2f6f5e?style=flat-square&labelColor=12231f"></a>
  <img alt="Idioma: português do Brasil" src="https://img.shields.io/badge/idioma-pt--BR-2f6f5e?style=flat-square&labelColor=12231f">
</p>

<p align="center">
  <a href="#comece-em-3-passos"><b>Começar</b></a> ·
  <a href="#coloque-a-ia-em-um-processo">Processos</a> ·
  <a href="#especialistas">Especialistas</a> ·
  <a href="#comandos">Comandos</a> ·
  <a href="#espaços-por-área">Espaços</a> ·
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

Não exige saber programar.

### 1. Instale um aplicativo de IA

Escolha **um**, instale e faça login. Use o que sua empresa já contratou. Não tem nenhum? Comece pelo **Antigravity**, que aceita conta Google gratuita.

| Aplicativo | Conta necessária | Baixar |
|:--|:--|:--|
| **Claude** (Anthropic) | Paga: Pro, Max, Team ou Enterprise | [Windows e Mac](https://claude.com/download) |
| **ChatGPT**, com o Codex (OpenAI) | ChatGPT Plus ou superior. Nos planos Free e Go, o Codex está sendo liberado aos poucos | [Windows e Mac](https://chatgpt.com/download/) |
| **Antigravity** (Google) | Google, inclusive gratuita | [Windows e Mac](https://antigravity.google/download) |
| **GitHub Copilot** (Microsoft) | Assinatura do GitHub Copilot. Exige também o [Git](https://git-scm.com/downloads) | [Windows e Mac](https://github.com/features/ai/github-app) |

Planos mudam: confirme na página oficial antes de contratar. Se a sua empresa usa o Copilot do Teams e do Word, veja [Microsoft 365 Copilot](#microsoft-365-copilot).

<details>
<summary><b>Prefere usar o terminal?</b></summary>

| Ferramenta | Windows (PowerShell) | Mac | Para abrir |
|:--|:--|:--|:--|
| [Claude Code](https://code.claude.com/docs/en/setup) | `irm https://claude.ai/install.ps1 \| iex` | `curl -fsSL https://claude.ai/install.sh \| bash` | `claude` |
| [Codex](https://learn.chatgpt.com/docs/codex/cli) (ChatGPT Plus ou superior) | `irm https://chatgpt.com/codex/install.ps1 \| iex` | `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` | `codex` |
| [Antigravity CLI](https://antigravity.google/docs/install) | `irm https://antigravity.google/cli/install.ps1 \| iex` | `curl -fsSL https://antigravity.google/cli/install.sh \| bash` | `agy` |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) | `winget install GitHub.Copilot` | `brew install --cask copilot-cli` | `copilot` |
| [Gemini CLI](https://geminicli.com/docs/) (só licenças empresariais) | `npm install -g @google/gemini-cli` | `brew install gemini-cli` | `gemini` |

Depois de baixar o AgentOS (passo 2), abra o terminal **dentro da pasta dele**, digite o comando da última coluna, faça login e continue a partir do item 3 do [passo 3](#3-abra-a-pasta-e-peça-o-setup).

- **Windows:** abra a pasta no Explorador de Arquivos, clique com o botão direito e escolha "Abrir no Terminal".
- **Mac:** digite `cd ` no Terminal, arraste a pasta para a janela e tecle Enter.
</details>

### 2. Baixe o AgentOS

> [!IMPORTANT]
> **Sua organização já tem um repositório do AgentOS?** Não baixe o ZIP daqui: clone o repositório dela, com `git clone [endereço do repositório]`, e siga para o passo 3. É nele que está o conhecimento das áreas.

1. **[Baixe o ZIP](https://github.com/ppablobr/agentos/archive/refs/heads/main.zip)**.
2. Extraia. No Windows, clique com o botão direito no arquivo e escolha "Extrair Tudo". No Mac, dê dois cliques.
3. Guarde a pasta `agentos-main` em um lugar fixo, como Documentos.

> [!IMPORTANT]
> A pasta certa é a que tem o arquivo `README.md` logo dentro. No Windows, a extração costuma criar uma `agentos-main` dentro de outra: use a de dentro.

Se você usa Git, pode clonar: `git clone https://github.com/ppablobr/agentos.git`

### 3. Abra a pasta e peça o setup

1. Abra a pasta no aplicativo:

   | Aplicativo | Onde clicar |
   |:--|:--|
   | **Claude** | Aba **Code** → ambiente **Local** → **Open folder…** |
   | **ChatGPT** | **Codex** na barra lateral → crie um projeto → **Add folder** |
   | **Antigravity** | **New Project** → **Add Folder** → **Create** |
   | **GitHub Copilot** | **+** ao lado de **Sessions** → **Open local folder** |

2. Se perguntar onde trabalhar, escolha **Local**, e não nuvem nem *worktree*.
3. Se perguntar se você confia na pasta, aceite.
4. Escreva na conversa:

   ```
   Quero configurar o AgentOS
   ```

**Deu certo se** ele der as boas-vindas e perguntar o seu nome. São 4 perguntas rápidas e a escolha dos especialistas. Ele pede permissão para criar o espaço da sua área e gravar o seu perfil: aceite.

Se ele responder outra coisa, veja [Problemas comuns](#problemas-comuns).

> [!WARNING]
> O que você escreve é processado pela ferramenta de IA que você escolheu. Antes de usar dados pessoais ou da empresa, confira se a política da empresa permite. Para testar, use dados fictícios.

### Primeiros pedidos para testar

- "Crie um checklist para a abertura do turno"
- "Monte um cronograma para trocar o fornecedor de embalagens em 60 dias"
- "Me ajude a entender por que os pedidos atrasam. Faça perguntas"

Nos próximos dias, abra a mesma pasta e peça o que precisar. O setup é só uma vez.

## Coloque a IA em um processo

Um bom começo é uma tarefa que você repete toda semana. Diga "quero implantar IA em um processo" e o AgentOS conduz 5 etapas: escolher, mapear, montar, testar com casos que você já resolveu e medir o resultado. A IA prepara, e uma pessoa aprova o que envolve dinheiro, sistemas ou clientes.

**Veja funcionando antes, com dados fictícios.** Escreva:

```
Quero ver o exemplo de tratamento de reclamações
```

Ele acha o pedido do cliente, confere as regras da empresa, propõe a solução, faz o ajuste depois do seu sim e escreve a resposta. [Conheça o exemplo](exemplos/tratar-reclamacoes/README.md).

## Especialistas

| Especialista | Chame para |
|:--|:--|
| ⚙️ **Operacional** | Padronizar processos, criar checklists, relatórios e rotinas |
| 📊 **Projetos** | Montar cronogramas, prever riscos, informar o andamento aos envolvidos |
| 📋 **Requisitos** | Entender um problema, preparar entrevistas, documentar o que é preciso |
| 🔍 **Pesquisa** | Levantar informações, analisar dados, comparar opções |
| 🗺️ **Tático** | Transformar metas em plano de ação e definir prioridades |
| 🧭 **Estratégico** | Pensar no longo prazo, definir objetivos e metas, analisar o mercado |
| 📦 **Produto** | Descrever um produto ou sistema, organizar o que fazer primeiro, medir resultados |
| 🎨 **Design** | Entender o usuário, mapear a experiência dele, propor melhorias |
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
| Implantar IA em um processo | "quero implantar IA em um processo" | `implantar` |
| Criar uma área ou squad, procurar ou salvar conhecimento | "salvar este processo na minha área" | `spaces` |
| Enviar o que você fez ou receber o que os outros fizeram | "enviar minhas mudanças", "atualizar o projeto" | `sync` |

## Espaços por área

No setup, você cria ou entra no espaço da sua área. É ali que o AgentOS procura antes de responder e onde ele guarda, com o seu sim, o que vale reutilizar.

```
spaces/knowledge/
├── operacional/
│   ├── README.md         o que a área faz e o que há nela
│   ├── processos/
│   ├── queries/
│   ├── conhecimento/
│   └── squads/
│       └── desempenho/   mesma estrutura
├── estrategia/           criada quando alguém da área fizer o setup
└── entre-areas/          processos que passam por mais de uma área
output/                   análises pontuais, uma pasta por trabalho
```

| | O que guardar | Quem vê |
|:--|:--|:--|
| `spaces/` | Processos, queries, regras, glossário | Todos com acesso ao projeto |
| `output/` | Arquivos de análises, que podem ter dados sensíveis | Só você: fica fora do Git |

Peça, por exemplo: "documente este processo e salve na minha área", "o que o time de Estratégia já tem sobre metas?" ou "me guie no processo de lançamento, que passa por Operações e Estratégia".

### Compartilhar na organização

1. Crie um repositório **privado** e vazio na conta da sua organização.
2. Uma pessoa envia o AgentOS para ele:

   ```bash
   git clone https://github.com/ppablobr/agentos.git
   cd agentos
   git remote rename origin agentos
   git remote add origin [endereço do repositório privado]
   git push -u origin main
   ```

3. As outras pessoas recebem acesso ao repositório, clonam com `git clone [endereço do repositório privado]` e fazem o próprio setup. Quem é de uma área nova cria a dela; quem é de uma que já existe entra e aproveita o que há.
4. Para enviar o que você documentou, peça "envie as mudanças da minha área para o repositório". Para receber o que os outros fizeram, "atualize o projeto".

> [!WARNING]
> Não use fork: o fork de um repositório público também é público. E, se compartilhar por ZIP, tire antes as pastas `output/` e `.agentos/`.

## Skills e MCPs

O time pode ir além dos especialistas:

| | O que é | Exemplo | Como compartilhar |
|:--|:--|:--|:--|
| **Skill** | Um passo a passo que a IA segue | O padrão de relatório da empresa | Fica em `.agents/skills/` e vai junto com o projeto |
| **MCP** | Uma conexão com outro sistema | Notion, GitHub, banco de dados | Cada pessoa conecta o seu, porque usa o próprio login |

O AgentOS já vem com skills para **Excel, Word, PowerPoint e PDF**. É só pedir o arquivo. Se faltar algum programa no computador, a IA explica e pede autorização para instalar.

**[Como adicionar skills e MCPs em cada ferramenta](docs/skills-e-mcps.md)**

## Em equipe ou em um hackathon

**Antes do evento**

- [ ] Definir uma ferramenta por grupo e confirmar que todos têm conta e conseguem fazer login
- [ ] Testar a instalação em um computador da empresa: proxy, antivírus ou falta de permissão podem bloquear os instaladores
- [ ] Combinar com TI e jurídico quais dados podem ser usados. Na dúvida, usar dados fictícios

**Durante o evento**

1. Cada pessoa faz o próprio setup.
2. O grupo descreve o problema para o **Requisitos** e mapeia o processo com o **Operacional**.
3. Com o problema claro, o grupo cria um especialista próprio.

> [!TIP]
> Para compartilhar um especialista que você criou, envie a pasta dele, que fica em `agents/user/`. Quem receber coloca no mesmo lugar e diz "ativar [nome]". Times que usam Git podem versionar essa pasta.

## Microsoft 365 Copilot

O Microsoft 365 Copilot (Teams, Word) não abre pastas do computador, então o setup não roda nele. Mas dá para levar um especialista por vez:

1. No Microsoft 365 Copilot, crie um agente pelo [Agent Builder](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/copilot-studio-lite-build).
2. Na aba **Configurar**, cole em **Instruções** o conteúdo do `persona.md` do especialista, por exemplo [o Operacional](agents/registry/operacional/persona.md). Todos os de fábrica cabem no limite de 8.000 caracteres.
3. Use o nome e a descrição do `agent.json` da mesma pasta.

O recurso depende da licença e das regras da sua empresa.

## Problemas comuns

<details>
<summary><b>A ferramenta não se comporta como o AgentOS</b></summary>

1. Confira se você abriu a pasta certa: a que tem o arquivo `README.md` logo dentro. É a causa mais comum.
2. Confira se você aceitou confiar na pasta.
3. Comece uma conversa nova.
4. Se persistir, escreva: "Leia o arquivo AGENTS.md e siga as instruções".
</details>

<details>
<summary><b>O setup não consegue gravar o perfil</b></summary>

Aceite o pedido de permissão. No Codex, se você baixou o ZIP, a pasta pode abrir só para leitura: mude a permissão no seletor abaixo da caixa de mensagem ou, no terminal, digite `/permissions`.
</details>

<details>
<summary><b>Não consigo instalar no computador da empresa</b></summary>

Peça à TI para instalar o aplicativo ou liberar o seu usuário. O AgentOS em si é uma pasta, sem instalador. Só as skills de Excel, Word, PowerPoint e PDF trazem scripts e podem precisar de programas como Python, Node.js e LibreOffice. A IA é orientada a pedir autorização antes de instalar qualquer um.
</details>

<details>
<summary><b>O terminal diz que o comando não foi encontrado</b></summary>

Feche o terminal e abra outro.
</details>

<details>
<summary><b>O Gemini CLI diz que o cliente não é mais suportado</b></summary>

Contas pessoais migraram para o Antigravity CLI. Instale-o e use a mesma pasta.
</details>

<details>
<summary><b>Como atualizo o AgentOS?</b></summary>

Com Git, peça "atualize o projeto" ou rode `git pull`. Se a sua organização tem um [repositório próprio](#compartilhar-na-organização), quem o criou roda `git pull --no-rebase --no-edit agentos main` e depois `git push`; as demais rodam só `git pull`. Sem Git, baixe o novo ZIP e copie da pasta antiga para a nova:

- `agents/user`, com os especialistas que você criou e os ajustes do time
- `spaces`, com o conhecimento das áreas
- `output`, com os seus trabalhos
- `.agentos`, com o seu perfil e os seus ajustes pessoais
- as skills que você adicionou em `.agents/skills`

As pastas que começam com ponto são ocultas: [veja como mostrá-las](docs/skills-e-mcps.md#o-que-é-compartilhado-e-o-que-é-pessoal).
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
    spaces[(Espaços por área)] <--> os
    os --> esp[Especialista]
    os -->|falta alguém| criar[Criador]
    criar -->|5 perguntas| esp
    esp --> entrega([Resultado])
```

O AgentOS é um conjunto de instruções em texto, mais os scripts das skills de Excel, Word, PowerPoint e PDF. Não há servidor, chave de API própria nem programa em segundo plano. A conversa é processada pela ferramenta que você escolheu, segundo os termos dela.

<details>
<summary><b>Estrutura do repositório</b></summary>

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
```

Para mudar um comando, edite apenas o arquivo em `.agents/skills/`: os adaptadores só apontam para ele.
</details>

## Contribuir

Encontrou um problema ou tem uma ideia? [Abra uma issue](https://github.com/ppablobr/agentos/issues) ou envie um pull request. Cada um passa por uma verificação automática (`python3 .github/scripts/verificar.py`), e os de colaboradores externos são revisados e aceitos por uma pessoa.

Distribuído sob a [licença MIT](LICENSE). As skills `docx`, `xlsx`, `pptx` e `pdf` são da Anthropic, sob a licença Apache 2.0.
