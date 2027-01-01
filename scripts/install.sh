#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CATS="$ROOT/categories"

usage() {
  echo "Usage:"
  echo "  ./scripts/install.sh --skill <slug>"
  echo "  ./scripts/install.sh --category <category-id>"
  echo "  ./scripts/install.sh --all"
  exit 0
}

[ $# -lt 1 ] && usage

TARGETS=("$HOME/.claude/skills" "$HOME/.codex/skills" "$HOME/.agents/skills")
for t in "${TARGETS[@]}"; do mkdir -p "$t"; done

install_dir() {
  local src="$1"
  local name
  name="$(basename "$src")"
  for t in "${TARGETS[@]}"; do
    rm -rf "$t/$name"
    cp -r "$src" "$t/$name"
  done
  echo "Installed: $name"
}

case "$1" in
  --skill)
    slug="${2:?Missing skill slug}"
    match="$(find "$CATS" -mindepth 2 -maxdepth 2 -type d -name "$slug" | head -n 1)"
    [ -n "$match" ] || { echo "Skill not found: $slug"; exit 1; }
    install_dir "$match"
    ;;
  --category)
    catid="${2:?Missing category id}"
    [ -d "$CATS/$catid" ] || { echo "Category not found: $catid"; exit 1; }
    for d in "$CATS/$catid"/*/; do [ -d "$d" ] && install_dir "$d"; done
    ;;
  --all)
    for d in "$CATS"/*/*/; do [ -d "$d" ] && install_dir "$d"; done
    ;;
  *) usage ;;
esac
