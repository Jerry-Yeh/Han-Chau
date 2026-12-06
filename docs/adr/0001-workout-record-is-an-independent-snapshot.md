# Workout Record is an independent snapshot of a Workout Plan

A Workout Plan only exists to pre-fill a new Workout Record; once the Record is created, later changes to (or deletion of) the Plan must never affect it. So a Workout Record stores no reference to the Plan it was pre-filled from: it copies the Exercises and Sets it needs and stands alone. This is why the backend `WorkoutRecord` has no `planId`, even though records are started from a plan and the create-record URL lives under `/workout-plan/:planId`.

## Consequences

- Records created while this holds carry no plan link, so per-plan statistics ("how often did I do this plan?") cannot be back-filled if that need appears later.
- A Workout Record may in future be created without any Plan (a blank record); nothing in the data model prevents it.
