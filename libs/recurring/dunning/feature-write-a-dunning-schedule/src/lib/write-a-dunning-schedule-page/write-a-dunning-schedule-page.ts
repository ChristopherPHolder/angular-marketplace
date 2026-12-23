import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DunningStore } from '@marketplace/recurring/dunning/data-access';
import { STEPS } from '../write-a-dunning-schedule-steps';

/** Say when to retry and when to write. */
@Component({
  selector: 'recurring-write-a-dunning-schedule-page',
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
  templateUrl: './write-a-dunning-schedule-page.html',
})
export class WriteADunningSchedulePage {
  private readonly store = inject(DunningStore);

  protected readonly flow = injectFormFlow(
    'recurring/dunning/write-a-dunning-schedule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a dunning schedule',
      description: 'Say when to retry and when to write.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-a-dunning-schedule', this.flow.answers()),
    );
  }
}
