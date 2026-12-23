import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TillsStore } from '@marketplace/stores/tills/data-access';
import { STEPS } from '../close-the-till-steps';

/** Count twice. Then count once more if it does not add up. */
@Component({
  selector: 'stores-close-the-till-page',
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
  templateUrl: './close-the-till-page.html',
})
export class CloseTheTillPage {
  private readonly store = inject(TillsStore);

  protected readonly flow = injectFormFlow(
    'stores/tills/close-the-till',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Close the till',
      description: 'Count twice. Then count once more if it does not add up.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('close-the-till', this.flow.answers()),
    );
  }
}
