<p align="center">
  <a href="https://ppablobr.github.io/agentos/"><img src="assets/banner.svg" alt="AgentOS, um time de especialistas em IA para quem não programa. Exemplo: você pede um checklist de carga e o especialista Operacional responde com itens de conferência." width="100%"></a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-6bcbf7?style=flat-square&labelColor=071129"></a>
  <img alt="Idioma: português do Brasil" src="https://img.shields.io/badge/idioma-pt--BR-364868?style=flat-square&labelColor=071129">
</p>

<h1 align="center">AgentOS — agentes de IA em português</h1>

<p align="center">Coloque a IA para trabalhar em um processo da sua área, sem programar.</p>

<p align="center">
  <a href="https://ppablobr.github.io/agentos/pt-br/#casos"><b>Experimentar no site</b></a> ·
  <a href="#comece-em-3-passos">Começar</a> ·
  <a href="#o-que-você-pode-pedir">O que pedir</a> ·
  <a href="#seus-dados">Seus dados</a> ·
  <a href="#problemas-comuns">Ajuda</a> ·
  <a href="CHANGELOG.md">Novidades</a>
</p>

O **AgentOS** reúne oito especialistas em IA em uma pasta que você abre no Claude, no ChatGPT com Codex, no Antigravity ou no GitHub Copilot. Você pode criar outros especialistas e adaptar os que já vêm com o projeto.

Você conta como faz uma tarefa hoje. O AgentOS monta o passo a passo, testa com casos que você já resolveu e deixa pronto para usar com uma frase. **A IA prepara, e você aprova.**

## Veja como é

Chegou uma reclamação na loja. Você cola a mensagem na conversa:

> Comprei uma luminária, pedido 1042, e veio cobrada duas vezes no cartão! Quero meu dinheiro de volta. Marina

**O AgentOS confere o pedido e as regras da empresa:**

> Marina tem razão: o pedido 1042 foi cobrado 2 vezes.
>
> **Proposta:** devolver R$ 189,90. O valor está dentro do seu limite de aprovação.
>
> Posso registrar a devolução?

**Você:** sim

> Pronto, registrei. Aqui está a resposta para você enviar:
>
> *"Olá, Marina! Você tem razão, a luminária foi cobrada duas vezes. Pedimos desculpas. Já registramos a devolução de R$ 189,90, que aparece no seu cartão em até 10 dias úteis."*

Esse exemplo vem junto, com dados inventados, para você experimentar. A mesma ideia serve para atas, relatórios, conferências, cobranças e o que mais você repete no trabalho ou em um projeto pessoal.

