import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  MemoryTask as Task,
  shuffled,
} from '@marketplace/learning/exercises/util';
import { TaskView } from '../task-view';

/** Long enough to read both cards. */
const LOOK = 1200;

/** Cards that lie face down. Turning the wrong ones is part of it, and no mistake. */
@Component({
  selector: 'learning-memory-task',
  imports: [TextPipe],
  template: `@for (card of cards(); track card) {
    @let isOpen = isOver() || found().includes(card) || open().includes(card);
    <button
      type="button"
      [class.open]="isOpen"
      [class.picture]="!hasLetters(textOf(card))"
      [class.right]="found().includes(card)"
      [disabled]="isOver() || found().includes(card)"
      (click)="turn(card)"
    >
      @if (isOpen) {
        {{ textOf(card) }}
      } @else {
        <span class="hidden">{{
          'Card {number}, face down' | text: { number: $index + 1 }
        }}</span>
      }
    </button>
  }`,
  styleUrl: './memory-task.scss',
})
export class MemoryTask extends TaskView<Task> {
  private closing: ReturnType<typeof setTimeout> | undefined;
  protected readonly open = signal<readonly string[]>([]);
  protected readonly found = signal<readonly string[]>([]);

  /** `3 one` and `3 other` are the two cards of a pair. */
  protected readonly cards = computed(() =>
    shuffled(
      this.task().pairs.flatMap((_, at) => [`${at} one`, `${at} other`]),
      this.seed(),
    ),
  );

  constructor() {
    super();
    inject(DestroyRef).onDestroy(() => clearTimeout(this.closing));
  }

  protected textOf(card: string): string {
    const [at, side] = card.split(' ');
    return this.task().pairs[Number(at)][side as 'one' | 'other'];
  }

  protected hasLetters(text: string): boolean {
    return /[\p{L}\d]/u.test(text);
  }

  protected turn(card: string): void {
    // Whoever is fast doesn't have to wait until the last two are closed.
    clearTimeout(this.closing);
    const open = this.open().length === 2 ? [] : this.open();
    if (open.includes(card)) return;
    const now = [...open, card];
    this.open.set(now);
    if (now.length < 2) return;
    const [one, other] = now.map((each) => each.split(' ')[0]);
    if (one !== other) {
      this.closing = setTimeout(() => this.open.set([]), LOOK);
      return;
    }
    this.found.update((all) => [...all, ...now]);
    this.open.set([]);
    if (this.found().length === this.cards().length) this.tried.emit(true);
  }
}
