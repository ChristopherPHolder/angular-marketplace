import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ConsentPreferencesStore } from '@marketplace/personalization/consent-preferences/data-access';
import { STEPS } from '../honor-a-withdrawal-steps';

/** A no has to take effect quickly. */
@Component({
  selector: 'personalization-honor-a-withdrawal-page',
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
  templateUrl: './honor-a-withdrawal-page.html',
})
export class HonorAWithdrawalPage {
  private readonly store = inject(ConsentPreferencesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'personalization/consent-preferences/honor-a-withdrawal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Honor a withdrawal',
      description: 'A no has to take effect quickly.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('honor-a-withdrawal', this.flow.answers(), this.userId()),
    );
  }
}
