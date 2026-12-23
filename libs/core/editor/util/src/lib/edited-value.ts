import { Signal, WritableSignal, computed, signal } from '@angular/core';
import { EditHistory } from './edit-history';

/**
 * Something somebody works on before it is saved, such as a plan or a list of
 * prices: how it is now, whether it was changed, and the way back.
 */
export class EditedValue<T> {
  private readonly history = new EditHistory<T>();
  private readonly current: WritableSignal<T>;
  private readonly kept: WritableSignal<T>;
  /** The history isn't a signal, so this says when to look at it again. */
  private readonly step = signal(0);

  readonly value: Signal<T>;
  /** As the backend knows it. */
  readonly saved: Signal<T>;
  readonly isChanged = computed(() => this.current() !== this.kept());
  readonly canUndo = computed(() => {
    this.step();
    return this.history.canUndo;
  });
  readonly canRedo = computed(() => {
    this.step();
    return this.history.canRedo;
  });

  constructor(first: T) {
    this.current = signal(first);
    this.kept = signal(first);
    this.value = this.current.asReadonly();
    this.saved = this.kept.asReadonly();
  }

  start(value: T): void {
    this.current.set(value);
    this.kept.set(value);
  }

  /** @param typedAt joins letters typed quickly into one step to undo */
  edit(change: (value: T) => T, typedAt?: number): void {
    const before = this.current();
    const after = change(before);
    if (after === before) return;
    this.history.remember(before, typedAt);
    this.show(after);
  }

  undo(): void {
    this.show(this.history.undo(this.current()));
  }

  redo(): void {
    this.show(this.history.redo(this.current()));
  }

  /** What is there now is what the backend knows. */
  markSaved(): void {
    this.kept.set(this.current());
  }

  private show(value: T | undefined): void {
    if (value !== undefined) this.current.set(value);
    this.step.update((step) => step + 1);
  }
}
