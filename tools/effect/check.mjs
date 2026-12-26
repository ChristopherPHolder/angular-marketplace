/**
 * Runs Effect's own diagnostics over everything written with it: effects that
 * never run, `new Date()` instead of the clock, a class where a service belongs.
 * Which of them count is in `tsconfig.base.json`, so editors show the same.
 *
 *   npm run effect
 */
import { spawn } from 'node:child_process';

/** Each in a process of its own: together they would take twice as long. */
const PROJECTS = [
  'apps/marketplace/tsconfig.app.json',
  'libs/core/sources/tsconfig.json',
  'libs/server/tsconfig.json',
  'tools/effect/sources.tsconfig.json',
];

const check = (project) =>
  new Promise((resolve) => {
    const args = ['diagnostics', '--strict', '--format', 'text'];
    const run = spawn(
      'npx',
      ['effect-language-service', ...args, '--project', project],
      { stdio: ['ignore', 'pipe', 'pipe'] },
    );
    let said = '';
    for (const stream of [run.stdout, run.stderr]) {
      stream.on('data', (text) => (said += text));
    }
    run.on('close', (code) => {
      console.log(`${project}\n${said.trim()}\n`);
      // Without the settings it looks at nothing, and is happy with it.
      resolve(code === 0 && !said.includes('Checked 0 files'));
    });
  });

const results = await Promise.all(PROJECTS.map(check));
if (results.includes(false)) process.exit(1);
