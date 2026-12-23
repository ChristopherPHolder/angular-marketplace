import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';

/** The few things about one consignment that change often, without its whole form. */
@Component({
  selector: 'entity-consignment-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './consignment-quick-edit.html',
  styleUrl: './consignment-quick-edit.scss',
})
export class ConsignmentQuickEdit {
  readonly consignment = input.required<Consignment>();
  /** Only what was changed. */
  readonly saved = output<Partial<Consignment>>();

  private readonly start = computed(() => ({
    title: this.consignment().title ?? '',
    description: this.consignment().description ?? '',
    estimate: this.consignment().estimate?.amount ?? null,
    reserve: this.consignment().reserve?.amount ?? null,
    commission: this.consignment().commission ?? null,
    pieces: this.consignment().pieces ?? null,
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
      title: String(draft['title']),
      description: String(draft['description']),
      estimate: {
        amount: Number(draft['estimate']),
        currency: this.consignment().estimate?.currency ?? 'EUR',
      },
      reserve: {
        amount: Number(draft['reserve']),
        currency: this.consignment().reserve?.currency ?? 'EUR',
      },
      commission: Number(draft['commission']),
      pieces: Number(draft['pieces']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
