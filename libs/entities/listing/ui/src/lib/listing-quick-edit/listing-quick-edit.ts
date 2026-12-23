import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  LISTING_PER_OPTIONS,
  LISTING_SALE_MODE_OPTIONS,
  Listing,
} from '@marketplace/entities/listing/model';

/** The few things about one listing that change often, without its whole form. */
@Component({
  selector: 'entity-listing-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './listing-quick-edit.html',
  styleUrl: './listing-quick-edit.scss',
})
export class ListingQuickEdit {
  readonly listing = input.required<Listing>();
  /** Only what was changed. */
  readonly saved = output<Partial<Listing>>();

  private readonly start = computed(() => ({
    type: this.listing().type ?? '',
    title: this.listing().title ?? '',
    description: this.listing().description ?? '',
    price: this.listing().price?.amount ?? null,
    previousPrice: this.listing().previousPrice?.amount ?? null,
    per: this.listing().per ?? '',
    saleMode: this.listing().saleMode ?? '',
    videoAddress: this.listing().videoAddress ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly LISTING_PER_OPTIONS = LISTING_PER_OPTIONS;
  protected readonly LISTING_SALE_MODE_OPTIONS = LISTING_SALE_MODE_OPTIONS;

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
      type: String(draft['type']),
      title: String(draft['title']),
      description: String(draft['description']),
      price: {
        amount: Number(draft['price']),
        currency: this.listing().price?.currency ?? 'EUR',
      },
      previousPrice: {
        amount: Number(draft['previousPrice']),
        currency: this.listing().previousPrice?.currency ?? 'EUR',
      },
      per: draft['per'] as Listing['per'],
      saleMode: draft['saleMode'] as Listing['saleMode'],
      videoAddress: String(draft['videoAddress']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
