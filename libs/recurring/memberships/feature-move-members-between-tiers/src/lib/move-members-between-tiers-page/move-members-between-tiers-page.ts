import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MembershipsStore } from '@marketplace/recurring/memberships/data-access';
import { STEPS } from '../move-members-between-tiers-steps';

/** Shift members up or down. */
@Component({
  selector: 'recurring-move-members-between-tiers-page',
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
  templateUrl: './move-members-between-tiers-page.html',
})
export class MoveMembersBetweenTiersPage {
  private readonly store = inject(MembershipsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'recurring/memberships/move-members-between-tiers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Move members between tiers',
      description: 'Shift members up or down.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'move-members-between-tiers',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
