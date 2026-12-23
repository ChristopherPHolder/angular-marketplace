import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EnergyStore } from '@marketplace/facilities/energy/data-access';
import { STEPS } from '../record-a-reading-steps';

/** Type in what the meter shows today. */
@Component({
  selector: 'facilities-record-a-reading-page',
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
  templateUrl: './record-a-reading-page.html',
})
export class RecordAReadingPage {
  private readonly store = inject(EnergyStore);

  protected readonly flow = injectFormFlow(
    'facilities/energy/record-a-reading',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a reading',
      description: 'Type in what the meter shows today.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-reading', this.flow.answers()),
    );
  }
}
