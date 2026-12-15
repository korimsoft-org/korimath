# korimath

A library of mathematical utilities in TypeScript, published to npm as `korimsoft-korimath`. Package manager: pnpm (use `pnpm`, never `npm`, for installing, running scripts and changing `package.json`). Tests: `pnpm test` (Jest). Type check: `pnpm run typecheck`. Build: `pnpm run build` (`tsc`: one ES module per source file in `dist/`, with `.d.ts` files next to them).

The package is ES modules (`"type": "module"`) and must keep working in Node and in the browser without a bundler. So relative imports in `src/` end in `.ts` (`import {clamp} from './clamp.ts'`): `tsc` copies import paths into `dist/`, and Node and browsers need the file ending. `rewriteRelativeImportExtensions` in `tsconfig.json` turns `.ts` into `.js` in the JavaScript output. Don't write imports without an ending, and don't add a bundler. The code uses no Node-only modules such as `node:fs`. Jest runs the tests as CommonJS: `jest.config.js` tells ts-jest to compile to CommonJS, so Jest needs no experimental flag.

## Releasing

Every pull request merged into `main` is released to npm automatically (`.github/workflows/publish-npm.yml`). Direct pushes to `main` are forbidden.

- Never bump `version` in `package.json`, create or push `v*` tags, or run `npm publish` / `pnpm publish` yourself. The workflow does all of that, and the version in `package.json` on `main` stays old on purpose.
- When you open a pull request, choose its release label. The label decides the next version:
  - no label: patch, for fixes, internal changes, docs and dependency updates
  - `release:minor`: a new export or new behaviour that existing code doesn't need to change for
  - `release:major`: a breaking change to the public API, such as a removed or renamed export or a changed signature. While the version is 0.x this jumps to 1.0.0, so ask the maintainer before using it.
- If you are unsure which label fits, say so in the pull request description and leave the choice to the maintainer.
- `skill/SKILL.md` is the `korimath-user` skill of gibbons. When a pull request adds, removes or changes an export, update that file in the same pull request. Never edit the copy in the gibbons repository: the release workflow opens a pull request there with this file.
- The current released version is the newest `vX.Y.Z` git tag (`git tag --sort=-v:refname | head -1`) or the version on npm, not `package.json`.
