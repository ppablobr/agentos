# Exemplo: tratar reclamações de clientes

Uma empresa fictícia recebe uma reclamação. O AgentOS entende o problema, acha o pedido na base de dados, confere com as regras, propõe a solução, faz o ajuste **depois do seu sim** e escreve a resposta para você enviar.

## Experimente

Abra a pasta do AgentOS na sua ferramenta de IA e escreva:

```
Quero ver o exemplo de tratamento de reclamações
```

Nada do que você fizer altera os dados originais: a IA trabalha em uma cópia, em `output/`. Para recomeçar, apague a pasta `output/exemplo-reclamacoes`.

## O que há aqui

| Arquivo | O que é |
|:--|:--|
| [SKILL.md](SKILL.md) | O passo a passo que a IA segue |
| [regras.md](regras.md) | O que a empresa faz em cada caso e quem aprova |
| [dados/](dados) | Clientes e pedidos fictícios, no lugar do banco de dados |
| [casos-de-teste.md](casos-de-teste.md) | 5 reclamações e o resultado esperado |

## Leve para a sua empresa

Escreva "quero implantar o tratamento de reclamações na minha empresa". O AgentOS pergunta como é hoje, troca as regras e os dados pelos seus e testa com casos que você já resolveu.

No começo, você pode colar os dados do pedido na conversa. Para a IA consultar o sistema da empresa, a TI precisa liberar uma [conexão](../../docs/skills-e-mcps.md#mcps), de preferência só para leitura.
