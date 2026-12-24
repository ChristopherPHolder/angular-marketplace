/**
 * Says in Vite's words what the options of `@angular/build:application` say, so a
 * project that builds with the Angular CLI needs no Vite config of its own.
 */
import { existsSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { ngp } from '@push-based/vite-plugin-ngp';
import { loadConfigFromFile, mergeConfig } from 'vite';

/**
 * What the plugin or Vite can't do yet. Better to stop than to leave it out: an
 * app without its service worker still builds.
 */
const UNSUPPORTED = {
  appShell: isOn,
  'i18n (localize)': (_, { localize }) => isOn(localize),
  loader: isOn,
  scripts: isOn,
  serviceWorker: isOn,
  subresourceIntegrity: isOn,
  'security.autoCsp': (_, { security }) => isOn(security?.autoCsp),
  'index with an input and an output': (_, { index }) =>
    typeof index === 'object',
  'assets other than one folder': (_, { assets = [] }) =>
    assets.length > 1 || (assets.length === 1 && !publicFolderOf(assets[0])),
};

/**
 * @param options of the build target, with its configuration
 * @param {{ workspace: string, project: string, projectRoot: string, command: 'build' | 'serve', logger: { warn(message: string): void } }} context
 */
export async function viteOptionsOf(options, context) {
  const missing = Object.entries(UNSUPPORTED)
    .filter(([name, isUsed]) => isUsed(options[name], options))
    .map(([name]) => name);
  if (missing.length)
    throw new Error(
      `This can't be built with Vite yet: ${missing.join(', ')}. Keep @angular/build:application, or take it out of the options.`,
    );

  const { workspace, project, projectRoot, command } = context;
  const inWorkspace = (path) => resolve(workspace, path);
  // Vite's root is where index.html is, and the CLI has it next to `main.ts`.
  const root = dirname(
    inWorkspace(options.index ?? join(projectRoot, 'src/index.html')),
  );
  const fromRoot = (path) =>
    relative(root, inWorkspace(path)).replaceAll('\\', '/');
  const isOptimized = options.optimization !== false;
  const output = outputOf(options.outputPath ?? `dist/${project}`);

  const config = {
    configFile: false,
    root,
    mode: isOptimized ? 'production' : 'development',
    base: options.baseHref,
    cacheDir: join(workspace, 'node_modules/.vite', project),
    publicDir: options.assets?.length
      ? inWorkspace(publicFolderOf(options.assets[0]))
      : false,
    define: options.define,
    build: {
      outDir: inWorkspace(output.base),
      emptyOutDir: options.deleteOutputPath ?? true,
      minify: isOptimized,
      sourcemap: sourceMapOf(options.sourceMap),
      ...(options.outputHashing === 'none' && {
        rolldownOptions: { output: WITHOUT_HASHES },
      }),
    },
    environments: {
      client: { build: { outDir: inWorkspace(output.browser) } },
      ...(options.ssr && {
        ssr: {
          build: {
            outDir: inWorkspace(output.server),
            copyPublicDir: false,
            rolldownOptions: { output: { entryFileNames: serverFile } },
          },
        },
      }),
    },
    resolve: {
      tsconfigPaths: true,
      preserveSymlinks: options.preserveSymlinks,
      ...(options.conditions && { conditions: options.conditions }),
    },
    css: {
      preprocessorOptions: preprocessorOptionsOf(options, inWorkspace),
    },
    // Compiled one file at a time, an interface in a decorated member is an import of nothing.
    oxc: { decorator: { legacy: true, emitDecoratorMetadata: false } },
    server: { fs: { allow: [workspace] } },
    plugins: [
      tagsInIndex(options, { fromRoot, inWorkspace, command }),
      ngp({
        tsconfig: inWorkspace(options.tsConfig),
        entries: [options.browser, options.server, options.ssr?.entry]
          .filter(Boolean)
          .map(fromRoot),
        inlineStyleLanguage: options.inlineStyleLanguage,
        polyfills: options.polyfills?.map((polyfill) =>
          existsSync(inWorkspace(polyfill)) ? fromRoot(polyfill) : polyfill,
        ),
        fileReplacements: options.fileReplacements?.map((one) => ({
          replace: fromRoot(one.replace),
          with: fromRoot(one.with),
        })),
        budgets: options.budgets,
        ...(options.ssr && {
          ssr: {
            entry: fromRoot(options.server),
            ...(options.ssr.entry && { server: fromRoot(options.ssr.entry) }),
            allowedHosts: options.security?.allowedHosts,
          },
        }),
      }),
    ],
  };
  if (!options.viteConfig) return config;

  const own = await loadConfigFromFile(
    { command, mode: config.mode },
    inWorkspace(options.viteConfig),
    workspace,
  );
  return mergeConfig(config, own?.config ?? {});
}

/** The CLI writes them into the page it builds. Vite wants them in the page it reads. */
function tagsInIndex(
  { baseHref, browser, styles = [] },
  { fromRoot, inWorkspace, command },
) {
  // Vite serves what is above its root at another address, and a build reads the path.
  const address = (path) => {
    const file = fromRoot(path);
    if (!file.startsWith('../')) return `/${file}`;
    return command === 'build' ? file : `/@fs${inWorkspace(path)}`;
  };
  const sheets = styles.map((style) =>
    typeof style === 'string' ? { input: style } : style,
  );
  return {
    name: 'tags-in-index',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => ({
        html: baseHref ? withBase(html, baseHref) : html,
        tags: [
          ...sheets
            .filter(({ inject = true }) => inject)
            .map(({ input }) => ({
              tag: 'link',
              attrs: { rel: 'stylesheet', href: address(input) },
              injectTo: 'head',
            })),
          {
            tag: 'script',
            attrs: { type: 'module', src: address(browser) },
            injectTo: 'body',
          },
        ],
      }),
    },
  };
}

function withBase(html, href) {
  const base = `<base href="${href}">`;
  return /<base\b[^>]*>/i.test(html)
    ? html.replace(/<base\b[^>]*>/i, base)
    : html.replace(/<head\b[^>]*>/i, (head) => head + base);
}

/** `server.ts` and whoever starts it know these names from the CLI. */
const serverFile = ({ name }) =>
  // The plugin looks for `main.server.js`.
  name === 'server' ? 'server.mjs' : '[name].js';

const WITHOUT_HASHES = {
  entryFileNames: '[name].js',
  chunkFileNames: '[name].js',
  assetFileNames: '[name].[ext]',
};

function outputOf(path) {
  const {
    base,
    browser = 'browser',
    server = 'server',
  } = typeof path === 'string' ? { base: path } : path;
  return { base, browser: join(base, browser), server: join(base, server) };
}

/** `{"glob": "**\/*", "input": "public"}` is what Vite calls its public folder. */
function publicFolderOf(asset) {
  const { glob, input, output, ignore } = asset;
  return glob === '**/*' &&
    !ignore?.length &&
    [undefined, '', '.', '/'].includes(output)
    ? input
    : undefined;
}

function sourceMapOf(sourceMap = false) {
  if (typeof sourceMap === 'boolean') return sourceMap;
  if (!sourceMap.scripts) return false;
  return sourceMap.hidden ? 'hidden' : true;
}

function preprocessorOptionsOf({ stylePreprocessorOptions }, inWorkspace) {
  const loadPaths = stylePreprocessorOptions?.includePaths?.map(inWorkspace);
  const sass = { ...stylePreprocessorOptions?.sass, loadPaths };
  return loadPaths ? { scss: sass, sass } : {};
}

function isOn(value) {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}
