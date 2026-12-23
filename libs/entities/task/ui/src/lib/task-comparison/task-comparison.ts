import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  Task,
} from '@marketplace/entities/task/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TaskTitlePipe } from '../task-title-pipe';

/** Up to four tasks next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-task-comparison',
  imports: [DatePipe, MarketLink, TaskTitlePipe, TextPipe],
  templateUrl: './task-comparison.html',
  styleUrl: './task-comparison.scss',
})
export class TaskComparison {
  readonly tasks = input.required<readonly Task[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.tasks()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.tasks().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({}));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Task): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TASK_KIND_OPTIONS = TASK_KIND_OPTIONS;
  protected readonly TASK_PRIORITY_OPTIONS = TASK_PRIORITY_OPTIONS;
  protected readonly TASK_ABOUT_KIND_OPTIONS = TASK_ABOUT_KIND_OPTIONS;
}
