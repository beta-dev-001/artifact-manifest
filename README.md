# Artifact Manifest

Small Node.js library used by an export service to build a stable list of deployment artifacts. The consumer is independent of the operating system running the export job.

## Contract

- Each input artifact contains a native filesystem path (`file`) and a non-negative byte count (`bytes`).
- The manifest contains relative keys with `/` separators on every supported OS. Keys must never identify a location outside the export root. This is lexical path validation, not a symlink security boundary.
- Entries are sorted by key and duplicate keys are rejected.
- Empty files are skipped by default. The maximum size per artifact defaults to 10 MiB.
- Supported runtime targets are Node.js 22 and 24 on Linux and Windows.

## Development

```sh
npm ci
npm test
```

The test runner is built into Node.js. There are no third-party npm dependencies, external services, or secrets required.

## Continuous integration

The current CI workflow runs the test suite on Ubuntu with Node.js 22 after pushes to `main`. The workflow can also be launched manually from Actions.
