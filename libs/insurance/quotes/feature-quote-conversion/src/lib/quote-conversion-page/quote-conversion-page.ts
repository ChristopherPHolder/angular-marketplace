import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CoverRow } from '@marketplace/entities/cover/ui';
import { QuotesStore } from '@marketplace/insurance/quotes/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/quotes',
    label: 'Cover quotes',
    hint: 'Offers made and their answers.',
  },
  {
    path: 'insurance/quotes/quote-a-cover',
    label: 'Quote a cover',
    hint: 'A price before a promise.',
  },
  {
    path: 'insurance/quotes/adjust-a-premium',
    label: 'Adjust a premium',
    hint: 'When new facts change the risk.',
  },
];

/** How many offers become policies. */
@Component({
  selector: 'insurance-quote-conversion-page',
  imports: [
    CoverRow,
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
  templateUrl: './quote-conversion-page.html',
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
export class QuoteConversionPage {
  private readonly store = inject(QuotesStore);

  protected readonly covers = this.store.covers(() => REQUEST);
  protected readonly total = computed(() =>
    this.covers.hasValue() ? this.covers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Quote conversion',
      description: 'How many offers become policies.',
      isPrivate: true,
    }));
  }
}
