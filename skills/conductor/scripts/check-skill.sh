#!/usr/bin/env bash
# Self-check for the conductor skill.
#   1. Every skill file path the skill names (references/, playbooks/, templates/, scripts/) exists.
#   2. No reference to files that ship elsewhere: <store>/scripts/, skills/areas/, skills/lane.md.
#   3. No absolute home paths (/Users/<name>, /home/<name>).
#   4. No word from the CONDUCTOR_DENY environment variable (space-separated, case-insensitive).
# Exit 0 when every check passes, 1 otherwise. Prints one line per failure.
set -uo pipefail

skill="$(cd "$(dirname "$0")/.." && pwd)"
fail=0

report() { echo "FAIL $1"; fail=1; }

files=$(cd "$skill" && find . -type f \( -name '*.md' -o -name '*.toml' -o -name '*.py' -o -name '*.sh' \) | sed 's|^\./||' | sort)

# 1. Named paths exist.
for f in $files; do
  refs=$(grep -oE '(^|[^A-Za-z0-9_<>/.-])(references|playbooks|templates|scripts)/[A-Za-z0-9_.-]+\.(md|py|sh|toml)' "$skill/$f" \
    | sed -E 's|^[^rpts]||' | sort -u)
  for r in $refs; do
    [ -e "$skill/$r" ] || report "$f names $r, which does not exist"
  done
done

# 2. Files that ship outside this skill.
for f in $files; do
  [ "$f" = "scripts/check-skill.sh" ] && continue
  grep -nE '<store>/scripts/|skills/areas/|skills/lane\.md' "$skill/$f" | while IFS= read -r hit; do
    echo "FAIL $f:$hit names a file outside the skill"
  done | grep . && fail=1
done

# 3. Absolute home paths.
for f in $files; do
  [ "$f" = "scripts/check-skill.sh" ] && continue
  grep -nE '/Users/[a-z]|/home/[a-z]' "$skill/$f" | while IFS= read -r hit; do
    echo "FAIL $f:$hit has an absolute home path"
  done | grep . && fail=1
done

# 4. Deny-list.
if [ -z "${CONDUCTOR_DENY:-}" ]; then
  echo "WARN CONDUCTOR_DENY is empty; the deny-list check did not run"
else
  for word in $CONDUCTOR_DENY; do
    grep -rniF -- "$word" "$skill" | while IFS= read -r hit; do
      echo "FAIL denied word '$word': ${hit#"$skill"/}"
    done | grep . && fail=1
  done
fi

[ "$fail" = 0 ] && echo "PASS conductor skill: paths resolve, nothing denied"
exit "$fail"
