import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  METRIC_GROUP_OPTIONS,
  METRIC_UNIT_OPTIONS,
  Metric,
} from '@marketplace/entities/metric/model';

/** The few things about one number that change often, without its whole form. */
@Component({
  selector: 'entity-metric-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './metric-quick-edit.html',
  styleUrl: './metric-quick-edit.scss',
})
export class MetricQuickEdit {
  readonly metric = input.required<Metric>();
  /** Only what was changed. */
  readonly saved = output<Partial<Metric>>();

  private readonly start = computed(() => ({
    name: this.metric().name ?? '',
    label: this.metric().label ?? '',
    group: this.metric().group ?? '',
    explanation: this.metric().explanation ?? '',
    unit: this.metric().unit ?? '',
    value: this.metric().value ?? null,
    before: this.metric().before ?? null,
    target: this.metric().target ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly METRIC_GROUP_OPTIONS = METRIC_GROUP_OPTIONS;
  protected readonly METRIC_UNIT_OPTIONS = METRIC_UNIT_OPTIONS;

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
      label: String(draft['label']),
      group: draft['group'] as Metric['group'],
      explanation: String(draft['explanation']),
      unit: draft['unit'] as Metric['unit'],
      value: Number(draft['value']),
      before: Number(draft['before']),
      target: Number(draft['target']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
