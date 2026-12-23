import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TransparencyStore } from '@marketplace/trust-safety/transparency/data-access';
import { STEPS } from '../respond-to-an-authority-steps';

/** Orders from authorities have deadlines. Answer in full. */
@Component({
  selector: 'trust-safety-respond-to-an-authority-page',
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
  templateUrl: './respond-to-an-authority-page.html',
})
export class RespondToAnAuthorityPage {
  private readonly store = inject(TransparencyStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/transparency/respond-to-an-authority',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Respond to an authority',
      description: 'Orders from authorities have deadlines. Answer in full.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('respond-to-an-authority', this.flow.answers()),
    );
  }
}
