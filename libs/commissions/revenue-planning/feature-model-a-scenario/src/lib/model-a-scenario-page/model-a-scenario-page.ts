import { Component, inject } from '@angular/core';
import { RevenuePlanningStore } from '@marketplace/commissions/revenue-planning/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../model-a-scenario-steps';

/** Turn a few knobs and see the year. */
@Component({
  selector: 'commissions-model-a-scenario-page',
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
  templateUrl: './model-a-scenario-page.html',
})
export class ModelAScenarioPage {
  private readonly store = inject(RevenuePlanningStore);

  protected readonly flow = injectFormFlow(
    'commissions/revenue-planning/model-a-scenario',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Model a scenario',
      description: 'Turn a few knobs and see the year.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('model-a-scenario', this.flow.answers()),
    );
  }
}
