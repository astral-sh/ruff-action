import { expect, it } from "@jest/globals";
import { formatDiffLocations } from "../../src/utils/format-diff";

it("uses the first replaced checkout line in each Ruff file patch", () => {
  const patch = [
    "--- demo one.py",
    "+++ demo one.py",
    "@@ -4,2 +7,2 @@",
    " context",
    "-x=  1",
    "+x = 1",
    "",
    "--- two.py",
    "+++ two.py",
    "@@ -2,0 +3 @@",
    "+extra",
    "@@ -8 +9 @@",
    "-y=2",
    "+y = 2",
  ].join("\r\n");
  expect(formatDiffLocations(patch)).toEqual([
    { file: "demo one.py", line: 5 },
    { file: "two.py", line: 8 },
  ]);
});

it("does not invent a source line for a pure insertion or non-diff output", () => {
  expect(
    formatDiffLocations("--- x.py\n+++ x.py\n@@ -0,0 +1 @@\n+only"),
  ).toEqual([]);
  expect(formatDiffLocations("1 file already formatted")).toEqual([]);
});

it("caps the annotation count for large formatting batches", () => {
  const patches = Array.from(
    { length: 15 },
    (_, i) => `--- ${i}.py\n+++ ${i}.py\n@@ -1 +1 @@\n-x=1\n+x = 1`,
  );
  expect(formatDiffLocations(patches.join("\n\n"))).toHaveLength(10);
});
