import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { MarkdownsStore } from '@marketplace/planning/markdowns/data-access';
import { STEPS } from '../plan-a-markdown-steps';
import { priceListDraftFrom } from '../price-list-draft';

/** Choose the goods and the depth of the cut. */
@Component({
  selector: 'planning-plan-a-markdown-page',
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
  templateUrl: './plan-a-markdown-page.html',
})
export class PlanAMarkdownPage {
  private readonly store = inject(MarkdownsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'planning/markdowns/plan-a-markdown',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Plan a markdown',
      description: 'Choose the goods and the depth of the cut.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = priceListDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
