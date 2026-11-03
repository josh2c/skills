# Choosing a setup with Jev

Optional. When `[router] kind = "jev"` is set in the roster, Jev may pick which of the owner's setups runs a brief instead of the lane's role setup. Jev chooses only among setups the owner wrote. It never invents a model, effort or agent. You never choose one either. With `kind = "none"` (the default), skip this file.

## Destinations

Every setup in `[setups]` with a `when` line is a destination: its id, and the owner's `when` text. The lane's role setup is always the destination `role`, described as "the standard setup for <role> lanes". A setup without `when` is never routed to.

With fewer than two destinations, skip Jev. The lane runs its role setup.

A picked setup must name `model` and `subagent_model` like a role, and its `subagent_model` is never Fable. A setup that fails this is not a destination.

## Route a brief

1. Write the routing state: a small JSON file with the lane's role, GOAL and PARTS lines only. Do not send the whole brief, STANDING, file paths or internal names. Jev is a cloud service.
2. Write the destinations as JSON `{"<id>": "<when text>"}` to a file.
3. Run:
   ```
   jev route-to --destinations <dest.json> --state <state.json> --fallback role \
     --mode <router.mode> --timeout 8
   ```
   Add `--floor` and `--margin` only when the roster sets them.
4. Read `pick`, `confidence`, `margin`, `fallback_used` and `status` from the JSON.
5. Use `pick` when `status` is `ok` and `fallback_used` is false. In every other case, including an error, a timeout or no key, use the role setup and note why.
6. In `shadow` mode, Jev decides and logs, but the lane runs its role setup. Record what Jev would have picked.

## Record and show it

- Put the result in the plan and in the lane row of `STATUS.md`: setup id, `jev` or `role`, and the confidence. For example `quick · jev 0.99`.
- The owner can override any pick before dispatch. An override wins, and it is recorded as `owner`.
- Route each new brief, including a `<lane>-next.md` follow-up. Do not move a lane to a different setup on your own between rounds.

## Health

- `jev doctor` checks the key and reachability. Run it once at session start when the router is on. If it fails, say so in the reply and run every lane on its role setup until it passes.
- The key lives in the OS secret store. Never ask for it in chat. The owner re-keys with `jev setup-key`.
