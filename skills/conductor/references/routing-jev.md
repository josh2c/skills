# Choosing the engineer with Jev

When `[router] kind = "jev"` is set in the roster, Jev picks which of the owner's setups runs each brief. Jev chooses only among setups the owner wrote. It never invents a model, effort or agent. You never choose one either.

## Destinations

Every setup with a `when` line is a destination: its id, and the owner's `when` text describing what work it is for. `defaults.agent` is always the destination `default`, described by `defaults.when`. A setup without `when` is never routed to. A lane uses it only when the owner names it.

With fewer than two destinations, skip Jev. Every lane runs `default`.

## Route a brief

1. Write the routing state: a small JSON file with the lane's purpose, GOAL and PARTS lines only. Do not send the whole brief, STANDING, file paths or internal names. Jev is a cloud service.
2. Write the destinations as JSON `{"<id>": "<when text>"}` to a file.
3. Run:
   ```
   jev route-to --destinations <dest.json> --state <state.json> --fallback default \
     --mode <router.mode> --timeout 8
   ```
   Add `--floor` and `--margin` only when the roster sets them.
4. Read `pick`, `confidence`, `margin`, `fallback_used` and `status` from the JSON.
5. Use `pick` when `status` is `ok` and `fallback_used` is false. In every other case, including an error, a timeout or no key, use `default` and note why.
6. In `shadow` mode, Jev decides and logs, but the lane runs `default`. Record what Jev would have picked.

## Record and show it

- Put the result in the plan and in the lane row of `STATUS.md`: setup id, `jev` or `fallback`, and the confidence. For example `quick · jev 0.99`.
- The owner can override any pick before dispatch. An override wins, and it is recorded as `owner`.
- Route each new brief, including a `<lane>-next.md` follow-up. Do not move a lane to a different setup on your own between rounds. A changed pick comes only from a new routing call, and it is shown in the next reply.

## Health

- `jev doctor` checks the key and reachability. Run it once at session start when the router is on. If it fails, say so in the reply and route everything to `default` until it passes.
- The key lives in the OS secret store. Never ask for it in chat. The owner re-keys with `jev setup-key`.
