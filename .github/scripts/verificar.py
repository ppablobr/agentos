"""Confere a consistência do AgentOS. Uso: python3 .github/scripts/verificar.py, na raiz do projeto."""
import json
import re
import sys
from pathlib import Path

LIMITE_PERSONA = 8000  # limite do Microsoft 365 Copilot, prometido no README
CAMPOS = ("id", "name", "emoji", "description", "example_requests")

erros = []


def ler(caminho):
    return Path(caminho).read_text(encoding="utf-8")


def ancora(titulo):
    return re.sub(r"[^\w\- ]", "", titulo.lower()).strip().replace(" ", "-")


agents_md, readme = ler("AGENTS.md"), ler("README.md")

# Especialistas de fábrica
for pasta in sorted(p for p in Path("agents/registry").iterdir() if p.is_dir()):
    try:
        agente = json.loads(ler(pasta / "agent.json"))
        persona = ler(pasta / "persona.md")
    except (OSError, ValueError) as erro:
        erros.append(f"{pasta}: {erro}")
        continue
    for campo in CAMPOS:
        if not agente.get(campo):
            erros.append(f"{pasta}/agent.json: falta o campo {campo}")
    if agente.get("id") != pasta.name:
        erros.append(f"{pasta}/agent.json: o id deve ser igual ao nome da pasta")
    if not agente.get("always_installed") and f"| `{pasta.name}` |" not in agents_md:
        erros.append(f"{pasta}: falta na tabela de especialistas do AGENTS.md")
    if len(persona) > LIMITE_PERSONA:
        erros.append(f"{pasta}/persona.md: {len(persona)} caracteres, o limite é {LIMITE_PERSONA}")

# Comandos: cada um tem skill, atalho e documentação. Skills fora da tabela e sem atalho são do time ou de terceiros
skills = {p.parent.name for p in Path(".agents/skills").glob("*/SKILL.md")}
atalhos = {p.stem for p in Path(".claude/commands").glob("*.md")}
na_tabela = set(re.findall(r"`\.agents/skills/([\w-]+)/SKILL\.md` \|", agents_md))
for nome in sorted(skills):
    if not re.search(rf"^name: {re.escape(nome)}$", ler(f".agents/skills/{nome}/SKILL.md"), re.M):
        erros.append(f".agents/skills/{nome}/SKILL.md: o name deve ser igual ao nome da pasta")
for nome in sorted(atalhos | na_tabela):
    if nome not in skills or nome not in atalhos:
        erros.append(f"{nome}: precisa existir em .agents/skills/ e em .claude/commands/")
    if nome not in na_tabela:
        erros.append(f"{nome}: falta na tabela de comandos do AGENTS.md")
    if not re.search(rf"`{re.escape(nome)}[ `]", readme):
        erros.append(f"{nome}: falta na tabela de comandos do README.md")

# CHANGELOG no formato Keep a Changelog
changelog = ler("CHANGELOG.md")
TIPOS = {"Adicionado", "Modificado", "Obsoleto", "Removido", "Corrigido", "Segurança"}
titulos = re.findall(r"^## (.+)$", changelog, re.M)
if titulos[:1] != ["[Não publicado]"]:
    erros.append("CHANGELOG.md: a primeira seção deve ser [Não publicado]")
versoes = []
for titulo in titulos[1:]:
    partes = re.fullmatch(r"\[(\d+)\.(\d+)\.(\d+)\] - \d{4}-\d{2}-\d{2}", titulo)
    if partes:
        versoes.append(tuple(map(int, partes.groups())))
    else:
        erros.append(f"CHANGELOG.md: use '[1.2.3] - AAAA-MM-DD' em '{titulo}'")
if versoes != sorted(set(versoes), reverse=True):
    erros.append("CHANGELOG.md: as versões devem ir da mais nova para a mais antiga, sem repetir")
for tipo in sorted(set(re.findall(r"^### (.+)$", changelog, re.M)) - TIPOS):
    erros.append(f"CHANGELOG.md: '{tipo}' não é um tipo de mudança. Use {', '.join(sorted(TIPOS))}")
for nome in re.findall(r"^## (\[[^]]+\])", changelog, re.M):
    if f"\n{nome}: https://" not in changelog:
        erros.append(f"CHANGELOG.md: falta o link de {nome} no fim do arquivo")

# Links internos
for arquivo in [Path("README.md"), Path("CHANGELOG.md"), Path("AGENTS.md"), *Path("docs").glob("*.md"), *Path("exemplos").rglob("*.md")]:
    for link in re.findall(r"\]\((?!https?:|mailto:)([^)\s]+)\)", ler(arquivo)):
        caminho, _, secao = link.partition("#")
        alvo = arquivo.parent / caminho if caminho else arquivo
        if not alvo.exists():
            erros.append(f"{arquivo}: link quebrado para {link}")
        elif secao and secao not in map(ancora, re.findall(r"^#+ (.+)$", ler(alvo), re.M)):
            erros.append(f"{arquivo}: seção inexistente em {link}")

for erro in erros:
    print(f"ERRO  {erro}")
if erros:
    sys.exit(1)
print("Tudo certo.")
