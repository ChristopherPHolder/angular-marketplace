import { Component, inject } from '@angular/core';
import { IncentiveOffersStore } from '@marketplace/commissions/incentive-offers/data-access';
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
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'planned', label: 'Planned' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Paused' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/incentive-offers',
    label: 'Fee waivers',
    hint: 'Waivers running, planned and finished.',
  },
  {
    path: 'commissions/incentive-offers/grant-a-fee-waiver',
    label: 'Grant a fee waiver',
    hint: 'Give a seller a period without fees.',
  },
  {
    path: 'commissions/incentive-offers/target-new-sellers',
    label: 'Target new sellers',
    hint: 'Welcome newcomers with a lighter first month.',
  },
];

/** What the waivers cost and whether the sellers stayed. */
@Component({
  selector: 'commissions-waiver-cost-page',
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
  templateUrl: './waiver-cost-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class WaiverCostPage {
  private readonly store = inject(IncentiveOffersStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    planned: this.store.count({ status: 'planned' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Waiver cost',
      description: 'What the waivers cost and whether the sellers stayed.',
      isPrivate: true,
    }));
  }
}
