import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CollectionsPlanningStore } from '@marketplace/merchandising/collections-planning/data-access';
import { STEPS } from '../fill-a-collection-by-rules-steps';

/** Let conditions choose the listings, instead of picking each one. */
@Component({
  selector: 'merchandising-fill-a-collection-by-rules-page',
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
  templateUrl: './fill-a-collection-by-rules-page.html',
})
export class FillACollectionByRulesPage {
  private readonly store = inject(CollectionsPlanningStore);

  protected readonly flow = injectFormFlow(
    'merchandising/collections-planning/fill-a-collection-by-rules',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Fill a collection by rules',
      description:
        'Let conditions choose the listings, instead of picking each one.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('fill-a-collection-by-rules', this.flow.answers()),
    );
  }
}
