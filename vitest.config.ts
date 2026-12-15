import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Several exec/e2e tests spawn real `node` children whose windows include
    // start-up time (SPAWN_BUDGET_MS in tests/exec.test.ts), which exceeds the 5 s
    // default on a loaded CI runner.
    testTimeout: 15_000,
    // Vitest's defaults, plus `.claude/` — an agent task running in its own
    // worktree leaves a full nested checkout at `.claude/worktrees/<name>/`, and
    // discovering it runs a SECOND copy of this suite (test count silently
    // doubles) against a different tree. Never a source of tests for this repo.
    exclude: ["**/node_modules/**", "**/dist/**", "**/.git/**", "**/.claude/**"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      // Excluded from coverage with justification:
      // - index.ts: thin `#!/usr/bin/env node` bootstrap entrypoint
      //   (read env → call start fn → log → process.exit). Its behaviour is
      //   exercised by the stdio e2e smoke test (tests/e2e.test.ts), but v8
      //   in-process instrumentation cannot count a spawned subprocess.
      // - types.ts: type-only declarations, no runtime code.
      exclude: ["src/index.ts", "src/types.ts"],
      reporter: ["text", "text-summary", "html"],
      thresholds: { statements: 97, branches: 97, functions: 97, lines: 97 },
    },
  },
});
