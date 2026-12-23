import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EnergyStore } from '@marketplace/facilities/energy/data-access';
import { STEPS } from '../set-a-saving-goal-steps';

/** Decide how much to use less. */
@Component({
  selector: 'facilities-set-a-saving-goal-page',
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
  templateUrl: './set-a-saving-goal-page.html',
})
export class SetASavingGoalPage {
  private readonly store = inject(EnergyStore);

  protected readonly flow = injectFormFlow(
    'facilities/energy/set-a-saving-goal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set a saving goal',
      description: 'Decide how much to use less.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-a-saving-goal', this.flow.answers()),
    );
  }
}
