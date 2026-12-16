# Changelog

## [0.6.3](https://github.com/blackaxgit/agent-mcp-hub/compare/agent-mcp-hub-v0.6.2...agent-mcp-hub-v0.6.3) (2026-12-16)


### Miscellaneous Chores

* release 0.6.3 ([#116](https://github.com/blackaxgit/agent-mcp-hub/issues/116)) ([c2494ee](https://github.com/blackaxgit/agent-mcp-hub/commit/c2494ee17daa9187082b5e9e396bcdd098bccfae))

## [0.6.2](https://github.com/blackaxgit/agent-mcp-hub/compare/agent-mcp-hub-v0.6.1...agent-mcp-hub-v0.6.2) (2026-09-30)


### Bug Fixes

* fail review_change closed on git capture errors; stop line numbers reading as server_busy ([#74](https://github.com/blackaxgit/agent-mcp-hub/issues/74)) ([e972725](https://github.com/blackaxgit/agent-mcp-hub/commit/e9727258da58e4a7f8e89aa7ae966893b53c289e))

## [0.6.1](https://github.com/blackaxgit/agent-mcp-hub/compare/agent-mcp-hub-v0.6.0...agent-mcp-hub-v0.6.1) (2026-07-28)


### Bug Fixes

* **server:** allow per-agent model overrides in run_all and review_change ([#52](https://github.com/blackaxgit/agent-mcp-hub/issues/52)) ([04daed4](https://github.com/blackaxgit/agent-mcp-hub/commit/04daed481fdee87c1d2356e7c5bf4480bc6b47ce))

## [0.6.0](https://github.com/blackaxgit/agent-mcp-hub/compare/agent-mcp-hub-v0.5.3...agent-mcp-hub-v0.6.0) (2026-07-27)


### Features

* **adapters:** add Antigravity (agy) as the fifth agent, and balance permissions per CLI and role ([#49](https://github.com/blackaxgit/agent-mcp-hub/issues/49)) ([f527ad6](https://github.com/blackaxgit/agent-mcp-hub/commit/f527ad604e70c049394ef6093890f524737b90fc))

## [0.5.3](https://github.com/blackaxgit/agent-mcp-hub/compare/agent-mcp-hub-v0.5.2...agent-mcp-hub-v0.5.3) (2026-07-14)


### Documentation

* correct review_change untracked-file claim and stdio-only note ([85ea005](https://github.com/blackaxgit/agent-mcp-hub/commit/85ea0059a05ea36800ec60112fa5821d509c9662))

## [0.5.2](https://github.com/blackaxgit/agent-mcp-hub/compare/agent-mcp-hub-v0.5.1...agent-mcp-hub-v0.5.2) (2026-07-14)


### Bug Fixes

* **security:** harden git RCE, model injection, reviewer, credentials, confirm ([341459f](https://github.com/blackaxgit/agent-mcp-hub/commit/341459ff048e8dc722d6816e5bdce99a8e8f5334))

## [0.5.1](https://github.com/blackaxgit/agent-mcp-hub/compare/agent-mcp-hub-v0.5.0...agent-mcp-hub-v0.5.1) (2026-07-12)


### Bug Fixes

* **cursor:** pass --force, not the nonexistent --trust flag ([33d167a](https://github.com/blackaxgit/agent-mcp-hub/commit/33d167ad11629c594ccb64b0d3d672d73cea8286))

## 0.5.0

- stdio-only server (HTTP transport and Docker packaging removed).
- Groundwork for npm-registry distribution, pinned-version installs, and automated releases.
