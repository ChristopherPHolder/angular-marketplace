import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmissionsStore } from '@marketplace/sustainability/emissions/data-access';
import { STEPS } from '../add-activity-data-steps';

/** Fuel, power or distance that leads to emissions. */
@Component({
  selector: 'sustainability-add-activity-data-page',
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
  templateUrl: './add-activity-data-page.html',
})
export class AddActivityDataPage {
  private readonly store = inject(EmissionsStore);

  protected readonly flow = injectFormFlow(
    'sustainability/emissions/add-activity-data',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add activity data',
      description: 'Fuel, power or distance that leads to emissions.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-activity-data', this.flow.answers()),
    );
  }
}
