import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SHIPMENT_DIRECTION_OPTIONS,
  Shipment,
} from '@marketplace/entities/shipment/model';

/** The few things about one delivery that change often, without its whole form. */
@Component({
  selector: 'entity-shipment-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './shipment-quick-edit.html',
  styleUrl: './shipment-quick-edit.scss',
})
export class ShipmentQuickEdit {
  readonly shipment = input.required<Shipment>();
  /** Only what was changed. */
  readonly saved = output<Partial<Shipment>>();

  private readonly start = computed(() => ({
    trackingNumber: this.shipment().trackingNumber ?? '',
    carrier: this.shipment().carrier ?? '',
    direction: this.shipment().direction ?? '',
    weight: this.shipment().weight ?? null,
    parcels: this.shipment().parcels ?? null,
    cost: this.shipment().cost?.amount ?? null,
    sentAt: (this.shipment().sentAt ?? '').slice(0, 10),
    expectedAt: (this.shipment().expectedAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly SHIPMENT_DIRECTION_OPTIONS = SHIPMENT_DIRECTION_OPTIONS;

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
      trackingNumber: String(draft['trackingNumber']),
      carrier: String(draft['carrier']),
      direction: draft['direction'] as Shipment['direction'],
      weight: Number(draft['weight']),
      parcels: Number(draft['parcels']),
      cost: {
        amount: Number(draft['cost']),
        currency: this.shipment().cost?.currency ?? 'EUR',
      },
      sentAt: String(draft['sentAt']),
      expectedAt: String(draft['expectedAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
