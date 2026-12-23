import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ChargebacksStore } from '@marketplace/treasury/chargebacks/data-access';
import { STEPS } from '../add-evidence-steps';

/** A delivery note, a message or a signature helps. */
@Component({
  selector: 'treasury-add-evidence-page',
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
  templateUrl: './add-evidence-page.html',
})
export class AddEvidencePage {
  private readonly store = inject(ChargebacksStore);

  protected readonly flow = injectFormFlow(
    'treasury/chargebacks/add-evidence',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add evidence',
      description: 'A delivery note, a message or a signature helps.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-evidence', this.flow.answers()),
    );
  }
}
