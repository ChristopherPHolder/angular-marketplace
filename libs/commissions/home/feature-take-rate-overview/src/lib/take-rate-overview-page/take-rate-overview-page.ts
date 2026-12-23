import { Component, inject } from '@angular/core';
import { HomeStore } from '@marketplace/commissions/home/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'testing', label: 'Being tried' },
  { status: 'live', label: 'Live' },
  { status: 'off', label: 'Switched off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/home',
    label: 'Commission lines',
    hint: 'Each rule that takes a share, and what it applies to.',
  },
  {
    path: 'commissions/home/adjust-a-commission',
    label: 'Adjust a commission',
    hint: 'Fix one amount without touching the rule.',
  },
  {
    path: 'commissions/home/correct-commissions-in-bulk',
    label: 'Correct commissions in bulk',
    hint: 'When a rate was wrong, repair every sale it touched.',
  },
];

/** What we keep of every hundred euro, and where it differs. */
@Component({
  selector: 'commissions-take-rate-overview-page',
  imports: [
    BusinessRuleRow,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './take-rate-overview-page.html',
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
export class TakeRateOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    testing: this.store.count({ status: 'testing' }),
    live: this.store.count({ status: 'live' }),
    off: this.store.count({ status: 'off' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Take rate overview',
      description: 'What we keep of every hundred euro, and where it differs.',
      isPrivate: true,
    }));
  }
}
