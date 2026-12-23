import { Component, computed, inject, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RepricingStore } from '@marketplace/selling/repricing/data-access';
import { Suggested, suggestionsFor } from '@marketplace/selling/repricing/util';
import { SuggestionItem } from '../suggestion-item/suggestion-item';

/** What should cost more or less, with the reason, one click from being done. */
@Component({
  selector: 'selling-price-suggestions-page',
  imports: [
    Alert,
    Button,
    EmptyState,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    SuggestionItem,
    TextPipe,
  ],
  templateUrl: './price-suggestions-page.html',
  styleUrl: './price-suggestions-page.scss',
})
export class PriceSuggestionsPage {
  private readonly store = inject(RepricingStore);
  protected readonly listings = this.store.listings();
  protected readonly market = this.store.prices();
  protected readonly rules = this.store.rules();

  /** They don't want to hear about these today. */
  private readonly left = signal<ReadonlySet<string>>(new Set());
  protected readonly suggestions = computed(() => {
    if (!this.listings.hasValue() || !this.market.hasValue()) return undefined;
    // A rule looks after its things already.
    const rules = this.rules.hasValue() ? this.rules.value() : [];
    return suggestionsFor(
      this.listings.value(),
      this.market.value(),
      rules,
    ).filter(({ listing }) => !this.left().has(listing.id));
  });
  protected readonly busyWith = signal('');
  protected readonly changed = signal(0);
  protected readonly work = new Attempt(
    'We couldn’t change the price. Try it again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'Price suggestions', isPrivate: true }));
  }

  protected async take({ listing }: Suggested, amount: number): Promise<void> {
    this.busyWith.set(listing.id);
    const isDone = await this.work.run(() =>
      this.store.changePrice(listing, amount),
    );
    this.busyWith.set('');
    if (!isDone) return;
    this.leave(listing.id);
    this.changed.update((count) => count + 1);
  }

  protected leave(id: string): void {
    this.left.update((left) => new Set([...left, id]));
  }
}
