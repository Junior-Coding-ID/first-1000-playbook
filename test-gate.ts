import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const EXPECTED_SHA =
  "c0a8dbf0757b1148faeb9c07c5f7c99959e32397dccab879b2716a82911f0800";
const EXPECTED_CHARS = 866;

function sha256(data: Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

function run(dir: string): Buffer {
  execSync("npx tsx main.ts", {
    cwd: process.cwd(),
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
    stdio: "pipe",
  });
  return readFileSync(`${dir}/entry.txt`);
}

const a = run("/tmp/f1000-rw1");
const b = run("/tmp/f1000-rw2");
const text = a.toString("utf8");

let failures = 0;
function check(name: string, ok: boolean): void {
  console.log(`${ok ? "PASS" : "FAIL"}: ${name}`);
  if (!ok) failures += 1;
}

check("run1 sha matches expected", sha256(a) === EXPECTED_SHA);
check("run2 sha matches expected", sha256(b) === EXPECTED_SHA);
check("run1 and run2 byte-identical", a.equals(b));
check("866 characters", [...text].length === EXPECTED_CHARS);
check("no trailing newline", !text.endsWith("\n"));
check("no BOM", !text.startsWith("﻿"));

if (failures > 0) {
  console.error(`${failures} gate check(s) failed`);
  process.exit(1);
}
console.log("GATE PASS");
