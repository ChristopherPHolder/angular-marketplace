import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RoleCatalogStore } from '@marketplace/identity/role-catalog/data-access';
import { STEPS } from '../compare-two-roles-steps';

/** See what differs before you merge or delete. */
@Component({
  selector: 'identity-compare-two-roles-page',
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
  templateUrl: './compare-two-roles-page.html',
})
export class CompareTwoRolesPage {
  private readonly store = inject(RoleCatalogStore);

  protected readonly flow = injectFormFlow(
    'identity/role-catalog/compare-two-roles',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Compare two roles',
      description: 'See what differs before you merge or delete.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('compare-two-roles', this.flow.answers()),
    );
  }
}
