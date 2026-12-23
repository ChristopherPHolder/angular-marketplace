import { Component, inject } from '@angular/core';
import { ResponsibilityStore } from '@marketplace/company-site/responsibility/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { STEPS } from '../footprint-calculator-steps';

/** What a purchase nearby saves compared with a delivery from far away. */
@Component({
  selector: 'company-site-footprint-calculator-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './footprint-calculator-page.html',
})
export class FootprintCalculatorPage {
  private readonly store = inject(ResponsibilityStore);

  protected readonly flow = injectFormFlow(
    'company-site/responsibility/footprint-calculator',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Footprint calculator',
      description:
        'What a purchase nearby saves compared with a delivery from far away.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('footprint-calculator', this.flow.answers()),
    );
  }
}
