# AgentOS

**Um sistema operacional de agentes de IA para profissionais — extensível, personalizável e sem necessidade de programar.**

O AgentOS transforma o Claude Code em uma plataforma completa de especialistas em IA. Vem com 8 agentes prontos para usar — e você pode instalar novos, criar especialistas sob medida para a sua realidade ou personalizar os existentes. Tudo por conversa, em português.

---

## O que é o AgentOS?

Imagine ter acesso a um time de especialistas disponíveis 24 horas, prontos para te ajudar com qualquer demanda profissional. O AgentOS faz isso usando Inteligência Artificial.

Você conversa normalmente — em português — e o sistema identifica qual especialista é o mais adequado para te ajudar. É como ter um assistente que conhece o especialista certo para cada situação.

O diferencial é que o AgentOS é **extensível como uma loja de apps**: você começa com os especialistas prontos, instala outros do catálogo, e pode criar novos especialistas sob medida para a sua empresa ou área — sem escrever uma linha de código.

**Exemplos do que você pode fazer:**

> *"Preciso criar um plano estratégico para o próximo trimestre"*

> *"Me ajuda a levantar os requisitos para um novo sistema de RH"*

> *"Quero estruturar o roadmap do meu produto para 2026"*

> *"Cria um processo de onboarding para novos colaboradores"*

---

## Especialistas disponíveis

O AgentOS vem com 8 especialistas prontos. Você escolhe quais ativar no setup — e pode instalar, remover ou criar novos a qualquer momento.

| Especialista | O que faz |
|---|---|
| 🔍 **Pesquisa** | Levanta informações, analisa dados, sintetiza fontes |
| 📋 **Requisitos** | Mapeia necessidades, entrevista stakeholders, documenta requisitos |
| 🧭 **Estratégico** | Visão de longo prazo, OKRs, análise de mercado, posicionamento |
| 🗺️ **Tático** | Planos de ação, priorização, roadmaps de médio prazo |
| ⚙️ **Operacional** | Processos, checklists, relatórios, execução do dia a dia |
| 📦 **Produto** | PRDs, user stories, backlog, métricas de produto |
| 🎨 **Design** | Personas, jornada do usuário, UX research, conceitos visuais |
| 📊 **Projetos** | Cronogramas, riscos, stakeholders, status reports |

---

## Instalação

Siga os passos abaixo. Leva menos de 10 minutos.

### Passo 1 — Instale o Git

O Git é um programa para baixar e gerenciar código. Se você ainda não tem:

