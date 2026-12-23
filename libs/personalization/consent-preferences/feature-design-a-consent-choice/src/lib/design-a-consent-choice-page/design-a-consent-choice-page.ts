import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ConsentPreferencesStore } from '@marketplace/personalization/consent-preferences/data-access';
import { STEPS } from '../design-a-consent-choice-steps';
import { policyDraftFrom } from '../policy-draft';

/** Ask in plain words, with no tricks. */
@Component({
  selector: 'personalization-design-a-consent-choice-page',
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
  templateUrl: './design-a-consent-choice-page.html',
})
export class DesignAConsentChoicePage {
  private readonly store = inject(ConsentPreferencesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'personalization/consent-preferences/design-a-consent-choice',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Design a consent choice',
      description: 'Ask in plain words, with no tricks.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = policyDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
