import { Clock, Effect } from 'effect';
import {
  Desk,
  DeskLook,
  LOOK_LASTS,
  SecondLook,
} from '@marketplace/operations/moderation/util';
import type { AreaMarket } from '@marketplace/server/plugins';
import { KeptData } from '@marketplace/server/storage';

export interface Reviewer {
  readonly id: string;
  readonly name: string;
}

interface Look {
  readonly listingId: string;
  readonly by: Reviewer;
  readonly until: number;
}

interface Asked {
  readonly question: string;
  readonly by: Reviewer;
  readonly at: string;
}

/** Nobody checks thousands at once. The oldest questions go first. */
const MOST_QUESTIONS = 500;

/**
 * Who looks at what on one market, and who asked for help. A look is kept as
 * well, for the little while it lasts: the others ask with requests of their own.
 */
export const makeModerationDesk = ({ name }: Pick<AreaMarket, 'name'>) =>
  Effect.map(KeptData, (kept) => {
    const looks = kept.records<Look>(`${name}/operations/looks`);
    const asked = kept.records<Asked>(`${name}/operations/second-looks`);

    const looksFor = ({ id }: Reviewer, now: number): readonly DeskLook[] => {
      for (const [personId, { until }] of looks.entries()) {
        if (until <= now) looks.delete(personId);
      }
      return looks.entries().map(([, { listingId, by }]) => ({
        listingId,
        personName: by.name,
        isMine: by.id === id,
      }));
    };

    const askedFor = ({ id }: Reviewer): readonly SecondLook[] =>
      asked.entries().map(([listingId, { question, by, at }]) => ({
        listingId,
        question,
        askedByName: by.name,
        askedAt: at,
        isMine: by.id === id,
      }));

    return {
      /** Everybody looks at one listing at a time. */
      look: (by: Reviewer, listingId: string) =>
        Effect.map(Clock.currentTimeMillis, (now) => {
          looks.set(by.id, { listingId, by, until: now + LOOK_LASTS });
        }),

      leave: ({ id }: Reviewer) => Effect.sync(() => looks.delete(id)),

      ask: (by: Reviewer, listingId: string, question: string) =>
        Effect.map(Clock.currentTimeMillis, (now) => {
          asked.delete(listingId);
          const at = new Date(now).toISOString();
          asked.set(listingId, { question, by, at });
          const all = asked.entries();
          if (all.length > MOST_QUESTIONS) asked.delete(all[0][0]);
        }),

      askedBy: (listingId: string) =>
        Effect.sync(() => asked.get(listingId)?.by),

      takeBack: (listingId: string) =>
        Effect.sync(() => asked.delete(listingId)),

      /** Listings that wait for a second look. */
      waiting: Effect.sync(() =>
        asked.entries().map(([listingId]) => listingId),
      ),

      seenBy: (person: Reviewer) =>
        Effect.map(
          Clock.currentTimeMillis,
          (now): Desk => ({
            looks: looksFor(person, now),
            secondLooks: askedFor(person),
          }),
        ),
    };
  });
