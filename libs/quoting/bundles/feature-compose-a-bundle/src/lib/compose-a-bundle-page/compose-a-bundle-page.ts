import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BundlesStore } from '@marketplace/quoting/bundles/data-access';
import { STEPS } from '../compose-a-bundle-steps';

/** Group things that belong together. */
@Component({
  selector: 'quoting-compose-a-bundle-page',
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
  templateUrl: './compose-a-bundle-page.html',
})
export class ComposeABundlePage {
  private readonly store = inject(BundlesStore);

  protected readonly flow = injectFormFlow(
    'quoting/bundles/compose-a-bundle',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Compose a bundle',
      description: 'Group things that belong together.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('compose-a-bundle', this.flow.answers()),
    );
  }
}
