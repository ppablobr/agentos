---
name: list-agents
description: Lista os especialistas do AgentOS, ativos e disponíveis. Use quando o usuário quiser ver, listar ou saber quais especialistas ou agentes existem.
---

# Ver especialistas

1. Leia `active_agents` em `.agentos/profile.json`. Se o arquivo não existir, siga `.agents/skills/setup/SKILL.md`.
2. Leia os `agent.json` de `agents/registry/` e `agents/user/`. Mostre cada `id` uma vez só, com ✏️ (personalizado) se ele estiver nos dois ou tiver `ajustes.md` em `agents/user/[id]/` ou `.agentos/agents/[id]/` (fora do Git: confirme pelo terminal). Os que existem apenas em `agents/user/` levam ⭐ (criado pelo usuário). Uma pasta em `agents/user/` sem `agent.json` é só o ajuste de um especialista de fábrica: não a liste à parte nem a trate como erro.
3. Não liste os que têm `"always_installed": true`.

Formato:

```
Seus especialistas ([N] ativos):
✅ 🔍 Pesquisa — Levanta informações, analisa dados e sintetiza fontes

Disponíveis para ativar:
➕ 🎨 Design — Personas, jornada do usuário e UX research
```

Omita a segunda seção se todos estiverem ativos. Termine com: "Para ativar, diga 'ativar design'. Para criar um sob medida, diga 'criar um especialista'."