[Experimente os casos de estoque, reunião e atendimento no navegador](https://ppablobr.github.io/agentos/pt-br/#casos) ou [consulte as cinco reclamações e as decisões esperadas](https://ppablobr.github.io/agentos/pt-br/guia/#casos).

## Comece em 3 passos

O AgentOS é uma pasta que você abre dentro de um aplicativo de IA. Você só vai baixar, abrir e conversar.

### 1. Instale um aplicativo de IA

Você precisa de **um** destes. Se a empresa já paga algum, use esse. Se não tem nenhum, vá de **Antigravity**, que funciona com uma conta Google gratuita.

| Aplicativo | Conta necessária | Baixar |
|:--|:--|:--|
| **Claude** (Anthropic) | Paga: Pro, Max, Team ou Enterprise | [Windows e Mac](https://claude.com/download) |
| **ChatGPT**, com o Codex (OpenAI) | Plus ou superior. Nos planos Free e Go, pode ainda não estar liberado: prefira o Antigravity | [Windows e Mac](https://chatgpt.com/download/) |
| **Antigravity** (Google) | Google, inclusive gratuita | [Windows e Mac](https://antigravity.google/download) |
| **GitHub Copilot** (Microsoft) | Assinatura do GitHub Copilot. Exige também o [Git](https://git-scm.com/downloads) | [Windows e Mac](https://github.com/features/ai/github-app) |

Os planos mudam: confira na página oficial antes de pagar. Instale, abra e entre na sua conta.

**Atenção ao nome Copilot:** o da tabela é o GitHub Copilot, feito para programadores. O Copilot do Teams, do Word e do Excel é outro e não abre pastas: [veja o que dá para fazer com ele](docs/outras-formas-de-usar.md#microsoft-365-copilot).

### 2. Baixe o AgentOS

1. **[Clique aqui para baixar](https://github.com/ppablobr/agentos/archive/refs/heads/main.zip)**. Vem um arquivo chamado `agentos-main.zip`.
2. Abra a pasta Downloads e extraia o arquivo:
   - **Windows:** clique nele com o botão direito e escolha **Extrair Tudo**.
   - **Mac:** dê dois cliques nele. Se só aparecer a pasta `agentos-main`, o Mac já extraiu para você.
3. Mova a pasta `agentos-main` para Documentos.

> [!IMPORTANT]
> Abra a pasta e veja se o arquivo `README` aparece logo dentro. Se aparecer só outra pasta `agentos-main`, a certa é essa de dentro.

Sua empresa já tem o AgentOS dela? Não baixe daqui: peça o acesso a quem cuida dele.

### 3. Abra a pasta e converse

No aplicativo que você instalou, abra a pasta `agentos-main`:

| Aplicativo | Onde clicar |
|:--|:--|
| **Claude** | Aba **Code** → ambiente **Local** → **Open folder…** |
| **ChatGPT** | **Codex** na barra lateral → crie um projeto → **Add folder** |
| **Antigravity** | **New Project** → **Add Folder** → **Create** |
| **GitHub Copilot** | **+** ao lado de **Sessions** → **Open local folder** |

- **Não achou o botão?** Os aplicativos mudam de aparência. Pergunte a ele mesmo: "como abro uma pasta do meu computador?"
- **Perguntou onde trabalhar?** Escolha **Local**, que quer dizer "no meu computador".
- **Perguntou se você confia na pasta?** Aceite. É uma confirmação comum, porque a pasta veio da internet.

Agora copie esta frase, cole na conversa e envie:

```
Quero ver o exemplo de tratamento de reclamações
```

**Deu certo se** ele mostrar 5 reclamações e perguntar qual você quer tratar. Responda "1" e siga a conversa. Ele pode pedir permissão para criar arquivos: aceite, porque ele trabalha em uma cópia.

Apareceu outra coisa? Veja [Problemas comuns](#problemas-comuns).

**Gostou? Deixe com a sua cara.** Escreva:

```
Quero configurar o AgentOS
```

São 4 perguntas rápidas, só na primeira vez. Depois, é abrir a mesma pasta e pedir o que precisar.

## O que você pode pedir

Escreva do seu jeito. Estas frases são só exemplos:

| Você quer | Diga, por exemplo |
|:--|:--|
| Colocar a IA em uma tarefa que se repete | "quero implantar IA em um processo" |
| Resolver algo agora | "crie um checklist para a abertura do turno" |
| Entender um problema | "me ajude a entender por que os pedidos atrasam. Faça perguntas" |
| Receber um arquivo pronto | "monte uma planilha de controle de estoque" |
| Guardar um processo para reutilizar | "salve este processo na minha área" |

Não sabe por qual tarefa começar? Diga isso a ele. Uma boa primeira tarefa se repete toda semana, toma tempo e segue quase sempre os mesmos passos.

### Especialistas

Ele chama o especialista certo para cada pedido. Você também pode chamar pelo nome.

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

<details>
<summary><b>Todos os comandos</b></summary>

As frases funcionam em qualquer aplicativo. O atalho é opcional: `/setup` no Claude e no Copilot, `$setup` no Codex.

| Para | Diga | Atalho |
|:--|:--|:--|
| Configurar ou mudar o perfil | "configurar o AgentOS" | `setup` |
| Ver os especialistas | "ver especialistas" | `list-agents` |
| Ativar um do catálogo | "ativar design" | `install design` |
| Desativar | "desativar design" | `uninstall design` |
| Criar um sob medida | "criar um especialista" | `create-agent` |
| Personalizar | "personalizar o operacional" | `evolve` |
| Implantar IA em um processo | "quero implantar IA em um processo" | `implantar` |
| Criar o espaço de uma área ou equipe, procurar ou salvar conhecimento | "salvar este processo na minha área" | `spaces` |
| Enviar o que você fez ou receber o que os outros fizeram | "enviar minhas mudanças", "atualizar o projeto" | `sync` |
</details>

## Seus dados

- **O que você escreve vai para o aplicativo de IA que você escolheu**, segundo as regras dele. O AgentOS não tem servidor e não recebe nada.
- **Dados da empresa ou de clientes:** confirme antes se a empresa permite. Para testar, invente os nomes e os números.
- **Nunca escreva senhas** na conversa.
- **A IA erra.** Confira antes de enviar, pagar ou decidir.

## Em equipe ou em um hackathon

O time pode dividir os mesmos processos e especialistas. Uma pessoa com conhecimento técnico, ou a TI, prepara uma vez, e as outras só usam: [como usar em equipe](docs/em-equipe.md).

## Problemas comuns

<details>
<summary><b>Ele não mostrou as 5 reclamações, ou respondeu algo sem relação</b></summary>

1. Confira se abriu a pasta certa: a que tem o arquivo `README` logo dentro. É a causa mais comum.
2. Confira se aceitou confiar na pasta.
3. Comece uma conversa nova e cole a frase de novo.
4. Se continuar, escreva: "Leia o arquivo AGENTS.md e siga as instruções".
</details>

<details>
<summary><b>Ele diz que não consegue gravar ou salvar</b></summary>

Aceite quando ele pedir permissão. No Codex, a pasta baixada pode abrir só para leitura: mude a permissão no seletor abaixo da caixa de mensagem.
</details>

<details>
<summary><b>Não consigo instalar no computador da empresa</b></summary>

Peça à TI para instalar o aplicativo. O AgentOS é só uma pasta, sem instalador. Para criar arquivos de Excel, Word, PowerPoint e PDF, a IA pode precisar de outros programas, como Python, Node.js e LibreOffice. Ela é orientada a pedir a sua autorização antes de instalar.
</details>

<details>
<summary><b>Minha empresa só tem o Copilot do Teams e do Word</b></summary>

Ele não abre pastas do computador, mas dá para levar um especialista por vez: [veja como](docs/outras-formas-de-usar.md#microsoft-365-copilot).
</details>

<details>
<summary><b>Como atualizo o AgentOS?</b></summary>

Veja [o que mudou em cada versão](CHANGELOG.md).

Baixe o novo arquivo, extraia e copie da pasta antiga para a nova:

- `agents/user`, com os especialistas que você criou e os ajustes do time
- `spaces`, com os processos e o conhecimento das áreas
- `output`, com os seus trabalhos
- `.agentos`, com o seu perfil e os seus ajustes pessoais
- as pastas dos processos que você criou, em `.agents/skills`

As pastas que começam com ponto ficam escondidas: [veja como mostrá-las](docs/skills-e-mcps.md#o-que-é-compartilhado-e-o-que-é-pessoal). Guarde a pasta antiga até conferir que está tudo na nova.

Se a sua empresa tem o AgentOS dela, basta pedir "atualize o projeto".
</details>

<details>
<summary><b>Eu já usava uma versão anterior</b></summary>

Seu perfil continua valendo. Os arquivos antigos em `.claude/agents/` não são mais usados. Se você não tiver outros agentes ali, pode apagá-los.
</details>

Não achou a resposta? [Conte o que aconteceu](https://github.com/ppablobr/agentos/issues). É preciso ter uma conta gratuita no GitHub.

## Para ir além

- [Usar em equipe](docs/em-equipe.md): dividir processos com o time e organizar um hackathon
- [Ensinar padrões e conectar sistemas](docs/skills-e-mcps.md): modelos da empresa, Notion, banco de dados
- [Plugins](docs/plugins.md): pacotes prontos para conectar e-mail e agenda ou ajudar na sua área
- [Outras formas de usar](docs/outras-formas-de-usar.md): terminal e Microsoft 365 Copilot
- [Como funciona por dentro](docs/como-funciona.md): para curiosos e para quem quer contribuir

## Contribuir

Encontrou um problema ou tem uma ideia? [Abra uma issue](https://github.com/ppablobr/agentos/issues) ou envie um pull request. Cada um passa por uma verificação automática (`python3 .github/scripts/verificar.py`), e os de colaboradores externos são revisados e aceitos por uma pessoa.

Distribuído sob a [licença MIT](LICENSE). As skills `docx`, `xlsx`, `pptx` e `pdf` são da Anthropic, sob a licença Apache 2.0.
