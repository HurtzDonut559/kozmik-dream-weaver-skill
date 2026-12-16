#!/usr/bin/env node
/**
 * KozmiK-Dream-Weaver -- Zero-Dependency Agent Skill Validator
 * Verifies agentskills.io + Google Antigravity CLI constraints:
 *  - YAML frontmatter schema, name slug, description length, and negative trigger
 *  - Preloaded body byte cap (24 KB) and single-read ceilings (800 lines / 45 KiB)
 *  - Flat one-level references/ structure with zero broken or orphaned links
 *  - Cross-reference integrity ("Best Blends With") across Titan dossiers
 *  - Basic secret-leak hygiene across skill markdown files
 *
 * Usage:
 *   node scripts/validate-skill.mjs [optional-path-to-skill-dir]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const skillDir = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const skillMdPath = path.join(skillDir, "SKILL.md");
const refsDir = path.join(skillDir, "references");

const LIMITS = {
  NAME_MAX_CHARS: 64,
  DESC_MAX_CHARS: 1024,
  BODY_MAX_BYTES: 24_000,
  FILE_MAX_BYTES: 46_080,
  RECOMMENDED_LINES: 500,
  HARD_MAX_LINES: 800,
};

const SECRET_PATTERNS = [
  { label: "OpenAI API Key", regex: /\bsk-(?:proj-|live-)?[A-Za-z0-9_-]{20,}\b/ },
  { label: "Anthropic API Key", regex: /\bsk-ant-[A-Za-z0-9_-]{20,}\b/ },
  { label: "GitHub Token", regex: /\b(?:ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{22,})\b/ },
  { label: "Google API Key", regex: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { label: "AWS Access Key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
];

const errors = [];
const warnings = [];
const passes = [];

const isTTY = Boolean(process.stdout.isTTY);
const c = {
  green: (s) => (isTTY ? `\x1b[32m${s}\x1b[0m` : s),
  yellow: (s) => (isTTY ? `\x1b[33m${s}\x1b[0m` : s),
  red: (s) => (isTTY ? `\x1b[31m${s}\x1b[0m` : s),
  bold: (s) => (isTTY ? `\x1b[1m${s}\x1b[0m` : s),
  dim: (s) => (isTTY ? `\x1b[2m${s}\x1b[0m` : s),
};

function pass(msg) { passes.push(msg); }
function warn(msg) { warnings.push(msg); }
function fail(msg) { errors.push(msg); }

function unquote(val) {
  const trimmed = val.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;

  const yamlBlock = match[1];
  const body = match[2];
  const fields = {};

  for (const line of yamlBlock.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) {
      fields[kv[1]] = unquote(kv[2]);
    }
  }

  return { fields, body, yamlBlock };
}

function scanForSecrets(filePath, content) {
  const rel = path.relative(skillDir, filePath);
  for (const { label, regex } of SECRET_PATTERNS) {
    if (regex.test(content)) {
      fail(`Potential secret leak (${label}) detected in ${rel}`);
    }
  }
}

function extractRelativeMarkdownLinks(markdown) {
  const stripped = markdown.replace(/```[\s\S]*?```/g, "");
  const links = [];
  const regex = /\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = regex.exec(stripped)) !== null) {
    const target = m[2].split("#")[0];
    if (!target || /^(https?:|mailto:|#)/i.test(target)) continue;
    links.push({ label: m[1], target });
  }
  return links;
}

function run() {
  console.log(c.bold("\nKozmiK-Dream-Weaver Skill Validator"));
  console.log(c.dim(`Target directory: ${skillDir}\n`));

  if (!fs.existsSync(skillMdPath)) {
    fail(`Missing required manifest: ${skillMdPath}`);
    return printReport();
  }

  const rawSkill = fs.readFileSync(skillMdPath, "utf8");
  const totalBytes = Buffer.byteLength(rawSkill, "utf8");
  const totalLines = rawSkill.split(/\r?\n/).length;

  scanForSecrets(skillMdPath, rawSkill);

  const parsed = parseFrontmatter(rawSkill);
  if (!parsed) {
    fail("SKILL.md must begin with valid fenced YAML frontmatter (--- ... ---).");
    return printReport();
  }

  const { fields, body } = parsed;
  const folderName = path.basename(skillDir);

  if (!fields.name) {
    fail("Frontmatter is missing required 'name' field.");
  } else {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fields.name)) {
      fail(`Frontmatter 'name' ("${fields.name}") must be lowercase alphanumeric with hyphens.`);
    } else if (fields.name.length > LIMITS.NAME_MAX_CHARS) {
      fail(`Frontmatter 'name' exceeds ${LIMITS.NAME_MAX_CHARS} chars (${fields.name.length}).`);
    } else {
      pass(`Frontmatter name valid: "${fields.name}" (${fields.name.length}/${LIMITS.NAME_MAX_CHARS} chars)`);
    }

    if (fields.name !== folderName) {
      warn(`Folder name ("${folderName}") does not match skill name ("${fields.name}"). Ensure install folder is named "${fields.name}".`);
    }
  }

  if (!fields.description) {
    fail("Frontmatter is missing required 'description' field.");
  } else {
    const descLen = fields.description.length;
    if (descLen > LIMITS.DESC_MAX_CHARS) {
      fail(`Frontmatter 'description' exceeds ${LIMITS.DESC_MAX_CHARS} chars (${descLen}).`);
    } else {
      pass(`Frontmatter description within budget (${descLen}/${LIMITS.DESC_MAX_CHARS} chars)`);
    }

    if (!/(don't|do not)\s+(trigger|use)/i.test(fields.description)) {
      warn('Description has no explicit negative trigger (e.g., "Don\'t trigger for...") -- recommended for Antigravity CLI.');
    } else {
      pass("Antigravity negative trigger present in description");
    }
  }

  const bodyBytes = Buffer.byteLength(body, "utf8");
  if (bodyBytes > LIMITS.BODY_MAX_BYTES) {
    fail(`SKILL.md body is ${bodyBytes} bytes, exceeding Antigravity's ${LIMITS.BODY_MAX_BYTES}-byte preloaded cap.`);
  } else {
    pass(`SKILL.md body size OK (${bodyBytes.toLocaleString()}/${LIMITS.BODY_MAX_BYTES.toLocaleString()} bytes)`);
  }

  if (totalBytes > LIMITS.FILE_MAX_BYTES) {
    fail(`SKILL.md total size is ${totalBytes} bytes, exceeding ${LIMITS.FILE_MAX_BYTES}-byte single-read ceiling.`);
  }

  if (totalLines > LIMITS.HARD_MAX_LINES) {
    fail(`SKILL.md has ${totalLines} lines, exceeding ${LIMITS.HARD_MAX_LINES}-line single-read ceiling.`);
  } else if (totalLines > LIMITS.RECOMMENDED_LINES) {
    warn(`SKILL.md has ${totalLines} lines (recommended <= ${LIMITS.RECOMMENDED_LINES}).`);
  } else {
    pass(`SKILL.md line count OK (${totalLines}/${LIMITS.RECOMMENDED_LINES} recommended lines)`);
  }

  if (!fs.existsSync(refsDir) || !fs.statSync(refsDir).isDirectory()) {
    fail("Missing 'references/' directory.");
    return printReport();
  }

  const refEntries = fs.readdirSync(refsDir, { withFileTypes: true });
  const nestedDirs = refEntries.filter((e) => e.isDirectory()).map((e) => e.name);
  if (nestedDirs.length > 0) {
    fail(`Nested directories found inside references/ (${nestedDirs.join(", ")}). Antigravity recommends flat one-level files in references/*.md.`);
  } else {
    pass("references/ directory is cleanly flattened (one level deep)");
  }

  const diskRefFiles = new Set(
    refEntries.filter((e) => e.isFile() && e.name.endsWith(".md")).map((e) => e.name)
  );

  const links = extractRelativeMarkdownLinks(body);
  const linkedRefFiles = new Set();

  for (const { target } of links) {
    const normalized = target.replace(/^\.\//, "");
    const resolved = path.resolve(skillDir, normalized);

    if (!fs.existsSync(resolved)) {
      fail(`Broken link in SKILL.md -> "${target}" (file not found)`);
      continue;
    }

    if (normalized.startsWith("references/")) {
      const parts = normalized.split("/");
      if (parts.length !== 2) {
        fail(`Reference link "${target}" is nested deeper than one level under references/.`);
      } else {
        linkedRefFiles.add(parts[1]);
      }
    }
  }

  if (linkedRefFiles.size === 0) {
    fail("SKILL.md does not link to any reference dossiers in references/*.md.");
  } else {
    pass(`Verified ${linkedRefFiles.size} unique linked reference dossiers in SKILL.md`);
  }

  for (const file of diskRefFiles) {
    if (!linkedRefFiles.has(file)) {
      warn(`Orphaned file in references/${file} (not linked from SKILL.md)`);
    }
  }

  let inspectedRefs = 0;
  for (const file of diskRefFiles) {
    const fullPath = path.join(refsDir, file);
    const content = fs.readFileSync(fullPath, "utf8");
    const bytes = Buffer.byteLength(content, "utf8");
    const lines = content.split(/\r?\n/).length;

    inspectedRefs++;
    scanForSecrets(fullPath, content);

    if (bytes > LIMITS.FILE_MAX_BYTES) {
      fail(`references/${file} exceeds 45 KiB single-read ceiling (${bytes} bytes).`);
    }
    if (lines > LIMITS.HARD_MAX_LINES) {
      fail(`references/${file} exceeds 800-line single-read ceiling (${lines} lines).`);
    }

    const blendLine = content.match(/^\-\s+\*\*Best Blends With:\*\*\s*(.+)$/m);
    if (blendLine) {
      const slugs = [...blendLine[1].matchAll(/`([a-z0-9-]+\.md)`/g)].map((m) => m[1]);
      for (const slug of slugs) {
        if (!diskRefFiles.has(slug)) {
          fail(`Broken cross-blend reference in references/${file} -> "${slug}" not found in references/`);
        }
      }
    }
  }

  if (inspectedRefs > 0) {
    pass(`Inspected ${inspectedRefs} Titan dossiers (single-read ceilings, blend cross-links, secret hygiene)`);
  }

  printReport();
}

function printReport() {
  for (const p of passes) console.log(`  ${c.green("PASS")}  ${p}`);
  for (const w of warnings) console.log(`  ${c.yellow("WARN")}  ${w}`);
  for (const e of errors) console.log(`  ${c.red("FAIL")}  ${e}`);

  console.log("");
  if (errors.length > 0) {
    console.log(c.red(c.bold(`Validation FAILED with ${errors.length} error(s) and ${warnings.length} warning(s).`)));
    process.exit(1);
  } else {
    console.log(c.green(c.bold(`Validation PASSED (${passes.length} checks, ${warnings.length} warning(s)). Ready to ship!`)));
    process.exit(0);
  }
}

run();
