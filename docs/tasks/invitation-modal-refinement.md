# Compact invitation modal and visible candidate status

Replace the invitation and template pages with company-owned dialogs above the candidate list. Close/Escape/cancel returns to the list without a stage change. Confirming records the existing simulated invitation, closes the dialog and selects Invited so the changed candidate remains visible. Preserve offer, score, sort and search. Keep a compact confirmation on the list and an accessible status badge on each card. Use a polite default and preserve custom templates and sent snapshots. Fix native select chevrons using an inset decorative icon and sufficient text padding. Use Base UI C18/C01 controls and Poster People tokens.

Verify both BrightLabs jobs, dismissal by Escape and close, edit/validation, persisted invitation and status, company scope, focus, narrow layouts and repository checks. Legacy invitation URLs should open the dialog over the list.

## Review and verification

The default greeting now uses “Dzień dobry”, a courteous request for available meeting times and “Z poważaniem”. Recognizable previous sample defaults are replaced at display time, while custom saved templates and sent snapshots remain intact. “Użyj uprzejmego wzoru” explicitly restores the new draft. The compact invitation modal shows recipient, subject and actions, with a native disclosure for full message text. Template editing also uses the modal.

Cancellation from a record returns to the candidate list and preserves its unsaved note in navigation state until the record is reopened. Sending selects Invited, shows a brief simulated-delivery confirmation and focuses the surviving candidate heading after the modal transition. Status badges use a text label, ink contour and supporting color. The active status tab stays visible in the horizontal mobile row. Each native select reserves 48 px for the decorative chevron inset 16 px from the edge.

Separate Chrome inspection covered the modal, list and filters at 1280/390/320 px, plus expanded invitation content. The select inset measurement passed for job, Match Score and sorting. Axe reported no WCAG A/AA violations in the expanded dialog or resulting invited list. Captures are under artifacts/invitation-modal. A scrollable message region was made keyboard-focusable after the first audit, and close-completion focus was corrected after the browser regression.

The shared test port 3106 was occupied by another active verification process. Playwright now supports a validated optional PLAYWRIGHT_PORT while retaining 3106 by default. Network-origin assertions use the configured origin. No other process was stopped. Formatting-only corrections were needed in existing CV/example files before the repository gate could proceed.

Final repository verification passed with PLAYWRIGHT_CHANNEL=chrome PLAYWRIGHT_PORT=3117 CI=1 ./scripts/verify, including 37 unit tests and 48 browser tests. Both BrightLabs offers passed modal cancellation, simulated sending, persistent status, retained score sorting and company isolation. Real email delivery and recruiter research remain outside this local prototype.
