import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SortTask as Task,
  shuffled,
} from '@marketplace/learning/exercises/util';
import { TaskView } from '../task-view';

/** One thing after the other, and where it belongs. */
@Component({
  selector: 'learning-sort-task',
  imports: [TextPipe],
  template: `@if (next(); as thing) {
      <p class="thing" aria-live="polite">{{ thing }}</p>
    }
    <div
      class="groups"
      role="group"
      [attr.aria-label]="'Where does it belong?' | text"
    >
      @for (group of task().groups; track group.name) {
        <div>
          <button
            type="button"
            [disabled]="isOver() || !next()"
            (click)="sort(group.items)"
          >
            {{ group.name }}
          </button>
          <ul>
            @for (item of group.items; track item) {
              @if (isOver() || isSorted(item)) {
                <li>{{ item }}</li>
              }
            }
          </ul>
        </div>
      }
    </div>`,
  styleUrl: './sort-task.scss',
})
export class SortTask extends TaskView<Task> {
  private readonly things = computed(() =>
    shuffled(
      this.task().groups.flatMap(({ items }) => items),
      this.seed(),
    ),
  );
  private readonly sorted = signal(0);
  protected readonly next = computed(() =>
    this.isOver() ? undefined : this.things().at(this.sorted()),
  );

  protected isSorted(item: string): boolean {
    return this.things().indexOf(item) < this.sorted();
  }

  protected sort(items: readonly string[]): void {
    const thing = this.next();
    if (thing === undefined) return;
    if (!items.includes(thing)) {
      this.tried.emit(false);
      return;
    }
    this.sorted.update((count) => count + 1);
    if (this.sorted() === this.things().length) this.tried.emit(true);
  }
}
