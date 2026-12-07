# Contributing

How work moves from an idea to https://textaudible.github.io.

## Branches

| Branch | Purpose | Receives changes from |
|---|---|---|
| `main` | Production. Every merge is deployed to GitHub Pages. | `develop` (a release), `hotfix/*` |
| `develop` | Integration. Finished work waits here for the next release. | Work branches, and `main` after a hotfix |
| Work branches | One piece of work each. Deleted after merging. | Your commits |

Never push directly to `main` or `develop`, and never force push them. Change them only by pull request, after testing.

## Work branch names

Start every work branch from an up-to-date `develop`. Name it `<type>/<short-description>`, in lower case with hyphens.

| Type | Use for | Example |
|---|---|---|
| `feat/` | A new page, section or capability | `feat/screenshots-gallery` |
| `fix/` | Something that is wrong or broken | `fix/mobile-nav-overflow` |
| `docs/` | README, CONTRIBUTING, comments only | `docs/release-steps` |
| `chore/` | Tooling, dependencies, settings, no visible change | `chore/update-astro` |
| `refactor/` | Restructure code, same result | `refactor/legal-layout` |
| `style/` | Visual or CSS-only change | `style/footer-spacing` |
| `ci/` | GitHub Actions workflows | `ci/cache-node-modules` |
| `perf/` | Faster or smaller site | `perf/compress-logo` |
| `test/` | Checks in `scripts/verify-site.mjs` | `test/check-og-tags` |
| `build/` | Astro configuration and build | `build/astro-sitemap` |
| `hotfix/` | Urgent fix to production. Starts from `main`. | `hotfix/privacy-link` |

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/): `<type>: <brief summary>`, in the imperative, lower case, no full stop.

```
feat: add screenshots to the home page
fix: stop the privacy table overflowing on phones
docs: explain the release steps
chore: update astro to 7.5
```

Pull request titles follow the same format. Feature pull requests are squash-merged, so the title becomes the single commit on `develop`.

## Everyday flow

```sh
# 1. Start from the latest develop
git switch develop
git pull --ff-only
git switch -c feat/short-description

# 2. Work, then check
npm run check:site

# 3. Commit and push
git add -A
git commit -m "feat: brief summary"
git push -u origin feat/short-description

# 4. Open a pull request into develop
gh pr create --base develop --fill

# 5. After it is merged, tidy up
git switch develop
git pull --ff-only
git branch -d feat/short-description
```

## Release to production

```sh
gh pr create --base main --head develop --title "release: short summary of what ships"
```

Merge it with a **merge commit**, never squash, so `main` and `develop` keep the same history. GitHub Actions then builds, checks and deploys the site.

## Hotfix

For a production problem that cannot wait for the next release:

```sh
git switch main && git pull --ff-only
git switch -c hotfix/short-description
# fix, check, commit "fix: ..."
gh pr create --base main --title "fix: brief summary"
```

After it is merged, bring the fix back into `develop`:

```sh
gh pr create --base develop --head main --title "chore: merge main into develop after hotfix"
```

## Checks on every pull request

- **Build and verify**: builds the site and runs `scripts/verify-site.mjs` (legal text word for word, no third-party requests, footer and accessibility basics).
- **Branch policy**: the branch name, the target branch and the pull request title follow this guide.

Both must pass before merging.

## Rules that never change

- Never edit `src/legal/`. Those files are exact copies of the app's legal documents.
- Never add anything that loads from another site: fonts, scripts, analytics, embeds.
- Never commit secrets, `node_modules/` or `dist/`.
