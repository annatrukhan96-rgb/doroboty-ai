# Recruiter invitation template and confirmation

Add a persisted company-owned invitation template with subject/body and candidate/job/company/recruiter placeholders. Allow template authoring from the candidate list and from the invitation preview. Reuse it for all company jobs, preserve prior saves and store an immutable message snapshot with the application after explicit confirmation.

Use a dedicated employer-only invitation preview and success screen from both list and record. The success state names the candidate and explicitly identifies the local simulated email delivery. Keep offer/status/score/search context on return. Do not invent candidate email addresses or add a runtime mail service. Verify company and candidate boundaries, blank/invalid template recovery, cancellation, reload and prevention of duplicate invitations. Follow Poster People C01/C02/C13/C19/C22 and preserve the source kit.

## Verification and adaptation

The existing invitation confirmation was a dialog. It is now an employer-only page with a personalized message preview, inline company-template editing and confirmation, followed by a persisted success screen. The default sample text was authored with an AI assistant. There is no runtime AI or real email delivery. Candidate email addresses are not present in the scenario, so the recipient is identified by the submitted name. Template scope is the company and is shared across its offers.

Unit tests exercise template validation, personalization, persistence, company ownership, immutable messages and duplicate rejection. Browser journeys cover two BrightLabs offers, cancellation, reload, another company, preservation of recruiter notes, and recovery from an unknown placeholder. The previous invitation test was updated from dialog cancellation to the new route. Final PLAYWRIGHT_CHANNEL=chrome CI=1 ./scripts/verify passed with 35 unit and 47 browser tests.

The separate visual review captured template, preview and success at 1280, 390 and 320 px with no horizontal page overflow. Axe found no WCAG A/AA violations in the preview and success states checked. Captures are under artifacts/invitations. Email sending remains explicitly simulated in both preview and confirmation. Human usability sessions remain unperformed.
