import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DisclosuresStore } from '@marketplace/sustainability/disclosures/data-access';
import { STEPS } from '../assign-a-data-point-steps';

/** Make somebody responsible for one figure. */
@Component({
  selector: 'sustainability-assign-a-data-point-page',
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
  templateUrl: './assign-a-data-point-page.html',
})
export class AssignADataPointPage {
  private readonly store = inject(DisclosuresStore);

  protected readonly flow = injectFormFlow(
    'sustainability/disclosures/assign-a-data-point',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign a data point',
      description: 'Make somebody responsible for one figure.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-a-data-point', this.flow.answers()),
    );
  }
}
