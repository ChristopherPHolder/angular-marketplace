import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  COURSE_LEVEL_OPTIONS,
  Course,
} from '@marketplace/entities/course/model';

/** The few things about one course that change often, without its whole form. */
@Component({
  selector: 'entity-course-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './course-quick-edit.html',
  styleUrl: './course-quick-edit.scss',
})
export class CourseQuickEdit {
  readonly course = input.required<Course>();
  /** Only what was changed. */
  readonly saved = output<Partial<Course>>();

  private readonly start = computed(() => ({
    title: this.course().title ?? '',
    summary: this.course().summary ?? '',
    level: this.course().level ?? '',
    price: this.course().price?.amount ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly COURSE_LEVEL_OPTIONS = COURSE_LEVEL_OPTIONS;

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
      title: String(draft['title']),
      summary: String(draft['summary']),
      level: draft['level'] as Course['level'],
      price: {
        amount: Number(draft['price']),
        currency: this.course().price?.currency ?? 'EUR',
      },
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
