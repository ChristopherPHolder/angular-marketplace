import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JobApplication,
} from '@marketplace/entities/job-application/model';

/** The few things about one applicant that change often, without its whole form. */
@Component({
  selector: 'entity-job-application-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './job-application-quick-edit.html',
  styleUrl: './job-application-quick-edit.scss',
})
export class JobApplicationQuickEdit {
  readonly jobApplication = input.required<JobApplication>();
  /** Only what was changed. */
  readonly saved = output<Partial<JobApplication>>();

  private readonly start = computed(() => ({
    name: this.jobApplication().name ?? '',
    email: this.jobApplication().email ?? '',
    phone: this.jobApplication().phone ?? '',
    city: this.jobApplication().city ?? '',
    letter: this.jobApplication().letter ?? '',
    profile: this.jobApplication().profile ?? '',
    source: this.jobApplication().source ?? '',
    reason: this.jobApplication().reason ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly JOB_APPLICATION_SOURCE_OPTIONS =
    JOB_APPLICATION_SOURCE_OPTIONS;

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
      name: String(draft['name']),
      email: String(draft['email']),
      phone: String(draft['phone']),
      city: String(draft['city']),
      letter: String(draft['letter']),
      profile: String(draft['profile']),
      source: draft['source'] as JobApplication['source'],
      reason: String(draft['reason']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
