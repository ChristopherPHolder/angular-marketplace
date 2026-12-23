import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SimulationStore } from '@marketplace/rules-engine/simulation/data-access';
import { STEPS } from '../run-a-simulation-steps';

/** Try a rule set on past cases, safely. */
@Component({
  selector: 'rules-engine-run-a-simulation-page',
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
  templateUrl: './run-a-simulation-page.html',
})
export class RunASimulationPage {
  private readonly store = inject(SimulationStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/simulation/run-a-simulation',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Run a simulation',
      description: 'Try a rule set on past cases, safely.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('run-a-simulation', this.flow.answers()),
    );
  }
}
