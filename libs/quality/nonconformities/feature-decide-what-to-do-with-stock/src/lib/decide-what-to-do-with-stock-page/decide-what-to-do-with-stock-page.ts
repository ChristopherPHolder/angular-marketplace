import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NonconformitiesStore } from '@marketplace/quality/nonconformities/data-access';
import { STEPS } from '../decide-what-to-do-with-stock-steps';

/** Rework, return, sell as second or scrap. */
@Component({
  selector: 'quality-decide-what-to-do-with-stock-page',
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
  templateUrl: './decide-what-to-do-with-stock-page.html',
})
export class DecideWhatToDoWithStockPage {
  private readonly store = inject(NonconformitiesStore);

  protected readonly flow = injectFormFlow(
    'quality/nonconformities/decide-what-to-do-with-stock',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Decide what to do with stock',
      description: 'Rework, return, sell as second or scrap.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('decide-what-to-do-with-stock', this.flow.answers()),
    );
  }
}
