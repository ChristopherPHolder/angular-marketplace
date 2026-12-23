import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { UnitsStore } from '@marketplace/organization/units/data-access';
import { STEPS } from '../move-a-unit-steps';

/** Place a unit under a different parent. */
@Component({
  selector: 'organization-move-a-unit-page',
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
  templateUrl: './move-a-unit-page.html',
})
export class MoveAUnitPage {
  private readonly store = inject(UnitsStore);

  protected readonly flow = injectFormFlow(
    'organization/units/move-a-unit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Move a unit',
      description: 'Place a unit under a different parent.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('move-a-unit', this.flow.answers()),
    );
  }
}
