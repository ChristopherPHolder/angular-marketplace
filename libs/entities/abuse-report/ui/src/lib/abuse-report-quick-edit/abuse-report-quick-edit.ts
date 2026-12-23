import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReport,
} from '@marketplace/entities/abuse-report/model';

/** The few things about one report that change often, without its whole form. */
@Component({
  selector: 'entity-abuse-report-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './abuse-report-quick-edit.html',
  styleUrl: './abuse-report-quick-edit.scss',
})
export class AbuseReportQuickEdit {
  readonly abuseReport = input.required<AbuseReport>();
  /** Only what was changed. */
  readonly saved = output<Partial<AbuseReport>>();

  private readonly start = computed(() => ({
    subjectText: this.abuseReport().subjectText ?? '',
    subject: this.abuseReport().subject ?? '',
    reason: this.abuseReport().reason ?? '',
    description: this.abuseReport().description ?? '',
    priority: this.abuseReport().priority ?? '',
    decision: this.abuseReport().decision ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly ABUSE_REPORT_SUBJECT_OPTIONS =
    ABUSE_REPORT_SUBJECT_OPTIONS;
  protected readonly ABUSE_REPORT_REASON_OPTIONS = ABUSE_REPORT_REASON_OPTIONS;
  protected readonly ABUSE_REPORT_PRIORITY_OPTIONS =
    ABUSE_REPORT_PRIORITY_OPTIONS;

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
      subjectText: String(draft['subjectText']),
      subject: draft['subject'] as AbuseReport['subject'],
      reason: draft['reason'] as AbuseReport['reason'],
      description: String(draft['description']),
      priority: draft['priority'] as AbuseReport['priority'],
      decision: String(draft['decision']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
