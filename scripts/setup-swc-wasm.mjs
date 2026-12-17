import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);

let nextDir;
let wasmPkgDir;

try {
  nextDir = path.dirname(require.resolve("next/package.json"));
  wasmPkgDir = path.dirname(
    require.resolve("@next/swc-wasm-nodejs/package.json")
  );
} catch {
  // Optional fallback setup: skip if packages are not installed yet.
  process.exit(0);
}

const targetDir = path.join(nextDir, "wasm", "@next", "swc-wasm-nodejs");

if (existsSync(targetDir)) {
  rmSync(targetDir, { recursive: true, force: true });
}

mkdirSync(path.dirname(targetDir), { recursive: true });
cpSync(wasmPkgDir, targetDir, { recursive: true });
