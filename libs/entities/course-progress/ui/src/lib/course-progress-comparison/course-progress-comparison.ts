import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** Up to four progress in courses next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-course-progress-comparison',
  imports: [
    CourseProgressTitlePipe,
    DatePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './course-progress-comparison.html',
  styleUrl: './course-progress-comparison.scss',
})
export class CourseProgressComparison {
  readonly courseProgresses = input.required<readonly CourseProgress[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.courseProgresses()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.courseProgresses().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    lessonsDone: [...this.compared()].sort(
      (a, b) => (b.lessonsDone ?? 0) - (a.lessonsDone ?? 0),
    )[0]?.id,
    lessons: [...this.compared()].sort(
      (a, b) => (b.lessons ?? 0) - (a.lessons ?? 0),
    )[0]?.id,
    score: [...this.compared()].sort(
      (a, b) => (b.score ?? 0) - (a.score ?? 0),
    )[0]?.id,
    minutesSpent: [...this.compared()].sort(
      (a, b) => (b.minutesSpent ?? 0) - (a.minutesSpent ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof CourseProgress): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
