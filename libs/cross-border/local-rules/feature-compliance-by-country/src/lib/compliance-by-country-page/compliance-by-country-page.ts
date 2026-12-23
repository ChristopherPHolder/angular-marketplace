import { Component, computed, inject } from '@angular/core';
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
import { LocalRulesStore } from '@marketplace/cross-border/local-rules/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { MarketCard } from '@marketplace/entities/market/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'cross-border/local-rules',
    label: 'Local selling rules',
    hint: 'What each country asks of a seller.',
  },
  {
    path: 'cross-border/local-rules/record-a-local-rule',
    label: 'Record a local rule',
    hint: 'Write down what you learnt, so it stays learnt.',
  },
  {
    path: 'cross-border/local-rules/assess-a-new-market',
    label: 'Assess a new market',
    hint: 'Find the surprises before the first order.',
  },
];

/** Where we follow the rules, and where work is left. */
@Component({
  selector: 'cross-border-compliance-by-country-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketCard,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './compliance-by-country-page.html',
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
export class ComplianceByCountryPage {
  private readonly store = inject(LocalRulesStore);

  protected readonly markets = this.store.markets(() => REQUEST);
  protected readonly total = computed(() =>
    this.markets.hasValue() ? this.markets.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Compliance by country',
      description: 'Where we follow the rules, and where work is left.',
      isPrivate: true,
    }));
  }
}
