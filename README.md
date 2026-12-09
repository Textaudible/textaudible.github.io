# textaudible.github.io

The official website for [Textaudible](https://github.com/2musime/textaudible): offline, on-device text-to-speech for content creators.

Built with [Astro](https://astro.build). The output is plain static HTML and CSS: no JavaScript, cookies, analytics or third-party requests.

## Pages

| URL | Source |
|---|---|
| `/` | `src/pages/index.astro` |
| `/privacy-policy/` | `src/pages/privacy-policy.astro`, text from `src/legal/PRIVACY.md` |
| `/terms/` | `src/pages/terms.astro`, text from `src/legal/LICENSE.md` |
| `/acceptable-use/` | `src/pages/acceptable-use.astro`, text from `src/legal/ACCEPTABLE-USE.md` |
| `/contact/` | `src/pages/contact.astro` |
| `/licenses/` | `src/pages/licenses.astro` |
| `404.html` | `src/pages/404.astro` |
| `/privacy/`, `/support/`, `/contacts/` | Redirects, set in `astro.config.mjs` |

Product facts (version, features, requirements, links) live in one place: `src/data/site.ts`.

## Work on it

Requires the Node version in `.node-version` (fnm and nvm read it).

```sh
npm ci
npm run dev          # http://localhost:4321
npm run check:site   # build, then run every check
```

## Checks

`npm run verify` checks the built site in `dist/` and fails if:

- a legal Markdown file differs from the app repository at tag v1.3.0 (SHA-256);
- a legal page does not show its document word for word;
- any page has a script, frame or form, or loads anything from another site;
- a page is missing `lang="en"`, its single h1, image alt text, the contact email or the copyright line;
- an em or en dash, or the spelling "TextAudible", appears.

## Legal documents

The files in `src/legal/` are exact copies from the app repository. Never edit them here. When the app publishes a new version of a document, copy the new file, update its SHA-256 in `scripts/verify-site.mjs`, and check the result.

## Branches and deployment

- `main` is production. Every push to `main` is built, checked and deployed to GitHub Pages by `.github/workflows/site.yml`.
- `develop` collects finished work. CI builds and checks it.
- Work branches (`feat/`, `fix/`, `docs/`, `chore/` and others) start from `develop` and return to it by pull request.

The full workflow, branch names and commit messages are in [CONTRIBUTING.md](CONTRIBUTING.md).

GitHub Pages must be set to deploy from GitHub Actions: **Settings, Pages, Build and deployment, Source: GitHub Actions**.

## Open items

Search the built site for `class="todo"` to find every visible owner note.
