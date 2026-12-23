import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RecyclingStore } from '@marketplace/repairs/recycling/data-access';
import { STEPS } from '../hand-over-for-recycling-steps';

/** Say what leaves, and who takes it. */
@Component({
  selector: 'repairs-hand-over-for-recycling-page',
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
  templateUrl: './hand-over-for-recycling-page.html',
})
export class HandOverForRecyclingPage {
  private readonly store = inject(RecyclingStore);

  protected readonly flow = injectFormFlow(
    'repairs/recycling/hand-over-for-recycling',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Hand over for recycling',
      description: 'Say what leaves, and who takes it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('hand-over-for-recycling', this.flow.answers()),
    );
  }
}
