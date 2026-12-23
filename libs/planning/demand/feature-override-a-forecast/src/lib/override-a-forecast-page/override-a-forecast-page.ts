import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DemandStore } from '@marketplace/planning/demand/data-access';
import { STEPS } from '../override-a-forecast-steps';

/** Correct a forecast when you know something the numbers do not. */
@Component({
  selector: 'planning-override-a-forecast-page',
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
  templateUrl: './override-a-forecast-page.html',
})
export class OverrideAForecastPage {
  private readonly store = inject(DemandStore);

  protected readonly flow = injectFormFlow(
    'planning/demand/override-a-forecast',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Override a forecast',
      description:
        'Correct a forecast when you know something the numbers do not.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('override-a-forecast', this.flow.answers()),
    );
  }
}
