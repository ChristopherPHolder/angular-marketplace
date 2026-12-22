import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  CardGrid,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LandingStore } from '@marketplace/discovery/landing/data-access';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';

const REQUEST: ListRequest = { pageSize: 6 };

/** New today, close to you, and worth a look. */
@Component({
  selector: 'discovery-landing-page',
  imports: [
    CardGrid,
    EmptyState,
    ErrorMessage,
    ListingMinimalCard,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './landing-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    section {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class LandingPage {
  private readonly store = inject(LandingStore);
  protected readonly market = inject(MarketStore).configuration;
  protected readonly list = this.store.list(() => REQUEST);

  constructor() {
    describePage(() => ({
      title: this.market().name,
      description: 'New today, close to you, and worth a look.',
    }));
  }
}
