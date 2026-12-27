import { Clock, Effect } from 'effect';
import type { AreaMarket } from '@marketplace/server/plugins';
import { KeptData } from '@marketplace/server/storage';
import { randomId } from '@marketplace/toolkit/ids';

interface OpenHold {
  /** What is kept comes back as a copy, so this says which one it is. */
  readonly id: string;
  readonly eventId: string;
  readonly places: number;
  readonly until: number;
  /** Not known until the places are held. */
  readonly code?: string;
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
  readonly giveCode: (
    who: string,
    hold: OpenHold,
    code: string,
  ) => Effect.Effect<void>;
  readonly end: (who: string, hold: OpenHold) => Effect.Effect<void>;
  /** Whoever knows the code may let go, also from another device. */
  readonly endByCode: (code: string) => Effect.Effect<void>;
}

/** Kept for each market: whoever pays does it with a later request. */
export const makeOpenHolds = ({ name }: Pick<AreaMarket, 'name'>) =>
  Effect.map(KeptData, (kept): OpenHolds => {
    const holds = kept.records<readonly OpenHold[]>(`${name}/venues/holds`);
    const keep = (who: string, does: (hold: OpenHold) => boolean) => {
      const open = holds.get(who) ?? [];
      const left = open.filter(does);
      if (left.length === open.length) return;
      if (left.length) holds.set(who, left);
      else holds.delete(who);
    };
    const keepOfAll = (does: (hold: OpenHold) => boolean) => {
      for (const [who] of holds.entries()) keep(who, does);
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
          const begun: OpenHold = {
            ...hold,
            id: randomId(),
            until: now + minutes * 60_000,
          };
          holds.set(who, [...open, begun]);
          return begun;
        }),
      giveCode: (who, { id }, code) =>
        Effect.sync(() => {
          const open = holds.get(who) ?? [];
          holds.set(
            who,
            open.map((one) => (one.id === id ? { ...one, code } : one)),
          );
        }),
      end: (who, { id }) =>
        Effect.sync(() => keep(who, (one) => one.id !== id)),
      endByCode: (code) =>
        Effect.sync(() => keepOfAll((one) => one.code !== code)),
    };
  });
