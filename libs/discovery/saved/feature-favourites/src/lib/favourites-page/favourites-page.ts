import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { KindWays } from '@marketplace/core/kinds/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListToolbar } from '@marketplace/core/tables/ui';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SavedStore } from '@marketplace/discovery/saved/data-access';
import { LISTING_KIND } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';

/** What you saved, with the newest price. */
@Component({
  selector: 'discovery-favourites-page',
  imports: [
    Arrangement,
    Button,
    Each,
    EmptyState,
    ErrorMessage,
    Icon,
    KindWays,
    ListToolbar,
    ListingMinimalCard,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './favourites-page.html',
  styles: `
    .one {
      display: grid;
      align-content: space-between;
      justify-items: start;
      gap: calc(var(--space) * 2);
    }
    .one > :first-child {
      inline-size: 100%;
    }
  `,
})
export class FavouritesPage {
  protected readonly listingKind = LISTING_KIND;
  protected readonly store = inject(SavedStore);
  protected readonly items = this.store.list();
  protected readonly words = signal('');
  protected readonly shown = computed(() => {
    const words = this.words().trim().toLowerCase();
    return (this.items.value() ?? []).filter((one) =>
      LISTING_KIND.titleOf(one).toLowerCase().includes(words),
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
