import {
  createBuilder as createAngularBuilder,
  targetFromTargetString,
} from '@angular-devkit/architect';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFile } from 'node:fs/promises';
import { createServer, mergeConfig } from 'vite';
import { warnAboutIgnored } from './ignored.mjs';
import { viteOptionsOf } from './vite-options.mjs';

export default createAngularBuilder(async function* (options, context) {
  warnAboutIgnored('dev-server', options, context.logger);
  const target = targetFromTargetString(
    options.buildTarget,
    context.target.project,
    'build',
  );
  const { root } = await context.getProjectMetadata(target);
  const app = await viteOptionsOf(await context.getTargetOptions(target), {
    workspace: context.workspaceRoot,
    project: target.project,
    projectRoot: root,
    command: 'serve',
  });
  const server = await createServer(
    mergeConfig(app, {
      base: options.servePath,
      define: options.define,
      server: {
        port: options.port,
        // The CLI doesn't look for another port either.
        strictPort: true,
        host: options.host,
        open: options.open,
        headers: options.headers,
        allowedHosts: options.allowedHosts,
        proxy: await proxyOf(options.proxyConfig, context.workspaceRoot),
        ...(options.liveReload === false && { hmr: false }),
        ...(options.poll && {
          watch: { usePolling: true, interval: options.poll },
        }),
      },
    }),
  );
  await server.listen();
  server.printUrls();
  context.addTeardown(() => server.close());
  yield { success: true, baseUrl: server.resolvedUrls?.local[0] };
  await new Promise((stop) => server.httpServer?.once('close', stop));
});

/** The CLI takes a few things that Vite doesn't: `/api/**`, `context` and `pathRewrite`. */
async function proxyOf(path, workspace) {
  if (!path) return undefined;
  const file = resolve(workspace, path);
  const config = file.endsWith('.json')
    ? JSON.parse(await readFile(file, 'utf8'))
    : (await import(pathToFileURL(file).href)).default;
  const entries = Array.isArray(config)
    ? config.flatMap(({ context, ...one }) => context.map((key) => [key, one]))
    : Object.entries(config);
  return Object.fromEntries(
    entries.map(([key, { pathRewrite, ...one }]) => [
      key.replace(/\/?\*+$/, ''),
      pathRewrite ? { rewrite: rewriteOf(pathRewrite), ...one } : one,
    ]),
  );
}

function rewriteOf(rules) {
  if (typeof rules === 'function') return rules;
  return (path) =>
    Object.entries(rules).reduce(
      (changed, [from, to]) => changed.replace(new RegExp(from), to),
      path,
    );
}
