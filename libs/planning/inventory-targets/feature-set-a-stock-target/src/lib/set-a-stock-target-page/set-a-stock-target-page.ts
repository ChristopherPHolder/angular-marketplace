import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { InventoryTargetsStore } from '@marketplace/planning/inventory-targets/data-access';
import { goalDraftFrom } from '../goal-draft';
import { STEPS } from '../set-a-stock-target-steps';

/** Say how much should lie on the shelf. */
@Component({
  selector: 'planning-set-a-stock-target-page',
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
  templateUrl: './set-a-stock-target-page.html',
})
export class SetAStockTargetPage {
  private readonly store = inject(InventoryTargetsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'planning/inventory-targets/set-a-stock-target',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Set a stock target',
      description: 'Say how much should lie on the shelf.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = goalDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
