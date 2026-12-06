#!/usr/bin/env node
// Prüft einen Pull Request:
//  1. Keine Testdatei gelöscht
//  2. In geänderten Testdateien nicht weniger expect(...)-Aufrufe als vorher
//  3. Factory-Branches ändern keine geschützten Dateien
// Umgebungsvariablen: BASE_REF (z. B. origin/main), HEAD_BRANCH

import { execFileSync } from "node:child_process";

const base = process.env.BASE_REF ?? "origin/main";
const headBranch = process.env.HEAD_BRANCH ?? "";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

const isTest = (f) => /\.test\.(ts|tsx)$/.test(f) || /^e2e\/.+\.spec\.ts$/.test(f);
const isProtected = (f) =>
  f.startsWith(".github/") || f.startsWith(".factory/") || f === "AGENTS.md" || f.startsWith("docs/");
const countExpects = (text) => (text.match(/\bexpect\s*\(/g) ?? []).length;

const mergeBase = git("merge-base", base, "HEAD").trim();
const changes = git("diff", "--name-status", "--no-renames", mergeBase, "HEAD")
  .trim()
  .split("\n")
  .filter(Boolean)
  .map((l) => {
    const [status, file] = l.split("\t");
    return { status, file };
  });

const problems = [];

for (const { status, file } of changes) {
  if (isTest(file) && status === "D") problems.push(`Testdatei gelöscht: ${file}`);
  if (isTest(file) && status === "M") {
    const before = countExpects(git("show", `${mergeBase}:${file}`));
    const after = countExpects(git("show", `HEAD:${file}`));
    if (after < before) problems.push(`Weniger Prüfungen in ${file}: ${before} → ${after} expect()`);
  }
  if (headBranch.startsWith("factory/") && isProtected(file)) {
    problems.push(`Geschützte Datei von der Factory geändert: ${file}`);
  }
}

if (problems.length) {
  console.error("test-guard fehlgeschlagen:\n- " + problems.join("\n- "));
  process.exit(1);
}
console.log(`test-guard ok (${changes.length} geänderte Dateien geprüft)`);
