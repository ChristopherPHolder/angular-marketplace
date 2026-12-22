import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { SavedStore } from '@marketplace/discovery/saved/data-access';
import { sellerTitle } from '@marketplace/entities/seller/model';
import { SellerSkeleton } from '@marketplace/entities/seller/ui';
import { SavedSellersPageCards } from '../saved-sellers-page-cards/saved-sellers-page-cards';
import { SavedSellersPageToolbar } from '../saved-sellers-page-toolbar/saved-sellers-page-toolbar';

/** The sellers you follow. We tell you when they add something. */
@Component({
  selector: 'discovery-saved-sellers-page',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    MarketLink,
    PageHeading,
    PageLayout,
    SavedSellersPageCards,
    SavedSellersPageToolbar,
    SellerSkeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './saved-sellers-page.html',
})
export class SavedSellersPage {
  protected readonly store = inject(SavedStore);
  protected readonly items = this.store.savedSellers();
  protected readonly words = signal('');
  protected readonly shown = computed(() => {
    const words = this.words().trim().toLowerCase();
    return (this.items.value() ?? []).filter((one) =>
      sellerTitle(one).toLowerCase().includes(words),
    );
  });

  constructor() {
    describePage(() => ({
      title: 'Saved sellers',
      description:
        'The sellers you follow. We tell you when they add something.',
      isPrivate: true,
    }));
  }
}
