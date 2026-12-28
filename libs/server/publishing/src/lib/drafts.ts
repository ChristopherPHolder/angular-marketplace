import { Effect } from 'effect';
import { OpenMarket } from '@marketplace/server/open-market';
import { allowedTo, signedIn } from '@marketplace/server/session';
import {
  ChangedSections,
  SectionName,
  permissionToChange,
} from '@marketplace/server/versions';

const OPENING_NOTE = 'As it opened';

/** Those that are open, or those that wait for it. */
export const marketsThat = (all: readonly OpenMarket[], areOpen: boolean) =>
  Effect.filter(all, (market) =>
    Effect.map(market.isOpen, (isOpen) => isOpen === areOpen),
  );

/** What the studio works on, and whether anybody else sees the market yet. */
export const draftOf = Effect.fnUntraced(function* ({
  versions,
  isOpen,
}: OpenMarket) {
  return {
    ...(yield* versions.draft),
    plan: yield* versions.plan,
    published: yield* versions.published,
    isOpen: yield* isOpen,
  };
});

/** Each section belongs to a part of the studio, and only its people change it. */
export const changeDraft = Effect.fnUntraced(function* (
  market: OpenMarket,
  revision: number,
  changes: ChangedSections,
) {
  for (const section of Object.keys(changes)) {
    yield* allowedTo(permissionToChange(section as SectionName));
  }
  const { user } = yield* signedIn;
  yield* market.versions.save(revision, changes, user.name);
  return yield* draftOf(market);
});

export const publishDraft = Effect.fnUntraced(function* (
  market: OpenMarket,
  revision: number,
  note?: string,
) {
  const { user } = yield* signedIn;
  const published = yield* market.versions.publish(revision, note, user.name);
  yield* writeDown(market, `Published version ${published.number}`);
  return published;
});

/**
 * From now on everybody finds the market, with what was set up: nothing of it
 * stays a draft.
 */
export const openUp = Effect.fnUntraced(function* (
  market: OpenMarket,
  revision: number,
) {
  const { user } = yield* signedIn;
  const { changes } = yield* market.versions.draft;
  if (Object.keys(changes).length) {
    yield* market.versions.publish(revision, OPENING_NOTE, user.name);
  }
  if (!(yield* market.isOpen)) {
    yield* market.open;
    yield* writeDown(market, 'Opened the market');
  }
  return yield* draftOf(market);
});

/** For whoever looks up later who did it. */
export const writeDown = Effect.fnUntraced(function* (
  { audit, configuration }: OpenMarket,
  did: string,
) {
  const { name } = yield* configuration;
  yield* audit.add(yield* signedIn, did, name);
});
