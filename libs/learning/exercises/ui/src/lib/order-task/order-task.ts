import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  OrderTask as InOrder,
  SpellTask,
  rowOf,
  shuffled,
} from '@marketplace/learning/exercises/util';
import { TaskView } from '../task-view';

/** Tap things in the order they belong, or the letters of a word. */
@Component({
  selector: 'learning-order-task',
  imports: [TextPipe],
  template: `<ol [attr.aria-label]="'Your order' | text">
      @for (at of placed(); track at) {
        <li>
          <button
            type="button"
            [class.right]="isOver()"
            [disabled]="isOver()"
            [attr.aria-label]="'Take {what} back' | text: { what: mixed()[at] }"
            (click)="take(at)"
          >
            {{ mixed()[at] }}
          </button>
        </li>
      } @empty {
        <li class="empty">{{ 'Tap what comes first' | text }}</li>
      }
    </ol>
    @if (!isOver()) {
      <div class="rest">
        @for (piece of mixed(); track $index) {
          @if (!placed().includes($index)) {
            <button type="button" (click)="place($index)">{{ piece }}</button>
          }
        }
      </div>
    }`,
  styleUrl: './order-task.scss',
  host: { '[class.letters]': "task().kind === 'spell'" },
})
export class OrderTask extends TaskView<InOrder | SpellTask> {
  protected readonly mixed = computed(() =>
    shuffled(rowOf(this.task()), this.seed()),
  );
  /** Where in `mixed` each one is: two letters can look the same. */
  protected readonly placed = signal<readonly number[]>([]);

  protected take(at: number): void {
    this.placed.update((all) => all.filter((one) => one !== at));
  }

  protected place(at: number): void {
    this.placed.update((all) => [...all, at]);
    const row = rowOf(this.task());
    const placed = this.placed().map((one) => this.mixed()[one]);
    if (placed.length < row.length) return;
    const firstWrong = row.findIndex((one, index) => one !== placed[index]);
    // What was right so far stays, so there is less to do each time.
    if (firstWrong >= 0) this.placed.update((all) => all.slice(0, firstWrong));
    this.tried.emit(firstWrong < 0);
  }
}
