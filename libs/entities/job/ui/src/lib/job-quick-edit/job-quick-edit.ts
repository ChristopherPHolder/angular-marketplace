import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  JOB_KIND_OPTIONS,
  JOB_LEVEL_OPTIONS,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
} from '@marketplace/entities/job/model';

/** The few things about one job that change often, without its whole form. */
@Component({
  selector: 'entity-job-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './job-quick-edit.html',
  styleUrl: './job-quick-edit.scss',
})
export class JobQuickEdit {
  readonly job = input.required<Job>();
  /** Only what was changed. */
  readonly saved = output<Partial<Job>>();

  private readonly start = computed(() => ({
    title: this.job().title ?? '',
    team: this.job().team ?? '',
    kind: this.job().kind ?? '',
    workplace: this.job().workplace ?? '',
    level: this.job().level ?? '',
    city: this.job().city ?? '',
    country: this.job().country ?? '',
    summary: this.job().summary ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly JOB_TEAM_OPTIONS = JOB_TEAM_OPTIONS;
  protected readonly JOB_KIND_OPTIONS = JOB_KIND_OPTIONS;
  protected readonly JOB_WORKPLACE_OPTIONS = JOB_WORKPLACE_OPTIONS;
  protected readonly JOB_LEVEL_OPTIONS = JOB_LEVEL_OPTIONS;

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
      team: draft['team'] as Job['team'],
      kind: draft['kind'] as Job['kind'],
      workplace: draft['workplace'] as Job['workplace'],
      level: draft['level'] as Job['level'],
      city: String(draft['city']),
      country: String(draft['country']),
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
