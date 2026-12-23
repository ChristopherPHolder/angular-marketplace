import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/seller-relations/home/data-access';
import { STEPS } from '../assign-account-managers-steps';

/** Give every important seller one name to call. */
@Component({
  selector: 'seller-relations-assign-account-managers-page',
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
  templateUrl: './assign-account-managers-page.html',
})
export class AssignAccountManagersPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/home/assign-account-managers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign account managers',
      description: 'Give every important seller one name to call.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-account-managers', this.flow.answers()),
    );
  }
}
