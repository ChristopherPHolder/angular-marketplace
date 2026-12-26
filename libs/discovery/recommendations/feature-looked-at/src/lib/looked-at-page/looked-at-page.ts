import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MovingList } from '@marketplace/core/motion/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SeenListings } from '@marketplace/discovery/recommendations/data-access';
import { ListingRow } from '@marketplace/entities/listing/ui';

/**
 * Everything the sections about somebody are made from, for them to look
 * through. What they take away here counts for nothing any more.
 */
@Component({
  selector: 'discovery-looked-at-page',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    Icon,
    ListingRow,
    LoadingState,
    MarketLink,
    MovingList,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './looked-at-page.html',
  styles: `
    ul {
      display: grid;
      margin: 0 0 calc(var(--space) * 6);
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
  `,
})
export class LookedAtPage {
  protected readonly seen = inject(SeenListings);
  protected readonly listings = this.seen.list();

  constructor() {
    describePage(() => ({ title: 'What you looked at', isPrivate: true }));
  }
}
