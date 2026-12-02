import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const root = path.resolve(import.meta.dirname, "..");
const skipDirs = new Set([".git", "node_modules", "dist"]);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (skipDirs.has(entry.name)) return [];
    const fullPath = path.join(dir, entry.name);
    assert(!entry.isSymbolicLink(), `Unexpected symlink: ${path.relative(root, fullPath)}`);
    return entry.isDirectory() ? walk(fullPath) : [fullPath];
  });
}

const prohibitedPaths =
  /(^|\/)(backend|server|admin|ops|deploy|internal|private)(\/|$)|\.(sqlite|db|pem|key|xlsx|csv)$|(^|\/)\.env(?:\.|$)/i;

const secretPatterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /\b(?:ghp|gho|ghs)_[A-Za-z0-9]{30,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{40,}\b/,
  /\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b/,
  /\bAKIA[A-Z0-9]{16}\b/,
  /(?:password|apiKey|accessKeySecret|secretKey)\s*[:=]\s*["'][A-Za-z0-9+/=_-]{16,}["']/i,
  /\/Users\/[^/\s]+\//,
  /dramacanva/i,
];

const files = walk(root);
const issues = [];

for (const file of files) {
  const rel = path.relative(root, file);
  if (prohibitedPaths.test(rel)) {
    issues.push(`${rel}: prohibited path or file extension`);
  }
  if (/\.(png|jpg|jpeg|webp|ico|mp4|wasm)$/i.test(rel)) continue;
  if (rel === "scripts/audit-public.mjs") continue;

  const content = fs.readFileSync(file, "utf8");
  for (const pattern of secretPatterns) {
    if (pattern.test(content)) {
      issues.push(`${rel}: matched sensitive or prohibited pattern (${pattern})`);
    }
  }
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
assert(
  html.includes("Content-Security-Policy") && html.includes("form-action 'none'"),
  "index.html must include strict preview CSP"
);
assert(html.includes("noindex,nofollow"), "index.html must include noindex,nofollow");

if (issues.length > 0) {
  console.error("Public sanitization audit FAILED:\n" + issues.join("\n"));
  process.exit(1);
}

console.log(`Public audit PASSED: ${files.length} files verified clean.`);
