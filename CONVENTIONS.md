# Conventions — moved

The rules for every tor2dbear repo now live in **[tor2dbear/shared](https://github.com/tor2dbear/shared)**,
and each project carries a vendored copy in `.shared/`. Where each section of this file went:

| Was here | Now |
| --- | --- |
| The fleet | [`projects.json`](projects.json) (the front page) and the roadmap repo's `sources.json` |
| Domains, Hosting, The deploy flow, Exception: built in CI | [`rules/cloudflare.md`](https://github.com/tor2dbear/shared/blob/main/rules/cloudflare.md) |
| The merge gate | [`rules/git-and-pr.md`](https://github.com/tor2dbear/shared/blob/main/rules/git-and-pr.md) → The merge gate; what *this* repo gates on is in [`AGENTS.md`](AGENTS.md) |
| Repo hygiene, Adding a project | [`rules/new-project.md`](https://github.com/tor2dbear/shared/blob/main/rules/new-project.md) |
| Roadmap | [`rules/roadmap.md`](https://github.com/tor2dbear/shared/blob/main/rules/roadmap.md) |

`starter/` and `scripts/new-project` still live in this repo; they move to tor2dbear/shared in a
later release.
