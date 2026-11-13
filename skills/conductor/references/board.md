# The board: how the conductor runs as a project manager

The conductor keeps one board per project in the store (`backlog.md`), and runs two-week sprints from it. Nothing is planned outside the board.

## Hierarchy

- **Goal**: the project's goal page. Never changes inside a sprint.
- **Epic**: one outcome a user or the owner can see, with a done statement in plain words.
- **Story**: one thing a lane delivers that can be walked through the product. Written as "A [user] can [do X] so that [step moves]". Fields: id, lane, priority, size, sprint, depends on, blocked by (an owner item), rests on (the owner's sentence, law or a measurement), acceptance (given / when / then), test, status.
- **Task**: the lane's own breakdown inside its PR. The conductor never writes tasks.

## Definition of Ready (checked by the conductor before a story enters a sprint)

1. Every noun in the story is tagged to the owner's sentence, law or a measurement. An unowned noun sends the story back with a question.
2. Acceptance and a test are written.
3. Dependencies are done or earlier in the same sprint.
4. No owner item blocks it, or the block is named and the story waits.
5. Size is S (half a day) or M (one to two days). L stories are split first.

## Definition of Done

1. PR merged with the story's test passing in CI.
2. The driver walked it on staging from an empty fake state, through the user's screen where there is one; the walk is recorded with its minutes.
3. The owner's rerun did not stop on it. Until then the status is Walked, not Done.

## Cadence, two weeks

| Day | Event | Output |
|---|---|---|
| 0 | the owner's hand run on staging | the stop list, in order |
| 0 | planning: stops become stories; Ready checked; lanes filled by priority to capacity; one sprint goal per lane | `sprint-N.md` |
| daily | each lane: done, next, blocked, three lines | the board's status column |
| daily | the conductor moves blocked stories and asks the owner's questions, never answers them | `questions.md` |
| 9 | review: the driver walks every story | Walked, or back to In progress |
| 10 | the owner's rerun | the next stop list |
| 10 | retro, one page: what stopped, which story fixes it | board entries, never a rule |

## Limits

- One story in progress per lane. A lane finishes or returns a story before taking the next.
- Capacity per lane per sprint is measured from the last sprint; the first sprint guesses eight working days.
- No story is added mid-sprint. A new stop goes to Backlog with its date.
- Priorities: P0 blocks a real user; P1 the next dated goal needs it; P2 the one after; P3 nobody has asked. Only the owner moves a story up; the conductor may move one down.
- The review lane checks a PR against the story's acceptance and test only. Scope beyond the story fails review.

## Questions

A missing business fact is one line in `questions.md`: story id, question, recommendation. The owner answers in a sentence; the sentence is copied verbatim, dated, into the register; the story becomes Ready. No answer, no story.
