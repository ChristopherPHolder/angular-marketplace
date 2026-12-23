import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EnvironmentsStore } from '@marketplace/integrations/environments/data-access';
import { STEPS } from '../promote-a-configuration-steps';

/** Move a tested setup on, with a way back. */
@Component({
  selector: 'integrations-promote-a-configuration-page',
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
  templateUrl: './promote-a-configuration-page.html',
})
export class PromoteAConfigurationPage {
  private readonly store = inject(EnvironmentsStore);

  protected readonly flow = injectFormFlow(
    'integrations/environments/promote-a-configuration',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Promote a configuration',
      description: 'Move a tested setup on, with a way back.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('promote-a-configuration', this.flow.answers()),
    );
  }
}
