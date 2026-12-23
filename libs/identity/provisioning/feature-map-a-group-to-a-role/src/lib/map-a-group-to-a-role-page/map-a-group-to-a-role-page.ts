import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProvisioningStore } from '@marketplace/identity/provisioning/data-access';
import { STEPS } from '../map-a-group-to-a-role-steps';

/** Decide access by team, not one by one. */
@Component({
  selector: 'identity-map-a-group-to-a-role-page',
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
  templateUrl: './map-a-group-to-a-role-page.html',
})
export class MapAGroupToARolePage {
  private readonly store = inject(ProvisioningStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'identity/provisioning/map-a-group-to-a-role',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Map a group to a role',
      description: 'Decide access by team, not one by one.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'map-a-group-to-a-role',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
