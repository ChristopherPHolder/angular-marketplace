import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { RestrictionsStore } from '@marketplace/cross-border/restrictions/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../request-a-license-check-steps';

/** Ask before guessing whether you may sell it. */
@Component({
  selector: 'cross-border-request-a-license-check-page',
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
  templateUrl: './request-a-license-check-page.html',
})
export class RequestALicenseCheckPage {
  private readonly store = inject(RestrictionsStore);

  protected readonly flow = injectFormFlow(
    'cross-border/restrictions/request-a-license-check',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a license check',
      description: 'Ask before guessing whether you may sell it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-license-check', this.flow.answers()),
    );
  }
}
