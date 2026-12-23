import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PackagingStore } from '@marketplace/shipping-desk/packaging/data-access';
import { STEPS } from '../add-a-package-type-steps';

/** A box that fits saves postage. */
@Component({
  selector: 'shipping-desk-add-a-package-type-page',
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
  templateUrl: './add-a-package-type-page.html',
})
export class AddAPackageTypePage {
  private readonly store = inject(PackagingStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/packaging/add-a-package-type',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a package type',
      description: 'A box that fits saves postage.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-package-type', this.flow.answers()),
    );
  }
}
