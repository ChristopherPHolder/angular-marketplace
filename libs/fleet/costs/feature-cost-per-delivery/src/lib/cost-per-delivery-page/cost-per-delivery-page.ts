import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { MetricRow } from '@marketplace/entities/metric/ui';
import { CostsStore } from '@marketplace/fleet/costs/data-access';

const REQUEST: ListRequest = { pageSize: 6 };

/** Fuel, wages and vehicles divided by what was delivered. */
@Component({
  selector: 'fleet-cost-per-delivery-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    MetricRow,
    NumberPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './cost-per-delivery-page.html',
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
    section {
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
export class CostPerDeliveryPage {
  private readonly store = inject(CostsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Cost per delivery',
      description: 'Fuel, wages and vehicles divided by what was delivered.',
      isPrivate: true,
    }));
  }
}
