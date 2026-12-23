import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RenewalsStore } from '@marketplace/quoting/renewals/data-access';
import { STEPS } from '../record-a-churn-reason-steps';

/** Note why a customer did not renew. */
@Component({
  selector: 'quoting-record-a-churn-reason-page',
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
  templateUrl: './record-a-churn-reason-page.html',
})
export class RecordAChurnReasonPage {
  private readonly store = inject(RenewalsStore);

  protected readonly flow = injectFormFlow(
    'quoting/renewals/record-a-churn-reason',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a churn reason',
      description: 'Note why a customer did not renew.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-churn-reason', this.flow.answers()),
    );
  }
}
