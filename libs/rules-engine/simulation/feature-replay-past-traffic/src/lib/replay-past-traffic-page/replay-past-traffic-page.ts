import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SimulationStore } from '@marketplace/rules-engine/simulation/data-access';
import { STEPS } from '../replay-past-traffic-steps';

/** Send last week’s requests through a new rule set. */
@Component({
  selector: 'rules-engine-replay-past-traffic-page',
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
  templateUrl: './replay-past-traffic-page.html',
})
export class ReplayPastTrafficPage {
  private readonly store = inject(SimulationStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/simulation/replay-past-traffic',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Replay past traffic',
      description: 'Send last week’s requests through a new rule set.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('replay-past-traffic', this.flow.answers()),
    );
  }
}
