# 05 Plan

Turn settled decisions into lanes and briefs. This playbook ends at the plan; it writes no code.

1. A change confined to one or two files, with a clear approach: say so, write a single lane, and go to step 6.
2. Read `SPEC.md` and the code the change touches. Name the data shape first: the core types and structures every lane shares.
3. Cut the work into sprint lanes. Each lane is one outcome with three to six parts that share a model, safety boundary or user journey. Split only for an unmerged dependency, a different machine or owner, a different safety doctrine, or a false-safe that must land first.
4. Order the lanes so each leaves the main branch working and the first can merge alone. Remove dead weight before adding. Migrations land first, with their test, in their own lane.
5. Choose the pilot. `e0` is the lane that exercises the whole path (brief, home, gates, report, review, PR) at the lowest cost. Its result corrects the brief template and the verify recipe before other lanes start.
6. Write one brief per lane in `<store>/briefs/`, from `templates/brief.md` per `references/brief.md`. Each lane's setup is its role's setup in the roster, unless the owner named another, or Jev picked one (`references/routing-jev.md`) when the router is on.
7. When the store is in git, commit the store (briefs, `STANDING.md`, `STATUS.md`) and pin each brief's STANDING line to that commit. Store commits are bookkeeping and stay yours.
8. Check every brief before dispatch: each field filled, STANDING pinned, ASSETS present, VERIFY lines literal commands, SCOPE inside the repository, the role's model named in the roster. A gap is a refuse-to-dispatch condition.
9. Break every lane into its parts in the implementation table in `STATUS.md`, with LOE, certainty and open questions per part.
10. Present the plan once: lanes in order, dependencies, each lane's role with its kind, model and effort and how it was picked (`role`, `owner`, `jev 0.99`), the pilot, risks, gates. Reversible preparation proceeds. Dispatch waits for the owner's go.

**Reply:** the lane list with dependencies, the pilot and why, what stays unproven, the gates, the table, `YOUR NEXT ACTION:`.
