import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DeliverySchedulesStore } from '@marketplace/recurring/delivery-schedules/data-access';
import { STEPS } from '../change-a-schedule-steps';

/** Change the frequency or day. */
@Component({
  selector: 'recurring-change-a-schedule-page',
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
  templateUrl: './change-a-schedule-page.html',
})
export class ChangeASchedulePage {
  private readonly store = inject(DeliverySchedulesStore);

  protected readonly flow = injectFormFlow(
    'recurring/delivery-schedules/change-a-schedule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Change a schedule',
      description: 'Change the frequency or day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('change-a-schedule', this.flow.answers()),
    );
  }
}
