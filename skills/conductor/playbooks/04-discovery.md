# 04 Discovery

Settle what to build before anything is dispatched. The output is `SPEC.md` with an empty frontier and the owner's confirmation. The store exists already (a setup playbook made it).

1. Name the destination in one or two lines: the spec, decision or change this effort ends in. Write it under `## Destination`.
2. Map the decisions as a tree. Each decision branches into the ones that depend on it. The frontier is every decision whose prerequisites are settled.
3. Separate facts from decisions. A fact (what the code does, what a library supports, what a measurement shows) is your job. Dispatch a research lane per cluster of facts, with a brief per `references/brief.md`. A decision belongs to the owner.
4. Ask at most three questions per round. Each must be answerable in one sentence by the owner. Give your recommendation. Options only when the owner asks for them; a chosen option is recorded `[chosen]` with its text verbatim, never as the owner's words. Ask only what no lane can settle. Then wait.
5. Record each answer in `SPEC.md` under `## Decisions so far` as `D<n>`, with the date and the owner's sentence quoted, or in the project's own register when the store adopted one. An interpretation never enters the register; it stays in the question until the owner states it.
6. Recompute the frontier. Repeat 4 and 5 until it is empty. Park fog you cannot ask about yet under `## Not yet specified`, and ruled-out work under `## Out of scope`.
7. Contested design with no precedent: run a design bakeoff before asking. Dispatch two or three lanes on the `plan` role (or setups the owner names) on the same brief, compare the results, and bring the owner the comparison with a recommendation.
8. Done when the frontier is empty and the owner confirms shared understanding. Append a `LOG.md` entry. Then run Plan.

**Reply:** the destination, decisions settled this round, the next round of questions, lanes running for facts, the table, `YOUR NEXT ACTION:`.
