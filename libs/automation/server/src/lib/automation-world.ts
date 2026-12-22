import type { NewNotification } from '@marketplace/core/notifications/util';

/** An order, a workflow or anything else, with its source in the id. */
export interface Thing {
  readonly id: string;
  readonly [field: string]: unknown;
}

/** Somebody a workflow acts for, or tells something. */
export interface Colleague {
  readonly id: string;
  readonly name: string;
  readonly permissions?: readonly string[];
  /** The shop they act for. */
  readonly sellerId?: string;
}

/** Something was made or changed. */
export interface Change {
  readonly kind: string;
  readonly item: Thing;
  readonly before?: Thing;
}

/** What a runner needs of the market it works in. The server has it, and a spec can. */
export interface AutomationWorld {
  readonly items: {
    all(
      kind: string,
      request?: { readonly filters?: Readonly<Record<string, string>> },
    ): Promise<readonly Thing[]>;
    find(kind: string, ids: readonly string[]): Promise<readonly Thing[]>;
    /** By a colleague, or by nobody for what the runner itself keeps. */
    create(kind: string, draft: object, by?: Colleague): Promise<Thing>;
    change(
      kind: string,
      id: string,
      changes: object,
      by?: Colleague,
    ): Promise<Thing>;
  };
  /** Also when they aren't here right now. Nothing, once they left. */
  person(id: string): Promise<Colleague | undefined>;
  tell(personId: string, message: NewNotification): Promise<void>;
  readonly now: () => Date;
}

/** Something that won't work the next time either, with a reason people may read. */
export class Refusal extends Error {
  override readonly name = 'Refusal';
}
