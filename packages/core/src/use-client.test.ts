/**
 * React Server Components (Next.js app router) may render the kits' components directly. A
 * module that calls a hook or reads a context must therefore start with `"use client"`, or a
 * server component that renders it crashes. This scans every source module, and the built
 * output when it exists, so the directive cannot go missing again.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const sources = walk(HERE).filter(
  (f) => /\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f) && !f.endsWith(".d.ts"),
);

/** Source without comments and string contents, so `useX()` in docs or text does not count. */
function code(src: string): string {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1")
    .replace(/`(?:\\[\s\S]|[^`\\])*`/g, "``")
    .replace(/"(?:\\.|[^"\\\n])*"/g, '""')
    .replace(/'(?:\\.|[^'\\\n])*'/g, "''");
}

const USES_CLIENT_REACT = /\b(?:React\.)?(?:use[A-Z]\w*|createContext)\s*(?:<[^>()]*>)?\s*\(/;

function startsWithUseClient(src: string): boolean {
  const body = src.replace(/^(?:\s|\/\*[\s\S]*?\*\/|\/\/.*\n)*/, "");
  return /^["']use client["']/.test(body);
}

describe('"use client"', () => {
  it("every module that calls a hook or creates a context starts with it", () => {
    const missing = sources
      .filter((f) => USES_CLIENT_REACT.test(code(readFileSync(f, "utf8"))))
      .filter((f) => !startsWithUseClient(readFileSync(f, "utf8")))
      .map((f) => relative(HERE, f));
    expect(missing).toEqual([]);
  });

  it("the scan finds hook calls (guards the pattern itself)", () => {
    expect(USES_CLIENT_REACT.test(code("const t = useStrings(X);"))).toBe(true);
    expect(USES_CLIENT_REACT.test(code("React.useState<number>(0)"))).toBe(true);
    expect(USES_CLIENT_REACT.test(code("// call useStrings() here"))).toBe(false);
    expect(USES_CLIENT_REACT.test(code('const s = "usePathname()";'))).toBe(false);
  });

  it.runIf(existsSync(DIST))("the build keeps it at the top of each file", () => {
    const lost = sources
      .filter((f) => startsWithUseClient(readFileSync(f, "utf8")))
      .map((f) => join(DIST, relative(HERE, f).replace(/\.tsx?$/, ".js")))
      .filter((out) => !existsSync(out) || !startsWithUseClient(readFileSync(out, "utf8")))
      .map((out) => relative(DIST, out));
    expect(lost).toEqual([]);
  });
});
