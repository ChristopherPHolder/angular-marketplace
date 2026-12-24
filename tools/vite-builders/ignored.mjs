/**
 * What the builders read, and what makes no difference with Vite. Someone who set
 * another option should hear that it does nothing.
 */
const KNOWN = {
  application: `assets baseHref browser budgets conditions define deleteOutputPath fileReplacements index
    inlineStyleLanguage optimization outputHashing outputPath polyfills preserveSymlinks security server
    sourceMap ssr stylePreprocessorOptions styles tsConfig viteConfig
    aot buildLibsFromSource outputMode progress statsJson verbose watch`,
  'dev-server': `allowedHosts buildTarget define headers host liveReload open poll port proxyConfig servePath
    hmr prebundle verbose watch`,
  'unit-test': `coverage exclude filter include inlineStyleLanguage isolate reporters setupFiles tsConfig watch
    buildTarget progress runner`,
};

export function warnAboutIgnored(builder, options, logger) {
  const known = new Set(KNOWN[builder].split(/\s+/));
  const ignored = Object.keys(options).filter(
    (name) => !known.has(name) && !isEmpty(options[name]),
  );
  if (ignored.length)
    logger.warn(`These options do nothing with Vite: ${ignored.join(', ')}.`);
}

function isEmpty(value) {
  return !value || (Array.isArray(value) && value.length === 0);
}
