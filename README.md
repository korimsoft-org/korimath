# Korimsoft's Korimath

A library of mathematical utilities for TypeScript and JavaScript.

## Installation

```bash
pnpm add korimsoft-korimath
```

## Package Scripts

| Script                   | What it does                     |
|--------------------------|----------------------------------|
| `pnpm run build`         | Builds `dist/` with webpack      |
| `pnpm test`              | Runs the tests (Jest)            |
| `pnpm run test:watch`    | Runs the tests on every change   |
| `pnpm run test:coverage` | Writes a coverage report         |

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
