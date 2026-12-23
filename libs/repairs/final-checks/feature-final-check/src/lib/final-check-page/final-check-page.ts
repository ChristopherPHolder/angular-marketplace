import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FinalChecksStore } from '@marketplace/repairs/final-checks/data-access';
import { STEPS } from '../final-check-steps';

/** Tick each one. Anything left open goes back to the bench. */
@Component({
  selector: 'repairs-final-check-page',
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
  templateUrl: './final-check-page.html',
})
export class FinalCheckPage {
  private readonly store = inject(FinalChecksStore);

  protected readonly flow = injectFormFlow(
    'repairs/final-checks/final-check',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Final check',
      description: 'Tick each one. Anything left open goes back to the bench.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('final-check', this.flow.answers()),
    );
  }
}
