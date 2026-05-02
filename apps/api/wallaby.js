import { createRequire } from "node:module";

const requireFromWorkspaceRoot = createRequire(new URL("../../package.json", import.meta.url));
const tsxEsmHook = requireFromWorkspaceRoot.resolve("tsx/esm");

export default function () {
  return {
    autoDetect: ["node:test"],

    files: ["src/**/*.ts", "!src/**/*.test.ts", "src/testFixtures.test.ts"],
    tests: ["src/**/*.test.ts", "!src/testFixtures.test.ts"],

    env: {
      params: {
        runner: "--experimental-test-module-mocks",
      },
    },

    esmHooks: [tsxEsmHook],
  };
}