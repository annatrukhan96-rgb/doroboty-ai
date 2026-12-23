# Netlify continuous deployment

## Repository and folder

- Repository: <https://github.com/annatrukhan96-rgb/doroboty-ai>.
- Connected production branch: `main`.
- Local application folder: `/Users/annatrukhan/Documents/landing-do-roboty/doroboty-ai`.
- That folder is the Git repository root. Leave Netlify's base and package directories empty; do not enter `doroboty-ai` as a subdirectory.
- Build command: `npm run build`.
- Publish directory: `dist`.
- Node.js: 24, declared in `.nvmrc` and `netlify.toml`.

The app is static React/TypeScript/Vite with hash routes. It needs no database, functions, runtime service, API key or secret environment variable. Netlify installs dependencies from `package-lock.json`; build-time development dependencies are required. No history-routing catch-all rewrite is needed for URLs using `/#/`.

Publish only `dist`. Do not publish the source root, `.git`, `docs/source`, the readiness report, test output or instructor materials. The live demo remains a synthetic teaching prototype: selecting a persona is not authentication, each browser has its own local scenario, and a shared URL does not transfer saved data.

## Initial connection evidence (2026-12-23)

The GitHub connector confirmed administrative access to the repository and `main` at commit `81682a81c186e9065ec8fab4d7bd368556fdfe6a` during the initial setup. At that time, `feature/employer-experience-cards` contained additional uncommitted features and dependency repairs that were absent from GitHub. This section records that initial setup, not the latest release status.

The connection was completed and verified on 2026-12-23:

- Netlify project: `doroboty-ai-yp9r`, in Anna Trukhan's team (`anna-trukhan-l0cszy0`).
- Project ID: `c7cf9dfa-965f-487a-9c27-2a340fb8bca9`.
- Dashboard: <https://app.netlify.com/projects/doroboty-ai-yp9r/manage>.
- Site address: <https://doroboty-ai-yp9r.netlify.app/>. The project is **private, only you**; this is not a publicly accessible demo.
- Connected repository: `annatrukhan96-rgb/doroboty-ai`; production branch `main`; pull requests receive previews.
- Builds are active and automatic publishing is on. The account-side build settings match the local configuration: `npm run build`, `dist`, no base directory, Node 24.x, Ubuntu Noble 24.04.
- GitHub App installation: <https://github.com/settings/installations/196463599>. Repository access was narrowed from all repositories to **Only select repositories**, with exactly `annatrukhan96-rgb/doroboty-ai` selected. The saved scope was reread and verified.
- Granted permissions: read code and metadata; read/write checks, commit statuses, issues and pull requests. The installation does not grant write access to application code. GitHub also permits read-only access to public repositories, as stated on its installation page.
- The local `.netlify/state.json` now stores the actual project ID in the Netlify CLI's `siteId` field. It contains no credentials and is ignored by Git. This association does not authenticate a local CLI session.

During Git import, Netlify automatically built and published its first **private** version: deploy `6b2b92c574e7084dc19489ce`, `main@81682a8`, successful in 20 seconds. This is the older remote version, not the current audited working copy. No manual upload, source commit, push or switch to public visibility was performed.

GitHub reported that `main` is not protected. The existing quality workflow runs for pull requests and pushes to `main`, but its presence does not prevent an unchecked push from triggering Netlify. Agree a review/CI gate before the next production-branch update; no repository protection policy was changed during this setup.

## Publish subsequent changes from GitHub

1. Prepare and review a coherent GitHub release candidate containing the intended application changes, dependency repairs and `netlify.toml`. Preserve unrelated work and keep `.netlify/state.json` untracked.
2. Push that candidate to a GitHub branch and verify the existing quality workflow. Inspect its Deploy Preview before merging into `main`. Local test results do not prove remote CI passed.
3. Agree the review/CI gate for `main`. Builds and automatic publishing are already enabled, so a push or merge to `main` can replace the current private version.
4. After the approved merge, verify the resulting Netlify deployment's exact commit, build settings and main user journey at its address. File-based settings in `netlify.toml` take precedence over conflicting UI settings.
5. Keep the project private until public access is explicitly requested and the remaining readiness checks are resolved. A preview URL alone is not access control.

## Checks still needed before publication

- Verify that the GitHub candidate includes the local dependency repairs and features; Netlify cannot deploy changes that exist only on this computer.
- Confirm the old literal test passwords were never used in a real service. No values belong in this document or public build.
- Agree the intended audience, responsible person, expected usage, contact route and response to failures.
- Preserve a known working artifact and a scenario export, then rehearse recovery and compatibility with saved data in an isolated browser. For an incorrect published Netlify version, use a reviewed source revert and a fresh Git build; a failed build does not replace the previously published site.
- Agree a short post-deploy check and a criterion for stopping the rollout. Inspect diagnostic information without real CVs, private notes or credentials.
- After publication, verify actual HTTPS, asset/PDF delivery, hash deep links, application submission, employer decision, reload and export/import under the deployment URL.

The HTML checklist at `docs/production-readiness.html` records a dated assessment and unresolved requirements. The initial setup verified the account-side Git connection and older private deploy. The release task is recorded in `docs/tasks/git-netlify-release.md`; actual subsequent CI, deploy identifiers and smoke-test results are saved locally in the ignored `artifacts/netlify-release/` directory.

## Sources

- <https://docs.netlify.com/build/configure-builds/overview/>
- <https://docs.netlify.com/build/configure-builds/file-based-configuration/>
- <https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/>
- <https://github.com/netlify/cli/blob/main/src/commands/link/link.ts>
