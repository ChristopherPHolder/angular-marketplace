import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import {
  ChooseTask as Task,
  isChosen,
  shuffled,
} from '@marketplace/learning/exercises/util';
import { TaskView } from '../task-view';

/** Tap the right answer. Where several are right, all of them and then a button. */
@Component({
  selector: 'learning-choose-task',
  imports: [Button, TextPipe],
  template: `<div class="options">
      @for (option of options(); track option) {
        <button
          type="button"
          [class.right]="isOver() && task().right.includes(option)"
          [class.wrong]="wrong().includes(option)"
          [disabled]="isOver() || wrong().includes(option)"
          [attr.aria-pressed]="hasMany() ? chosen().includes(option) : null"
          (click)="choose(option)"
        >
          {{ option }}
        </button>
      }
    </div>
    @if (hasMany() && !isOver()) {
      <button
        dsButton
        class="check"
        size="large"
        type="button"
        [disabled]="!chosen().length"
        (click)="check()"
      >
        {{ 'Check' | text }}
      </button>
    }`,
  styleUrl: './choose-task.scss',
})
export class ChooseTask extends TaskView<Task> {
  protected readonly options = computed(() =>
    shuffled(this.task().options, this.seed()),
  );
  protected readonly hasMany = computed(() => this.task().right.length > 1);
  protected readonly chosen = signal<readonly string[]>([]);
  /** Nobody has to try the same one twice. */
  protected readonly wrong = signal<readonly string[]>([]);

  protected choose(option: string): void {
    if (this.hasMany()) {
      this.chosen.update((all) =>
        all.includes(option)
          ? all.filter((one) => one !== option)
          : [...all, option],
      );
      return;
    }
    const isRight = this.task().right.includes(option);
    if (!isRight) this.wrong.update((all) => [...all, option]);
    this.tried.emit(isRight);
  }

  protected check(): void {
    this.tried.emit(isChosen(this.task(), this.chosen()));
  }
}
