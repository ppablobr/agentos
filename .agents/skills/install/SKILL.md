---
name: install
description: Ativa um especialista do catálogo do AgentOS. Use quando o usuário pedir para instalar, ativar ou adicionar um especialista ou agente que já existe.
---

# Ativar um especialista

1. Se `.agentos/profile.json` não existir, siga `.agents/skills/setup/SKILL.md`.
2. Identifique o especialista pelo id ou por parte do nome, em `agents/registry/` e `agents/user/`. Uma pasta em `agents/user/` sem `agent.json` é só o ajuste de um especialista de fábrica: use os dados do catálogo. Se o usuário não disse qual, liste os que não estão ativos e pergunte.
3. Se não existir, mostre os disponíveis e ofereça criar um sob medida (`.agents/skills/create-agent/SKILL.md`).
4. Se já estiver em `active_agents`, avise e ofereça personalizá-lo (`.agents/skills/evolve/SKILL.md`).
5. Caso contrário, adicione o `id` a `active_agents`, sem mexer no resto do perfil.

O pedido do usuário já é a confirmação. Termine com: "Pronto! O [Emoji] **[Nome]** está ativo. Experimente: '[um dos example_requests]'."
