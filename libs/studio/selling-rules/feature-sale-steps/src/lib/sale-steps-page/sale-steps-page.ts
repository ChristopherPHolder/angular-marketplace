import { Component, inject } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ORDER_STATUSES } from '@marketplace/entities/order/model';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import {
  labelOf,
  SellingRulesStore,
} from '@marketplace/studio/selling-rules/data-access';
import { IfNobodyActs } from '../if-nobody-acts/if-nobody-acts';
import { SaleStepRow } from '../sale-step-row/sale-step-row';

/** The states of a sale, and what the market does when it waits too long. */
@Component({
  selector: 'studio-sale-steps-page',
  imports: [
    DraftEditor,
    IfNobodyActs,
    PageHeading,
    PageLayout,
    SaleStepRow,
    Slot,
  ],
  templateUrl: './sale-steps-page.html',
  styleUrl: './sale-steps-page.scss',
})
export class SaleStepsPage {
  protected readonly editing = editSections(
    'studio.selling-rules.manage',
    'selling',
  );
  protected readonly store = inject(SellingRulesStore);

  constructor() {
    describePage(() => ({
      title: 'Steps of a sale',
      description:
        'What happens when a sale stands still because nobody does anything.',
      isPrivate: true,
    }));
  }

  protected labelOf(status: string): string {
    return (
      ORDER_STATUSES.find(({ value }) => value === status)?.label ?? status
    );
  }
}
