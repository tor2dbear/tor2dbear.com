# AGENTS.md — tor2dbear.com

> **Shared rules:** this repo follows the tor2dbear shared rules, vendored in
> [`.shared/`](.shared/AGENTS.md). Read `.shared/AGENTS.md` first; this file adds what is
> particular to the workshop, and `## Local deviations` at the end says where it differs.

The workshop: the apex site at tor2dbear.com, which lists every project, plus the tools for
starting one. Read [`README.md`](README.md) first.

- `index.html`, `styles.css` — the front page. It fetches `projects.json` at runtime.
- `projects.json` — the project list; `new-project` opens a PR adding a line to it.
- `starter/` — the template every new project is scaffolded from.
- `scripts/new-project` — scaffolds, verifies and registers a project
  (`.shared/rules/new-project.md`). `starter/` and `new-project` move to tor2dbear/shared later.
- `CONVENTIONS.md` — now only a map of where its rules went in tor2dbear/shared.

## The gate

`.github/workflows/pr-checks.yml` runs `./scripts/check` and, as its own job,
`./scripts/check --starter` on every PR, plus the shared fleet checks. What it guards, because nothing else would notice:

- **`projects.json`** — valid JSON, every field the page interpolates present. A missing field
  renders `undefined` into a card; a malformed file degrades the page to "Projects list
  unavailable".
- **Puck frontmatter** — required keys, a known `status`, a `YYYY-MM-DD` date, so a bad puck
  fails here rather than in the roadmap repo's harvest.
- **Shell scripts** parse and are executable.
- **The template still works** — `./scripts/check --starter` scaffolds, installs, tests and
  builds a throwaway project, and runs its gate. `starter/` is run by nobody until someone
  creates a project, so it rots silently otherwise.

## What is served

The repo root minus `.assetsignore`: the front page, `projects.json` and their assets. A new
top-level file or folder that is not part of the site goes into `.assetsignore`.

## Local deviations

- **No changelog or version** (`.shared/rules/versioning.md`): a front page with no releases;
  the fleet check runs without its changelog part.
- **`starter/` is behind the shared rules** (`.shared/rules/new-project.md`): a project scaffolded
  today lacks `.shared/`, `AGENTS.md` (ending in `## Local deviations`), `CLAUDE.md`,
  `CHANGELOG.md`, a `version` in `package.json`, a `fleet` job in its `pr-checks.yml` and a
  `roadmap/README.md`. The starter gets them when it moves to tor2dbear/shared; until then, add
  them by hand to a new project before its first PR (`scripts/sync.mjs` in tor2dbear/shared
  writes `.shared/`).
- **No dry-run deploy in the gate** (`.shared/rules/git-and-pr.md`): nothing to build — the repo
  root is served as it is.
