import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  Incident,
} from '@marketplace/entities/incident/model';

/** The few things about one incident that change often, without its whole form. */
@Component({
  selector: 'entity-incident-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './incident-quick-edit.html',
  styleUrl: './incident-quick-edit.scss',
})
export class IncidentQuickEdit {
  readonly incident = input.required<Incident>();
  /** Only what was changed. */
  readonly saved = output<Partial<Incident>>();

  private readonly start = computed(() => ({
    title: this.incident().title ?? '',
    severity: this.incident().severity ?? '',
    area: this.incident().area ?? '',
    startedAt: (this.incident().startedAt ?? '').slice(0, 10),
    resolvedAt: (this.incident().resolvedAt ?? '').slice(0, 10),
    summary: this.incident().summary ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly INCIDENT_SEVERITY_OPTIONS = INCIDENT_SEVERITY_OPTIONS;
  protected readonly INCIDENT_AREA_OPTIONS = INCIDENT_AREA_OPTIONS;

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
      severity: draft['severity'] as Incident['severity'],
      area: draft['area'] as Incident['area'],
      startedAt: String(draft['startedAt']),
      resolvedAt: String(draft['resolvedAt']),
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
