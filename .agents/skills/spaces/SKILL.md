---
name: spaces
description: Organiza o conhecimento por área e squad no AgentOS. Use para criar ou entrar em uma área ou squad, para procurar ou salvar processos, queries e documentos da empresa, para conduzir processos entre áreas e para guardar arquivos de análises pontuais.
---

# Espaços de conhecimento

Cada área da organização tem um espaço com a mesma estrutura. O conteúdo é compartilhado com todos que usam este projeto.

```
spaces/knowledge/
├── [area]/
│   ├── README.md        o que a área faz e o índice do que existe nela
│   ├── processos/       um arquivo por processo
│   ├── queries/         um arquivo por consulta
│   ├── conhecimento/    regras, glossário, indicadores, documentos
│   └── squads/
│       └── [squad]/     README.md, processos/, queries/, conhecimento/
└── entre-areas/         README.md e processos/ que passam por mais de uma área

output/[AAAA-MM-DD]-[trabalho]/    arquivos de trabalhos pontuais, fora do Git
```

A área é a da **pessoa** (`area` e `squad` em `.agentos/profile.json`), não a do especialista: alguém de Estratégia pode acionar o Operacional e continua no espaço de Estratégia.

Nomes de pastas e arquivos: minúsculas, sem acentos, com hífens (ex.: `atendimento-ao-cliente`). `entre-areas` é reservado.

## Criar ou entrar em uma área ou squad

1. Liste as pastas que já existem em `spaces/knowledge/`. Se houver uma igual ou parecida com a que o usuário disse (ex.: "Operações" e `operacional`), pergunte se é a mesma antes de criar outra.
2. **Já existe:** a pessoa entra nela. Leia o `README.md` e resuma em uma ou duas linhas o que já há. Não altere nada.
3. **Não existe:** crie a estrutura acima, com um `.gitkeep` em cada pasta vazia, e o `README.md` neste modelo:

   ```markdown
   # [Nome da área ou squad]

   **O que faz:** [1 ou 2 frases, a partir do que o usuário contou]
   **Responsável:** a definir

   ## Squads
   ## Processos
   ## Queries
   ## Conhecimento
   ```

   No squad, omita a seção Squads. Cada item do índice é uma linha: `- [Título](caminho) — para que serve`.
4. Um squad pertence a uma única área e fica dentro dela. Ao criar, inclua-o no índice da área.
5. Grave `area` e `squad` no perfil, com os nomes das pastas, sem mexer no resto. Sem squad, use `null`.

Não crie áreas ou squads que ninguém pediu.

## Consultar

Primeiro leia `.agentos/profile.json`, mesmo que a pergunta pareça simples: é ele que diz a área e o squad da pessoa. Se existir sem o campo `area` (versão anterior), responda à demanda e termine perguntando: "Quer que eu crie ou conecte o espaço da sua área?"

Antes de responder a uma demanda de trabalho, procure nesta ordem, começando pelos índices (`README.md`), e abra só o que for relevante:

1. O squad da pessoa
2. A área da pessoa
3. `entre-areas/`
4. Outras áreas, se o assunto for delas

Diga em uma linha qual documento usou. Se dois se contradisserem, mostre a diferença e pergunte qual vale. Se não houver nada, siga normalmente, sem inventar como a empresa trabalha.

## Salvar

Quando o resultado for reutilizável (processo, query, regra, definição), ofereça salvar e diga onde ficará. Só grave depois do sim.

- Serve só ao squad: no squad. Serve à área toda: na área. Passa por mais de uma área: em `entre-areas/`.
- Se já houver um documento sobre o assunto, atualize-o em vez de criar outro. Se ele for de outra área, avise antes.
- Inclua ou ajuste a linha no índice do `README.md`.

**Processo:** título, responsável, data de atualização, objetivo, quando usar, o que é preciso para começar, passo a passo com o responsável de cada etapa e como saber que terminou.

**Query:** título, pergunta que ela responde, sistema ou banco onde roda, parâmetros, a consulta em um bloco de código e cuidados. Nunca o resultado nem a senha de acesso.

## Processos entre áreas

Crie `entre-areas/` na primeira vez que for preciso. Além dos campos de um processo, descreva as etapas assim:

| Etapa | Área | Recebe | Faz | Entrega |
|---|---|---|---|---|

Se uma etapa já estiver documentada no espaço da área, aponte para o documento em vez de copiar.

Para conduzir o processo, siga uma etapa por vez, consultando o espaço da área responsável por ela. Mostre o que será entregue à próxima. Se faltar algo que só a outra área sabe, diga o que perguntar e a quem. Peça confirmação antes de qualquer etapa que envie mensagens ou altere sistemas.

## Trabalhos pontuais

Análises, planilhas, relatórios e outros arquivos de um trabalho específico vão para `output/[AAAA-MM-DD]-[trabalho]/`, uma pasta por trabalho. Se for continuação, use a pasta que já existe. `output/` é ignorada pelo Git: se a busca não encontrar algo ali, use o terminal.

Se o trabalho gerar algo reutilizável, ofereça salvar **o método**, sem os dados, no espaço da área.

## Segurança

- Em `spaces/`, nunca grave senhas, dados pessoais ou resultados com dados sensíveis. Use exemplos fictícios. Se o usuário pedir, explique que todos com acesso ao projeto veriam e sugira `output/`.
- Só envie para o Git se o usuário pedir. Antes, confirme que o repositório de destino é privado. Se não der para confirmar, pergunte. Nunca force a inclusão de `output/`.
- Ao compartilhar em ZIP, lembre de tirar `output/` e `.agentos/`: o ZIP não respeita o Git.
