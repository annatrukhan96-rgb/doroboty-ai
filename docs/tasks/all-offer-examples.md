# Synthetic applications for all published examples

Provide four reviewable submissions for each of the six bundled offers. Keep the four existing AI Product Manager records. Each employer must be selectable and able to open both of their own candidate lists. Each prepared card must reference that role's original requirements, verifiable excerpts from the submitted text, a project result, a limitation and a follow-up question. Leave decisions open and Anna available for manual submissions.

Use fictional scenario data only. Preserve existing submissions, profile edits and decisions when expanding compatible local scenarios. Avoid duplicates on reload, skip changed offers and conflicts, and keep new user-published jobs empty. Keep the baseline packet and the interface layout untouched. Verify coverage, company boundaries, excerpt integrity and local persistence with automated tests and run the repository gate.

## Implementation and review

The existing C09 screening cards and C18 quote dialogs on `/#/app/kandydaci` now read labels and requirement excerpts from the matching role. The 20 added fictional submissions use text CV snapshots and portfolio excerpts. Julia Bukowska represents Plain Sight. An AI assistant prepared the new sample materials and fixed scores during development. No live scoring or historical evidence was added.

Reviewed source matching, edits and storage limits. The browser only expands recognizable older scenarios, skips conflicting IDs and incompatible roles and retains the original scenario if expansion fails validation or the size limit. Full JSON import still replaces the local scenario.

Node 24 with `PLAYWRIGHT_CHANNEL=chrome CI=1 ./scripts/verify` passed all checks, including 33 unit tests and 44 browser journeys. Chrome checked both job lists for each employer, verified the first CV excerpt on each and exercised the empty list on a newly published job. Reviewed the eight BrightLabs cards at 1280, 390 and 320 px. The separate JSON export from the initial state round-tripped through the import parser with four applications per job.
