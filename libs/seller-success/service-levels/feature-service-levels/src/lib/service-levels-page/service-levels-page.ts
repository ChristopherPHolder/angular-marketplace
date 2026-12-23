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
import { ServiceLevelsStore } from '@marketplace/seller-success/service-levels/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-success/service-levels',
    label: 'Late orders report',
    hint: 'Orders that missed their ship date.',
  },
  {
    path: 'seller-success/service-levels/explain-a-late-order',
    label: 'Explain a late order',
    hint: 'Tell us why an order was late.',
  },
  {
    path: 'seller-success/service-levels/set-handling-times',
    label: 'Set handling times',
    hint: 'How long you need before sending.',
  },
];

/** On-time shipping, response time and cancellations. */
@Component({
  selector: 'seller-success-service-levels-page',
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
  templateUrl: './service-levels-page.html',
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
export class ServiceLevelsPage {
  private readonly store = inject(ServiceLevelsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Service levels',
      description: 'On-time shipping, response time and cancellations.',
      isPrivate: true,
    }));
  }
}
