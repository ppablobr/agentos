---
name: evolve
description: Personaliza um especialista existente do AgentOS, mudando tom, contexto da empresa ou metodologia. Use quando o usuário quiser melhorar, ajustar, adaptar ou evoluir um especialista ou agente.
---

# Personalizar um especialista

1. Se `.agentos/profile.json` não existir, siga antes `.agents/skills/setup/SKILL.md`.
2. Se o usuário não disse qual, liste os ativos e pergunte. Para criar um novo, siga `.agents/skills/create-agent/SKILL.md`; para desativar, `.agents/skills/uninstall/SKILL.md`.
3. Pergunte o que ele quer mudar, com exemplos: incluir contexto da empresa ou do setor, ajustar o tom, adotar uma metodologia, corrigir algo que não está bom.
4. Pergunte: "Essa mudança é só para você ou para o time todo?" Se ele já disse, não pergunte. Na dúvida, é só para ele.
5. Leia a definição atual: a base e os ajustes, na ordem descrita em "Como acionar um especialista" no `AGENTS.md`.
6. Explique em tópicos o que vai mudar e para quem, e peça confirmação.
7. Grave:

   | Mudança | Onde |
   |---|---|
   | Só para o usuário | `.agentos/agents/[id]/ajustes.md` (fora do Git) |
   | Para o time, especialista de fábrica | `agents/user/[id]/ajustes.md` |
   | Para o time, especialista criado (só existe em `agents/user/`) | direto em `agents/user/[id]/persona.md` |

   **Não edite** `agents/registry/` nem copie a persona de fábrica: é por lê-la sempre do catálogo que o usuário recebe as melhorias.

Vale na hora. Termine com: "Pronto! [O que mudou e para quem]. Quer testar agora? Me faça uma pergunta que você mandaria para ele." Se foi para o time, diga que os outros recebem quando ele pedir "envie as mudanças".

## Ao escrever os ajustes

Registre só o que muda em relação à base, uma instrução completa por linha. Se o arquivo já existir, atualize-o: troque a linha que mudou em vez de acumular instruções contraditórias.

```markdown
# Ajustes: [Nome do especialista]

- Responda em no máximo 10 linhas, a menos que peçam detalhes.
- Todo checklist termina com o campo "Conferido por".
```

Não inclua senhas nem dados confidenciais. Em `agents/user/`, tudo é visto pelo time.

## Personalizações antigas

Versões anteriores copiavam a persona de fábrica inteira para `agents/user/[id]/persona.md`. Ela continua valendo, mas não recebe as melhorias do catálogo. Se encontrar uma (o mesmo `id` existe em `agents/registry/`), ofereça converter:

1. Compare com `agents/registry/[id]/persona.md` e mostre ao usuário o que ele tinha mudado.
2. Pergunte se isso vale só para ele ou para o time e grave como ajustes.
3. Só depois do sim, e com os ajustes gravados, apague de `agents/user/[id]/` a `persona.md` e o `agent.json` antigos. Avise antes se a pasta já estava no Git: a mudança chegará a todos.
