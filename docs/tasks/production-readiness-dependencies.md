# Production readiness dependency remediation

## Intent

Update the dependencies identified by the production-readiness report, rerun verification, and refresh the existing standalone HTML report while retaining its completed audit history. The user explicitly authorized these repairs. The previously confirmed scope remains a local teaching prototype with synthetic data.

## Acceptance criteria

- Inspect the npm remediation plan and apply compatible dependency fixes without running package installation hooks.
- Preserve application source changes and the immutable design reference; do not upgrade unrelated major dependencies.
- Run the documented verification gate with the existing Node 24 runtime and Chrome, inspect the current advisory report, and repeat data recovery and participant-package verification.
- Refresh the HTML through the skill renderer, bind current evidence to the new source/build/configuration, retain unresolved requirements and prior results, and check its browser presentation.
- Explain the remaining steps before publishing. No deployment, external data mutations or publication are authorized.

## Behavior register

FEATURES.md was reviewed. This toolchain remediation is intended to preserve application behavior, so the register does not require updating unless verification reveals a behavior change.

## Result and verification

- Updated compatible toolchain dependencies with installation hooks disabled: Vite 7.3.8, typescript-eslint 8.77.0, shadcn 4.24.1, cross-spawn 7.1.2, semver 6.3.2/7.8.6, minimatch 11.0.21, and their required transitive updates. The three direct package ranges now require the repaired versions or later compatible versions. Runtime dependency versions did not change.
- `npm ci --ignore-scripts` passed with Node 24.24.0, and `npm ls --all` reported no dependency-tree problems. All package download references remain on the npm registry.
- The complete `./scripts/verify` gate passed with the existing Chrome channel and `CI=1` for two workers: formatting, immutable design reference and six renderer tests, lint, types, 37 application unit tests, 120 baseline records, production build and 51 browser tests. No browser test retries were needed.
- A separate final `npm audit --json --ignore-scripts` returned zero known vulnerabilities, compared with 13 before remediation.
- Export/import recovery was repeated using a synthetic scenario in two isolated Chrome contexts; participant packaging and its pristine manifest were verified again.
- Current source/build credential-pattern checks found no matches. Historical literal test passwords remain unverified; this task did not establish whether they were ever used in a real service.
- npm emitted an ESLint 9 end-of-life warning. The official support page confirms that status; migration to ESLint 10 is a separate maintenance recommendation, not an automatic major update in this repair.
- The user confirmed planned publication as a synthetic course demo, with hosting to be selected later. This expands the release question beyond the previous local-only scope. Hosting configuration and the production address therefore remain unresolved; local success does not verify publication.

The immutable reference kit and application source changes were preserved. No commit, push or deployment was performed. The refreshed HTML retains the prior completed audit and records current evidence separately.
