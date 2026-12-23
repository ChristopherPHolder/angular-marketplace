import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CustomsPapersStore } from '@marketplace/shipping-desk/customs-papers/data-access';
import { STEPS } from '../prepare-a-declaration-steps';

/** Fill in once what the border will ask. */
@Component({
  selector: 'shipping-desk-prepare-a-declaration-page',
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
  templateUrl: './prepare-a-declaration-page.html',
})
export class PrepareADeclarationPage {
  private readonly store = inject(CustomsPapersStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/customs-papers/prepare-a-declaration',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Prepare a declaration',
      description: 'Fill in once what the border will ask.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('prepare-a-declaration', this.flow.answers()),
    );
  }
}
