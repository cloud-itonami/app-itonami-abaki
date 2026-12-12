// Build the debug Android APK (aarch64) for the Itonami Store id network.itonami.abaki (AWAI-3502).
// Requires: Android SDK + NDK 27, JDK 21, Rust target aarch64-linux-android.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const workspaceRoot = resolve(root, "..");

function runCommand(cmd: string, args: readonly string[], cwd: string, env: NodeJS.ProcessEnv): void {
  const result = spawnSync(cmd, [...args], {
    cwd,
    env,
    stdio: "inherit",
  });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(`Command failed (${result.status}): ${cmd} ${args.join(" ")}`);
  }
}

function resolveNdkHome(androidHome: string): string {
  const ndkRoot = join(androidHome, "ndk");
  if (!existsSync(ndkRoot)) {
    throw new Error(`Android NDK directory not found at ${ndkRoot}`);
  }
  const versions = readdirSync(ndkRoot)
    .map((entry) => join(ndkRoot, entry))
    .filter((entryPath) => statSync(entryPath).isDirectory())
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const latest = versions.at(-1);
  if (!latest) {
    throw new Error(`No Android NDK versions found under ${ndkRoot}`);
  }
  return latest;
}

function findTauriBin(): string | undefined {
  for (const candidate of [
    join(root, "node_modules", ".bin", "tauri"),
    join(workspaceRoot, "node_modules", ".bin", "tauri"),
  ]) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

const androidHome = process.env.ANDROID_HOME || join(homedir(), "Library", "Android", "sdk");
const ndkHome = process.env.NDK_HOME || resolveNdkHome(androidHome);
const env: NodeJS.ProcessEnv = {
  ...process.env,
  ANDROID_HOME: androidHome,
  NDK_HOME: ndkHome,
};

let tauriBin = findTauriBin();
if (!tauriBin) {
  runCommand("pnpm", ["install", "--frozen-lockfile"], workspaceRoot, env);
  tauriBin = findTauriBin();
  if (!tauriBin) {
    throw new Error("Tauri CLI binary not found after pnpm install");
  }
}

runCommand("pnpm", ["run", "build"], root, env);

// AGP packages incrementally into the old APK and keeps the space of replaced entries; start from none.
for (const dir of [
  join(root, "src-tauri/gen/android/app/build/outputs/apk"),
  join(root, "src-tauri/gen/android/app/build/intermediates/apk"),
]) {
  rmSync(dir, { recursive: true, force: true });
}

runCommand(
  tauriBin,
  ["android", "build", "--debug", "--apk", "--target", "aarch64", "--ci"],
  root,
  env,
);

const apk = join(
  root,
  "src-tauri/gen/android/app/build/outputs/apk/universal/debug/app-universal-debug.apk",
);
if (!existsSync(apk)) {
  throw new Error(`Expected APK not found at ${apk}`);
}

const digest = createHash("sha256").update(readFileSync(apk)).digest("hex");
console.log(`${digest}  ${apk}`);
