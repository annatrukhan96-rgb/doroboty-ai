# Inline answer quotes on screening cards

## Intent and acceptance

- In EMP-07 comparisons, show the summary text on a quiet background with the existing summary icon and a screen-reader label. Keep the card-level heading, job wording, missing-information message and CV quotes.
- Replace always-visible answer excerpts with an underlined inline disclosure on each applicable row. Support the same action for the card overview. Revealing one excerpt must not expand the others. Retain the full context and keyboard return from the source dialog.
- Use Poster People C01 and C18 via the existing Button and Dialog. Check desktop, narrow layout, forced colors, keyboard controls, source accuracy, and the repository gate. No changes to stored data or scoring.

## Verification and review

The full gate passed using PLAYWRIGHT_CHANNEL=chrome CI=1 ./scripts/verify with 37 unit tests and 51 browser journeys. The inline answer test covers independent disclosure, Enter, Space, Escape, dialog focus restoration and exact wording. Reviewed the collapsed and expanded comparisons at 1280, 900, 390 and 320 CSS px in Chrome. No horizontal overflow. The 14px summary uses the muted paper surface and an icon with a contour under forced colors. Narrow disclosure targets are 44px tall. Axe reported no violations on the expanded list at 1280 and 320. Local captures are in artifacts/screening-inline-answers/. Screen-reader use and understanding with recruiters remain untested.
