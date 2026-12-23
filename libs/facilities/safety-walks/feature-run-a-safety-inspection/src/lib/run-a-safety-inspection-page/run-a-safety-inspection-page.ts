import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SafetyWalksStore } from '@marketplace/facilities/safety-walks/data-access';
import { STEPS } from '../run-a-safety-inspection-steps';

/** Tick through the checks on your way round. */
@Component({
  selector: 'facilities-run-a-safety-inspection-page',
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
  templateUrl: './run-a-safety-inspection-page.html',
})
export class RunASafetyInspectionPage {
  private readonly store = inject(SafetyWalksStore);

  protected readonly flow = injectFormFlow(
    'facilities/safety-walks/run-a-safety-inspection',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Run a safety inspection',
      description: 'Tick through the checks on your way round.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('run-a-safety-inspection', this.flow.answers()),
    );
  }
}
