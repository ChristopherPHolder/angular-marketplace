import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';

/** The few things about one requisition that change often, without its whole form. */
@Component({
  selector: 'entity-requisition-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './requisition-quick-edit.html',
  styleUrl: './requisition-quick-edit.scss',
})
export class RequisitionQuickEdit {
  readonly requisition = input.required<Requisition>();
  /** Only what was changed. */
  readonly saved = output<Partial<Requisition>>();

  private readonly start = computed(() => ({
    title: this.requisition().title ?? '',
    quantity: this.requisition().quantity ?? null,
    unitPrice: this.requisition().unitPrice?.amount ?? null,
    reason: this.requisition().reason ?? '',
    answer: this.requisition().answer ?? '',
    neededBy: (this.requisition().neededBy ?? '').slice(0, 10),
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
      quantity: Number(draft['quantity']),
      unitPrice: {
        amount: Number(draft['unitPrice']),
        currency: this.requisition().unitPrice?.currency ?? 'EUR',
      },
      reason: String(draft['reason']),
      answer: String(draft['answer']),
      neededBy: String(draft['neededBy']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
