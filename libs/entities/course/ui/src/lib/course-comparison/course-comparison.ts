import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COURSE_LEVEL_OPTIONS,
  Course,
} from '@marketplace/entities/course/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseTitlePipe } from '../course-title-pipe';

/** Up to four courses next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-course-comparison',
  imports: [
    CourseTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './course-comparison.html',
  styleUrl: './course-comparison.scss',
})
export class CourseComparison {
  readonly courses = input.required<readonly Course[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.courses()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.courses().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    price: [...this.compared()].sort(
      (a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0),
    )[0]?.id,
    rating: [...this.compared()].sort(
      (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
    )[0]?.id,
    learners: [...this.compared()].sort(
      (a, b) => (b.learners ?? 0) - (a.learners ?? 0),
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

  protected differs(field: keyof Course): boolean {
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
  protected readonly COURSE_LEVEL_OPTIONS = COURSE_LEVEL_OPTIONS;
}
