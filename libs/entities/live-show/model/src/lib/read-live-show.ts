import type { LiveShow } from './live-show';
import { LIVE_SHOW_STATUSES } from './live-show-options';
import {
  flag,
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const read = object<LiveShow>(
  {
    id: text,
    status: oneOf(LIVE_SHOW_STATUSES),
    title: text,
    userId: text,
    userName: text,
    startsAt: moment,
    minutes: number,
    listingIds: listOf(text),
    chat: flag,
    viewers: number,
  },
  {
    description: text,
    cover: picture,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readLiveShow(value: unknown): LiveShow | undefined {
  return read(value);
}
