import { AsyncLocalStorage } from 'node:async_hooks';
import { EntityChange } from './entity-routes';

/** One change leads to another. More in a row than this go round in circles. */
export const MOST_IN_A_ROW = 10;

export type HearChange = (change: EntityChange) => void | Promise<void>;

/** Who hears about changes after they are stored. None of them can break one. */
export class ChangeListeners {
  private readonly listeners = new Set<HearChange>();
  /** How many changes led to what is happening right now. */
  private readonly depth = new AsyncLocalStorage<number>();

  constructor(
    private readonly report: (error: unknown, what: string) => void,
  ) {}

  add(listener: HearChange): void {
    this.listeners.add(listener);
  }

  tell(change: EntityChange): void {
    const depth = this.depth.getStore() ?? 0;
    if (depth >= MOST_IN_A_ROW) {
      this.report(new Error('Changes in a circle'), change.kind);
      return;
    }
    this.depth.run(depth + 1, () => {
      for (const listener of this.listeners) {
        Promise.resolve(change)
          .then(listener)
          .catch((error: unknown) => this.report(error, 'hearing a change'));
      }
    });
  }
}
