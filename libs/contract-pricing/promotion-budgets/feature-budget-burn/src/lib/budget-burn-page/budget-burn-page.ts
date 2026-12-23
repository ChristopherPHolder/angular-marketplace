import { Component, computed, inject } from '@angular/core';
import { PromotionBudgetsStore } from '@marketplace/contract-pricing/promotion-budgets/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PromotionCard } from '@marketplace/entities/promotion/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'contract-pricing/promotion-budgets',
    label: 'Promotion budgets',
    hint: 'Budgets by team, with what is left.',
  },
  {
    path: 'contract-pricing/promotion-budgets/open-a-promotion-budget',
    label: 'Open a promotion budget',
    hint: 'Set money aside before the offers go out.',
  },
  {
    path: 'contract-pricing/promotion-budgets/move-promotion-money',
    label: 'Move promotion money',
    hint: 'Shift money from a quiet campaign to a busy one.',
  },
];

/** How fast each budget is being spent. */
@Component({
  selector: 'contract-pricing-budget-burn-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PromotionCard,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './budget-burn-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    section,
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class BudgetBurnPage {
  private readonly store = inject(PromotionBudgetsStore);

  protected readonly promotions = this.store.promotions(() => REQUEST);
  protected readonly total = computed(() =>
    this.promotions.hasValue() ? this.promotions.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Budget burn',
      description: 'How fast each budget is being spent.',
      isPrivate: true,
    }));
  }
}
