# Employer navigation on a published offer

On /#/oferty/:slug, use the signed-in employer's company and the published job's company to identify an owned offer. Follow Poster People C13 for the return link, C21 and C01 for the action panel and C09 for related cards. Reuse the workspace's candidate count and filtered destination. The host adapts the action slots to the owner without changing the public kit or shared controls.

Acceptance covers direct and workspace entry, keyboard access to filtered candidates including zero applications, a return to the employer job list, absence of application prompts for owners, and recommendations exclusively for candidates and guests. Verify another employer and the operator have no owner links or recommendations. Preserve candidate Apply/Save and guest sign-in. Check wide and narrow layouts, including the sidebar stacking boundary.

## Verification

Closed for the scoped routes. The two new browser tests in tests/e2e/offer-navigation.spec.ts exercise the BrightLabs owner, a different employer, operator, candidate and guest. Confirmed the employer return links, filtered lists for four and zero submissions, keyboard activation, paired action spacing, and recommendation visibility. Reviewed the full owner views at 1280, 390 and 320 px. At these widths the primary link matched the kit at 14 px / 600, 21 px line height, 50 px height, 18 px radius and pink fill. Captures are under artifacts/offer-navigation. The shared company page and public directory remain unchanged. The local verification command PLAYWRIGHT_CHANNEL=chrome CI=1 ./scripts/verify passed with 30 unit and 40 browser tests.
