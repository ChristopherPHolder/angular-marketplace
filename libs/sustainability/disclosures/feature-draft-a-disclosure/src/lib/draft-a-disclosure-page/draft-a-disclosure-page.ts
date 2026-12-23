import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DisclosuresStore } from '@marketplace/sustainability/disclosures/data-access';
import { STEPS } from '../draft-a-disclosure-steps';

/** Set up a report for a year and a standard. */
@Component({
  selector: 'sustainability-draft-a-disclosure-page',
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
  templateUrl: './draft-a-disclosure-page.html',
})
export class DraftADisclosurePage {
  private readonly store = inject(DisclosuresStore);

  protected readonly flow = injectFormFlow(
    'sustainability/disclosures/draft-a-disclosure',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Draft a disclosure',
      description: 'Set up a report for a year and a standard.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('draft-a-disclosure', this.flow.answers()),
    );
  }
}
