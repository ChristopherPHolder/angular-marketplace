import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { InsurerPartnersStore } from '@marketplace/insurance/insurer-partners/data-access';
import { STEPS } from '../add-an-insurer-steps';

/** More carriers, better prices. */
@Component({
  selector: 'insurance-add-an-insurer-page',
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
  templateUrl: './add-an-insurer-page.html',
})
export class AddAnInsurerPage {
  private readonly store = inject(InsurerPartnersStore);

  protected readonly flow = injectFormFlow(
    'insurance/insurer-partners/add-an-insurer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add an insurer',
      description: 'More carriers, better prices.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-an-insurer', this.flow.answers()),
    );
  }
}
