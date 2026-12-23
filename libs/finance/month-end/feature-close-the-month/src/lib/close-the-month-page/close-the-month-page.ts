import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { MonthEndStore } from '@marketplace/finance/month-end/data-access';
import { STEPS } from '../close-the-month-steps';

/** Once closed, nothing in it can be changed. */
@Component({
  selector: 'finance-close-the-month-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './close-the-month-page.html',
})
export class CloseTheMonthPage {
  private readonly store = inject(MonthEndStore);

  protected readonly flow = injectFormFlow(
    'finance/month-end/close-the-month',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Close the month',
      description: 'Once closed, nothing in it can be changed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('close-the-month', this.flow.answers()),
    );
  }
}
