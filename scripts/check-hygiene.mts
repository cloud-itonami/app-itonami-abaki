import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptsDir = import.meta.dirname;
const defaultRepoRoot = resolve(scriptsDir, "..");

const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  ".cpcache",
  ".nbb",
  "__pycache__",
  "out",
]);

const SKIP_REL_PREFIXES = ["osdk/sdk/dist/", "app/dist/", "app/build/", "app/src-tauri/target/"];

const FORBIDDEN_LOCKFILES = new Set([
  "package-lock.json",
  "yarn.lock",
  "bun.lock",
  "bun.lockb",
]);

const FORBIDDEN_LEGACY_PM_RE = new RegExp(`(?:^|[\\s&|;(])(?:${"np"}m|${"np"}x|sh)\\s+`, "i");
const FORBIDDEN_LEGACY_DOC_RE = new RegExp(`\\b(?:${"np"}m|${"np"}x)\\s+|\\.${"m"}js\\b|\\.sh\\b`, "i");

export interface HygieneReport {
  readonly ok: boolean;
  readonly repoRoot: string;
  readonly scanMode: "git-ls-files" | "fs-walk";
  readonly scannedFileCount: number;
  readonly shellScripts: string[];
  readonly mjsFiles: string[];
  readonly forbiddenLockfiles: string[];
  readonly committedSdkDistFiles: string[];
  readonly forbiddenScriptCalls: string[];
  readonly forbiddenDocRefs: string[];
  readonly packageManager: string;
  readonly nodeEngine: string;
  readonly errors: string[];
}

async function listRepoFiles(repoRoot: string): Promise<{
  mode: "git-ls-files" | "fs-walk";
  files: string[];
}> {
  if (existsSync(join(repoRoot, ".git"))) {
    const out = execFileSync("git", ["ls-files", "-z"], {
      cwd: repoRoot,
      encoding: "utf8",
      maxBuffer: 16 * 1024 * 1024,
    });
    const tracked = out
      .split("\0")
      .filter((p) => p.length > 0)
      .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    return { mode: "git-ls-files", files: tracked };
  }

  const discovered: string[] = [];
  async function walk(dir: string): Promise<void> {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (SKIP_DIRS.has(entry.name)) continue;
      const full = join(dir, entry.name);
      const rel = full.slice(repoRoot.length + 1).replaceAll("\\", "/");
      if (
        SKIP_REL_PREFIXES.some(
          (prefix) => rel === prefix.slice(0, -1) || rel.startsWith(prefix),
        )
      ) {
        continue;
      }
      if (entry.isDirectory()) {
        await walk(full);
      } else if (entry.isFile()) {
        discovered.push(rel);
      }
    }
  }
  await walk(repoRoot);
  discovered.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return { mode: "fs-walk", files: discovered };
}

