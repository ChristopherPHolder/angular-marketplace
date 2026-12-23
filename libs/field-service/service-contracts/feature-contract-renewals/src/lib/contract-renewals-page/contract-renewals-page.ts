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
import { ContractRow } from '@marketplace/entities/contract/ui';
import { ServiceContractsStore } from '@marketplace/field-service/service-contracts/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'Being agreed' },
  { status: 'signed', label: 'Signed' },
  { status: 'ended', label: 'Ended' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'field-service/service-contracts',
    label: 'Service contracts',
    hint: 'Contracts running and ending.',
  },
  {
    path: 'field-service/service-contracts/sell-a-service-contract',
    label: 'Sell a service contract',
    hint: "Offer regular care for a customer's installation.",
  },
  {
    path: 'field-service/service-contracts/log-an-entitlement-visit',
    label: 'Log an entitlement visit',
    hint: 'Count a visit the contract covers.',
  },
];

/** Which contracts end soon. */
@Component({
  selector: 'field-service-contract-renewals-page',
  imports: [
    ContractRow,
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
  templateUrl: './contract-renewals-page.html',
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
export class ContractRenewalsPage {
  private readonly store = inject(ServiceContractsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    signed: this.store.count({ status: 'signed' }),
    ended: this.store.count({ status: 'ended' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Contract renewals',
      description: 'Which contracts end soon.',
      isPrivate: true,
    }));
  }
}
