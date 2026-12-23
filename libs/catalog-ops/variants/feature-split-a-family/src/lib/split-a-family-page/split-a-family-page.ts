import { Component, inject } from '@angular/core';
import { VariantsStore } from '@marketplace/catalog-ops/variants/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../split-a-family-steps';

/** Separate products that do not belong together. */
@Component({
  selector: 'catalog-ops-split-a-family-page',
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
  templateUrl: './split-a-family-page.html',
})
export class SplitAFamilyPage {
  private readonly store = inject(VariantsStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/variants/split-a-family',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Split a family',
      description: 'Separate products that do not belong together.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('split-a-family', this.flow.answers()),
    );
  }
}
