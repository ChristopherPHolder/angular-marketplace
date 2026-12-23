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
import { FreightAuditStore } from '@marketplace/shipping-desk/freight-audit/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/freight-audit',
    label: 'Carrier invoices',
    hint: 'Bills from carriers and their state.',
  },
  {
    path: 'shipping-desk/freight-audit/dispute-a-surcharge',
    label: 'Dispute a surcharge',
    hint: 'Pay what was agreed, question the rest.',
  },
  {
    path: 'shipping-desk/freight-audit/set-audit-rules',
    label: 'Set audit rules',
    hint: 'Let the machine find the odd lines.',
  },
];

/** How often carriers bill what they quoted. */
@Component({
  selector: 'shipping-desk-billing-accuracy-page',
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
  templateUrl: './billing-accuracy-page.html',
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
export class BillingAccuracyPage {
  private readonly store = inject(FreightAuditStore);

  protected readonly carriers = this.store.carriers(() => REQUEST);
  protected readonly total = computed(() =>
    this.carriers.hasValue() ? this.carriers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Billing accuracy',
      description: 'How often carriers bill what they quoted.',
      isPrivate: true,
    }));
  }
}
