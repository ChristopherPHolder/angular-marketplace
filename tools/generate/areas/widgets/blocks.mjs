/** The blocks for any page: `<domain>/<widget>`, one file per domain. */
import { BANNERS } from './blocks-banners.mjs';
import { HEROES } from './blocks-heroes.mjs';
import { LISTINGS } from './blocks-listings.mjs';
import { SHOWCASES } from './blocks-showcases.mjs';
import { TEXT } from './blocks-text.mjs';

const DOMAINS = {
  banners: BANNERS,
  heroes: HEROES,
  listings: LISTINGS,
  showcases: SHOWCASES,
  text: TEXT,
};

export const BLOCKS = Object.fromEntries(
  Object.entries(DOMAINS).flatMap(([domain, widgets]) =>
    Object.entries(widgets).map(([widget, make]) => [
      `${domain}/${widget}`,
      make,
    ]),
  ),
);
