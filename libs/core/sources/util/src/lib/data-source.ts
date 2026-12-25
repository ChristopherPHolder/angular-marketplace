import type { Effect } from 'effect';
import type { ListRequest, Page } from '@marketplace/core/api/util';
import type { SourceError } from './source-errors';

/**
 * What our server asks for one kind of thing, whichever system answers. The
 * browser has a contract of the same shape for its repositories, with promises.
 */
export interface DataSource<T, Draft> {
  /**
   * What this system can't do, so the button isn't shown. Without it, everything
   * works.
   */
  readonly cannot?: readonly ('create' | 'change' | 'remove')[];
  list(request?: ListRequest): Effect.Effect<Page<T>, SourceError>;
  /** In the order asked for. What doesn't exist is left out. */
  find(ids: readonly string[]): Effect.Effect<readonly T[], SourceError>;
  create(draft: Draft): Effect.Effect<T, SourceError>;
  change(id: string, changes: Partial<Draft>): Effect.Effect<T, SourceError>;
  remove(id: string): Effect.Effect<void, SourceError>;
}

/**
 * A contract that the browser has as well, as a source on our server keeps it:
 * the same questions, answered with effects instead of promises.
 */
export type OnServer<Contract> = {
  readonly [Name in keyof Contract]: Contract[Name] extends (
    ...args: infer Args
  ) => Promise<infer Answer>
    ? (...args: Args) => Effect.Effect<Answer, SourceError>
    : Contract[Name];
};
