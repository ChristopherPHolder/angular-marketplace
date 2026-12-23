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
import { MetricRow } from '@marketplace/entities/metric/ui';
import { MetricDefinitionsStore } from '@marketplace/reporting/metric-definitions/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'reporting/metric-definitions',
    label: 'Defined figures',
    hint: 'Figures with their definitions.',
  },
  {
    path: 'reporting/metric-definitions/define-a-figure',
    label: 'Define a figure',
    hint: 'Write down what counts, so two reports agree.',
  },
  {
    path: 'reporting/metric-definitions/propose-a-change-to-a-figure',
    label: 'Propose a change to a figure',
    hint: 'A changed definition changes history, so explain it.',
  },
];

/** Which reports use which figure. */
@Component({
  selector: 'reporting-figure-usage-page',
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
  templateUrl: './figure-usage-page.html',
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
export class FigureUsagePage {
  private readonly store = inject(MetricDefinitionsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Figure usage',
      description: 'Which reports use which figure.',
      isPrivate: true,
    }));
  }
}
