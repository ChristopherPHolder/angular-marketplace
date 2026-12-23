import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SpendAnalysisStore } from '@marketplace/sourcing/spend-analysis/data-access';
import { STEPS } from '../classify-spend-steps';

/** Give unclassified lines a category. */
@Component({
  selector: 'sourcing-classify-spend-page',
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
  templateUrl: './classify-spend-page.html',
})
export class ClassifySpendPage {
  private readonly store = inject(SpendAnalysisStore);

  protected readonly flow = injectFormFlow(
    'sourcing/spend-analysis/classify-spend',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Classify spend',
      description: 'Give unclassified lines a category.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('classify-spend', this.flow.answers()),
    );
  }
}
