---
name: evolve
description: Personaliza um especialista existente do AgentOS, mudando tom, contexto da empresa ou metodologia. Use quando o usuário quiser melhorar, ajustar, adaptar ou evoluir um especialista ou agente.
---

# Personalizar um especialista

1. Se `.agentos/profile.json` não existir, siga antes `.agents/skills/setup/SKILL.md`.
2. Se o usuário não disse qual, liste os ativos e pergunte. Para criar um novo, siga `.agents/skills/create-agent/SKILL.md`; para desativar, `.agents/skills/uninstall/SKILL.md`.
3. Pergunte o que ele quer mudar, com exemplos: incluir contexto da empresa ou do setor, ajustar o tom, adotar uma metodologia, corrigir algo que não está bom.
4. Leia a definição atual: `agents/user/[id]/persona.md` se existir; senão, `agents/registry/[id]/persona.md`.
5. Explique em tópicos o que vai mudar e peça confirmação.
6. Grave em `agents/user/[id]/`:
   - Se a pasta não existir, copie `persona.md` e `agent.json` de `agents/registry/[id]/` e troque `"origin"` para `"user"`.
   - Aplique as mudanças em `persona.md`. **Não edite** `agents/registry/`.

A versão em `agents/user/` passa a valer na hora. Termine com: "Pronto! [O que mudou]. Quer testar agora? Me faça uma pergunta que você mandaria para ele."

## Ao escrever a persona

Mantenha a estrutura atual e garanta identidade clara, escopo (o que faz e o que não faz), tom consistente, exemplos concretos e quando indicar outro especialista. Não inclua senhas nem dados confidenciais: `agents/user/` pode ser compartilhado com o time.
