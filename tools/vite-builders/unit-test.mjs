import { createBuilder as createAngularBuilder } from '@angular-devkit/architect';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ngp } from '@push-based/vite-plugin-ngp';
import { failed } from './failed.mjs';
import { warnAboutIgnored } from './ignored.mjs';
import { startVitest } from 'vitest/node';

export default createAngularBuilder((options, context) =>
  runTests(options, context).catch((error) => failed(error, context)),
);

async function runTests(options, context) {
  warnAboutIgnored('unit-test', options, context.logger);
  const { workspaceRoot: workspace, target } = context;
  const metadata = await context.getProjectMetadata(target);
  const project = resolve(workspace, metadata.root);
  const inWorkspace = (path) => resolve(workspace, path);
  const tsconfig = options.tsConfig
    ? inWorkspace(options.tsConfig)
    : join(project, 'tsconfig.spec.json');
  if (!existsSync(tsconfig)) throw new Error(`There is no ${tsconfig}.`);

  // Vitest does this too, but the plugin looks at it before.
  process.env.VITEST = 'true';
  const vitest = await startVitest(
    'test',
    [],
    {
      config: false,
      root: project,
      watch: options.watch ?? process.stdout.isTTY,
      globals: true,
      environment: 'jsdom',
      isolate: options.isolate,
      // Otherwise Vitest empties stylesheets, and the CLI doesn't.
      css: true,
      // Architect gives an empty list for one that isn't set.
      include: options.include?.length
        ? options.include
        : ['**/*.{spec,test}.ts'],
      exclude: ['**/node_modules/**', '**/dist/**', ...(options.exclude ?? [])],
      testNamePattern: options.filter,
      // Vitest takes an undefined one for none.
      ...(options.reporters && { reporters: options.reporters }),
      coverage: { enabled: options.coverage },
      setupFiles: [
        join(import.meta.dirname, 'init-testbed.mjs'),
        ...(options.setupFiles ?? []).map(inWorkspace),
      ],
    },
    {
      cacheDir: join(workspace, 'node_modules/.vite', target.project),
      resolve: { tsconfigPaths: true },
      server: { fs: { allow: [workspace] } },
      oxc: { decorator: { legacy: true, emitDecoratorMetadata: false } },
      plugins: [
        ngp({
          tsconfig,
          inlineStyleLanguage: options.inlineStyleLanguage ?? 'scss',
          // Projects share what they have in common.
          workspaceRoot: workspace,
          cache: {
            dir: join(workspace, 'node_modules/.cache/vite-plugin-ngp'),
          },
          test: { externalLibraries: true },
        }),
      ],
    },
  );
  if (vitest?.shouldKeepServer())
    await new Promise((stop) => vitest.onClose(stop));
  await vitest?.close();
  return { success: !process.exitCode };
}
