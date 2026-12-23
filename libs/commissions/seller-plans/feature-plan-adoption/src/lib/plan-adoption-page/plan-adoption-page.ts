import { Component, inject } from '@angular/core';
import { SellerPlansStore } from '@marketplace/commissions/seller-plans/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PlanRow } from '@marketplace/entities/plan/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'offered', label: 'On offer' },
  { status: 'retired', label: 'No longer offered' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/seller-plans',
    label: 'Seller plans',
    hint: 'The plans, their price and what they include.',
  },
  {
    path: 'commissions/seller-plans/design-a-seller-plan',
    label: 'Design a seller plan',
    hint: 'Decide what sellers get for what they pay.',
  },
  {
    path: 'commissions/seller-plans/move-sellers-to-a-plan',
    label: 'Move sellers to a plan',
    hint: 'Change plans for a group, with fair notice.',
  },
];

/** Who is on which plan and who moved lately. */
@Component({
  selector: 'commissions-plan-adoption-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PlanRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './plan-adoption-page.html',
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
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class PlanAdoptionPage {
  private readonly store = inject(SellerPlansStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    offered: this.store.count({ status: 'offered' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Plan adoption',
      description: 'Who is on which plan and who moved lately.',
      isPrivate: true,
    }));
  }
}
