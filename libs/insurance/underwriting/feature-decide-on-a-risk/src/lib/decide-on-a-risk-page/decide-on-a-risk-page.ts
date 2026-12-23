import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { UnderwritingStore } from '@marketplace/insurance/underwriting/data-access';
import { STEPS } from '../decide-on-a-risk-steps';

/** Accept, price higher or decline. */
@Component({
  selector: 'insurance-decide-on-a-risk-page',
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
  templateUrl: './decide-on-a-risk-page.html',
})
export class DecideOnARiskPage {
  private readonly store = inject(UnderwritingStore);

  protected readonly flow = injectFormFlow(
    'insurance/underwriting/decide-on-a-risk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Decide on a risk',
      description: 'Accept, price higher or decline.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('decide-on-a-risk', this.flow.answers()),
    );
  }
}
