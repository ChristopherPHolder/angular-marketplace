import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';

/** The few things about one repair that change often, without its whole form. */
@Component({
  selector: 'entity-repair-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './repair-quick-edit.html',
  styleUrl: './repair-quick-edit.scss',
})
export class RepairQuickEdit {
  readonly repair = input.required<Repair>();
  /** Only what was changed. */
  readonly saved = output<Partial<Repair>>();

  private readonly start = computed(() => ({
    fault: this.repair().fault ?? '',
    diagnosis: this.repair().diagnosis ?? '',
    estimate: this.repair().estimate?.amount ?? null,
    cost: this.repair().cost?.amount ?? null,
    warranty: this.repair().warranty ?? false,
    promisedAt: (this.repair().promisedAt ?? '').slice(0, 10),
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
      fault: String(draft['fault']),
      diagnosis: String(draft['diagnosis']),
      estimate: {
        amount: Number(draft['estimate']),
        currency: this.repair().estimate?.currency ?? 'EUR',
      },
      cost: {
        amount: Number(draft['cost']),
        currency: this.repair().cost?.currency ?? 'EUR',
      },
      warranty: Boolean(draft['warranty']),
      promisedAt: String(draft['promisedAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
