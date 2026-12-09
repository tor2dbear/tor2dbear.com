# tor2dbear.com — the workshop

The apex site and the hub for the `tor2dbear` project fleet.

Two jobs:

1. **Front door.** `tor2dbear.com` lists every project and links to its subdomain, so the
   bare apex is a real page — not a 404. The polished portfolio lives at
   [tor-bjorn.com](https://www.tor-bjorn.com); this is where the things actually run.
2. **The project list.** `projects.json` is the one source of truth for the cards. New
   projects are started from [tor2dbear/shared](https://github.com/tor2dbear/shared), whose
   `new-project` opens the pull request that adds them here. The rules every repo follows live
   there too (vendored here in `.shared/`); [`CONVENTIONS.md`](CONVENTIONS.md) maps where its
   old sections went.

## Layout

```
index.html          the front page (no build step)
styles.css          theme-aware, no external assets
projects.json       the project list — one source of truth for the cards
favicon.svg         the bear mark (theme-aware); also the eyebrow on the page
og.png              social preview; apple-touch-icon.png — both rendered by scripts/og/
robots.txt          allows everything, points at the sitemap
sitemap.xml         the one URL this site has
wrangler.jsonc      Cloudflare static-assets Worker config for the apex
.assetsignore       keeps docs/config out of the served bundle
CONVENTIONS.md      where the multirepo rules went (tor2dbear/shared)
AGENTS.md           notes for agents working here
.shared/            the vendored shared rules — never edited by hand
```

## Start a new project

From a checkout of [tor2dbear/shared](https://github.com/tor2dbear/shared):

```bash
./scripts/new-project <slug> --name "Name" --blurb "One line."
```

It scaffolds, verifies and registers the project — including the pull request here that adds
it to `projects.json`. See `rules/new-project.md` there.

## Add an existing project to the front page

Edit `projects.json` — add an object under `projects` (name, url, repo, blurb, color,
stack). The page reads it at runtime; no rebuild needed. (For a *new* project,
`new-project` does this for you.)

## Search and sharing

The page carries a canonical URL, Open Graph tags and JSON-LD (a `WebSite` and a `Person`
with `sameAs` to the portfolio and GitHub), so "tor2dbear" has a page to resolve to.
`og.png` and `apple-touch-icon.png` are committed images: after changing
`scripts/og/card.html` or `favicon.svg`, re-render them with `node scripts/og/render.cjs`.

## Develop & deploy

Static site, Cloudflare static-assets Worker. Deploys are handled by Workers Builds:
the `tor2dbear-com` Worker is connected to this repo, so **pushing to `main` deploys
production** and any other branch gets a preview URL. Nothing to run by hand.

```bash
npx wrangler dev      # local preview
./scripts/check       # the merge gate, run by hand
```

`scripts/check` is what CI runs on every pull request: it validates `projects.json`,
the roadmap pucks and the shell scripts.

Follows the fleet flow: branch → preview → PR → merge to `main` → production. See
[`rules/cloudflare.md`](.shared/rules/cloudflare.md) → The deploy flow.