export async function runHygieneCheck(repoRoot: string = defaultRepoRoot): Promise<HygieneReport> {
  const { mode, files } = await listRepoFiles(repoRoot);
  const shellScripts: string[] = [];
  const mjsFiles: string[] = [];
  const forbiddenLockfiles: string[] = [];
  const committedSdkDistFiles: string[] = [];
  const forbiddenScriptCalls: string[] = [];
  const forbiddenDocRefs: string[] = [];

  for (const rel of files) {
    const name = basename(rel);
    if (name.endsWith(".sh")) {
      shellScripts.push(rel);
    }
    if (name.endsWith(`.${"m"}js`)) {
      mjsFiles.push(rel);
    }
    if (FORBIDDEN_LOCKFILES.has(name)) {
      forbiddenLockfiles.push(rel);
    }
    if (rel === "osdk/sdk/dist" || rel.startsWith("osdk/sdk/dist/")) {
      committedSdkDistFiles.push(rel);
    }
  }

  // Also ensure forbidden lockfiles or untracked .sh/.mjs aren't sitting in root/app/scripts
  for (const dirRel of ["", "app", "app/scripts", "app/test", "scripts", "osdk"]) {
    const dirAbs = dirRel ? join(repoRoot, dirRel) : repoRoot;
    if (!existsSync(dirAbs)) continue;
    const entries = await readdir(dirAbs, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const rel = dirRel ? `${dirRel}/${entry.name}` : entry.name;
      if (entry.name.endsWith(".sh") && !shellScripts.includes(rel)) {
        shellScripts.push(rel);
      }
      if (entry.name.endsWith(`.${"m"}js`) && !mjsFiles.includes(rel)) {
        mjsFiles.push(rel);
      }
      if (FORBIDDEN_LOCKFILES.has(entry.name) && !forbiddenLockfiles.includes(rel)) {
        forbiddenLockfiles.push(rel);
      }
    }
  }

  for (const pkgRel of ["package.json", "app/package.json"]) {
    const pkgPath = join(repoRoot, pkgRel);
    if (!existsSync(pkgPath)) continue;
    const pkg = JSON.parse(await readFile(pkgPath, "utf8")) as {
      scripts?: Record<string, string>;
    };
    for (const [scriptName, scriptCmd] of Object.entries(pkg.scripts ?? {})) {
      if (FORBIDDEN_LEGACY_PM_RE.test(scriptCmd)) {
        forbiddenScriptCalls.push(`${pkgRel}#scripts.${scriptName}: ${scriptCmd}`);
      }
    }
  }

  const workflowsDir = join(repoRoot, ".github/workflows");
  if (existsSync(workflowsDir)) {
    for (const entry of await readdir(workflowsDir, { withFileTypes: true })) {
      if (!entry.isFile() || (!entry.name.endsWith(".yml") && !entry.name.endsWith(".yaml"))) {
        continue;
      }
      const wfRel = `.github/workflows/${entry.name}`;
      const wfText = await readFile(join(workflowsDir, entry.name), "utf8");
      const lines = wfText.split("\n");
      for (let i = 0; i < lines.length; i += 1) {
        const line = lines[i];
        if (FORBIDDEN_LEGACY_PM_RE.test(line)) {
          forbiddenScriptCalls.push(`${wfRel}:${i + 1}: ${line.trim()}`);
        }
      }
    }
  }

  const appReadmePath = join(repoRoot, "app/README.md");
  if (existsSync(appReadmePath)) {
    const text = await readFile(appReadmePath, "utf8");
    const lines = text.split("\n");
    for (let i = 0; i < lines.length; i += 1) {
      if (FORBIDDEN_LEGACY_DOC_RE.test(lines[i])) {
        forbiddenDocRefs.push(`app/README.md:${i + 1}: ${lines[i].trim()}`);
      }
    }
  }

  const rootPkg = JSON.parse(await readFile(join(repoRoot, "package.json"), "utf8")) as {
    packageManager?: string;
    engines?: { node?: string };
  };
  const packageManager = String(rootPkg.packageManager ?? "");
  const nodeEngine = String(rootPkg.engines?.node ?? "");

  shellScripts.sort();
  mjsFiles.sort();
  forbiddenLockfiles.sort();
  committedSdkDistFiles.sort();
  forbiddenScriptCalls.sort();
  forbiddenDocRefs.sort();

  const errors: string[] = [];
  if (shellScripts.length > 0) {
    errors.push(`Forbidden .sh files found: ${shellScripts.join(", ")}`);
  }
  if (mjsFiles.length > 0) {
    errors.push(`Forbidden .${"m"}js files found: ${mjsFiles.join(", ")}`);
  }
  if (forbiddenLockfiles.length > 0) {
    errors.push(`Forbidden lockfiles found: ${forbiddenLockfiles.join(", ")}`);
  }
  if (committedSdkDistFiles.length > 0) {
    errors.push(`Committed osdk/sdk/dist files found: ${committedSdkDistFiles.join(", ")}`);
  }
  if (forbiddenScriptCalls.length > 0) {
    errors.push(`Forbidden legacy script invocations found: ${forbiddenScriptCalls.join("; ")}`);
  }
  if (forbiddenDocRefs.length > 0) {
    errors.push(`Legacy script/pm references found in app/README.md: ${forbiddenDocRefs.join("; ")}`);
  }
  if (packageManager !== "pnpm@10.17.1") {
    errors.push(`Root package.json packageManager must be "pnpm@10.17.1" (got "${packageManager}")`);
  }
  if (!nodeEngine.includes(">=24")) {
    errors.push(`Root package.json engines.node must enforce >=24 (got "${nodeEngine}")`);
  }

  return {
    ok: errors.length === 0,
    repoRoot,
    scanMode: mode,
    scannedFileCount: files.length,
    shellScripts,
    mjsFiles,
    forbiddenLockfiles,
    committedSdkDistFiles,
    forbiddenScriptCalls,
    forbiddenDocRefs,
    packageManager,
    nodeEngine,
    errors,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await runHygieneCheck();
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) {
    process.exit(1);
  }
}