- **Windows:** Baixe e instale em [git-scm.com/download/win](https://git-scm.com/download/win)
  - Durante a instalação, clique em "Next" em todas as telas — as configurações padrão funcionam bem
- **Mac:** Abra o Terminal e execute `git --version`. Se o Git não estiver instalado, o Mac vai te perguntar se quer instalar automaticamente
- **Linux:** Execute `sudo apt install git` no terminal

> **Como verificar se deu certo:** Abra o terminal e digite `git --version`. Se aparecer algo como `git version 2.x.x`, está funcionando.

---

### Passo 2 — Instale o Claude Code

O Claude Code é o programa que roda o AgentOS. É gratuito para começar.

1. Acesse [claude.ai/code](https://claude.ai/code) e faça o download
2. Siga as instruções de instalação para o seu sistema operacional
3. Faça login com sua conta Anthropic (ou crie uma gratuitamente)

> **Não tem conta?** Acesse [claude.ai](https://claude.ai) e clique em "Sign up" para criar uma conta gratuita.

---

### Passo 3 — Baixe o AgentOS

Abra o terminal (no Mac: `Cmd + Espaço`, digite "Terminal"; no Windows: tecle `Win`, digite "cmd") e execute:

```bash
git clone https://github.com/seu-usuario/agentos.git
cd agentos
```

> **O que isso faz:** Cria uma pasta chamada `agentos` no seu computador com todos os arquivos necessários.

---

### Passo 4 — Abra no Claude Code

Ainda no terminal, dentro da pasta `agentos`, execute:

```bash
claude .
```

O Claude Code vai abrir. Você verá uma tela de chat.

---

### Passo 5 — Faça o setup

No chat do Claude Code, digite:

```
/setup
```

O AgentOS vai iniciar uma conversa guiada e te perguntar:
- Seu nome
- Seu cargo ou função
- Um pouco sobre o seu trabalho e desafios

Com base nas suas respostas, ele vai sugerir quais especialistas fazem mais sentido para você. Você escolhe quais ativar — pode ser um, alguns ou todos.

> **Pronto!** Após o setup, seu AgentOS está configurado e pronto para usar.

---

## Como usar

Depois do setup, é só conversar naturalmente. Alguns exemplos:

**Planejamento estratégico:**
> "Preciso definir os OKRs do meu time para 2026"

**Gestão de projetos:**
> "Me ajuda a criar um cronograma para o lançamento do produto em junho"

**Processos:**
> "Quero criar um processo de revisão mensal de resultados para a minha equipe"

**Produto:**
> "Preciso escrever o PRD de uma nova funcionalidade de pagamento"

**Pesquisa:**
> "Pesquisa quais são as principais tendências de gestão de pessoas em 2025"

O AgentOS entende o que você precisa e conecta você ao especialista certo. Se a demanda envolver mais de um especialista, ele coordena entre eles automaticamente.

---

## Gerenciando seus especialistas

O AgentOS trata agentes como apps instaláveis. Você pode instalar, remover e criar especialistas sem nenhum conhecimento técnico.

### Ver seus especialistas

```
/agents
```

Lista os especialistas ativos e os disponíveis para instalar.

### Instalar um especialista

```
/install design
```

Instala um especialista do catálogo. O AgentOS mostra uma descrição e pede confirmação antes de instalar.

### Remover um especialista

```
/uninstall design
```

Remove um especialista. Agentes que você criou têm sua definição preservada e podem ser reinstalados.

### Criar um especialista personalizado

```
/create-agent
```

Lança o **Criador de Agentes** — um meta-especialista que te guia com 5 perguntas simples e gera um novo agente sob medida para a sua realidade. Não é preciso saber nada de tecnologia.

Você também pode dizer naturalmente: *"Preciso de um agente para RH"* ou *"Não tem nenhum especialista para jurídico?"* — o AgentOS detecta a necessidade e inicia o processo automaticamente.

### Personalizar um especialista existente

```
/evolve
```

Adapta o comportamento de um especialista: adiciona contexto da sua empresa, muda o tom, inclui metodologias específicas.

---

## Integração com GitHub (opcional)

Se você usa o GitHub para gerenciar projetos ou código, pode conectar o AgentOS para que os especialistas tenham acesso direto aos seus repositórios.

### Como configurar

**1. Crie um token de acesso no GitHub**

- Acesse [github.com/settings/tokens](https://github.com/settings/tokens)
- Clique em **"Generate new token (classic)"**
- Em "Note", coloque um nome como `AgentOS`
- Em "Expiration", escolha o prazo que preferir
- Em "Select scopes", marque: `repo`, `read:org`
- Clique em **"Generate token"** e copie o token gerado (ele aparece só uma vez)

**2. Configure o token no AgentOS**

Abra o arquivo `.env` na pasta do AgentOS (é um arquivo de texto simples) e adicione:

```
GITHUB_PERSONAL_ACCESS_TOKEN=seu_token_aqui
```

Substitua `seu_token_aqui` pelo token que você copiou.

**3. Teste a integração**

No chat, peça algo como:

> "Quais são os repositórios que tenho no GitHub?"

Se tudo estiver certo, o AgentOS vai listar seus repositórios.

---

## Dúvidas frequentes

**O AgentOS funciona em português?**
Sim. Todo o sistema foi desenvolvido em português brasileiro. Você pode conversar naturalmente.

**Precisa saber programar para usar?**
Não. A instalação requer alguns comandos simples no terminal (todos explicados acima), mas o uso diário é só conversar.

**É gratuito?**
O AgentOS em si é gratuito e open source. O Claude Code usa a API da Anthropic, que tem um plano gratuito. Para uso intenso, pode ser necessário um plano pago.

**Posso usar em equipe?**
Sim. Cada pessoa instala o AgentOS na sua máquina e faz o seu próprio setup. Os especialistas podem ser personalizados para cada usuário ou padronizados para o time.

**E se eu quiser adicionar um especialista que não existe?**
Use o comando `/create-agent`. O Criador de Agentes vai te guiar com 5 perguntas simples e gerar o especialista sob medida. Você também pode simplesmente dizer: *"Preciso de um agente para [área]"* — o AgentOS detecta e inicia o processo automaticamente.

**Como atualizo o AgentOS quando sair uma nova versão?**
Na pasta do AgentOS, execute no terminal:
```bash
git pull
```

---

## Contribuindo

Este projeto é open source. Pull requests são bem-vindos.

---

## Licença

MIT
