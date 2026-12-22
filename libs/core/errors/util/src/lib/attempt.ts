import { signal } from '@angular/core';

const CONFLICT = 409;

/**
 * Something that may fail, such as sending an answer: `isBusy` while it runs, and
 * a `problem` to show when it didn't work.
 *
 * ```ts
 * protected readonly sending = new Attempt();
 * protected send() {
 *   return this.sending.run(() => this.store.send(this.answer()));
 * }
 * ```
 */
export class Attempt {
  private readonly busy = signal(false);
  private readonly failure = signal<string | undefined>(undefined);

  readonly isBusy = this.busy.asReadonly();
  /** In English: put it through the `text` pipe. */
  readonly problem = this.failure.asReadonly();

  constructor(
    /** What to tell people, always the same or by what went wrong. */
    private readonly says:
      | string
      | ((
          error: unknown,
        ) => string) = 'That didn’t work. Try it again in a moment.',
  ) {}

  /** @returns whether it worked */
  async run(does: () => Promise<unknown>): Promise<boolean> {
    this.busy.set(true);
    this.failure.set(undefined);
    try {
      await does();
      return true;
    } catch (error) {
      this.failure.set(this.explain(error));
      return false;
    } finally {
      this.busy.set(false);
    }
  }

  private explain(error: unknown): string {
    if (typeof this.says !== 'string') return this.says(error);
    return (error as { status?: number } | undefined)?.status === CONFLICT
      ? 'Somebody changed this in the meantime. Load the page again, and have another look.'
      : this.says;
  }
}
