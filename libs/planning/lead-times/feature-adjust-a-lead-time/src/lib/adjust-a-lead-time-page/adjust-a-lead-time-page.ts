import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LeadTimesStore } from '@marketplace/planning/lead-times/data-access';
import { STEPS } from '../adjust-a-lead-time-steps';

/** Set what planners should count on. */
@Component({
  selector: 'planning-adjust-a-lead-time-page',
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
  templateUrl: './adjust-a-lead-time-page.html',
})
export class AdjustALeadTimePage {
  private readonly store = inject(LeadTimesStore);

  protected readonly flow = injectFormFlow(
    'planning/lead-times/adjust-a-lead-time',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Adjust a lead time',
      description: 'Set what planners should count on.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('adjust-a-lead-time', this.flow.answers()),
    );
  }
}
