import { Options } from '@marketplace/core/configuration/util';

const MENUS = ['row', 'button'] as const;
const EDGES = ['card', 'plain'] as const;

export interface EmbeddedOptions {
  readonly menu: (typeof MENUS)[number];
  /** Plain leaves the edge to the page it is embedded in. */
  readonly edge: (typeof EDGES)[number];
}

export const EMBEDDED_DEFAULTS: EmbeddedOptions = {
  menu: 'button',
  edge: 'card',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readEmbeddedOptions({ menu, edge }: Options): EmbeddedOptions {
  return {
    menu: MENUS.find((known) => known === menu) ?? EMBEDDED_DEFAULTS.menu,
    edge: EDGES.find((known) => known === edge) ?? EMBEDDED_DEFAULTS.edge,
  };
}
