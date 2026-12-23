import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PlansStore } from '@marketplace/recurring/plans/data-access';
import { STEPS } from '../compare-plan-changes-steps';

/** See the effect before you change a plan. */
@Component({
  selector: 'recurring-compare-plan-changes-page',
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
  templateUrl: './compare-plan-changes-page.html',
})
export class ComparePlanChangesPage {
  private readonly store = inject(PlansStore);

  protected readonly flow = injectFormFlow(
    'recurring/plans/compare-plan-changes',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Compare plan changes',
      description: 'See the effect before you change a plan.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('compare-plan-changes', this.flow.answers()),
    );
  }
}
