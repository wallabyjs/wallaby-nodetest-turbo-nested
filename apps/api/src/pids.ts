import { readFileSync } from "node:fs";

export function currentProcessSummary(): string {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { name: string };

  return `${packageJson.name}:${process.pid}`;
}