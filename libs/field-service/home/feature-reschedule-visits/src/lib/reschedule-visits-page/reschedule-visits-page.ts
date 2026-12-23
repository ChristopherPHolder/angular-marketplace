import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/field-service/home/data-access';
import { STEPS } from '../reschedule-visits-steps';

/** Move visits when somebody is ill or a van breaks down. */
@Component({
  selector: 'field-service-reschedule-visits-page',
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
  templateUrl: './reschedule-visits-page.html',
})
export class RescheduleVisitsPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'field-service/home/reschedule-visits',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reschedule visits',
      description: 'Move visits when somebody is ill or a van breaks down.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('reschedule-visits', this.flow.answers()),
    );
  }
}
