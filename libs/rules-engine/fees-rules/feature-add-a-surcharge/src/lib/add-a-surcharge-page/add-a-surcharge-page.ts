import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FeesRulesStore } from '@marketplace/rules-engine/fees-rules/data-access';
import { STEPS } from '../add-a-surcharge-steps';

/** Charge for what costs more to serve. */
@Component({
  selector: 'rules-engine-add-a-surcharge-page',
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
  templateUrl: './add-a-surcharge-page.html',
})
export class AddASurchargePage {
  private readonly store = inject(FeesRulesStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/fees-rules/add-a-surcharge',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a surcharge',
      description: 'Charge for what costs more to serve.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-surcharge', this.flow.answers()),
    );
  }
}
