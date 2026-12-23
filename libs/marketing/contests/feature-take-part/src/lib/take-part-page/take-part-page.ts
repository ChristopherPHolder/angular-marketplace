import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ContestsStore } from '@marketplace/marketing/contests/data-access';
import { STEPS } from '../take-part-steps';

/** One entry per person. Taking part costs nothing. */
@Component({
  selector: 'marketing-take-part-page',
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
  templateUrl: './take-part-page.html',
})
export class TakePartPage {
  private readonly store = inject(ContestsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'marketing/contests/take-part',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Take part',
      description: 'One entry per person. Taking part costs nothing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('take-part', this.flow.answers(), this.userId()),
    );
  }
}
