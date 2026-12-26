import { DateTime, Effect } from 'effect';
import type { NewNotification } from '@marketplace/core/notifications/util';
import type { SourceError } from '@marketplace/core/sources/util';
import type { Item, Unavailable } from '@marketplace/server/http';
import type { MarketChange } from '@marketplace/server/plugins';

/** Somebody a workflow acts for, or tells something. */
export interface Colleague {
  readonly id: string;
  readonly name: string;
  readonly permissions?: readonly string[];
  /** The shop they act for. */
  readonly sellerId?: string;
}

/** Something was made or changed. */
export type Change = Omit<MarketChange, 'by'>;

/** A `Conflict` won't work the next time either, and has a reason people may read. */
export type WorldError = SourceError | Unavailable;

/** What a runner needs of the market it works in. The server has it, and a spec can. */
export interface AutomationWorld {
  readonly items: {
    all(
      kind: string,
      request?: { readonly filters?: Readonly<Record<string, string>> },
    ): Effect.Effect<readonly Item[]>;
    find(kind: string, ids: readonly string[]): Effect.Effect<readonly Item[]>;
    /** By a colleague, or by nobody for what the runner itself keeps. */
    create(
      kind: string,
      draft: object,
      by?: Colleague,
    ): Effect.Effect<Item, WorldError>;
    change(
      kind: string,
      id: string,
      changes: object,
      by?: Colleague,
    ): Effect.Effect<Item, WorldError>;
  };
  /** Also when they aren't here right now. Nothing, once they left. */
  person(id: string): Effect.Effect<Colleague | undefined, WorldError>;
  tell(personId: string, message: NewNotification): Effect.Effect<void>;
}

/** The moment it is, as everything here keeps it. */
export const rightNow = Effect.map(DateTime.now, DateTime.formatIso);
