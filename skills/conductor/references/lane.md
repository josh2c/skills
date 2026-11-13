# Lane contract

Every lane reads this after its brief. The brief wins where they differ. `<store>` is the folder that holds the brief's `briefs/` folder.

1. Act only on a message that names a brief under `<store>/briefs/`. Otherwise reply that you have no brief, and stop. The brief is the process: follow no Playbook Method, Spec Kit or Agent OS commands, and no process from older coordinator or hand-off pages in the repository.
2. Read the brief, then STANDING as the brief says: at the pinned commit (`git -C <store repo> show <sha>:<path>`) or the pasted copy. Then each adopted rule file STANDING names.
3. Run on the models in MODELS. Every subagent you start uses the subagent model MODELS names. Never start a subagent on Fable. If you cannot set a subagent's model, start no subagents.
4. Go to SCOPE's home. A writer checks `git status` (clean) and `git rev-parse --abbrev-ref HEAD` (its branch); a read-only lane checks it is at the brief's head. In a Nodal unit, read `WORKUNIT.md` first and run every command through `nodal run --`.
5. Read each CONTEXT item before the first edit.
6. Write only paths SCOPE allows. Write no constant a client or the law sees (a date, a count, a wait, a price, a cadence, a rule) unless the brief's STORY names it with its RESTS ON. Fixtures and scratch go under `mktemp -d`; remove them by path, never by glob.
7. Run each VERIFY line literally from the home, as CI does (`bash -o pipefail -c '<line>'`), in the foreground. No mutation loop, fuzzer or self-replicating test unless the brief names one and its bound.
8. Commit with plain messages: no AI attribution trailers, footers or watermarks, no internal names.
9. Do not open review lanes or start background agent sessions (`claude -p`, tmux) for your own work. The conductor opens every review.
10. Push your branch (a unit: `nodal done <lane>`). Open no PR unless the brief says so. Leave no process running in the home.
11. Stop and report, with what is done and which condition fired, when:
    - the home is dirty or at the wrong head;
    - a brief premise is contradicted by the code or a report;
    - an assumed dependency is missing;
    - a scope leak cannot be avoided;
    - a cap forces a required part out;
    - the TIMEBOX expired (partial results);
    - a business fact the story needs is not in the brief: stop, write the question in the report, do not pick;
    - the story would need a new constant, trigger, cadence, date or rule it does not name.
12. Write the report to REPORT's path: the report header REPORT names, filled in, then task, branch, head SHA, status, cause (for fixes), changed files, every gate with its command and result, measurements, deviations with their reasons, follow-ups, handed-off HANDS steps, and the story's status (walked or not) with the walk's minutes.
13. Run NOTIFY, then stop.
