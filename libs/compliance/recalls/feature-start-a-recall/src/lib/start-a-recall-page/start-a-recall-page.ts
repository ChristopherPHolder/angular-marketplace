import { Component, inject, signal } from '@angular/core';
import { RecallsStore } from '@marketplace/compliance/recalls/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { recallDraftFrom } from '../recall-draft';
import { STEPS } from '../start-a-recall-steps';

/** Name the item, the danger and the remedy. */
@Component({
  selector: 'compliance-start-a-recall-page',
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
  templateUrl: './start-a-recall-page.html',
})
export class StartARecallPage {
  private readonly store = inject(RecallsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'compliance/recalls/start-a-recall',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Start a recall',
      description: 'Name the item, the danger and the remedy.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = recallDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
