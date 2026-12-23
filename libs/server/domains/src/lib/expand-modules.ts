import { domains } from '../registry/domains';

const BY_NAME = new Map(domains.map((domain) => [domain.module, domain]));

/**
 * The modules a market runs: what it chose (`blocks/*` is a whole area), what
 * those need, and what is always on.
 */
export function expandModules(chosen: readonly string[]): readonly string[] {
  const all = new Set<string>();
  const add = (module: string): void => {
    const domain = BY_NAME.get(module);
    if (!domain || all.has(module)) return;
    all.add(module);
    domain.uses.forEach(add);
  };
  for (const { module, isAlwaysOn } of domains) {
    const area = module.split('/')[0];
    if (isAlwaysOn || chosen.includes(`${area}/*`)) add(module);
  }
  chosen.forEach(add);
  return [...all];
}
