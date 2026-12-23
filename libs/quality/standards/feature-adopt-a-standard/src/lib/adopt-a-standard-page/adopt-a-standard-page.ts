import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { StandardsStore } from '@marketplace/quality/standards/data-access';
import { STEPS } from '../adopt-a-standard-steps';
import { policyDraftFrom } from '../policy-draft';

/** Add a rule that products must meet from now on. */
@Component({
  selector: 'quality-adopt-a-standard-page',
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
  templateUrl: './adopt-a-standard-page.html',
})
export class AdoptAStandardPage {
  private readonly store = inject(StandardsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'quality/standards/adopt-a-standard',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Adopt a standard',
      description: 'Add a rule that products must meet from now on.',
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
