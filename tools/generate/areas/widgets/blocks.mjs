/** The blocks for any page: `<domain>/<widget>`, one file per domain. */
import { ADS } from './blocks-ads.mjs';
import { BANNERS } from './blocks-banners.mjs';
import { CALLS_TO_ACTION } from './blocks-calls-to-action.mjs';
import { HEROES } from './blocks-heroes.mjs';
import { LISTINGS } from './blocks-listings.mjs';
import { MEDIA } from './blocks-media.mjs';
import { NOTICES } from './blocks-notices.mjs';
import { PLACES } from './blocks-places.mjs';
import { SHOWCASES } from './blocks-showcases.mjs';
import { SOCIAL_PROOF } from './blocks-social-proof.mjs';
import { TEXT } from './blocks-text.mjs';

const DOMAINS = {
  ads: ADS,
  banners: BANNERS,
  'calls-to-action': CALLS_TO_ACTION,
  heroes: HEROES,
  listings: LISTINGS,
  media: MEDIA,
  notices: NOTICES,
  places: PLACES,
  showcases: SHOWCASES,
  'social-proof': SOCIAL_PROOF,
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
