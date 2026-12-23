import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SafetyWalksStore } from '@marketplace/facilities/safety-walks/data-access';
import { STEPS } from '../close-a-finding-steps';

/** Confirm that a hazard has been removed. */
@Component({
  selector: 'facilities-close-a-finding-page',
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
  templateUrl: './close-a-finding-page.html',
})
export class CloseAFindingPage {
  private readonly store = inject(SafetyWalksStore);

  protected readonly flow = injectFormFlow(
    'facilities/safety-walks/close-a-finding',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Close a finding',
      description: 'Confirm that a hazard has been removed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('close-a-finding', this.flow.answers()),
    );
  }
}
