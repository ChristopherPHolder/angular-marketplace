import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ApiKeysStore } from '@marketplace/developers/api-keys/data-access';
import { apiKeyDraftFrom } from '../api-key-draft';
import { STEPS } from '../create-an-api-key-steps';

/** Give it a name, say what it may do, and when it ends. */
@Component({
  selector: 'developers-create-an-api-key-page',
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
  templateUrl: './create-an-api-key-page.html',
})
export class CreateAnApiKeyPage {
  private readonly store = inject(ApiKeysStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'developers/api-keys/create-an-api-key',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create an api key',
      description: 'Give it a name, say what it may do, and when it ends.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    const draft = apiKeyDraftFrom(this.flow.answers(), {
      personId: this.session.user()?.id ?? '',
    });
    return this.flow.send(() => this.store.add(draft));
  }
}
