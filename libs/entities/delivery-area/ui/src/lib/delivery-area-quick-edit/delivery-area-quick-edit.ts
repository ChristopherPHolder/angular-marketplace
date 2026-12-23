import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { DeliveryArea } from '@marketplace/entities/delivery-area/model';

/** The few things about one delivery area that change often, without its whole form. */
@Component({
  selector: 'entity-delivery-area-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './delivery-area-quick-edit.html',
  styleUrl: './delivery-area-quick-edit.scss',
})
export class DeliveryAreaQuickEdit {
  readonly deliveryArea = input.required<DeliveryArea>();
  /** Only what was changed. */
  readonly saved = output<Partial<DeliveryArea>>();

  private readonly start = computed(() => ({
    name: this.deliveryArea().name ?? '',
    fee: this.deliveryArea().fee?.amount ?? null,
    freeFrom: this.deliveryArea().freeFrom?.amount ?? null,
    leadDays: this.deliveryArea().leadDays ?? null,
    sameDay: this.deliveryArea().sameDay ?? false,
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
      name: String(draft['name']),
      fee: {
        amount: Number(draft['fee']),
        currency: this.deliveryArea().fee?.currency ?? 'EUR',
      },
      freeFrom: {
        amount: Number(draft['freeFrom']),
        currency: this.deliveryArea().freeFrom?.currency ?? 'EUR',
      },
      leadDays: Number(draft['leadDays']),
      sameDay: Boolean(draft['sameDay']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
