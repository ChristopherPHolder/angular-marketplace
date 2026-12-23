import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SpeakersStore } from '@marketplace/venues/speakers/data-access';
import { STEPS } from '../call-for-talks-steps';

/** What people propose, and what others think of it. */
@Component({
  selector: 'venues-call-for-talks-page',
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
  templateUrl: './call-for-talks-page.html',
})
export class CallForTalksPage {
  private readonly store = inject(SpeakersStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'venues/speakers/call-for-talks',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Call for talks',
      description: 'What people propose, and what others think of it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('call-for-talks', this.flow.answers(), this.userId()),
    );
  }
}
