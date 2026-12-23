import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { InsurerPartnersStore } from '@marketplace/insurance/insurer-partners/data-access';
import { STEPS } from '../agree-a-commission-steps';

/** Put the agreed share in writing. */
@Component({
  selector: 'insurance-agree-a-commission-page',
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
  templateUrl: './agree-a-commission-page.html',
})
export class AgreeACommissionPage {
  private readonly store = inject(InsurerPartnersStore);

  protected readonly flow = injectFormFlow(
    'insurance/insurer-partners/agree-a-commission',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Agree a commission',
      description: 'Put the agreed share in writing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('agree-a-commission', this.flow.answers()),
    );
  }
}
