# Regras de atendimento da Casa Boreal

Empresa fictícia, que vende móveis e eletrodomésticos e faz montagem. Ao adaptar, troque por regras da sua empresa, conferidas com o jurídico.

## O que fazer em cada caso

| Motivo | Condição | Solução | Alteração em `pedidos.csv` |
|---|---|---|---|
| Cobrança em dobro | `cobrancas` maior que 1 | Estornar o que foi cobrado a mais | `valor_estornado` recebe o valor, `situacao` vira `estorno em andamento` |
| Defeito | Até 90 dias da entrega | O cliente escolhe a troca ou a devolução do valor | `situacao` vira `troca em andamento` ou `estorno em andamento`, com `valor_estornado` |
| Arrependimento | Compra pelo site, até 7 dias da entrega | Devolver o valor pago | `situacao` vira `estorno em andamento`, com `valor_estornado` |
| Serviço atrasado | Passou da data prevista e não foi feito | Remarcar e devolver 10% do valor do serviço | `valor_estornado` recebe os 10%, `situacao` vira `a remarcar` |
| Não recebeu | O registro diz `entregue` | Não estornar ainda: pedir o comprovante à transportadora e responder ao cliente em 2 dias úteis | `situacao` vira `entrega em verificação` |

O estorno aparece para o cliente em até 10 dias úteis.

## Quem aprova

| Valor do caso | Quem aprova |
|---|---|
| Até R$ 300,00 | Atendente |
| Acima de R$ 300,00 | Supervisor |

O valor do caso é o que será devolvido ou, na troca, o preço do produto.

## Sempre com uma pessoa

Passe ao supervisor, sem propor solução ao cliente, quando houver acidente, ferimento ou risco à saúde, menção a processo, advogado, Procon ou imprensa, suspeita de fraude ou situação fora desta página.
