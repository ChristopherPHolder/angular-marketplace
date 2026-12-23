import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';

/** The few things about one progress in a course that change often, without its whole form. */
@Component({
  selector: 'entity-course-progress-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './course-progress-quick-edit.html',
  styleUrl: './course-progress-quick-edit.scss',
})
export class CourseProgressQuickEdit {
  readonly courseProgress = input.required<CourseProgress>();
  /** Only what was changed. */
  readonly saved = output<Partial<CourseProgress>>();

  private readonly start = computed(() => ({
    lessonsDone: this.courseProgress().lessonsDone ?? null,
    lessons: this.courseProgress().lessons ?? null,
    score: this.courseProgress().score ?? null,
    minutesSpent: this.courseProgress().minutesSpent ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      lessonsDone: Number(draft['lessonsDone']),
      lessons: Number(draft['lessons']),
      score: Number(draft['score']),
      minutesSpent: Number(draft['minutesSpent']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
