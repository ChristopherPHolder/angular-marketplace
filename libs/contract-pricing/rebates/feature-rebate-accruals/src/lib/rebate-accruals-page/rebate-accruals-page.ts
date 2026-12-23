import { Component, computed, inject } from '@angular/core';
import { RebatesStore } from '@marketplace/contract-pricing/rebates/data-access';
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
import { PayoutCard } from '@marketplace/entities/payout/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'contract-pricing/rebates',
    label: 'Rebate programs',
    hint: 'Programs running, with their targets and payouts.',
  },
  {
    path: 'contract-pricing/rebates/set-up-a-rebate',
    label: 'Set up a rebate',
    hint: 'Reward a yearly volume with money back.',
  },
  {
    path: 'contract-pricing/rebates/settle-a-rebate',
    label: 'Settle a rebate',
    hint: 'Close a period and pay what was earned.',
  },
];

/** What has been set aside and not yet paid. */
@Component({
  selector: 'contract-pricing-rebate-accruals-page',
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
    PayoutCard,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './rebate-accruals-page.html',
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
export class RebateAccrualsPage {
  private readonly store = inject(RebatesStore);

  protected readonly payouts = this.store.payouts(() => REQUEST);
  protected readonly total = computed(() =>
    this.payouts.hasValue() ? this.payouts.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Rebate accruals',
      description: 'What has been set aside and not yet paid.',
      isPrivate: true,
    }));
  }
}
