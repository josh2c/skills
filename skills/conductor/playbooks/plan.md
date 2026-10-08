# Plan

Turn settled decisions into lanes and briefs. The plan is the deliverable. Do not implement.

1. When the change is one or two files with an obvious approach, say so. Write one lane and skip to step 6.
2. Read `SPEC.md` and the code the change touches. Name the data shape first: the core types and structures every lane shares.
3. Cut the work into sprint lanes. Each lane is one outcome with three to six parts that share a model, safety boundary or user journey. Split only for an unmerged dependency, a different machine or owner, a different safety doctrine, or a false-safe that must land first. Do not group unrelated features to fill a lane.
4. Order the lanes so each leaves the main branch working and the first can merge alone. Remove dead weight before adding. Migrations land first, with their test, in their own lane.
5. Choose the pilot. `e0` is the lane that exercises the whole path (brief, home, gates, report, review, PR) at the lowest cost. Its result corrects the brief template and the verify recipe before other lanes start.
6. Write one brief per lane in `<store>/briefs/`, per `references/brief.md`. Pick each lane's setup: the owner's named setup if there is one, otherwise route the brief per `references/routing-jev.md` when the router is on, otherwise the default agent.
7. Break every lane into its parts in the implementation table in `STATUS.md`, with LOE, certainty and open questions per part.
8. Present the plan once: lanes in order, dependencies, each lane's setup with how it was picked (`owner`, `jev 0.99`, `fallback`) and its agent, model and effort, so the owner can override any pick, the pilot, risks, gates. Reversible preparation proceeds. Dispatch waits for the owner's go.

**Reply:** the lane list with dependencies, the pilot and why, what stays unproven, the gates, the table, `YOUR NEXT ACTION:`.
