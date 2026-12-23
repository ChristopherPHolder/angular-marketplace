import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReasonsStore } from '@marketplace/returns-center/reasons/data-access';
import { STEPS } from '../merge-reasons-steps';

/** Two names for the same complaint confuse the figures. */
@Component({
  selector: 'returns-center-merge-reasons-page',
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
  templateUrl: './merge-reasons-page.html',
})
export class MergeReasonsPage {
  private readonly store = inject(ReasonsStore);

  protected readonly flow = injectFormFlow(
    'returns-center/reasons/merge-reasons',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Merge reasons',
      description: 'Two names for the same complaint confuse the figures.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('merge-reasons', this.flow.answers()),
    );
  }
}
