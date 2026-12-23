import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AlertsOnDataStore } from '@marketplace/reporting/alerts-on-data/data-access';
import { STEPS } from '../tune-a-threshold-steps';

/** An alert that always fires is ignored. */
@Component({
  selector: 'reporting-tune-a-threshold-page',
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
  templateUrl: './tune-a-threshold-page.html',
})
export class TuneAThresholdPage {
  private readonly store = inject(AlertsOnDataStore);

  protected readonly flow = injectFormFlow(
    'reporting/alerts-on-data/tune-a-threshold',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Tune a threshold',
      description: 'An alert that always fires is ignored.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('tune-a-threshold', this.flow.answers()),
    );
  }
}
