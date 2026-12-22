/** The blocks for any page: `<domain>/<widget>`, one file per domain. */
import { BANNERS } from './blocks-banners.mjs';
import { HEROES } from './blocks-heroes.mjs';

const DOMAINS = { banners: BANNERS, heroes: HEROES };

export const BLOCKS = Object.fromEntries(
  Object.entries(DOMAINS).flatMap(([domain, widgets]) =>
    Object.entries(widgets).map(([widget, make]) => [
      `${domain}/${widget}`,
      make,
    ]),
  ),
);
