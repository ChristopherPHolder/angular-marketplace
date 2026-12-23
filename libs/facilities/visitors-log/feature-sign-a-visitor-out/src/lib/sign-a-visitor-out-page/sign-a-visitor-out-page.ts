import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VisitorsLogStore } from '@marketplace/facilities/visitors-log/data-access';
import { STEPS } from '../sign-a-visitor-out-steps';

/** Note that a guest has left. */
@Component({
  selector: 'facilities-sign-a-visitor-out-page',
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
  templateUrl: './sign-a-visitor-out-page.html',
})
export class SignAVisitorOutPage {
  private readonly store = inject(VisitorsLogStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'facilities/visitors-log/sign-a-visitor-out',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Sign a visitor out',
      description: 'Note that a guest has left.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('sign-a-visitor-out', this.flow.answers(), this.userId()),
    );
  }
}
