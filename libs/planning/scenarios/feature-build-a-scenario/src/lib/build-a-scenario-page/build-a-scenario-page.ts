import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ScenariosStore } from '@marketplace/planning/scenarios/data-access';
import { STEPS } from '../build-a-scenario-steps';

/** Change an assumption and see what follows. */
@Component({
  selector: 'planning-build-a-scenario-page',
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
  templateUrl: './build-a-scenario-page.html',
})
export class BuildAScenarioPage {
  private readonly store = inject(ScenariosStore);

  protected readonly flow = injectFormFlow(
    'planning/scenarios/build-a-scenario',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Build a scenario',
      description: 'Change an assumption and see what follows.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('build-a-scenario', this.flow.answers()),
    );
  }
}
