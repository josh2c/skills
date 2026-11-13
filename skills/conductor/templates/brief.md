LANE         <lane id> · role <plan|build|review|simplify|research> · <kind>/<model>/<effort>
MODELS       <plain words: "You run on <model> at <effort> effort. Every subagent you start runs on <subagent_model>. Never start a subagent on Fable.">
RULES        <abs path to this skill>/references/lane.md. Read it after this brief.
STORY        <the board row verbatim: id · story · acceptance · test>
RESTS ON     <the owner's sentence, quoted and dated, or the law or measurement; never an unowned noun>
GOAL         <one sentence: the outcome, executable by someone with no chat access>
WHY          <the SPEC.md part this serves, with the decision ids it depends on>
CONTEXT      <paths, PRs and upstream reports to read first; paste an upstream report in full when this lane depends on it>
PARTS        <three to six numbered parts in implementation order, each naming its seams and types>
INVESTIGATE  <only when the design is open: the preferred design and the evidence that permits another; otherwise delete this field>
INVARIANTS   <each never-claim the change keeps, and the test that proves it>
SCOPE        May write: <glob>, <glob>
             May not write: <glob>, <glob>
             Home: <abs path>. Branch: <branch> from <base>.
ASSETS       <abs paths that must exist before dispatch, or "none">
HANDS        <steps this lane's permission mode cannot perform, each "conductor: <step>" or "owner: <step>", or "none">
ACCEPTANCE   <checkable criteria, one per line>
VERIFY       <one literal shell command per line, run from the home>
STOP WHEN    Per RULES, plus: <this lane's own conditions, or "nothing more">
TIMEBOX      <rough cap; on expiry write the report with partial findings and stop>
FORBIDDEN    Per RULES, plus: <this lane's own bans, or "nothing more">
REPORT       Write to <abs store path>/reports/<lane id>.md. Start it with <abs path to this skill>/templates/report-header.md filled in.
NOTIFY       <the host's notify step, or "none; the owner tells the conductor">
STANDING     <abs path to STANDING.md> @ <sha of the store commit>
             Read it first.
