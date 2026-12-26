import { Clock, Effect } from 'effect';

interface OpenHold {
  readonly eventId: string;
  readonly places: number;
  readonly until: number;
  /** Not known until the places are held. */
  code?: string;
}

/**
 * Who keeps how many places right now. Without it, one browser could hold a whole
 * hall, a few seats at a time, and nobody else could buy.
 */
export interface OpenHolds {
  /**
   * Counts first and writes in the same step, so that asking many times at once
   * doesn't help.
   *
   * @returns undefined when it would be too many
   */
  readonly begin: (
    who: string,
    hold: Pick<OpenHold, 'eventId' | 'places'>,
    rules: { readonly most: number; readonly minutes: number },
  ) => Effect.Effect<OpenHold | undefined>;
  /** The places are held, under this code. */
  readonly giveCode: (hold: OpenHold, code: string) => Effect.Effect<void>;
  readonly end: (who: string, hold: OpenHold) => Effect.Effect<void>;
  /** Whoever knows the code may let go, also from another device. */
  readonly endByCode: (code: string) => Effect.Effect<void>;
}

export const makeOpenHolds: Effect.Effect<OpenHolds> = Effect.sync(() => {
  const holds = new Map<string, readonly OpenHold[]>();
  const keep = (who: string, does: (hold: OpenHold) => boolean) => {
    const left = (holds.get(who) ?? []).filter(does);
    if (left.length) holds.set(who, left);
    else holds.delete(who);
  };
  const keepOfAll = (does: (hold: OpenHold) => boolean) => {
    for (const who of [...holds.keys()]) keep(who, does);
  };

  return {
    begin: (who, hold, { most, minutes }) =>
      Effect.map(Clock.currentTimeMillis, (now) => {
        keepOfAll(({ until }) => until > now);
        const open = holds.get(who) ?? [];
        const already = open
          .filter(({ eventId }) => eventId === hold.eventId)
          .reduce((sum, { places }) => sum + places, 0);
        if (already + hold.places > most) return undefined;
        const begun: OpenHold = { ...hold, until: now + minutes * 60_000 };
        holds.set(who, [...open, begun]);
        return begun;
      }),
    giveCode: (hold, code) => Effect.sync(() => void (hold.code = code)),
    end: (who, hold) => Effect.sync(() => keep(who, (one) => one !== hold)),
    endByCode: (code) =>
      Effect.sync(() => keepOfAll((one) => one.code !== code)),
  };
});
