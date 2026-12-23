import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SchedulesStore } from '@marketplace/reporting/schedules/data-access';
import { STEPS } from '../add-recipients-steps';

/** Add colleagues without building a new schedule. */
@Component({
  selector: 'reporting-add-recipients-page',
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
  templateUrl: './add-recipients-page.html',
})
export class AddRecipientsPage {
  private readonly store = inject(SchedulesStore);

  protected readonly flow = injectFormFlow(
    'reporting/schedules/add-recipients',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add recipients',
      description: 'Add colleagues without building a new schedule.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-recipients', this.flow.answers()),
    );
  }
}
