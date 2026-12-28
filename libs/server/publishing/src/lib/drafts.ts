import { Effect, Schema } from 'effect';
import { Unreadable } from '@marketplace/server/http';
import { OpenMarket } from '@marketplace/server/open-market';
import { allowedTo, signedIn } from '@marketplace/server/session';
import {
  ChangedSections,
  Changes,
  SectionName,
  changesSchema,
  permissionToChange,
  problemsIn,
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
const allowedToChange = (changes: ChangedSections) =>
  Effect.forEach(
    Object.keys(changes),
    (section) => allowedTo(permissionToChange(section as SectionName)),
    { discard: true },
  );

const readChanges = Schema.decodeUnknownEffect(changesSchema);

/**
 * What would happen to a draft with these changes, without touching it. It
 * says what is wrong with them: whoever asks made them up without our fields.
 */
export const checkChanges = Effect.fnUntraced(function* (
  { versions }: OpenMarket,
  asked: Schema.Json,
) {
  const read = yield* Effect.mapError(
    readChanges(asked),
    ({ message }) => new Unreadable({ message }),
  );
  yield* allowedToChange(read);
  // To give a section back, somebody undoes it: there is nothing to try.
  const changes = Object.fromEntries(
    Object.entries(read).filter(([, value]) => value !== null),
  ) as Changes;
  const published = yield* versions.published;
  const { changes: drafted } = yield* versions.draft;
  const problems = problemsIn({ ...published, ...drafted, ...changes });
  return { changes, problems };
});

export const changeDraft = Effect.fnUntraced(function* (
  market: OpenMarket,
  revision: number,
  changes: ChangedSections,
) {
  yield* allowedToChange(changes);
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
