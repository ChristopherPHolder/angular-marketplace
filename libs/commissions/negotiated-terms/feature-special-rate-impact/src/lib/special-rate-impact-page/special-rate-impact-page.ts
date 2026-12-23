import { Component, inject } from '@angular/core';
import { NegotiatedTermsStore } from '@marketplace/commissions/negotiated-terms/data-access';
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

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'Being agreed' },
  { status: 'signed', label: 'Signed' },
  { status: 'ended', label: 'Ended' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/negotiated-terms',
    label: 'Seller agreements',
    hint: 'Contracts with their own rates.',
  },
  {
    path: 'commissions/negotiated-terms/negotiate-seller-terms',
    label: 'Negotiate seller terms',
    hint: "Offer a rate that fits a seller's volume.",
  },
  {
    path: 'commissions/negotiated-terms/renew-seller-terms',
    label: 'Renew seller terms',
    hint: 'Look at what the seller did before you extend.',
  },
];

/** What special rates cost compared with the standard. */
@Component({
  selector: 'commissions-special-rate-impact-page',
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
  templateUrl: './special-rate-impact-page.html',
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
export class SpecialRateImpactPage {
  private readonly store = inject(NegotiatedTermsStore);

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
      title: 'Special rate impact',
      description: 'What special rates cost compared with the standard.',
      isPrivate: true,
    }));
  }
}
