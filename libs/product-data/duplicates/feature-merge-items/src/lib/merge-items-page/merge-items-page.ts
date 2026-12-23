import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DuplicatesStore } from '@marketplace/product-data/duplicates/data-access';
import { STEPS } from '../merge-items-steps';

/** Merging cannot be undone. Look twice. */
@Component({
  selector: 'product-data-merge-items-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './merge-items-page.html',
})
export class MergeItemsPage {
  private readonly store = inject(DuplicatesStore);

  protected readonly flow = injectFormFlow(
    'product-data/duplicates/merge-items',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Merge items',
      description: 'Merging cannot be undone. Look twice.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('merge-items', this.flow.answers()),
    );
  }
}
