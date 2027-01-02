---
name: uninstall
description: Desativa um especialista do AgentOS sem apagar a definição dele. Use quando o usuário pedir para desinstalar, desativar ou remover um especialista ou agente.
---

# Desativar um especialista

1. Leia `active_agents` em `.agentos/profile.json`. Se o usuário não disse qual desativar, liste os ativos e pergunte.
2. Se o especialista não estiver ativo, avise e pare.
3. Se for o único ativo, avise que ele ficará sem especialistas e peça confirmação.
4. Remova o `id` de `active_agents`, sem mexer no resto do perfil. **Nunca apague** arquivos de `agents/registry/`, `agents/user/` ou `.agentos/agents/`.

Termine com: "Feito. O [Emoji] **[Nome]** foi desativado. Seus especialistas ativos: [lista]. Para trazê-lo de volta, diga 'ativar [id]'."
