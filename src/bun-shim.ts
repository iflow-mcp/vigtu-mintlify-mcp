// Node.js compatibility shim for Bun API

import { spawn, spawnSync } from "child_process";
import { readFile, writeFile, access } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { promisify } from "util";

const sleep = promisify(setTimeout);

export const Bun = {
  env: process.env,
  
  async sleep(ms: number): Promise<void> {
    return sleep(ms);
  },
  
  spawn(command: string | string[], options: any): any {
    const cmd = Array.isArray(command) ? command[0] : command;
    const args = Array.isArray(command) ? command.slice(1) : [];
    
    const proc = spawn(cmd, args, {
      ...options,
      detached: true,
      stdio: options.stdio || 'ignore'
    });
    
    return {
      pid: proc.pid,
      stdout: proc.stdout,
      stderr: proc.stderr,
      killed: false,
      kill: () => proc.kill()
    };
  },
  
  spawnSync(command: string | string[], options: any): any {
    const cmd = Array.isArray(command) ? command[0] : command;
    const args = Array.isArray(command) ? command.slice(1) : [];
    
    return spawnSync(cmd, args, options);
  },
  
  file(filePath: string): any {
    return {
      async text(): Promise<string> {
        return readFile(filePath, 'utf-8');
      },
      async exists(): Promise<boolean> {
        return access(filePath).then(() => true).catch(() => false);
      }
    };
  },
  
  async write(filePath: string, content: string | Buffer): Promise<void> {
    return writeFile(filePath, content);
  }
};