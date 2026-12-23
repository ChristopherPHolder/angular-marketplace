import { Component, inject } from '@angular/core';
import { TiersStore } from '@marketplace/contract-pricing/tiers/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PriceListRow } from '@marketplace/entities/price-list/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'active', label: 'In use' },
  { status: 'expired', label: 'Expired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'contract-pricing/tiers',
    label: 'Volume tiers',
    hint: 'Products with tiered prices.',
  },
  {
    path: 'contract-pricing/tiers/define-volume-tiers',
    label: 'Define volume tiers',
    hint: 'Say from which quantity each price applies.',
  },
  {
    path: 'contract-pricing/tiers/simulate-a-tier-change',
    label: 'Simulate a tier change',
    hint: "Try new steps on last year's orders first.",
  },
];

/** Which steps buyers actually reach. */
@Component({
  selector: 'contract-pricing-tier-uptake-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PriceListRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './tier-uptake-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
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
export class TierUptakePage {
  private readonly store = inject(TiersStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    active: this.store.count({ status: 'active' }),
    expired: this.store.count({ status: 'expired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Tier uptake',
      description: 'Which steps buyers actually reach.',
      isPrivate: true,
    }));
  }
}
