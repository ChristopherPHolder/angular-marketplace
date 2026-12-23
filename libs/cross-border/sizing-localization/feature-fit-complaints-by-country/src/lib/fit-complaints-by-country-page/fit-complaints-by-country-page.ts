import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { SizingLocalizationStore } from '@marketplace/cross-border/sizing-localization/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CategoryRow } from '@marketplace/entities/category/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'cross-border/sizing-localization',
    label: 'Size conversions',
    hint: 'Charts from one country’s sizes to another’s.',
  },
  {
    path: 'cross-border/sizing-localization/add-a-conversion',
    label: 'Add a conversion',
    hint: 'So a medium there is a medium here.',
  },
  {
    path: 'cross-border/sizing-localization/test-a-conversion',
    label: 'Test a conversion',
    hint: 'Try one size before buyers do.',
  },
];

/** Where sizes disappoint most. */
@Component({
  selector: 'cross-border-fit-complaints-by-country-page',
  imports: [
    CategoryRow,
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
  templateUrl: './fit-complaints-by-country-page.html',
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
export class FitComplaintsByCountryPage {
  private readonly store = inject(SizingLocalizationStore);

  protected readonly categories = this.store.categories(() => REQUEST);
  protected readonly total = computed(() =>
    this.categories.hasValue() ? this.categories.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Fit complaints by country',
      description: 'Where sizes disappoint most.',
      isPrivate: true,
    }));
  }
}
