import { Component, computed, signal } from '@angular/core';
import {
  MatchTask as Task,
  shuffled,
} from '@marketplace/learning/exercises/util';
import { TaskView } from '../task-view';

type Side = 'one' | 'other';

/** Tap one on each side. What belongs together stays together. */
@Component({
  selector: 'learning-match-task',
  template: `@for (side of sides; track side) {
    <div class="side">
      @for (text of texts()[side]; track text) {
        @let pair = pairOf(side, text);
        <button
          type="button"
          [class.right]="pair"
          [disabled]="isOver() || pair"
          [attr.aria-pressed]="chosen()[side] === text"
          (click)="choose(side, text)"
        >
          {{ text }}
          @if (pair) {
            <small>{{ side === 'one' ? pair.other : pair.one }}</small>
          }
        </button>
      }
    </div>
  }`,
  styleUrl: './match-task.scss',
})
export class MatchTask extends TaskView<Task> {
  protected readonly sides: readonly Side[] = ['one', 'other'];
  protected readonly chosen = signal<Partial<Record<Side, string>>>({});
  private readonly found = signal<readonly string[]>([]);

  protected readonly texts = computed(() => {
    const { pairs } = this.task();
    const mixed = (side: Side) =>
      shuffled(
        pairs.map((pair) => pair[side]),
        `${this.seed()} ${side}`,
      );
    return { one: mixed('one'), other: mixed('other') };
  });

  /** Once it was found. */
  protected pairOf(side: Side, text: string) {
    return this.task().pairs.find(
      (pair) => pair[side] === text && this.found().includes(pair.one),
    );
  }

  protected choose(side: Side, text: string): void {
    const before = this.chosen();
    const now = {
      ...before,
      [side]: before[side] === text ? undefined : text,
    };
    const { one, other } = now;
    if (one === undefined || other === undefined) {
      this.chosen.set(now);
      return;
    }
    this.chosen.set({});
    const { pairs } = this.task();
    if (!pairs.some((pair) => pair.one === one && pair.other === other)) {
      this.tried.emit(false);
      return;
    }
    this.found.update((all) => [...all, one]);
    if (this.found().length === pairs.length) this.tried.emit(true);
  }
}
