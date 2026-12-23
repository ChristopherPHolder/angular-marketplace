import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProgramTermsStore } from '@marketplace/rewards/program-terms/data-access';
import { STEPS } from '../publish-new-terms-steps';

/** Change the deal openly, with notice. */
@Component({
  selector: 'rewards-publish-new-terms-page',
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
  templateUrl: './publish-new-terms-page.html',
})
export class PublishNewTermsPage {
  private readonly store = inject(ProgramTermsStore);

  protected readonly flow = injectFormFlow(
    'rewards/program-terms/publish-new-terms',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Publish new terms',
      description: 'Change the deal openly, with notice.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('publish-new-terms', this.flow.answers()),
    );
  }
}
