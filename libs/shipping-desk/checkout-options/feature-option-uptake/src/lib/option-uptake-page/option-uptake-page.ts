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
import { CarrierRow } from '@marketplace/entities/carrier/ui';
import { CheckoutOptionsStore } from '@marketplace/shipping-desk/checkout-options/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/checkout-options',
    label: 'Delivery options',
    hint: 'What checkout offers, and when.',
  },
  {
    path: 'shipping-desk/checkout-options/create-a-delivery-option',
    label: 'Create a delivery option',
    hint: 'A promise you can keep, at a price you can name.',
  },
  {
    path: 'shipping-desk/checkout-options/order-options-at-checkout',
    label: 'Order options at checkout',
    hint: 'What comes first is chosen most.',
  },
];

/** Which choices buyers take, and what they skip. */
@Component({
  selector: 'shipping-desk-option-uptake-page',
  imports: [
    CarrierRow,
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
  templateUrl: './option-uptake-page.html',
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
export class OptionUptakePage {
  private readonly store = inject(CheckoutOptionsStore);

  protected readonly carriers = this.store.carriers(() => REQUEST);
  protected readonly total = computed(() =>
    this.carriers.hasValue() ? this.carriers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Option uptake',
      description: 'Which choices buyers take, and what they skip.',
      isPrivate: true,
    }));
  }
}
