import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PartnerRow } from '@marketplace/entities/partner/ui';
import { PaymentProvidersStore } from '@marketplace/treasury/payment-providers/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'applied', label: 'Wants to join' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Paused' },
  { status: 'declined', label: 'Declined' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'treasury/payment-providers',
    label: 'Payment providers',
    hint: 'Providers in use.',
  },
  {
    path: 'treasury/payment-providers/add-a-payment-provider',
    label: 'Add a payment provider',
    hint: 'Bring a new way to pay.',
  },
  {
    path: 'treasury/payment-providers/change-payment-routing',
    label: 'Change payment routing',
    hint: 'Say which provider handles which payments.',
  },
];

/** What each provider takes. */
@Component({
  selector: 'treasury-provider-costs-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PartnerRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './provider-costs-page.html',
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
export class ProviderCostsPage {
  private readonly store = inject(PaymentProvidersStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    applied: this.store.count({ status: 'applied' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
    declined: this.store.count({ status: 'declined' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Provider costs',
      description: 'What each provider takes.',
      isPrivate: true,
    }));
  }
}
