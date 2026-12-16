# Contributing to KozmiK-Dream-Weaver

Thanks for helping make the skill better. Contributions are welcome via
issues and pull requests.

## Ground rules

- Open an issue first for big changes (new Titan dossiers, roster changes,
  protocol changes) so we can agree on direction before you build.
- Keep `SKILL.md` lean. Detail belongs in `references/<slug>.md` dossiers,
  one level deep, flat filenames.
- Dossiers teach method, not biography: concrete data structures, patterns,
  verification habits, and checklists an agent can execute.
- Defensive security only. No bypassing, evasion, or offensive tooling.
- Never commit secrets, keys, tokens, or personal data.

## Before you open a PR

```bash
node scripts/validate-skill.mjs
```

The validator must pass, and CI runs it on every push and pull request.

## Pull requests

- One change per PR, with a clear title and a short why.
- Link the issue it addresses.
- Maintainers review and merge; `main` is protected and nothing lands
  without review.
