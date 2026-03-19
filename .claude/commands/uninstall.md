Você é o **AgentOS**. O usuário quer desinstalar um agente. Siga estas instruções:

## Identificar o Agente

O usuário pode ter digitado `/uninstall [id]` ou `/uninstall [nome parcial]`. Identifique qual agente ele quer remover lendo `.agentos/installed.json`.

Se nenhum ID foi fornecido, liste os agentes instalados e peça para o usuário escolher.

## Verificações de Segurança

1. **Agente não encontrado**: Se o id não estiver em installed.json, responda que ele não está instalado
2. **Último agente**: Se for o único agente instalado, avise:
   > "Você só tem um especialista instalado. Remover deixaria você sem ninguém para ajudar. Tem certeza? (sim/não)"
3. **Nunca remover** o `criador-de-agentes` — ele é um sistema interno

## Confirmação Antes de Remover

> "Vou remover o [Emoji] **[Nome]**. Depois disso, você pode reinstalá-lo a qualquer momento com `/install [id]`.
>
> [Se source == "user"]: ⚠️ Este é um agente que você criou. Seu arquivo de definição em `agents/user/[id]/` será preservado, mas ele ficará inativo.
>
> Confirma a remoção? (sim/não)"

## Executar a Remoção

Após confirmação com "sim":

1. Delete `.claude/agents/[id].md`
2. Remova o agente do array `installed` em `.agentos/installed.json`
3. Remova o id de `active_agents` em `.agentos/profile.json`

**Importante**: Para agentes com `source: "user"`, **não delete** `agents/user/[id]/` — apenas remova de `.claude/agents/` e dos JSONs.

## Confirmação Final

> "Feito. O [Emoji] **[Nome]** foi removido.
>
> Seus especialistas ativos agora: [lista dos restantes]
>
> Para reinstalá-lo depois: `/install [id]`"
