import { Clock, Effect } from 'effect';
import {
  Desk,
  DeskLook,
  LOOK_LASTS,
  SecondLook,
} from '@marketplace/operations/moderation/util';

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

/** Who looks at what on one market. It is all right to forget it. */
export const makeModerationDesk = Effect.sync(() => {
  const looks = new Map<string, Look>();
  const asked = new Map<string, Asked>();

  const looksFor = ({ id }: Reviewer, now: number): readonly DeskLook[] => {
    for (const [personId, { until }] of looks) {
      if (until <= now) looks.delete(personId);
    }
    return [...looks.values()].map(({ listingId, by }) => ({
      listingId,
      personName: by.name,
      isMine: by.id === id,
    }));
  };

  const askedFor = ({ id }: Reviewer): readonly SecondLook[] =>
    [...asked].map(([listingId, { question, by, at }]) => ({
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

    leave: ({ id }: Reviewer) => Effect.sync(() => void looks.delete(id)),

    ask: (by: Reviewer, listingId: string, question: string) =>
      Effect.map(Clock.currentTimeMillis, (now) => {
        asked.delete(listingId);
        const at = new Date(now).toISOString();
        asked.set(listingId, { question, by, at });
        const [oldest] = asked.keys();
        if (asked.size > MOST_QUESTIONS) asked.delete(oldest);
      }),

    askedBy: (listingId: string) => Effect.sync(() => asked.get(listingId)?.by),

    takeBack: (listingId: string) =>
      Effect.sync(() => void asked.delete(listingId)),

    /** Listings that wait for a second look. */
    waiting: Effect.sync(() => [...asked.keys()]),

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
