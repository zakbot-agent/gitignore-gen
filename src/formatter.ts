/**
 * Output formatting — handles stdout, file writing, and append mode.
 * Isolated from generation logic (SRP).
 */

import * as fs from "fs";

export interface OutputOptions {
  outputPath?: string;
  append: boolean;
  dryRun: boolean;
}

/**
 * Write or print the generated content based on options.
 * Returns a status message.
 */
export function output(content: string, options: OutputOptions): string {
  if (options.dryRun) {
    process.stdout.write(content);
    return "[dry-run] Content previewed above (no file written).";
  }

  if (!options.outputPath) {
    process.stdout.write(content);
    return "";
  }

  if (options.append && fs.existsSync(options.outputPath)) {
    const existing = fs.readFileSync(options.outputPath, "utf-8");
    // Deduplicate: remove lines already present
    const existingLines = new Set(
      existing.split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"))
    );
    const newPatterns = content
      .split("\n")
      .filter((l) => {
        const trimmed = l.trim();
        if (!trimmed || trimmed.startsWith("#")) return true; // keep headers
        return !existingLines.has(trimmed);
      })
      .join("\n");

    fs.writeFileSync(options.outputPath, existing.trimEnd() + "\n\n" + newPatterns.trim() + "\n");
    return `Appended to ${options.outputPath}`;
  }

  fs.writeFileSync(options.outputPath, content);
  return `Written to ${options.outputPath}`;
}
