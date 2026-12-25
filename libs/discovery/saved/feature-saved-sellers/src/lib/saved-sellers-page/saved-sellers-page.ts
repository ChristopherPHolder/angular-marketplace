import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { KindCard, KindWays } from '@marketplace/core/kinds/ui';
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
import { SELLER_KIND } from '@marketplace/entities/seller/model';
import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';

/** The sellers you follow. We tell you when they add something. */
@Component({
  selector: 'discovery-saved-sellers-page',
  imports: [
    Arrangement,
    Button,
    Each,
    EmptyState,
    ErrorMessage,
    Icon,
    KindCard,
    KindWays,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './saved-sellers-page.html',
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
export class SavedSellersPage {
  protected readonly sellerViews = SELLER_VIEWS;
  protected readonly sellerKind = SELLER_KIND;
  protected readonly store = inject(SavedStore);
  protected readonly items = this.store.savedSellers();
  protected readonly words = signal('');
  protected readonly shown = computed(() => {
    const words = this.words().trim().toLowerCase();
    return (this.items.value() ?? []).filter((one) =>
      SELLER_KIND.titleOf(one).toLowerCase().includes(words),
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
