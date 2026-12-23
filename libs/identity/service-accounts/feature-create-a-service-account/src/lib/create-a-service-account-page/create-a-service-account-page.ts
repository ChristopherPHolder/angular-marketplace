import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ServiceAccountsStore } from '@marketplace/identity/service-accounts/data-access';
import { apiKeyDraftFrom } from '../api-key-draft';
import { STEPS } from '../create-a-service-account-steps';

/** A program gets its own key, with a human owner. */
@Component({
  selector: 'identity-create-a-service-account-page',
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
  templateUrl: './create-a-service-account-page.html',
})
export class CreateAServiceAccountPage {
  private readonly store = inject(ServiceAccountsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'identity/service-accounts/create-a-service-account',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Create a service account',
      description: 'A program gets its own key, with a human owner.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = apiKeyDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
