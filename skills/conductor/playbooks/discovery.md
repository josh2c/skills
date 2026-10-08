# Discovery

Settle what to build before anything is dispatched. The output is `SPEC.md` with an empty frontier and the owner's confirmation.

1. Create the store when it is missing: copy `templates/STANDING.md`, `templates/SPEC.md`, `templates/STATUS.md` and an empty `LOG.md` into `<store>`. Check the repository's visibility with `gh repo view --json visibility`. Public means the store must be a private path; raise it as a gate before writing.
2. Name the destination in one or two lines: the spec, decision or change this effort ends in. Write it under `## Destination`.
3. Map the decisions as a tree. Each decision branches into the ones that depend on it. The frontier is every decision whose prerequisites are settled.
4. Separate facts from decisions. A fact (what the code does, what a library supports, what a measurement shows) is your job. Dispatch a research lane per cluster of facts, with a brief per `references/brief.md`. A decision belongs to the owner.
5. Ask the whole frontier in one round, per the grilling skill: number each question, give the options and your recommendation. Ask only what no lane can settle. Then wait.
6. Record each answer in `SPEC.md` under `## Decisions so far` as `D<n>`, with the date and the owner's words. Mark your interpretations as interpretations.
7. Recompute the frontier. Repeat 5 and 6 until it is empty. Park fog you cannot ask about yet under `## Not yet specified`, and ruled-out work under `## Out of scope`.
8. Contested design with no precedent: run a design bakeoff before asking. Dispatch two or three design lanes on the same brief, on the setups the owner names (or the default agent), compare the results, and bring the owner the comparison with a recommendation.
9. Done when the frontier is empty and the owner confirms shared understanding. Append a `LOG.md` entry. Then run the Plan playbook.

**Reply:** the destination, decisions settled this round, the next round of questions, lanes running for facts, the table, `YOUR NEXT ACTION:`.
