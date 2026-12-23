import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { CollectionsPlanningStore } from '@marketplace/merchandising/collections-planning/data-access';
import { collectionDraftFrom } from '../collection-draft';
import { STEPS } from '../plan-a-collection-steps';

/** Start a collection early, while there is still time to fill it. */
@Component({
  selector: 'merchandising-plan-a-collection-page',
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
  templateUrl: './plan-a-collection-page.html',
})
export class PlanACollectionPage {
  private readonly store = inject(CollectionsPlanningStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'merchandising/collections-planning/plan-a-collection',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Plan a collection',
      description:
        'Start a collection early, while there is still time to fill it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = collectionDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
