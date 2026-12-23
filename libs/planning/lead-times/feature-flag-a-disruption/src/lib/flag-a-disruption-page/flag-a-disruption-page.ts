import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LeadTimesStore } from '@marketplace/planning/lead-times/data-access';
import { STEPS } from '../flag-a-disruption-steps';

/** A strike, a storm or a closed port. */
@Component({
  selector: 'planning-flag-a-disruption-page',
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
  templateUrl: './flag-a-disruption-page.html',
})
export class FlagADisruptionPage {
  private readonly store = inject(LeadTimesStore);

  protected readonly flow = injectFormFlow(
    'planning/lead-times/flag-a-disruption',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Flag a disruption',
      description: 'A strike, a storm or a closed port.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('flag-a-disruption', this.flow.answers()),
    );
  }
}
