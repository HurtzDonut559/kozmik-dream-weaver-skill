# KozmiK-Dream-Weaver (v3.1.1) x Google Antigravity CLI Compatibility Guide

**Verdict: Ready -- KDW v3.1.1 is fully tuned for Google Antigravity CLI (`agy`), App, IDE, and Remote Agents.**

---

## 1. Antigravity Runtime & Spec Audit (v3.1.1)

| Antigravity CLI Check | Requirement / Limit | KDW v3.1.1 Status |
| :--- | :--- | :--- |
| **Manifest Format** | `SKILL.md` with YAML frontmatter (`name`, `description`) | **PASS** (`kozmik-dream-weaver`, third-person description) |
| **Name Bound** | Lowercase + hyphens, $\le 64$ chars, matches install folder | **PASS** (19 chars) |
| **Description Bound** | $\le 1,024$ chars | **PASS** (~518 chars, includes negative trigger) |
| **Negative Trigger** | Prevents over-triggering on tiny edits or narrow skills | **APPLIED** (v3.1.1) |
| **Reference Depth & Links** | One level deep (`references/*.md`) with direct Markdown links | **APPLIED** (v3.1.1) |
| **Single-Read Ceiling** | $\le 800$ lines or $45\text{ KiB}$ per file read | **PASS** (`SKILL.md` ~100 lines; each Titan ~55 lines) |
| **Preloaded Body Cap** | $\le 24\text{ KB}$ Markdown body | **PASS** (~7.5 KB) |

---

## 2. Where to Install KDW for Antigravity CLI

- **Project / Workspace Scope (Recommended & works with Remote Agents):**
  ```text
  <your-repo>/.agents/skills/kozmik-dream-weaver/
  ```
- **Global Scope (Available across all local projects):**
  ```text
  ~/.gemini/config/skills/kozmik-dream-weaver/
  ```

---

## 3. How to Verify & Run in Antigravity CLI

1. Launch Antigravity CLI (`agy`).
2. Run **`/skills`** -- confirm `kozmik-dream-weaver` appears in the discovered skills list.
3. Invoke manually with **`/kozmik-dream-weaver`** or naturally via **"Initialize KozmiK"** / **"Weave the Dream"**.
4. Combine KDW with `/plan` for the **Hammock & Plan** phase, or `/swarm` / `/teamwork` for parallel multi-Titan tracks.
