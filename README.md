# KozmiK-Dream-Weaver (v3.1.1)

**A 19-Titan Agent Skill for Google Antigravity CLI, Claude Code, Cursor, Gemini CLI, and Codex CLI.**

KozmiK-Dream-Weaver (`kozmik-dream-weaver`) is an open-standard [`agentskills.io`](https://agentskills.io/) orchestrating full-stack software engineering, Vibe Coding, scalable web/app architecture, media pipelines, AI agent evaluation, algorithmic optimization, and defensive security auditing by choosing from 19 of the world's most dynamically specialized Titan dossiers. Guided by the **Aetherius** protocol your agent follows a methodical execution plan instead of simple vague persona prompts, it uses **3-tier progressive disclosure** to dynamically load and blend 2 to 5 deeply researched, one-page computer science dossiers on demand--giving your coding agent concrete data structures, architectural patterns, algorithmic verification habits, and defensive security gates. Trigger on 'Initialize KDW', 'Activate Dream Weaver', 'Start Aetherius Protocol', or simply unleash 'KozmiK-Dream-Weaver'. Don't trigger for quick Q&A, single-line bug fixes, or narrow tasks handled by a dedicated single-purpose skill."

---

## Features

- **19 One-Page Technical Titan Dossiers** (`references/*.md`): Systems architecture, immutable data modeling, React/UI mental models, modular monoliths, boring-tech scaling, offline-first sync, zero-dependency media pipelines, mechanistic AI observability, competitive algorithms, and defensive security.
- **Strict 3-Tier Progressive Disclosure**: Keeps `SKILL.md` lean (~7.5 KB) with flat, clickable one-level relative links so every file loads in a single read pass under Google Antigravity's runtime limits.
- **Pre-Built Titan Blend Recipes**: Ready-to-run blends for Full-Stack Web Apps/SaaS, Automated Media Pipelines, AI Agent Harnesses, High-FPS Canvas/WebGL, Local-First Sync Apps, and High-Conversion Funnels.
- **Zero-Dependency Validator & GitHub CI**: Run `node scripts/validate-skill.mjs` locally or automatically on every push/PR via GitHub Actions.

---

## Repository Structure

```text
kozmik-dream-weaver-skill/
|-- SKILL.md                              # Tier 1+2 manifest & 19-Titan orchestrator
|-- README.md                             # Repository overview & install guide
|-- ANTIGRAVITY_CLI_GUIDE.md              # Antigravity CLI compatibility & tips
|-- AUDIT_REPORT.md                       # v2.0.0 -> v3.x architectural audit log
|-- .gitignore                            # Secret & OS artifact hygiene
|-- .github/
|   \-- workflows/
|       \-- validate-skill.yml            # Automated CI skill validation
|-- scripts/
|   \-- validate-skill.mjs                # Zero-dependency bundle validator
\-- references/                           # Tier 3: 19 flat one-page Titan dossiers
    |-- andrew-he-ecnerwala.md
    |-- chris-lattner.md
    |-- chris-olah.md
    |-- dan-abramov.md
    |-- drew-houston.md
    |-- fabrice-bellard.md
    |-- gennady-korotkevich-tourist.md
    |-- guido-van-rossum.md
    |-- jiang-lingyu-jiangly.md
    |-- john-carmack.md
    |-- julian-assange.md
    |-- kevin-mitnick.md
    |-- kevin-systrom.md
    |-- linus-torvalds.md
    |-- mike-krieger.md
    |-- mikko-hypponen.md
    |-- rich-hickey.md
    |-- satoshi-nakamoto.md
    \-- tobias-lutke.md
```

---

## Installation

### Google Antigravity CLI (Project / Remote Agents)
```bash
mkdir -p .agents/skills
git clone https://github.com/HurtzDonut559/kozmik-dream-weaver-skill.git .agents/skills/kozmik-dream-weaver
```

### Google Antigravity CLI (Global -- All Local Projects)
```bash
mkdir -p ~/.gemini/config/skills
git clone https://github.com/HurtzDonut559/kozmik-dream-weaver-skill.git ~/.gemini/config/skills/kozmik-dream-weaver
```

### Claude Code / Cursor / Codex CLI
```bash
# Claude Code (global)
git clone https://github.com/HurtzDonut559/kozmik-dream-weaver-skill.git ~/.claude/skills/kozmik-dream-weaver

# Cursor / Codex CLI (project)
git clone https://github.com/HurtzDonut559/kozmik-dream-weaver-skill.git .agents/skills/kozmik-dream-weaver
```

---

## Usage

Once installed, verify discovery in Antigravity CLI with `/skills`, then activate manually or naturally:

```text
/kozmik-dream-weaver Architect a local-first SaaS MVP with offline sync and hardened auth.
```

Or use trigger phrases such as **"Initialize KDW"** or **"Activate Dream Weaver"**.

---

## Validation

Verify the manifest, Antigravity token/byte limits, flattened links, cross-blend references, and secret hygiene before committing:

```bash
node scripts/validate-skill.mjs
```

---

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md)
and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). `main` is protected:
changes land by reviewed pull request with the validator passing.

## Support

If KozmiK-Dream-Weaver accelerates your coding, helps you weave your dream
software into reality, or ship your projects faster and better, consider
fueling its development — and the future developments still to come.
Every tip keeps the forge lit. Thank you so much, very many times each
day, every long day, all day-all long. ⚡️

- **PayPal:** [paypal.me/Krondozia559](https://paypal.me/Krondozia559)
- **Cash App:** [$KOBSoLoki](https://cash.app/$KOBSoLoki)
- **Chime:** $KOB223
- **Venmo:** [@ViKing223](https://venmo.com/u/ViKing223)

## License

MIT — see [LICENSE](LICENSE).
