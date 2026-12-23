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
import { ImportTaxesStore } from '@marketplace/cross-border/import-taxes/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { MarketCard } from '@marketplace/entities/market/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'cross-border/import-taxes',
    label: 'Import tax returns',
    hint: 'What was booked for each country.',
  },
  {
    path: 'cross-border/import-taxes/file-an-import-tax-return',
    label: 'File an import tax return',
    hint: 'One period, one country, one return.',
  },
  {
    path: 'cross-border/import-taxes/register-for-a-tax',
    label: 'Register for a tax',
    hint: 'Register before the threshold, not after.',
  },
];

/** Tax collected and tax paid, per country. */
@Component({
  selector: 'cross-border-tax-by-country-page',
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
  templateUrl: './tax-by-country-page.html',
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
export class TaxByCountryPage {
  private readonly store = inject(ImportTaxesStore);

  protected readonly markets = this.store.markets(() => REQUEST);
  protected readonly total = computed(() =>
    this.markets.hasValue() ? this.markets.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Tax by country',
      description: 'Tax collected and tax paid, per country.',
      isPrivate: true,
    }));
  }
}
