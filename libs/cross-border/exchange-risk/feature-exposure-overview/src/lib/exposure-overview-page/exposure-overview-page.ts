import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ExchangeRiskStore } from '@marketplace/cross-border/exchange-risk/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { MetricRow } from '@marketplace/entities/metric/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'cross-border/exchange-risk',
    label: 'Currency positions',
    hint: 'Money moved in foreign currencies.',
  },
  {
    path: 'cross-border/exchange-risk/record-a-hedge',
    label: 'Record a hedge',
    hint: 'Fix a rate today for money due later.',
  },
  {
    path: 'cross-border/exchange-risk/set-a-settlement-currency',
    label: 'Set a settlement currency',
    hint: 'Choose what sellers are paid in.',
  },
];

/** What is at risk in each currency. */
@Component({
  selector: 'cross-border-exposure-overview-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    MetricRow,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './exposure-overview-page.html',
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
export class ExposureOverviewPage {
  private readonly store = inject(ExchangeRiskStore);

  protected readonly metrics = this.store.metrics(() => REQUEST);
  protected readonly total = computed(() =>
    this.metrics.hasValue() ? this.metrics.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Exposure overview',
      description: 'What is at risk in each currency.',
      isPrivate: true,
    }));
  }
}
