# Netlify and GitHub setup

## Intent

Prepare the teaching prototype for Netlify continuous deployment from the existing GitHub repository, link the local folder to the correct Netlify project when account access is available, and identify remaining publication requirements. Preserve unrelated local changes and the synthetic-data boundary.

## Acceptance criteria

- Confirm the GitHub repository, production branch, repository-root layout and difference between local and remote sources.
- Configure the actual Vite build output and Node 24 in a schema-checked `netlify.toml`.
- Ignore `.netlify/` before any local project linking. Never invent or commit a site identity or authentication token.
- Inspect the Netlify project's repository/build configuration when authenticated access is available; distinguish local preparation from a completed account-side link.
- Run the existing verification gate and save an updated readiness report and a provider-specific handoff.
- Do not publish a manual build or push the unrelated working tree as part of configuration preparation.

## Behavior register

FEATURES.md was reviewed. Build configuration and linking metadata do not change product behavior; no feature-register update is required.

## Verification and handoff

- Confirmed repository `annatrukhan96-rgb/doroboty-ai`, administrative connector access and remote `main` at `81682a81c186e9065ec8fab4d7bd368556fdfe6a`. The local branch and uncommitted candidate contain changes absent from that remote commit. `main` has no branch protection; no repository policy was changed.
- `netlify.toml` passed the official draft-07 Netlify JSON schema using the existing Ajv dependency. It uses the repository root, Node 24, `npm run build` and `dist`. Hash routing needs no history rewrite.
- `.netlify/` is ignored, and `git check-ignore .netlify/state.json` confirms the rule. No site identity was fabricated or stored.
- Netlify showed its sign-in page. Access to the existing native Chrome session timed out. Account-side linking, team/project selection, GitHub App permissions, build activation and production configuration remain unverified.
- The fresh advisory check found a new moderate development-only issue in `postcss-selector-parser` 7.1.6. A compatible remediation updated it to 7.2.1 and removed its obsolete transitive dependency, with installation hooks disabled. The official advisory limits exposure to synchronous parsing of untrusted selectors; this app uses it through shadcn tooling. No exploit was attempted.
- After that patch, the complete Node 24/Chrome verification gate passed: formatting, reference integrity and six renderer tests, lint, types, 37 application unit tests, baseline 120 records, build and 51 browser tests. The browser suite completed in 40.8 seconds without retries.
- Export/import recovery again preserved all data across isolated contexts and reload (81,849 bytes, 29 personas, 24 applications). The participant package and pristine manifest passed. Final npm audit returned zero known vulnerabilities; the installed dependency tree has no reported problems.
- Current source/build credential-pattern review found no matches in 330 inspected files. Three previously flagged historical files were reread without copying credential values; provenance of those old literal test passwords remains unresolved.

`docs/NETLIFY.md` records exact build settings, GitHub publication requirements and the account-side steps still needed. The refreshed HTML retains previous completed results and clearly separates prepared local configuration from a verified connection or deployment. No commit, push, remote CI run or deployment was performed.

## Connection completion — 2026-12-23

- After the user's Netlify and GitHub sign-ins, Netlify created project `doroboty-ai-yp9r`, ID `c7cf9dfa-965f-487a-9c27-2a340fb8bca9`, in team `anna-trukhan-l0cszy0` and connected `annatrukhan96-rgb/doroboty-ai`.
- Verified the saved repository link, `main`, active builds, automatic publishing, Node 24.x, `npm run build`, `dist` and no base directory. The project remains private to the user.
- Inspected Netlify's installed GitHub App permissions, narrowed its initial all-repositories scope to exactly `doroboty-ai`, and reread the saved setting. Code/metadata are read-only; checks, statuses, issues and pull requests allow read/write. No new permission category was granted.
- Git import automatically built and published private deploy `6b2b92c574e7084dc19489ce` from the older remote `main@81682a8` in 20 seconds. The app ID and deploy ID were read from the actual UI. No claim is made that this deploy contains the audited local candidate.
- Saved the verified project ID to ignored `.netlify/state.json`, matching the CLI's observed `state.set('siteId', site.id)` convention. No authentication data is stored there.
- Updated the provider handoff to describe the completed connection and remaining source synchronization/release checks. No application source changes, commit, push, paid upgrade or public-visibility change were performed.
- After saving the binding, the full local verification gate passed again: 37 application unit tests and 51 browser tests (38.5 seconds, no retries), plus formatting, design-reference checks, lint, types, baseline verification and build. Export/import recovery and a new pristine participant package also passed. The final npm audit again reported zero known vulnerabilities.
- The final credential-pattern check inspected 331 current source/build/binding files without matches; the three historical test-password findings remain unresolved. The local state is valid JSON and excluded from Git's file inventory.
