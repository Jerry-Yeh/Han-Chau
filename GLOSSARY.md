# Han-Chau

A workout app: users build reusable Workout Plans and log what they actually did as Workout Records.

## Language

### Catalog

**Exercise**:
A movement in the shared exercise catalog (e.g. squat), with its muscles, modality and level.
_Avoid_: Movement, action

### Planning

**Workout Plan**:
A user's reusable template of Plan Exercises, used to pre-fill a new Workout Record.
_Avoid_: Plan template, routine

**Plan Exercise**:
One entry in a Workout Plan: an Exercise with target sets and reps. Has its own identity, distinct from the Exercise it refers to.
_Avoid_: Plan item, exercise (when meaning the entry)

### Recording

**Workout Record**:
A log of one workout session, with a date and optional note. It is an independent snapshot: once created it has no link to the Workout Plan it was pre-filled from, and later Plan changes never affect it.
_Avoid_: Log, session, history

**Record Exercise**:
One entry in a Workout Record: an Exercise and the Sets actually performed.
_Avoid_: Record item

**Set**:
One performed set within a Record Exercise: a weight and a rep count.
_Avoid_: Round
