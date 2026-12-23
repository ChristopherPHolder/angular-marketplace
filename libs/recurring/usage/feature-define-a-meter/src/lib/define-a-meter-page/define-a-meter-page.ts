import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { UsageStore } from '@marketplace/recurring/usage/data-access';
import { STEPS } from '../define-a-meter-steps';

/** Decide what is counted. */
@Component({
  selector: 'recurring-define-a-meter-page',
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
  templateUrl: './define-a-meter-page.html',
})
export class DefineAMeterPage {
  private readonly store = inject(UsageStore);

  protected readonly flow = injectFormFlow(
    'recurring/usage/define-a-meter',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Define a meter',
      description: 'Decide what is counted.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('define-a-meter', this.flow.answers()),
    );
  }
}
