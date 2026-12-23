import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { GuidanceStore } from '@marketplace/product/guidance/data-access';

const REQUEST: ListRequest = { pageSize: 6 };

/** From unpacking to the first use, one step at a time. */
@Component({
  selector: 'product-step-by-step-guide-page',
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
  templateUrl: './step-by-step-guide-page.html',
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
export class StepByStepGuidePage {
  private readonly store = inject(GuidanceStore);

  protected readonly list = this.store.list(() => REQUEST);

  constructor() {
    describePage(() => ({
      title: 'Step-by-step guide',
      description: 'From unpacking to the first use, one step at a time.',
    }));
  }
}
