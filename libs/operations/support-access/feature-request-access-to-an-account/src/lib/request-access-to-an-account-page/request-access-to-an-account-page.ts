import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupportAccessStore } from '@marketplace/operations/support-access/data-access';
import { STEPS } from '../request-access-to-an-account-steps';

/** They see who looked, when and why. */
@Component({
  selector: 'operations-request-access-to-an-account-page',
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
  templateUrl: './request-access-to-an-account-page.html',
})
export class RequestAccessToAnAccountPage {
  private readonly store = inject(SupportAccessStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'operations/support-access/request-access-to-an-account',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request access to an account',
      description: 'They see who looked, when and why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'request-access-to-an-account',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
