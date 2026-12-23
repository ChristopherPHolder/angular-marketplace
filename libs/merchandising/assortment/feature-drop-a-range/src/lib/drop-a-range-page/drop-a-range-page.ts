import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AssortmentStore } from '@marketplace/merchandising/assortment/data-access';
import { STEPS } from '../drop-a-range-steps';

/** Stop buying a range, and decide what happens to the rest. */
@Component({
  selector: 'merchandising-drop-a-range-page',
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
  templateUrl: './drop-a-range-page.html',
})
export class DropARangePage {
  private readonly store = inject(AssortmentStore);

  protected readonly flow = injectFormFlow(
    'merchandising/assortment/drop-a-range',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Drop a range',
      description: 'Stop buying a range, and decide what happens to the rest.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('drop-a-range', this.flow.answers()),
    );
  }
}
