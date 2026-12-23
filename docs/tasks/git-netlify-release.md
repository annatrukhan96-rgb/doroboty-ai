# Publish the current application through GitHub

## Intent

Save the current local application changes in Git, deliver the reviewed candidate to GitHub's production branch through the existing quality workflow, and verify Netlify's resulting build and the deployed application. The user explicitly authorized the GitHub update and deployment.

## Acceptance criteria

- Review all pending application, data, test, dependency and deployment-configuration changes before recording the candidate.
- Preserve the synthetic teaching scope and ensure the private Netlify project is not made public.
- Keep `.netlify/`, credentials, generated builds, browser saves and test artifacts outside the commit.
- Run `./scripts/verify` and inspect the candidate in a separate review pass before merging.
- Check GitHub CI and the exact Netlify deploy commit, then exercise the main candidate/employer journey, persistence and a narrow layout under the deployed address.
- Save actual release verification evidence locally in `artifacts/netlify-release/`. The existing readiness HTML is a dated pre-release assessment, not a continuously updated publication status.

## Behavior register

FEATURES.md describes the pending recruitment-screening, invitation, CV/source, navigation and browser-persistence changes and their limits. It was reviewed as part of this release. The release tooling itself adds no product behavior.

## Review scope

Review role/company ownership, shared schemas, immutable application/message snapshots, compatibility of earlier browser saves, simulated delivery, source attribution, browser-origin checks, dependency repairs, static build settings and exclusion of local Netlify state.

## Candidate verification and separate review

The release review found no blocking issue in the pending changes. Company ownership checks, shared validation, immutable invitation snapshots, synthetic delivery, source attribution and legacy browser-save handling were reviewed separately from implementation. Existing source and tests describe the simulated boundaries. The Netlify configuration publishes only `dist` and retains Node.js 24; local binding and generated artifacts are ignored.

The complete `./scripts/verify` gate passed using Node.js 24.24.0 and installed Chrome (`PLAYWRIGHT_CHANNEL=chrome`, `CI=1`): formatting, lint, types, 37 unit tests, design-system checks, baseline verification, production build and 51 browser tests. `npm audit --json --ignore-scripts` reported zero vulnerabilities. The build emitted a non-blocking chunk-size advisory. These are local results; remote CI and the resulting deployment must be verified separately before reporting release success.
