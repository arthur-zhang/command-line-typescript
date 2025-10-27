import { test, expect, describe, beforeAll } from "bun:test";
import { spawnSync } from "child_process";
import * as path from "path";

describe("echo command", () => {
  const echoBin = path.join(__dirname, "echo.ts");

  test("dies_no_args", () => {
    // Run the echo command without arguments using bun
    const result = spawnSync("bun", ["run", echoBin], {
      encoding: "utf-8",
    });

    // Assert that the command failed (non-zero exit code)
    expect(result.status).not.toBe(0);

    // Assert that stderr or stdout contains "Usage" or similar help text
    const output = result.stderr || result.stdout;
    expect(output).toMatch(/usage|USAGE/i);
  });

  test("echo with text outputs correctly", () => {
    const result = spawnSync("bun", ["run", echoBin, "hello", "world"], {
      encoding: "utf-8",
    });

    expect(result.status).toBe(0);
    expect(result.stdout).toBe("hello world\n");
  });

  test("echo with -n flag does not output newline", () => {
    const result = spawnSync("bun", ["run", echoBin, "-n", "hello"], {
      encoding: "utf-8",
    });

    expect(result.status).toBe(0);
    expect(result.stdout).toBe("hello");
  });

  test("echo with -e flag interprets escape sequences", () => {
    const result = spawnSync("bun", ["run", echoBin, "-e", "hello\\nworld"], {
      encoding: "utf-8",
    });

    expect(result.status).toBe(0);
    expect(result.stdout).toBe("hello\nworld\n");
  });
});
