import { Component, inject } from '@angular/core';
import { VariantsStore } from '@marketplace/catalog-ops/variants/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../group-variants-steps';

/** Put products that differ only in size or colour together. */
@Component({
  selector: 'catalog-ops-group-variants-page',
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
  templateUrl: './group-variants-page.html',
})
export class GroupVariantsPage {
  private readonly store = inject(VariantsStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/variants/group-variants',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Group variants',
      description: 'Put products that differ only in size or colour together.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('group-variants', this.flow.answers()),
    );
  }
}
