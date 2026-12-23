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
import { OrderRow } from '@marketplace/entities/order/ui';
import { OrderConversionStore } from '@marketplace/quoting/order-conversion/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'quoting/order-conversion',
    label: 'Accepted quotes',
    hint: 'Accepted offers not yet turned into orders.',
  },
  {
    path: 'quoting/order-conversion/convert-to-an-order',
    label: 'Convert to an order',
    hint: 'Turn the accepted offer into something to deliver.',
  },
  {
    path: 'quoting/order-conversion/fix-conversion-errors',
    label: 'Fix conversion errors',
    hint: 'Correct what stopped an order.',
  },
];

/** From accepted quote to placed order. */
@Component({
  selector: 'quoting-conversion-funnel-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    OrderRow,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './conversion-funnel-page.html',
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
export class ConversionFunnelPage {
  private readonly store = inject(OrderConversionStore);

  protected readonly orders = this.store.orders(() => REQUEST);
  protected readonly total = computed(() =>
    this.orders.hasValue() ? this.orders.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Conversion funnel',
      description: 'From accepted quote to placed order.',
      isPrivate: true,
    }));
  }
}
