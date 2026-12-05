# tor2dbear.com — the workshop

The apex site and the hub for the `tor2dbear` project fleet.

Two jobs:

1. **Front door.** `tor2dbear.com` lists every project and links to its subdomain, so the
   bare apex is a real page — not a 404. The polished portfolio lives at
   [tor-bjorn.com](https://www.tor-bjorn.com); this is where the things actually run.
2. **Starting projects.** `scripts/new-project` and `starter/` scaffold and register a new
   project. The rules every repo follows live in [tor2dbear/shared](https://github.com/tor2dbear/shared)
   (vendored here in `.shared/`); [`CONVENTIONS.md`](CONVENTIONS.md) maps where its old sections went.

## Layout

```
index.html          the front page (no build step)
styles.css          theme-aware, no external assets
projects.json       the project list — one source of truth for the cards
wrangler.jsonc      Cloudflare static-assets Worker config for the apex
.assetsignore       keeps docs/config out of the served bundle
CONVENTIONS.md      where the multirepo rules went (tor2dbear/shared)
AGENTS.md           notes for agents working here
.shared/            the vendored shared rules — never edited by hand
scripts/new-project bootstraps a whole new project in one command
starter/            the template new projects are scaffolded from
```

## Start a new project

```bash
./scripts/new-project <slug> --name "Name" --blurb "One line."
```

Scaffolds from `starter/`, checks that it installs, tests and builds, creates
`tor2dbear/<slug>`, and opens the two pull requests that list it on the front page
and the roadmap board. It finishes by printing the Cloudflare **Import a
repository** settings to paste in. `--dry-run` shows the whole run without
touching anything remote; `--help` lists the flags.

That last step is a dashboard visit on purpose. Connecting a repo to a Worker
needs Cloudflare's GitHub App, which cannot be installed headlessly — and the
import flow deploys, claims `<slug>.tor2dbear.com` and turns on builds-on-push in
one pass. Deploying from your laptop first would only produce a Worker with no
CI/CD attached.

## Add an existing project to the front page

Edit `projects.json` — add an object under `projects` (name, url, repo, blurb, color,
stack). The page reads it at runtime; no rebuild needed. (For a *new* project,
`new-project` does this for you.)

## Develop & deploy

Static site, Cloudflare static-assets Worker. Deploys are handled by Workers Builds:
the `tor2dbear-com` Worker is connected to this repo, so **pushing to `main` deploys
production** and any other branch gets a preview URL. Nothing to run by hand.

```bash
npx wrangler dev      # local preview
./scripts/check       # the merge gate, run by hand
```

`scripts/check` is what CI runs on every pull request: it validates `projects.json`,
the roadmap pucks and the shell scripts. `./scripts/check --starter` additionally
scaffolds a throwaway project through `new-project` and builds it.

Follows the fleet flow: branch → preview → PR → merge to `main` → production. See
[`rules/cloudflare.md`](.shared/rules/cloudflare.md) → The deploy flow.
