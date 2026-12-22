/** Every kit: what people in its trade ask about, and how its widgets look and work. */
import { ACTIVE } from './active.mjs';
import { BUSINESS } from './business.mjs';
import { COLLECTING } from './collecting.mjs';
import { DEVICES } from './devices.mjs';
import { GOING_OUT } from './going-out.mjs';
import { GROWING } from './growing.mjs';
import { HOMES } from './homes.mjs';
import { LIVING } from './living.mjs';
import { MEDIA } from './media.mjs';
import { PEOPLE } from './people.mjs';
import { TABLE } from './table.mjs';
import { VEHICLES } from './vehicles.mjs';
import { WEAR } from './wear.mjs';

/** By domain: `{ facts, widgets }`. */
export const CONTENT = {
  ...VEHICLES,
  ...HOMES,
  ...WEAR,
  ...DEVICES,
  ...MEDIA,
  ...LIVING,
  ...TABLE,
  ...GROWING,
  ...COLLECTING,
  ...GOING_OUT,
  ...ACTIVE,
  ...PEOPLE,
  ...BUSINESS,
};

/** By `<domain>/<widget>`, as `widgets.mjs` looks them up. */
export const KITS = Object.fromEntries(
  Object.entries(CONTENT).flatMap(([domain, { widgets }]) =>
    Object.entries(widgets).map(([widget, make]) => [
      `${domain}/${widget}`,
      make,
    ]),
  ),
);
