import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProfilesStore } from '@marketplace/personalization/profiles/data-access';
import { STEPS } from '../forget-a-visitor-steps';

/** The right to be forgotten, carried out in full. */
@Component({
  selector: 'personalization-forget-a-visitor-page',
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
  templateUrl: './forget-a-visitor-page.html',
})
export class ForgetAVisitorPage {
  private readonly store = inject(ProfilesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'personalization/profiles/forget-a-visitor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Forget a visitor',
      description: 'The right to be forgotten, carried out in full.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('forget-a-visitor', this.flow.answers(), this.userId()),
    );
  }
}
