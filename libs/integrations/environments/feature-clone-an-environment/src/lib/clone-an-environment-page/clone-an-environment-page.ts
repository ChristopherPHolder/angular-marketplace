import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EnvironmentsStore } from '@marketplace/integrations/environments/data-access';
import { STEPS } from '../clone-an-environment-steps';

/** Try changes on a copy first. */
@Component({
  selector: 'integrations-clone-an-environment-page',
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
  templateUrl: './clone-an-environment-page.html',
})
export class CloneAnEnvironmentPage {
  private readonly store = inject(EnvironmentsStore);

  protected readonly flow = injectFormFlow(
    'integrations/environments/clone-an-environment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Clone an environment',
      description: 'Try changes on a copy first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('clone-an-environment', this.flow.answers()),
    );
  }
}
