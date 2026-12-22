/** The blocks for any page: `<domain>/<widget>`, one file per domain. */
import { BANNERS } from './blocks-banners.mjs';

const DOMAINS = { banners: BANNERS };

export const BLOCKS = Object.fromEntries(
  Object.entries(DOMAINS).flatMap(([domain, widgets]) =>
    Object.entries(widgets).map(([widget, make]) => [
      `${domain}/${widget}`,
      make,
    ]),
  ),
);
