# Standing orders

Every brief points at this file at a named commit (`STANDING <abs path> @ <sha>`), or pastes it when the store is not in git. One rule per line. Each line ends with its date, its status (active or superseded by N), and its source (the owner's words in quotes, or "conductor interpretation").

1. No AI authorship traces in commits, PRs, code or docs: no trailers, footers or watermarks. Sweep the branch log and tree before a PR. (YYYY-MM-DD, active, owner)
2. The owner merges every PR. Lanes stop at merge-ready. (YYYY-MM-DD, active, owner)
3. Run every gate the way CI runs it and report each command with its result. (YYYY-MM-DD, active, owner)
4. Fable runs only plan lanes (high-level spec). No lane starts a subagent on Fable; subagents run on the subagent model the brief names. (YYYY-MM-DD, active, owner)
5. Every unit of work is a visible, labeled tab (lane, owner, kind, pr). No background `claude -p` or tmux lanes. The conductor opens every review; the author lane never does. (YYYY-MM-DD, active, owner)

## Adopted sources

<!-- Adopt playbook only. One line per project file that binds every lane: abs path · kind · date read · what binds. Never paste its content. -->
