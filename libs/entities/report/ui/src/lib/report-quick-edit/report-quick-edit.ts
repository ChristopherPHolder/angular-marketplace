import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_TOPIC_OPTIONS,
  Report,
} from '@marketplace/entities/report/model';

/** The few things about one report that change often, without its whole form. */
@Component({
  selector: 'entity-report-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './report-quick-edit.html',
  styleUrl: './report-quick-edit.scss',
})
export class ReportQuickEdit {
  readonly report = input.required<Report>();
  /** Only what was changed. */
  readonly saved = output<Partial<Report>>();

  private readonly start = computed(() => ({
    title: this.report().title ?? '',
    topic: this.report().topic ?? '',
    schedule: this.report().schedule ?? '',
    summary: this.report().summary ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly REPORT_TOPIC_OPTIONS = REPORT_TOPIC_OPTIONS;
  protected readonly REPORT_SCHEDULE_OPTIONS = REPORT_SCHEDULE_OPTIONS;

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
      topic: draft['topic'] as Report['topic'],
      schedule: draft['schedule'] as Report['schedule'],
      summary: String(draft['summary']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
