import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ScenariosStore } from '@marketplace/planning/scenarios/data-access';
import { STEPS } from '../adopt-a-scenario-steps';

/** Make the chosen version the real plan. */
@Component({
  selector: 'planning-adopt-a-scenario-page',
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
  templateUrl: './adopt-a-scenario-page.html',
})
export class AdoptAScenarioPage {
  private readonly store = inject(ScenariosStore);

  protected readonly flow = injectFormFlow(
    'planning/scenarios/adopt-a-scenario',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Adopt a scenario',
      description: 'Make the chosen version the real plan.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('adopt-a-scenario', this.flow.answers()),
    );
  }
}
