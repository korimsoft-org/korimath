# Korimsoft's Korimath

A library of mathematical utilities for TypeScript and JavaScript.

## Installation

```bash
pnpm add korimsoft-korimath
```

## Usage

```ts
import {clamp, inverseLogarithmicInterpolation, logarithmicInterpolation} from 'korimsoft-korimath';
import type {Interval} from 'korimsoft-korimath';

clamp(440, 20, 300); // 300

const audible: Interval = {lower: 20, upper: 20000};
logarithmicInterpolation(audible, 1 / 3); // 200: a decade per third of the way
inverseLogarithmicInterpolation(audible, 2000); // 2/3
```

| Export                                             | What it does                                                                 |
|----------------------------------------------------|------------------------------------------------------------------------------|
| `clamp(value, lower, upper)`                       | Limits `value` to the range from `lower` to `upper`                          |
| `Interval`                                         | A range of numbers: `{lower, upper}`                                         |
| `linearInterpolation(interval, fraction)`          | The number `fraction` of the way through `interval`, on a straight scale     |
| `inverseLinearInterpolation(interval, value)`      | How far `value` is through `interval`, on a straight scale                   |
| `logarithmicInterpolation(interval, fraction)`     | The number `fraction` of the way through `interval`, on a logarithmic scale  |
| `inverseLogarithmicInterpolation(interval, value)` | How far `value` is through `interval`, on a logarithmic scale                |

Both inverses give 0 for an interval whose ends are the same.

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
| `pnpm run typecheck`     | Type checks `src/`, builds nothing |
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

The workflow runs the build and tests, pushes the tag `vX.Y.Z` and publishes the package. If the tests fail, nothing is published. Every pull request also runs `.github/workflows/publish-dry-run.yml`, which builds, tests and does a test publish without uploading anything.

The version in `package.json` on `main` is **not** updated: the git tags and npm show the released version. If a publish fails after the tag was pushed, rerun the workflow and it retries the same version.

## License

MIT

## Author

Created by **Korimsoft**.
