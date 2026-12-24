import { createBuilder as createAngularBuilder } from '@angular-devkit/architect';
import { createBuilder } from 'vite';
import { readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { failed } from './failed.mjs';
import { warnAboutIgnored } from './ignored.mjs';
import { viteOptionsOf } from './vite-options.mjs';

export default createAngularBuilder(async (options, context) => {
  const { root } = await context.getProjectMetadata(context.target);
  try {
    warnAboutIgnored('application', options, context.logger);
    const config = await viteOptionsOf(options, {
      workspace: context.workspaceRoot,
      project: context.target.project,
      projectRoot: root,
      command: 'build',
    });
    // Vite only empties the folders it writes to, and those are inside this one.
    if (config.build.emptyOutDir) await emptyFolder(config.build.outDir);
    const vite = await createBuilder(config);
    await vite.buildApp();
    return { success: true };
  } catch (error) {
    return failed(error, context);
  }
});

async function emptyFolder(folder) {
  const names = await readdir(folder).catch(() => []);
  await Promise.all(
    names.map((name) => rm(join(folder, name), { recursive: true })),
  );
}
