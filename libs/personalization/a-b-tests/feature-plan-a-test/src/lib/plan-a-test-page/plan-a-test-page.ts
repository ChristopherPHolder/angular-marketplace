import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ABTestsStore } from '@marketplace/personalization/a-b-tests/data-access';
import { experimentDraftFrom } from '../experiment-draft';
import { STEPS } from '../plan-a-test-steps';

/** State what you expect before you look. */
@Component({
  selector: 'personalization-plan-a-test-page',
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
  templateUrl: './plan-a-test-page.html',
})
export class PlanATestPage {
  private readonly store = inject(ABTestsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'personalization/a-b-tests/plan-a-test',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Plan a test',
      description: 'State what you expect before you look.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = experimentDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
