import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { SavedStore } from '@marketplace/discovery/saved/data-access';
import { listingTitle } from '@marketplace/entities/listing/model';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { FavouritesPageCards } from '../favourites-page-cards/favourites-page-cards';
import { FavouritesPageToolbar } from '../favourites-page-toolbar/favourites-page-toolbar';

/** What you saved, with the newest price. */
@Component({
  selector: 'discovery-favourites-page',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    FavouritesPageCards,
    FavouritesPageToolbar,
    ListingSkeleton,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './favourites-page.html',
})
export class FavouritesPage {
  protected readonly store = inject(SavedStore);
  protected readonly items = this.store.list();
  protected readonly words = signal('');
  protected readonly shown = computed(() => {
    const words = this.words().trim().toLowerCase();
    return (this.items.value() ?? []).filter((one) =>
      listingTitle(one).toLowerCase().includes(words),
    );
  });

  constructor() {
    describePage(() => ({
      title: 'Favourites',
      description: 'What you saved, with the newest price.',
      isPrivate: true,
    }));
  }
}
