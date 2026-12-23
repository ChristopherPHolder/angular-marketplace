import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ProductRecallsStore } from '@marketplace/trust-safety/product-recalls/data-access';
import { STEPS } from '../publish-a-recall-warning-steps';
import { recallDraftFrom } from '../recall-draft';

/** Describe the risk plainly and what owners should do. */
@Component({
  selector: 'trust-safety-publish-a-recall-warning-page',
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
  templateUrl: './publish-a-recall-warning-page.html',
})
export class PublishARecallWarningPage {
  private readonly store = inject(ProductRecallsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'trust-safety/product-recalls/publish-a-recall-warning',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Publish a recall warning',
      description: 'Describe the risk plainly and what owners should do.',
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
