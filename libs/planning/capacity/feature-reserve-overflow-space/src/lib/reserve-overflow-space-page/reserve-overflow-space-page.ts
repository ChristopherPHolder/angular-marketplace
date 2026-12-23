import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CapacityStore } from '@marketplace/planning/capacity/data-access';
import { STEPS } from '../reserve-overflow-space-steps';

/** Rent extra room for a peak. */
@Component({
  selector: 'planning-reserve-overflow-space-page',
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
  templateUrl: './reserve-overflow-space-page.html',
})
export class ReserveOverflowSpacePage {
  private readonly store = inject(CapacityStore);

  protected readonly flow = injectFormFlow(
    'planning/capacity/reserve-overflow-space',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reserve overflow space',
      description: 'Rent extra room for a peak.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('reserve-overflow-space', this.flow.answers()),
    );
  }
}
