import type { Guide, GuideSection } from './guide';
import { GUIDE_KIND_OPTIONS, GUIDE_STATUSES } from './guide-options';
import {
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';
import { cleanBlocks } from '@marketplace/core/editor/util';

const readGuideSection = object<GuideSection>(
  {
    heading: text,
    text: text,
  },
  {},
);

const read = object<Guide>(
  {
    id: text,
    status: oneOf(GUIDE_STATUSES),
    title: text,
    summary: text,
    sections: listOf(readGuideSection),
    topic: text,
    kind: oneOf(GUIDE_KIND_OPTIONS),
    authorName: text,
    minutes: number,
    views: number,
  },
  {
    body: (value) => (Array.isArray(value) ? cleanBlocks(value) : undefined),
    cover: picture,
    moreTopics: listOf(text),
    tags: listOf(text),
    startsAt: moment,
    place: text,
    publishedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readGuide(value: unknown): Guide | undefined {
  return read(value);
}
