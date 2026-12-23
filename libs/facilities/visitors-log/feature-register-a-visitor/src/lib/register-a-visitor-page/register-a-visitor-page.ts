import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VisitorsLogStore } from '@marketplace/facilities/visitors-log/data-access';
import { STEPS } from '../register-a-visitor-steps';

/** Announce a guest before they arrive. */
@Component({
  selector: 'facilities-register-a-visitor-page',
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
  templateUrl: './register-a-visitor-page.html',
})
export class RegisterAVisitorPage {
  private readonly store = inject(VisitorsLogStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'facilities/visitors-log/register-a-visitor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Register a visitor',
      description: 'Announce a guest before they arrive.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('register-a-visitor', this.flow.answers(), this.userId()),
    );
  }
}
