import * as fs from "fs/promises";
import * as os from "os";
import * as path from "path";
import { describe, expect, it } from "vitest";
import { directoryExists } from "./directory-exists";

describe("directoryExists", () => {
  it("should return true for an existing directory", async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "shortest-dir-test-"));
    try {
      const exists = await directoryExists(tmpDir);
      expect(exists).toBe(true);
    } finally {
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });

  it("should return false for a non-existent path", async () => {
    const nonExistentPath = path.join(os.tmpdir(), "shortest-nonexistent-path-12345");
    const exists = await directoryExists(nonExistentPath);
    expect(exists).toBe(false);
  });

  it("should return false for a file path (not a directory)", async () => {
    const tmpFile = path.join(os.tmpdir(), `shortest-file-test-${Date.now()}.txt`);
    await fs.writeFile(tmpFile, "hello");
    try {
      const exists = await directoryExists(tmpFile);
      expect(exists).toBe(false);
    } finally {
      await fs.unlink(tmpFile);
    }
  });
});
