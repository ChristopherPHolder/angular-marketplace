import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GradingStore } from '@marketplace/repairs/grading/data-access';
import { STEPS } from '../grade-an-item-steps';

/** Look over it, try it, and give it a grade. */
@Component({
  selector: 'repairs-grade-an-item-page',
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
  templateUrl: './grade-an-item-page.html',
})
export class GradeAnItemPage {
  private readonly store = inject(GradingStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'repairs/grading/grade-an-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Grade an item',
      description: 'Look over it, try it, and give it a grade.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('grade-an-item', this.flow.answers(), this.listingId()),
    );
  }
}
