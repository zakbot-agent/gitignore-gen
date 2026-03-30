#!/usr/bin/env node

/**
 * gitignore-gen — CLI entry point.
 * Parses args and orchestrates templates, detection, generation, and output.
 */

import { getAllTemplates, getAllTemplateNames } from "./templates";
import { detectStack } from "./detector";
import { generate } from "./generator";
import { output, OutputOptions } from "./formatter";

function printUsage(): void {
  console.log(`gitignore-gen — Generate .gitignore files by stack

Usage:
  gitignore-gen <template...>           Generate .gitignore for given stacks
  gitignore-gen --list                  List all available templates
  gitignore-gen --init                  Auto-detect project stack and generate
  gitignore-gen --help                  Show this help

Options:
  --append          Append to existing .gitignore instead of overwriting
  --output <path>   Write to file (default: stdout)
  --dry-run         Preview output without writing to file

Examples:
  gitignore-gen node
  gitignore-gen node react typescript
  gitignore-gen --init --output .gitignore
  gitignore-gen python --append --output .gitignore`);
}

function printList(): void {
  const templates = getAllTemplates();
  const names = getAllTemplateNames();
  const maxLen = Math.max(...names.map((n) => n.length));

  console.log(`Available templates (${names.length}):\n`);
  for (const name of names) {
    const t = templates[name];
    console.log(`  ${name.padEnd(maxLen + 2)} ${t.description} (${t.patterns.length} patterns)`);
  }
}

function main(): void {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    printUsage();
    process.exit(args.length === 0 ? 1 : 0);
  }

  if (args.includes("--list") || args.includes("-l")) {
    printList();
    process.exit(0);
  }

  // Parse flags
  const flags: OutputOptions = {
    append: false,
    dryRun: false,
    outputPath: undefined,
  };

  const templateNames: string[] = [];
  let doInit = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    switch (arg) {
      case "--append":
        flags.append = true;
        break;
      case "--dry-run":
        flags.dryRun = true;
        break;
      case "--output":
      case "-o":
        flags.outputPath = args[++i];
        if (!flags.outputPath) {
          console.error("Error: --output requires a path argument.");
          process.exit(1);
        }
        break;
      case "--init":
        doInit = true;
        break;
      default:
        if (arg.startsWith("-")) {
          console.error(`Unknown flag: ${arg}`);
          process.exit(1);
        }
        templateNames.push(arg);
    }
  }

  // Resolve templates
  let names: string[];

  if (doInit) {
    const detected = detectStack(process.cwd());
    if (detected.length === 0) {
      console.error("Could not detect any stack in the current directory.");
      process.exit(1);
    }
    console.error(`Detected: ${detected.join(", ")}`);
    names = [...detected, ...templateNames];
  } else {
    if (templateNames.length === 0) {
      console.error("Error: provide at least one template name, or use --init.");
      process.exit(1);
    }
    names = templateNames;
  }

  // Deduplicate input names
  names = [...new Set(names)];

  const result = generate(names);

  if (result.missingTemplates.length > 0) {
    console.error(
      `Warning: unknown template(s): ${result.missingTemplates.join(", ")}. Use --list to see available templates.`
    );
  }

  if (!result.content) {
    console.error("No patterns generated.");
    process.exit(1);
  }

  const status = output(result.content, flags);
  if (status) {
    console.error(status);
  }
}

main();
