import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { ProgressStore } from '@marketplace/product/progress/data-access';

const REQUEST: ListRequest = { pageSize: 6 };

/** Where your order is being made, stage by stage. */
@Component({
  selector: 'product-follow-it-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingCollection,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './follow-it-page.html',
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
export class FollowItPage {
  private readonly store = inject(ProgressStore);

  protected readonly list = this.store.list(() => REQUEST);

  constructor() {
    describePage(() => ({
      title: 'Follow it',
      description: 'Where your order is being made, stage by stage.',
    }));
  }
}
