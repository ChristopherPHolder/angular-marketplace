import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AllocationsStore } from '@marketplace/wholesale/allocations/data-access';
import { STEPS } from '../release-unused-stock-steps';

/** Shares nobody ordered against go back into the pot. */
@Component({
  selector: 'wholesale-release-unused-stock-page',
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
  templateUrl: './release-unused-stock-page.html',
})
export class ReleaseUnusedStockPage {
  private readonly store = inject(AllocationsStore);

  protected readonly flow = injectFormFlow(
    'wholesale/allocations/release-unused-stock',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Release unused stock',
      description: 'Shares nobody ordered against go back into the pot.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('release-unused-stock', this.flow.answers()),
    );
  }
}
