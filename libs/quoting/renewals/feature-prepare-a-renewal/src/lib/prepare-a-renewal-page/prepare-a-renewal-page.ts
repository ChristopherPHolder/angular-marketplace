import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RenewalsStore } from '@marketplace/quoting/renewals/data-access';
import { STEPS } from '../prepare-a-renewal-steps';

/** Start early enough to talk, not to panic. */
@Component({
  selector: 'quoting-prepare-a-renewal-page',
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
  templateUrl: './prepare-a-renewal-page.html',
})
export class PrepareARenewalPage {
  private readonly store = inject(RenewalsStore);

  protected readonly flow = injectFormFlow(
    'quoting/renewals/prepare-a-renewal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Prepare a renewal',
      description: 'Start early enough to talk, not to panic.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('prepare-a-renewal', this.flow.answers()),
    );
  }
}
