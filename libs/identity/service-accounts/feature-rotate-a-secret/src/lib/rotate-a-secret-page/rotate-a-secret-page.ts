import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ServiceAccountsStore } from '@marketplace/identity/service-accounts/data-access';
import { STEPS } from '../rotate-a-secret-steps';

/** Change secrets on a schedule, not after a leak. */
@Component({
  selector: 'identity-rotate-a-secret-page',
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
  templateUrl: './rotate-a-secret-page.html',
})
export class RotateASecretPage {
  private readonly store = inject(ServiceAccountsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'identity/service-accounts/rotate-a-secret',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Rotate a secret',
      description: 'Change secrets on a schedule, not after a leak.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('rotate-a-secret', this.flow.answers(), this.userId()),
    );
  }
}
