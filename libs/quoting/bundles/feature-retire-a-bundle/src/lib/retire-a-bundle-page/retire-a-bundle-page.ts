import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BundlesStore } from '@marketplace/quoting/bundles/data-access';
import { STEPS } from '../retire-a-bundle-steps';

/** Take a bundle off the shelf. */
@Component({
  selector: 'quoting-retire-a-bundle-page',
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
  templateUrl: './retire-a-bundle-page.html',
})
export class RetireABundlePage {
  private readonly store = inject(BundlesStore);

  protected readonly flow = injectFormFlow(
    'quoting/bundles/retire-a-bundle',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Retire a bundle',
      description: 'Take a bundle off the shelf.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('retire-a-bundle', this.flow.answers()),
    );
  }
}
