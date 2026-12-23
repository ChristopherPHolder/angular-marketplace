import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  AUCTION_SALE_KIND_OPTIONS,
  AuctionSale,
} from '@marketplace/entities/auction-sale/model';

/** The few things about one auction that change often, without its whole form. */
@Component({
  selector: 'entity-auction-sale-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './auction-sale-quick-edit.html',
  styleUrl: './auction-sale-quick-edit.scss',
})
export class AuctionSaleQuickEdit {
  readonly auctionSale = input.required<AuctionSale>();
  /** Only what was changed. */
  readonly saved = output<Partial<AuctionSale>>();

  private readonly start = computed(() => ({
    name: this.auctionSale().name ?? '',
    about: this.auctionSale().about ?? '',
    kind: this.auctionSale().kind ?? '',
    city: this.auctionSale().city ?? '',
    startsAt: (this.auctionSale().startsAt ?? '').slice(0, 10),
    endsAt: (this.auctionSale().endsAt ?? '').slice(0, 10),
    premium: this.auctionSale().premium ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly AUCTION_SALE_KIND_OPTIONS = AUCTION_SALE_KIND_OPTIONS;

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
      about: String(draft['about']),
      kind: draft['kind'] as AuctionSale['kind'],
      city: String(draft['city']),
      startsAt: String(draft['startsAt']),
      endsAt: String(draft['endsAt']),
      premium: Number(draft['premium']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
