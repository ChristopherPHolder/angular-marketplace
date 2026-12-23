import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MonitoringStore } from '@marketplace/integrations/monitoring/data-access';
import { STEPS } from '../silence-an-alert-steps';

/** For planned work, not for wishing problems away. */
@Component({
  selector: 'integrations-silence-an-alert-page',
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
  templateUrl: './silence-an-alert-page.html',
})
export class SilenceAnAlertPage {
  private readonly store = inject(MonitoringStore);

  protected readonly flow = injectFormFlow(
    'integrations/monitoring/silence-an-alert',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Silence an alert',
      description: 'For planned work, not for wishing problems away.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('silence-an-alert', this.flow.answers()),
    );
  }
}
