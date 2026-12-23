# Evidence on the employer candidate list

Show the declared contribution, outcome and missing information for each of four synthetic BrightLabs AI Product Manager submissions directly on the employer list. Allow verification against the submitted text and a decision without losing list context. Keep the existing application detail, employer ownership, submission snapshots and stage history. Use the local Poster People C09 card, C01 actions, C18 dialog and C19 feedback patterns.

Acceptance requires job selection from employer offers, search, source verification, keyboard access, narrow layouts, reversible hold and clarification, confirmed simulated invitations, reload, and segregation between companies. Preserve existing saves and show ordinary submissions without invented assessments.

AI disclosure: the additional fictional answers, CVs, portfolio excerpts, summaries, sample scores, contribution descriptions and questions were prepared with an AI assistant during development. Marek's submission and score were already in the project. No runtime model, skill verification, automatic ranking, outgoing messages or historical interview data are used.

## Walkthrough and review

Select Karolina Wiśniewska, open Moje oferty and choose Kandydaci (4) under AI Product Manager. Read a requirement and highlighted excerpt via a source button. Save a revised question for Marek, put Jan on hold and confirm a simulated invitation for Iga. Reload to check persistence and open Iga's record to see the review and invitation events. Ewa remains available for a fresh decision. These interactions were exercised in the local app.

The list uses the existing workspace, local score, buttons and dialogs. A matching original browser save gains three additional examples once. Other submissions keep their ordinary summary. A changed CV or answer cannot inherit an unrelated prepared assessment. Held records and questions stay local to the employer view. An invitation records the review step if required. Saved questions carry into employer history when advancing to an invitation.

The review covered the reference listing, desktop and narrow cards, search recovery, source text, keyboard focus, reload and company boundaries. All 30 unit tests and 36 browser tests passed with `PLAYWRIGHT_CHANNEL=chrome CI=1 ./scripts/verify`. The bundled Playwright Chromium was unavailable. The optional Chrome test mode recognizes internal PDF viewer resources while still checking network origins. The UI walkthrough does not measure recruiter performance or repeat purchases.

## UX review scope

On the employer candidate list and the return from a submitted record, make personal contribution, context, uncertainty and next action easy to distinguish. Keep project and result sources within one click. Allow comparison against all three requirements on demand. Label the score as illustrative. Distinguish pending, held and saved questions from actual recruiting stages and remove stale prompts after an invitation. Preserve search and offer context on return without putting names in the URL. Support a decision filter with counts, empty recovery and focus when a record leaves the results.

Keep Poster People C01/C02/C03 controls, C09 anatomy, C18 dialogs and C19 feedback. The inline evidence disclosure and employer status filter are host adaptations. Preserve the shared candidate record, simulated consent flow and role boundaries. Verify keyboard interaction, focus, cancellation, quoted evidence, long text and narrow screens, then run the repository checks. Keep comparative screenshots in artifacts/screening-ux.

## UX findings and follow-up

- Closed in the prototype — the percentage previously had more context than the individual contribution. The first reading level now separates project, individual contribution, outcome and limitations. The two source buttons open the exact highlighted excerpt. The disclosure pairs each original requirement with the available statement or an explicit absence. The written summaries were prepared with AI from the same synthetic snapshots. No new runtime scoring is involved.
- Closed — employer status now replaces candidate-side wording on the examples. Invitations no longer suggest an outstanding screening decision. Filtering by status includes counts, announces a moved record and focuses the surviving heading. Returning from a record preserves the job, status and query in the same tab. Search text stays out of the URL.
- Closed — removing a saved question requires confirmation. Empty questions get an explanation. The invitation dialog explains the irreversible local stage change. The order of mobile controls now matches keyboard navigation.
- Closed — the narrow filter disclosure keeps the selected job and status visible with search outside. At 390 px the first card starts at about 548 px instead of 730 px in the intermediate three-field layout. In Chrome the card title matched the reference at 28/400 with 31.36 px line height at 1280, and 26/400 with 29.38 px line height at 390 and 320. Cards keep 24 px corners. Narrow action targets measure at least 44 px high.
- Open for human research — compare correct attribution, decision time, evidence recall and need for help with recruiters in E1. Browser automation checks the interface and cannot establish those outcomes.

Local inspection captures are in `artifacts/screening-ux/` with `kit-`, `after-` and `expanded-` prefixes at 1280, 390 and 320 px. These captures use an isolated Chrome scenario.

Final UX verification passed with `PLAYWRIGHT_CHANNEL=chrome CI=1 ./scripts/verify` including 30 unit and 38 browser tests. The initial accessibility scan caught the outgoing dialog mid-fade. The revised test checks the fully open dialog and then the expanded list after the dialog is removed. Both states passed the automated Axe WCAG A/AA checks in the 320 px scenario. This is not a full accessibility certification.
