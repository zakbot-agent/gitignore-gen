/**
 * Template registry — each key maps to a list of .gitignore patterns.
 * Single source of truth for all supported stacks.
 */

export interface Template {
  name: string;
  description: string;
  patterns: string[];
}

const templates: Record<string, Template> = {
  node: {
    name: "Node.js",
    description: "Node.js runtime and npm/yarn/pnpm",
    patterns: [
      "node_modules/",
      "npm-debug.log*",
      "yarn-debug.log*",
      "yarn-error.log*",
      "pnpm-debug.log*",
      ".npm",
      ".yarn/cache",
      ".yarn/unplugged",
      ".yarn/install-state.gz",
      ".pnp.*",
      "package-lock.json",
      "*.tgz",
      ".node_repl_history",
    ],
  },

  python: {
    name: "Python",
    description: "Python, pip, virtualenvs, __pycache__",
    patterns: [
      "__pycache__/",
      "*.py[cod]",
      "*$py.class",
      "*.so",
      "dist/",
      "build/",
      "*.egg-info/",
      "*.egg",
      ".eggs/",
      ".venv/",
      "venv/",
      "env/",
      ".env/",
      "pip-log.txt",
      "pip-delete-this-directory.txt",
      ".mypy_cache/",
      ".pytest_cache/",
      ".ruff_cache/",
      "htmlcov/",
      ".coverage",
      ".coverage.*",
    ],
  },

  react: {
    name: "React",
    description: "React / Create React App",
    patterns: [
      "build/",
      ".cache/",
      "*.local",
      ".env.local",
      ".env.development.local",
      ".env.test.local",
      ".env.production.local",
    ],
  },

  vue: {
    name: "Vue.js",
    description: "Vue.js and Vite projects",
    patterns: [
      "dist/",
      ".cache/",
      "*.local",
      ".env.local",
      ".env.*.local",
    ],
  },

  nextjs: {
    name: "Next.js",
    description: "Next.js framework",
    patterns: [
      ".next/",
      "out/",
      ".turbo/",
      ".vercel",
      "next-env.d.ts",
    ],
  },

  typescript: {
    name: "TypeScript",
    description: "TypeScript compiler output",
    patterns: [
      "dist/",
      "*.tsbuildinfo",
      "*.d.ts.map",
      "tsconfig.tsbuildinfo",
    ],
  },

  java: {
    name: "Java",
    description: "Java, Maven, Gradle",
    patterns: [
      "*.class",
      "*.jar",
      "*.war",
      "*.ear",
      "target/",
      ".gradle/",
      "build/",
      "gradle-app.setting",
      "!gradle-wrapper.jar",
      ".settings/",
      ".project",
      ".classpath",
      "hs_err_pid*",
    ],
  },

  go: {
    name: "Go",
    description: "Go / Golang",
    patterns: [
      "*.exe",
      "*.exe~",
      "*.dll",
      "*.dylib",
      "*.test",
      "*.out",
      "vendor/",
      "go.work",
    ],
  },

  rust: {
    name: "Rust",
    description: "Rust / Cargo",
    patterns: [
      "target/",
      "Cargo.lock",
      "**/*.rs.bk",
    ],
  },

  ruby: {
    name: "Ruby",
    description: "Ruby and Bundler",
    patterns: [
      "*.gem",
      "*.rbc",
      ".bundle/",
      "vendor/bundle/",
      "coverage/",
      "tmp/",
      "log/",
      ".byebug_history",
      ".ruby-version",
      ".ruby-gemset",
    ],
  },

  php: {
    name: "PHP",
    description: "PHP and Composer",
    patterns: [
      "vendor/",
      "composer.phar",
      "*.cache",
      ".phpunit.result.cache",
      ".php-cs-fixer.cache",
      "storage/framework/cache/",
      "storage/logs/",
    ],
  },

  swift: {
    name: "Swift",
    description: "Swift and Xcode",
    patterns: [
      ".build/",
      "DerivedData/",
      "*.xcodeproj/xcuserdata/",
      "*.xcworkspace/xcuserdata/",
      "*.pbxuser",
      "*.mode1v3",
      "*.mode2v3",
      "*.perspectivev3",
      "*.moved-aside",
      "Pods/",
      "Carthage/Build/",
      ".swiftpm/",
    ],
  },

  kotlin: {
    name: "Kotlin",
    description: "Kotlin and IntelliJ",
    patterns: [
      "*.class",
      "*.jar",
      "*.war",
      "build/",
      ".gradle/",
      "out/",
      ".kotlin/",
    ],
  },

  flutter: {
    name: "Flutter",
    description: "Flutter / Dart",
    patterns: [
      ".dart_tool/",
      ".packages",
      "build/",
      ".flutter-plugins",
      ".flutter-plugins-dependencies",
      "*.iml",
      ".metadata",
      "pubspec.lock",
    ],
  },

  unity: {
    name: "Unity",
    description: "Unity game engine",
    patterns: [
      "[Ll]ibrary/",
      "[Tt]emp/",
      "[Oo]bj/",
      "[Bb]uild/",
      "[Bb]uilds/",
      "[Ll]ogs/",
      "UserSettings/",
      "MemoryCaptures/",
      "*.csproj",
      "*.unityproj",
      "*.sln",
      "*.suo",
      "*.user",
      "*.pidb",
      "*.booproj",
      "crashlytics-build.properties",
    ],
  },

  android: {
    name: "Android",
    description: "Android Studio / Gradle",
    patterns: [
      "*.apk",
      "*.aab",
      "*.ap_",
      "*.dex",
      "build/",
      ".gradle/",
      "local.properties",
      "*.iml",
      ".idea/",
      "captures/",
      ".externalNativeBuild/",
      ".cxx/",
    ],
  },

  macos: {
    name: "macOS",
    description: "macOS system files",
    patterns: [
      ".DS_Store",
      ".AppleDouble",
      ".LSOverride",
      "._*",
      ".Spotlight-V100",
      ".Trashes",
      "Icon\r",
    ],
  },

  windows: {
    name: "Windows",
    description: "Windows system files",
    patterns: [
      "Thumbs.db",
      "Thumbs.db:encryptable",
      "ehthumbs.db",
      "ehthumbs_vista.db",
      "Desktop.ini",
      "$RECYCLE.BIN/",
      "*.lnk",
    ],
  },

  linux: {
    name: "Linux",
    description: "Linux system files",
    patterns: [
      "*~",
      ".fuse_hidden*",
      ".directory",
      ".Trash-*",
      ".nfs*",
    ],
  },

  jetbrains: {
    name: "JetBrains",
    description: "IntelliJ, WebStorm, PyCharm, etc.",
    patterns: [
      ".idea/",
      "*.iml",
      "*.iws",
      "*.ipr",
      "out/",
      ".idea_modules/",
      "atlassian-ide-plugin.xml",
      "cmake-build-*/",
    ],
  },

  vscode: {
    name: "VS Code",
    description: "Visual Studio Code",
    patterns: [
      ".vscode/*",
      "!.vscode/settings.json",
      "!.vscode/tasks.json",
      "!.vscode/launch.json",
      "!.vscode/extensions.json",
      "*.code-workspace",
      ".history/",
    ],
  },

  docker: {
    name: "Docker",
    description: "Docker and Docker Compose",
    patterns: [
      "docker-compose.override.yml",
      ".docker/",
    ],
  },

  terraform: {
    name: "Terraform",
    description: "Terraform / OpenTofu",
    patterns: [
      ".terraform/",
      "*.tfstate",
      "*.tfstate.*",
      "crash.log",
      "crash.*.log",
      "*.tfvars",
      "!*.tfvars.example",
      "override.tf",
      "override.tf.json",
      "*_override.tf",
      "*_override.tf.json",
      ".terraformrc",
      "terraform.rc",
    ],
  },

  env: {
    name: "Environment",
    description: "Environment and secret files",
    patterns: [
      ".env",
      ".env.*",
      "!.env.example",
      "!.env.template",
      "*.pem",
      "*.key",
      "*.cert",
      "*.p12",
      ".secret",
      "credentials.json",
    ],
  },
};

export function getTemplate(name: string): Template | undefined {
  return templates[name.toLowerCase()];
}

export function getAllTemplateNames(): string[] {
  return Object.keys(templates).sort();
}

export function getAllTemplates(): Record<string, Template> {
  return templates;
}
