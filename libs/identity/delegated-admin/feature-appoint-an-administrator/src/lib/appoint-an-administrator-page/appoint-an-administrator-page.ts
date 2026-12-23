import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DelegatedAdminStore } from '@marketplace/identity/delegated-admin/data-access';
import { STEPS } from '../appoint-an-administrator-steps';

/** Hand the daily account work to the customer. */
@Component({
  selector: 'identity-appoint-an-administrator-page',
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
  templateUrl: './appoint-an-administrator-page.html',
})
export class AppointAnAdministratorPage {
  private readonly store = inject(DelegatedAdminStore);

  protected readonly flow = injectFormFlow(
    'identity/delegated-admin/appoint-an-administrator',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Appoint an administrator',
      description: 'Hand the daily account work to the customer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('appoint-an-administrator', this.flow.answers()),
    );
  }
}
