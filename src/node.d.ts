/**
 * Minimal Node.js type declarations — avoids @types/node dependency.
 */

declare var process: {
  argv: string[];
  cwd(): string;
  exit(code?: number): never;
  platform: string;
  stdout: {
    write(s: string): boolean;
  };
};

declare var console: {
  log(...args: any[]): void;
  error(...args: any[]): void;
  warn(...args: any[]): void;
};

declare module "fs" {
  export function existsSync(path: string): boolean;
  export function readFileSync(path: string, encoding: string): string;
  export function writeFileSync(path: string, data: string): void;
}

declare module "path" {
  export function join(...paths: string[]): string;
  export function resolve(...paths: string[]): string;
  export function basename(p: string, ext?: string): string;
  export function dirname(p: string): string;
}
