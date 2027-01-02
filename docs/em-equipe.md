# Usar em equipe

Para quem vai organizar o AgentOS para um time. Quem só vai usar não precisa ler esta página.

## Espaços por área

No setup, você cria ou entra no espaço da sua área. É ali que o AgentOS procura antes de responder e onde ele guarda, com o seu sim, o que vale reutilizar.

```
spaces/knowledge/
├── operacional/
│   ├── README.md         o que a área faz e o que há nela
│   ├── processos/
│   ├── queries/
│   ├── conhecimento/
│   └── squads/
│       └── desempenho/   mesma estrutura
├── estrategia/           criada quando alguém da área fizer o setup
└── entre-areas/          processos que passam por mais de uma área
output/                   análises pontuais, uma pasta por trabalho
```

| | O que guardar | Quem vê |
|:--|:--|:--|
| `spaces/` | Processos, queries, regras, glossário | Todos com acesso ao projeto |
| `output/` | Arquivos de análises, que podem ter dados sensíveis | Só você: fica fora do Git |

Peça, por exemplo: "documente este processo e salve na minha área", "o que o time de Estratégia já tem sobre metas?" ou "me guie no processo de lançamento, que passa por Operações e Estratégia".

## Compartilhar na organização

1. Crie um repositório **privado** e vazio na conta da sua organização.
2. Uma pessoa envia o AgentOS para ele:

   ```bash
   git clone https://github.com/ppablobr/agentos.git
   cd agentos
   git remote rename origin agentos
   git remote add origin [endereço do repositório privado]
   git push -u origin main
   ```

3. As outras pessoas recebem acesso ao repositório, clonam com `git clone [endereço do repositório privado]` e fazem o próprio setup. Quem é de uma área nova cria a dela; quem é de uma que já existe entra e aproveita o que há.
4. Para enviar o que você documentou, peça "envie as mudanças da minha área para o repositório". Para receber o que os outros fizeram, "atualize o projeto".

> [!WARNING]
> Não use fork: o fork de um repositório público também é público. E, se compartilhar por ZIP, tire antes as pastas `output/` e `.agentos/`.

## Receber as novidades do AgentOS

Quem criou o repositório da organização roda `git pull --no-rebase --no-edit agentos main` e depois `git push`. As outras pessoas pedem "atualize o projeto" ou rodam `git pull`.

## Em um hackathon

**Antes do evento**

- [ ] Definir uma ferramenta por grupo e confirmar que todos têm conta e conseguem fazer login
- [ ] Testar a instalação em um computador da empresa: proxy, antivírus ou falta de permissão podem bloquear os instaladores
- [ ] Combinar com TI e jurídico quais dados podem ser usados. Na dúvida, usar dados fictícios

**Durante o evento**

1. Cada pessoa faz o próprio setup.
2. O grupo descreve o problema para o **Requisitos** e mapeia o processo com o **Operacional**.
3. Com o problema claro, o grupo cria um especialista próprio.

> [!TIP]
> Para compartilhar um especialista que você criou, envie a pasta dele, que fica em `agents/user/`. Quem receber coloca no mesmo lugar e diz "ativar [nome]". Times que usam Git podem versionar essa pasta.
