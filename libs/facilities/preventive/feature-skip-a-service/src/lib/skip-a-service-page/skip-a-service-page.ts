import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PreventiveStore } from '@marketplace/facilities/preventive/data-access';
import { STEPS } from '../skip-a-service-steps';

/** Leave one visit out, and say why. */
@Component({
  selector: 'facilities-skip-a-service-page',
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
  templateUrl: './skip-a-service-page.html',
})
export class SkipAServicePage {
  private readonly store = inject(PreventiveStore);

  protected readonly flow = injectFormFlow(
    'facilities/preventive/skip-a-service',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Skip a service',
      description: 'Leave one visit out, and say why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('skip-a-service', this.flow.answers()),
    );
  }
}
