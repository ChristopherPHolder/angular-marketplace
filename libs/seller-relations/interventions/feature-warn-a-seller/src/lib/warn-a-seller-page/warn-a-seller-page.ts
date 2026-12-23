import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { InterventionsStore } from '@marketplace/seller-relations/interventions/data-access';
import { STEPS } from '../warn-a-seller-steps';

/** Be specific, so they know what to change. */
@Component({
  selector: 'seller-relations-warn-a-seller-page',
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
  templateUrl: './warn-a-seller-page.html',
})
export class WarnASellerPage {
  private readonly store = inject(InterventionsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'seller-relations/interventions/warn-a-seller',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Warn a seller',
      description: 'Be specific, so they know what to change.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('warn-a-seller', this.flow.answers(), this.caseId()),
    );
  }
}
