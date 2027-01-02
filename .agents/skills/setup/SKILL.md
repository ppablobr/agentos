---
name: setup
description: Configura o AgentOS pela primeira vez ou reconfigura o perfil do usuário. Use quando o usuário pedir setup, configurar, instalar ou começar a usar o AgentOS, ou quando .agentos/profile.json não existir.
---

# Setup do AgentOS

Configure o AgentOS de forma guiada e acolhedora, sem linguagem técnica. Faça uma pergunta por vez e espere a resposta. Se o usuário já informou algo, não pergunte de novo.

Se `.agentos/profile.json` já existir, mostre o perfil atual e pergunte o que ele quer mudar. Altere só isso.

## 1. Perguntas

1. "Olá! Seja bem-vindo ao AgentOS. Vou configurar seu time de especialistas em IA em menos de 5 minutos. Qual é o seu nome?"
2. "Qual é o seu cargo ou função? Por exemplo: analista de operações, gerente de projetos, supervisor..."
3. "Em qual área você atua e o que mais toma o seu tempo no dia a dia? Não precisa incluir nada confidencial."
4. "Dentro dessa área, você faz parte de alguma equipe menor? Se não, é só dizer 'não'." (é o squad)

Se for para um projeto pessoal, o projeto faz o papel da área: pergunte qual é e o que mais toma tempo nele, e pule a pergunta 4.

## 2. Espaço da área

Siga "Criar ou entrar em uma área ou squad" em `.agents/skills/spaces/SKILL.md`. A resposta do usuário já é a confirmação para criar a área e o squad que ele citou; pergunte só se já houver um parecido. O perfil é gravado no passo 4.

Diga em uma linha o que foi criado ou o que já existe ali.

## 3. Escolha dos especialistas

Leia `agents/registry/*/agent.json`, ignorando os que têm `"always_installed": true`. Mostre todos com emoji, nome e descrição, marcando com ✅ os que você sugere para o perfil e dizendo por quê em uma linha. Se houver em `agents/user/` especialistas que não estão no catálogo, inclua-os com ⭐.

> "Quais você quer ativar? Na dúvida, diga 'sugeridos'. Dá para mudar depois."

## 4. Gravação

A escolha do usuário já é a confirmação. Crie `.agentos/profile.json` (e a pasta, se preciso) em UTF-8:

```json
{
  "name": "[nome]",
  "role": "[cargo]",
  "context": "[área e desafios, em 1 ou 2 frases]",
  "area": "[pasta da área]",
  "squad": "[pasta do squad, ou null]",
  "active_agents": ["operacional", "projetos"],
  "setup_date": "[AAAA-MM-DD]",
  "version": "3.0"
}
```

Em `active_agents` vão os `id` dos escolhidos. Não é preciso copiar os arquivos deles. Depois, releia o arquivo para confirmar que foi gravado.

Se a gravação falhar, não diga que o setup terminou. Explique em linguagem simples que falta liberar a edição de arquivos nesta pasta, diga onde fazer isso na ferramenta em uso e tente de novo quando o usuário avisar.

## 5. Finalização

> "Tudo pronto, [Nome]! Você tem [N] especialistas: [lista].
>
> Quando criarmos algo que vale reutilizar, eu ofereço guardar no espaço da sua área.
>
> Por onde você quer começar?
> 1. **Ver um exemplo** funcionando: uma reclamação de cliente, com dados inventados
> 2. **Colocar a IA em um processo** seu, algo que você repete toda semana
> 3. **Pedir algo agora**, como '[exemplo real, tirado dos example_requests de um especialista ativo e adaptado ao contexto]'"

Se escolher 1 ou 2, siga `.agents/skills/implantar/SKILL.md`. Se ele já viu o exemplo nesta conversa, ofereça só as outras duas.
