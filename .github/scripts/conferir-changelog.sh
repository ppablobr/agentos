#!/usr/bin/env bash
# Falha se o pull request muda o comportamento do AgentOS e não registra no CHANGELOG. Uso: BASE=origin/main bash [este arquivo]
set -euo pipefail

produto=$(git diff --name-only "$BASE...HEAD" -- AGENTS.md .agents agents exemplos)
registro=$(git diff --name-only "$BASE...HEAD" -- CHANGELOG.md)

if [ -n "$produto" ] && [ -z "$registro" ]; then
  echo "::error::Falta uma linha em 'Não publicado', no CHANGELOG.md, dizendo o que muda para quem usa."
  echo "Arquivos alterados:"
  echo "$produto"
  exit 1
fi
echo "CHANGELOG em ordem."
