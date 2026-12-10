# AGENTS.md — tor2dbear.com

> **Shared rules:** this repo follows the tor2dbear shared rules, vendored in
> [`.shared/`](.shared/AGENTS.md). Read `.shared/AGENTS.md` first; this file adds what is
> particular to the workshop, and `## Local deviations` at the end says where it differs.

The workshop: the apex site at tor2dbear.com, which lists every project. Read
[`README.md`](README.md) first. New projects are started from tor2dbear/shared
(`scripts/new-project`), which opens the PR adding them to `projects.json`.

- `index.html`, `styles.css` — the front page. It fetches `projects.json` at runtime.
- `projects.json` — the project list; `new-project` opens a PR adding a line to it.
- `CONVENTIONS.md` — now only a map of where its rules went in tor2dbear/shared.

## The gate

`.github/workflows/pr-checks.yml` runs `./scripts/check` on every PR, plus the shared fleet
checks. What it guards, because nothing else would notice:

- **`projects.json`** — valid JSON, every field the page interpolates present. A missing field
  renders `undefined` into a card; a malformed file degrades the page to "Projects list
  unavailable".
- **Puck frontmatter** — required keys, a known `status`, a `YYYY-MM-DD` date, so a bad puck
  fails here rather than in the roadmap repo's harvest.
- **Shell scripts** parse and are executable.

## What is served

The repo root minus `.assetsignore`: the front page, `projects.json` and their assets
(`favicon.svg`, `og.png`, `apple-touch-icon.png`, `robots.txt`, `sitemap.xml`). A new
top-level file or folder that is not part of the site goes into `.assetsignore`.

## Local deviations

- **No changelog or version** (`.shared/rules/versioning.md`): a front page with no releases;
  the fleet check runs without its changelog part.
- **No dry-run deploy in the gate** (`.shared/rules/git-and-pr.md`): nothing to build — the repo
  root is served as it is.
