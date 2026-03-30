/**
 * Auto-detect project stack by inspecting files in the current directory.
 * Each detector checks for the presence of characteristic files.
 */

import * as fs from "fs";
import * as path from "path";

interface DetectorRule {
  template: string;
  files: string[];
}

const rules: DetectorRule[] = [
  { template: "node", files: ["package.json", "node_modules"] },
  { template: "typescript", files: ["tsconfig.json", "tsconfig.base.json"] },
  { template: "react", files: ["src/App.tsx", "src/App.jsx", "public/index.html"] },
  { template: "vue", files: ["vue.config.js", "vite.config.ts", "src/App.vue"] },
  { template: "nextjs", files: ["next.config.js", "next.config.mjs", "next.config.ts", ".next"] },
  { template: "python", files: ["requirements.txt", "setup.py", "pyproject.toml", "Pipfile", "manage.py"] },
  { template: "java", files: ["pom.xml", "build.gradle", "build.gradle.kts"] },
  { template: "go", files: ["go.mod", "go.sum"] },
  { template: "rust", files: ["Cargo.toml"] },
  { template: "ruby", files: ["Gemfile", "Rakefile", ".ruby-version"] },
  { template: "php", files: ["composer.json", "artisan"] },
  { template: "swift", files: ["Package.swift", "*.xcodeproj", "Podfile"] },
  { template: "kotlin", files: ["build.gradle.kts", "settings.gradle.kts"] },
  { template: "flutter", files: ["pubspec.yaml", ".flutter-plugins"] },
  { template: "unity", files: ["ProjectSettings/ProjectVersion.txt", "Assets"] },
  { template: "android", files: ["AndroidManifest.xml", "gradlew", "app/build.gradle"] },
  { template: "docker", files: ["Dockerfile", "docker-compose.yml", "docker-compose.yaml"] },
  { template: "terraform", files: ["main.tf", "variables.tf", "terraform.tf"] },
  { template: "jetbrains", files: [".idea"] },
  { template: "vscode", files: [".vscode"] },
  { template: "env", files: [".env", ".env.example"] },
];

/**
 * Detect which templates apply to the given directory.
 */
export function detectStack(dir: string): string[] {
  const detected = new Set<string>();

  for (const rule of rules) {
    for (const file of rule.files) {
      const fullPath = path.join(dir, file);
      if (fs.existsSync(fullPath)) {
        detected.add(rule.template);
        break;
      }
    }
  }

  // Always include OS-level ignores
  if (process.platform === "darwin") detected.add("macos");
  if (process.platform === "win32") detected.add("windows");
  if (process.platform === "linux") detected.add("linux");

  return Array.from(detected).sort();
}
