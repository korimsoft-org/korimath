# Korimsoft's Korimath

A library of mathematical utilities for TypeScript and JavaScript.

## Installation

```bash
pnpm add korimsoft-korimath
```

## Usage

```ts
import {clamp, inverseLogarithmicInterpolation, logarithmicInterpolation, roundTo} from 'korimsoft-korimath';
import type {Interval} from 'korimsoft-korimath';

clamp(440, 20, 300); // 300
clamp(440, {lower: 20, upper: 300}); // 300
roundTo(12.3456, 2); // 12.35

const audible: Interval = {lower: 20, upper: 20000};
logarithmicInterpolation(audible, 1 / 3); // 200: a decade per third of the way
inverseLogarithmicInterpolation(audible, 2000); // 2/3
```

| Export                                                       | What it does                                                                |
|--------------------------------------------------------------|-----------------------------------------------------------------------------|
| `clamp(value, lower, upper)`                                 | Limits `value` to the range from `lower` to `upper`                         |
| `clamp(value, interval)`                                     | Limits `value` to `interval`, whose ends always count as inclusive          |
| `roundTo(value, decimals)`                                   | Rounds `value` to `decimals` decimal places, a half up as `Math.round` does |
| `Interval`                                                   | A range of numbers: `{lower, upper}`, each bound inclusive unless marked    |
| `BoundType`                                                  | The type of a bound: `BoundType.Inclusive` or `BoundType.Exclusive`         |
| `anInterval(lower, upper, lowerBoundType?, upperBoundType?)` | An `Interval`; a bound type left out is `BoundType.Inclusive`               |
| `isInInterval(value, interval)`                              | Whether `value` lies in `interval`, honouring exclusive bounds              |
| `linearInterpolation(interval, fraction)`                    | The number `fraction` of the way through `interval`, on a straight scale    |
| `inverseLinearInterpolation(interval, value)`                | How far `value` is through `interval`, on a straight scale                  |
| `logarithmicInterpolation(interval, fraction)`               | The number `fraction` of the way through `interval`, on a logarithmic scale |
| `inverseLogarithmicInterpolation(interval, value)`           | How far `value` is through `interval`, on a logarithmic scale               |

Both inverses give 0 for an interval whose ends are the same.

An interval's bounds are inclusive unless `lowerBoundType` or `upperBoundType` says `BoundType.Exclusive`: `{lower: 0, upper: 5}` is [0, 5], `{lower: 0, upper: 5, upperBoundType: BoundType.Exclusive}` is [0, 5). Only `isInInterval` reads the bounds; `clamp` and the interpolations use `lower` and `upper` as they are, so `clamp(7, {lower: 0, upper: 5, upperBoundType: BoundType.Exclusive})` is 5.

### Points and vectors

```ts
import {aPoint, aVector, distanceBetween, getPointBetween, offset, scale} from 'korimsoft-korimath';

const start = aPoint(10, 20);
const end = aPoint(13, 24);
aVector(start, end); // {x: 3, y: 4}
distanceBetween(start, end); // 5
offset(start, scale(aVector(3, 4), 2)); // {x: 16, y: 28}
getPointBetween(aPoint(10, 20), aPoint(30, 60), 0.5); // {x: 20, y: 40}
```

| Export                                 | What it does                                                          |
|----------------------------------------|-----------------------------------------------------------------------|
| `Point`                                | A position: `{x, y}`                                                  |
| `aPoint(x, y)`                         | A `Point`                                                             |
| `Vector`                               | A move or a direction: `{x, y}`                                       |
| `aVector(x, y)`                        | A `Vector` from its components                                        |
| `aVector(start, end)`                  | The `Vector` from the point `start` to the point `end`                |
| `offset(point, vector)`                | The point that `vector` moves `point` to                              |
| `scale(vector, factor)`                | `vector` stretched by `factor` (a negative factor turns it around)    |
| `lengthOf(vector)`                     | The length of `vector`                                                |
| `distanceBetween(from, to)`            | The distance between two points                                       |
| `getPointBetween(start, end, share)`   | The point `share` of the way from `start` to `end` (0 is `start`)     |

### In Node and in the browser

The package is plain ES modules (one `.js` file per source file, with type declarations), so it works without a build step of its own:

- **Node**: `import {clamp} from 'korimsoft-korimath'`, or `const {clamp} = require('korimsoft-korimath')` (Node 22 or newer can `require()` ES modules).
- **Bundlers** (Vite, webpack, esbuild, Metro): import it as above. Unused functions are left out of the app's bundle.
- **Browser without a bundler**: serve the folder `node_modules/korimsoft-korimath/dist/` (here as `korimath/`) and load it as a module:

```html
<script type="module">
  import {clamp} from './korimath/index.js';
  console.log(clamp(440, 20, 300)); // 300
</script>
```

## Package Scripts

| Script                   | What it does                       |
|--------------------------|------------------------------------|
| `pnpm run build`         | Builds `dist/` with `tsc`          |
| `pnpm run typecheck`     | Type checks `src/`, tests included, builds nothing (the tests run without a type check) |
| `pnpm test`              | Runs the tests (Jest)              |
| `pnpm run test:watch`    | Runs the tests on every change     |
| `pnpm run test:coverage` | Writes a coverage report           |

## Releasing

Every pull request merged into `main` is released to npm automatically by `.github/workflows/publish-npm.yml`. Nobody runs a release command, and direct pushes to `main` are not allowed.

The label on the merged pull request decides the new version:

| Label           | Version change | Example       |
|-----------------|----------------|---------------|
| _none_          | patch          | 0.2.1 → 0.2.2 |
| `release:minor` | minor          | 0.2.1 → 0.3.0 |
| `release:major` | major          | 0.2.1 → 1.0.0 |

The workflow runs the build and tests, pushes the tag `vX.Y.Z` and publishes the package. If the tests fail, nothing is published. Every pull request also runs `.github/workflows/publish-dry-run.yml`, which builds, tests and does a test publish without uploading anything, and `.github/workflows/codeql.yml`, which scans the code and the workflows with CodeQL (also on every push to `main` and every Monday).

The version in `package.json` on `main` is **not** updated: the git tags and npm show the released version. If a publish fails after the tag was pushed, rerun the workflow and it retries the same version. A run that failed before it started (a startup failure) cannot be rerun: start the workflow by hand on `main` instead (Actions → Deploy to the NPM repo → Run workflow), which releases the newest commit of `main` with the labels of its pull request.

### The korimath-user skill

`skill/SKILL.md` is a skill for coding agents (Claude Code and others) that tells them how to use this library. A pull request that adds, removes or changes an export also updates this file. Korimsoft's agent tooling takes the file from each release tag, so the skill always describes the released version.

## License

MIT

## Author

Created by **Korimsoft**.
