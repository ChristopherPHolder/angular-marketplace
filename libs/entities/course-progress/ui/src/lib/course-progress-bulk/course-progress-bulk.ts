import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  COURSE_PROGRESS_STATUSES,
  CourseProgress,
  nextCourseProgressStatuses,
} from '@marketplace/entities/course-progress/model';

import { CourseProgressLabel } from '../course-progress-label/course-progress-label';
import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** Tick several progress in courses to take them out as a table or move them on together. */
@Component({
  selector: 'entity-course-progress-bulk',
  imports: [CourseProgressLabel, CourseProgressTitlePipe, NumberPipe, TextPipe],
  templateUrl: './course-progress-bulk.html',
  styleUrl: './course-progress-bulk.scss',
})
export class CourseProgressBulk {
  readonly courseProgresses = input.required<readonly CourseProgress[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: CourseProgress['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.courseProgresses().filter(({ id }) =>
      this.chosen().has(id),
    );
    return COURSE_PROGRESS_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCourseProgressStatuses(one).includes(value)),
    );
  });

  protected move(status: CourseProgress['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.courseProgresses().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'lessonsDone',
      'startedAt',
      'lessons',
      'score',
      'minutesSpent',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.courseProgresses()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
