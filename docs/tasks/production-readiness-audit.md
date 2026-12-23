# Production readiness audit

## Intent

Assess the current working tree of the DoRoboty.ai teaching prototype and deliver the production-readiness skill's standalone Polish HTML report. The user confirmed local-only use with synthetic course data. Public deployment and real recruitment are outside this assessment.

## Acceptance criteria

- Inspect the implementation, persistence, distribution boundaries and check scripts.
- Execute available local verification and record actual results and limitations.
- Evaluate every baseline requirement against the local teaching scope, with evidence and explicit exclusions.
- Save and validate `docs/production-readiness.html`, inspect its browser rendering and provide an opening link.
- Preserve existing application changes. No repairs, dependency installations, commits, publication or deployment are included.

## Behavior register

FEATURES.md was reviewed. This audit adds documentation only and does not change application behavior; the register does not require updating.

## Verification

- The documented Node 24 runtime is available at the existing nvm installation. The default Node 26 stops at the reference kit's explicit Node 24 check.
- Under Node 24, formatting, design reference integrity and six renderer tests, lint, types, 37 application unit tests, the 120-row baseline packet and the production build passed.
- Browser execution initially hit the sandbox's local-port restriction. With the existing Chrome channel and two workers, all 51 browser tests passed.
- A participant source package was created and its pristine file/hash manifest verified in an isolated temporary directory.
- The current npm advisory report identified 13 affected development-package entries (two critical, 11 moderate). Toolchain updates were not performed.
- Credential-pattern review covered current sources, the static build and 72 historical commits. Historical literal test passwords need provenance confirmation; no secret values were copied to this documentation or the report.
- The generated HTML is excluded from Prettier because its embedded state must be maintained through the skill renderer.

The HTML contains the detailed evidence, completed assessment, exclusions and remaining actions. Local test results do not verify a hosted deployment or approve course release.
