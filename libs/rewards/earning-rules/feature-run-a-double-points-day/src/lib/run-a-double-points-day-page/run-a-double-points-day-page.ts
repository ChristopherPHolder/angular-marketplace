import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EarningRulesStore } from '@marketplace/rewards/earning-rules/data-access';
import { STEPS } from '../run-a-double-points-day-steps';

/** A short push for a quiet day. */
@Component({
  selector: 'rewards-run-a-double-points-day-page',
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
  templateUrl: './run-a-double-points-day-page.html',
})
export class RunADoublePointsDayPage {
  private readonly store = inject(EarningRulesStore);

  protected readonly flow = injectFormFlow(
    'rewards/earning-rules/run-a-double-points-day',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Run a double points day',
      description: 'A short push for a quiet day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('run-a-double-points-day', this.flow.answers()),
    );
  }
}
