import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  RATE_CARD_ZONE_OPTIONS,
  RateCard,
} from '@marketplace/entities/rate-card/model';

/** The few things about one rate card that change often, without its whole form. */
@Component({
  selector: 'entity-rate-card-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './rate-card-quick-edit.html',
  styleUrl: './rate-card-quick-edit.scss',
})
export class RateCardQuickEdit {
  readonly rateCard = input.required<RateCard>();
  /** Only what was changed. */
  readonly saved = output<Partial<RateCard>>();

  private readonly start = computed(() => ({
    name: this.rateCard().name ?? '',
    service: this.rateCard().service ?? '',
    zone: this.rateCard().zone ?? '',
    base: this.rateCard().base?.amount ?? null,
    perKilo: this.rateCard().perKilo?.amount ?? null,
    leadDays: this.rateCard().leadDays ?? null,
    validFrom: (this.rateCard().validFrom ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly RATE_CARD_ZONE_OPTIONS = RATE_CARD_ZONE_OPTIONS;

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
      service: String(draft['service']),
      zone: draft['zone'] as RateCard['zone'],
      base: {
        amount: Number(draft['base']),
        currency: this.rateCard().base?.currency ?? 'EUR',
      },
      perKilo: {
        amount: Number(draft['perKilo']),
        currency: this.rateCard().perKilo?.currency ?? 'EUR',
      },
      leadDays: Number(draft['leadDays']),
      validFrom: String(draft['validFrom']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
