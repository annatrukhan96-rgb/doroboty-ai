# Preserve invitation content through closing

## Intent and acceptance

Fix the transient `undefined · undefined` recipient text and ineligible-stage warning while the invitation dialog closes. Preserve the final invitation/template view until Base UI finishes its closing animation, then release the transient snapshot. Keep company ownership, message validation, simulated delivery, saved invitations, filters and focus behavior.

- Reproduce the defect with a browser regression that inspects the mounted closing popup, rather than only waiting for it to disappear.
- Cover cancellation, successful sending and template closing, including the displayed recipient/message and restored focus.
- Keep the existing Poster People C18 dialog and its motion; no layout or token changes.
- Run `./scripts/verify`, perform a separate review, deliver through a GitHub pull request and verify the resulting Netlify deployment.

## Behavior register

FEATURES.md invitation behavior was reviewed. Its dialog lifecycle description is updated with the closing-content guarantee. This fixes a transient rendering defect and adds no delivery integration or recruiting transition.

## Verification and separate review

Before the implementation changed, both new recipient/preview regressions failed with the actual `undefined · undefined` description after cancellation and sending. The tests extend only the closing animation to two seconds so the mounted exit state can be inspected deterministically. They assert the retained recipient/message, absence of the ineligible-stage warning, eventual unmount, focus and final recruiting status. A third regression preserves a cancelled template editor through its exit and confirms its draft is discarded when reopened.

The full Node.js 24.24.0 gate passed with `PLAYWRIGHT_CHANNEL=chrome CI=1 ./scripts/verify`: formatting, design-system checks, lint, types, 37 unit tests, baseline verification, production build and 54 browser tests. Local red/green logs are retained under ignored `artifacts/invitation-close/`. The build retains its existing non-blocking chunk-size advisory.

A separate review confirmed that the closing snapshot contains presentation data only and is cleared by Base UI's animation-completion callback. Live company-owned records and validation still control sending; the exiting send button is disabled. Invitation persistence, filters, note preservation and the existing completion-focus callback remain intact. No shared primitive, layout, motion token or immutable kit file changed. Remote CI and the deployed version are verified separately after delivery.
