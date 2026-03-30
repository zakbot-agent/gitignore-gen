# gitignore-gen

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg) ![License](https://img.shields.io/badge/license-MIT-green.svg) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg)

> Generate .gitignore files by stack. Supports 20+ tech templates with smart combining and auto-detection.

## Features

- CLI tool
- TypeScript support

## Tech Stack

**Runtime:**
- TypeScript

## Prerequisites

- Node.js >= 18.0.0
- npm or yarn

## Installation

```bash
cd gitignore-gen
npm install
```

Or install globally:

```bash
npm install -g gitignore-gen
```

## Usage

### CLI

```bash
gitignore-gen
```

### Available Scripts

| Script | Command |
|--------|---------|
| `npm run build` | `tsc` |
| `npm run start` | `node dist/index.js` |

## Project Structure

```
├── src
│   ├── detector.ts
│   ├── formatter.ts
│   ├── generator.ts
│   ├── index.ts
│   ├── node.d.ts
│   └── templates.ts
├── package.json
├── README.md
└── tsconfig.json
```

## License

This project is licensed under the **MIT** license.

## Author

**Zakaria Kone**
