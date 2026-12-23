import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { DutiesStore } from '@marketplace/cross-border/duties/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../add-a-duty-rate-steps';

/** Enter a rate with where you found it. */
@Component({
  selector: 'cross-border-add-a-duty-rate-page',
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
  templateUrl: './add-a-duty-rate-page.html',
})
export class AddADutyRatePage {
  private readonly store = inject(DutiesStore);

  protected readonly flow = injectFormFlow(
    'cross-border/duties/add-a-duty-rate',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a duty rate',
      description: 'Enter a rate with where you found it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-duty-rate', this.flow.answers()),
    );
  }
}
