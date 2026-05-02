# Wallaby node:test ESM Repro

This sample mirrors the reported shape:

- npm v11 workspaces monorepo with `apps/*` and `packages/*`
- ESM packages using TypeScript 5.9.2
- `apps/api/tsconfig.json` extends `@packages/config-typescript/node`
- API package depends on local workspace packages that export from `dist/`
- tests use `node:test` with `--experimental-test-module-mocks`
- Wallaby config lives at `apps/api/wallaby.js`

## Setup

```sh
npm install
npm run build
npm run test:api
```

The direct CLI test command run by `@apps/api` is:

```sh
node --import tsx/esm --test --experimental-test-module-mocks 'src/**/*.test.ts'
```

To try Wallaby, start Wallaby from `apps/api/wallaby.js`.