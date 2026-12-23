import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SourceConnection,
} from '@marketplace/entities/source-connection/model';

/** The few things about one connected source that change often, without its whole form. */
@Component({
  selector: 'entity-source-connection-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './source-connection-quick-edit.html',
  styleUrl: './source-connection-quick-edit.scss',
})
export class SourceConnectionQuickEdit {
  readonly sourceConnection = input.required<SourceConnection>();
  /** Only what was changed. */
  readonly saved = output<Partial<SourceConnection>>();

  private readonly start = computed(() => ({
    name: this.sourceConnection().name ?? '',
    source: this.sourceConnection().source ?? '',
    address: this.sourceConnection().address ?? '',
    schedule: this.sourceConnection().schedule ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly SOURCE_CONNECTION_SCHEDULE_OPTIONS =
    SOURCE_CONNECTION_SCHEDULE_OPTIONS;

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
      source: String(draft['source']),
      address: String(draft['address']),
      schedule: draft['schedule'] as SourceConnection['schedule'],
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
