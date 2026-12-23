import { Component, computed, inject } from '@angular/core';
import { DiscountAgreementsStore } from '@marketplace/contract-pricing/discount-agreements/data-access';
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
    path: 'contract-pricing/discount-agreements',
    label: 'Discount agreements',
    hint: 'Every agreement, its rate and end date.',
  },
  {
    path: 'contract-pricing/discount-agreements/draft-a-discount-agreement',
    label: 'Draft a discount agreement',
    hint: 'Put a promised discount on paper.',
  },
];

/** Discounts given beyond what was agreed. */
@Component({
  selector: 'contract-pricing-discount-leakage-page',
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
  templateUrl: './discount-leakage-page.html',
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
export class DiscountLeakagePage {
  private readonly store = inject(DiscountAgreementsStore);

  protected readonly promotions = this.store.promotions(() => REQUEST);
  protected readonly total = computed(() =>
    this.promotions.hasValue() ? this.promotions.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Discount leakage',
      description: 'Discounts given beyond what was agreed.',
      isPrivate: true,
    }));
  }
}
