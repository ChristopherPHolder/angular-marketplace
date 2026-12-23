import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { InstallationJobsStore } from '@marketplace/field-service/installation-jobs/data-access';
import { STEPS } from '../sign-off-an-installation-steps';

/** The customer confirms that it works. */
@Component({
  selector: 'field-service-sign-off-an-installation-page',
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
  templateUrl: './sign-off-an-installation-page.html',
})
export class SignOffAnInstallationPage {
  private readonly store = inject(InstallationJobsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'field-service/installation-jobs/sign-off-an-installation',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Sign off an installation',
      description: 'The customer confirms that it works.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'sign-off-an-installation',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
