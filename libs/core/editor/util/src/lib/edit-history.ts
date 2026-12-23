/** Letters typed within this time are undone together. */
const PAUSE = 800;
const LONGEST = 100;

/** What there was before, to undo and redo. */
export class EditHistory<T> {
  private readonly past: T[] = [];
  private readonly future: T[] = [];
  private lastTyped = -Infinity;

  get canUndo(): boolean {
    return this.past.length > 0;
  }

  get canRedo(): boolean {
    return this.future.length > 0;
  }

  /** Remembers how it was before a change. `typedAt` joins quick letters. */
  remember(before: T, typedAt?: number): void {
    const isSameWord =
      typedAt !== undefined && typedAt - this.lastTyped < PAUSE;
    this.lastTyped = typedAt ?? -Infinity;
    this.future.length = 0;
    if (isSameWord) return;
    this.past.push(before);
    if (this.past.length > LONGEST) this.past.shift();
  }

  get steps(): { readonly undo: number; readonly redo: number } {
    return { undo: this.past.length, redo: this.future.length };
  }

  undo(now: T): T | undefined {
    return this.travel(this.past, this.future, now);
  }

  redo(now: T): T | undefined {
    return this.travel(this.future, this.past, now);
  }

  private travel(from: T[], to: T[], now: T): T | undefined {
    const next = from.pop();
    if (next !== undefined) to.push(now);
    this.lastTyped = -Infinity;
    return next;
  }
}
