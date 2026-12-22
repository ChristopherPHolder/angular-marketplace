import { Signal, computed, signal } from '@angular/core';
import { LayoutItem } from '@marketplace/core/layout/util';
import { StepsOptions } from './steps-options';

/** Where someone is, and how far they may go. */
export class StepProgress {
  private readonly position = signal(0);
  /** The furthest step seen. Going back doesn't take it away. */
  private readonly furthest = signal(0);

  readonly current = computed(() =>
    Math.min(this.position(), Math.max(0, this.items().length - 1)),
  );
  readonly item = computed(() => this.items().at(this.current()));
  readonly isFirst = computed(() => this.current() === 0);
  readonly isLast = computed(() => this.current() >= this.items().length - 1);

  constructor(
    private readonly items: Signal<readonly LayoutItem[]>,
    private readonly settings: Signal<StepsOptions>,
  ) {}

  canOpen(index: number): boolean {
    return this.settings().order === 'free' || index <= this.furthest();
  }

  isDone(index: number): boolean {
    return index < this.furthest() && index !== this.current();
  }

  open(index: number): void {
    this.position.set(index);
    this.furthest.update((furthest) => Math.max(furthest, index));
  }
}
