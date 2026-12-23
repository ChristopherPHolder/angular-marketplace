import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  OFFER_STATUSES,
  Offer,
  nextOfferStatuses,
} from '@marketplace/entities/offer/model';

import { OfferLabel } from '../offer-label/offer-label';
import { OfferTitlePipe } from '../offer-title-pipe';

/** Tick several offers to take them out as a table or move them on together. */
@Component({
  selector: 'entity-offer-bulk',
  imports: [NumberPipe, OfferLabel, OfferTitlePipe, TextPipe],
  templateUrl: './offer-bulk.html',
  styleUrl: './offer-bulk.scss',
})
export class OfferBulk {
  readonly offers = input.required<readonly Offer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Offer['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.offers().filter(({ id }) => this.chosen().has(id));
    return OFFER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextOfferStatuses(one).includes(value)),
    );
  });

  protected move(status: Offer['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.offers().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'amount',
      'expiresAt',
      'askingPrice',
      'counterAmount',
      'madeAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.offers()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
