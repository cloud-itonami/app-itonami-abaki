// Runs the .cljk domain tests with Babashka, which does not load files named .cljk. So the
// sources and the libraries of bb.edn are copied to a temporary directory as .cljc first.
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const work = mkdtempSync(join(tmpdir(), "abaki-domain-"));

/** Copies a source root and returns its .cljk files, now .cljc, as namespaces. */
function copyAsCljc(from: string, to: string): string[] {
  cpSync(from, to, { recursive: true });
  const names = readdirSync(to, { recursive: true, encoding: "utf8" }).filter((name) => name.endsWith(".cljk"));
  for (const name of names) renameSync(join(to, name), join(to, name.replace(/\.cljk$/, ".cljc")));
  return names.map((name) => name.slice(0, -5).replaceAll("/", ".").replaceAll("_", "-"));
}

try {
  copyAsCljc(join(root, "src"), join(work, "src"));
  const suites = copyAsCljc(join(root, "test"), join(work, "test")).map((name) => `'${name}`).join(" ");
  if (!suites) throw new Error("no domain tests found");
  const libraries = execFileSync("bb", ["-e", "(print (babashka.classpath/get-classpath))"], { cwd: root, encoding: "utf8" })
    .split(delimiter)
    .filter((path) => path.includes("/.gitlibs/"));
  libraries.forEach((path, index) => copyAsCljc(path, join(work, "lib", String(index))));
  writeFileSync(
    join(work, "run.clj"),
    `(require '[kotoba.test :as t] ${suites})
(System/exit (if (t/successful? (t/run-tests ${suites})) 0 1))\n`,
  );
  const classpath = [join(work, "src"), join(work, "test"), ...libraries.map((_, index) => join(work, "lib", String(index)))];
  const run = spawnSync("bb", ["-cp", classpath.join(delimiter), "run.clj"], { cwd: work, stdio: "inherit" });
  if (run.error) throw run.error;
  process.exitCode = run.status ?? 1;
} finally {
  rmSync(work, { recursive: true, force: true });
}
