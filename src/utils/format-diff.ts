import { patchCoordinates } from "@mattbusel/throng-review/coordinates";

// Ruff separates file patches with a blank line. Use checkout coordinates
// rather than the proposed formatter output, which can have different offsets.
export function formatDiffLocations(
  diff: string,
): { file: string; line: number }[] {
  const locations = [];
  for (const patch of diff.split(/\r?\n\r?\n(?=--- )/)) {
    const file = /^--- ([^\r\n]+)\r?\n\+\+\+ \1\r?\n@@ /.exec(patch)?.[1];
    if (!file) continue;
    for (const row of patchCoordinates(patch)) {
      if (row.type === "removed") {
        locations.push({ file, line: row.oldLine });
        break;
      }
    }
    if (locations.length === 10) break;
  }
  return locations;
}
