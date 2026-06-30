# armhf-test

Smoke-test repository for validating the `linux-arm` (armhf / ARMv7 32-bit)
self-hosted GitHub Actions runner built from
[canonical/github-actions-runner#155](https://github.com/canonical/github-actions-runner/pull/155).

Run the **armhf-smoke** workflow (Actions → armhf-smoke → Run workflow) against a
self-hosted runner with the `ARM` label to confirm:

- the runner reports `runner.arch == ARM` (32-bit),
- node-based actions (e.g. `actions/checkout`) execute on the patched
  node20 / node22 `armv7l` runtimes.
