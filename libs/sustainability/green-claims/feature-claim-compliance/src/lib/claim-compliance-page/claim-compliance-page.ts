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
import { CertificateRow } from '@marketplace/entities/certificate/ui';
import { GreenClaimsStore } from '@marketplace/sustainability/green-claims/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'pending', label: 'To check' },
  { status: 'valid', label: 'Valid' },
  { status: 'expired', label: 'Expired' },
  { status: 'revoked', label: 'Withdrawn' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'sustainability/green-claims',
    label: 'Environmental claims',
    hint: 'Claims made, and their proof.',
  },
  {
    path: 'sustainability/green-claims/substantiate-a-claim',
    label: 'Substantiate a claim',
    hint: 'Attach proof before a green word goes on a listing.',
  },
  {
    path: 'sustainability/green-claims/withdraw-a-claim',
    label: 'Withdraw a claim',
    hint: 'Remove a claim that no longer holds.',
  },
];

/** Which claims lack proof or are running out. */
@Component({
  selector: 'sustainability-claim-compliance-page',
  imports: [
    CertificateRow,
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
  templateUrl: './claim-compliance-page.html',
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
export class ClaimCompliancePage {
  private readonly store = inject(GreenClaimsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    pending: this.store.count({ status: 'pending' }),
    valid: this.store.count({ status: 'valid' }),
    expired: this.store.count({ status: 'expired' }),
    revoked: this.store.count({ status: 'revoked' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Claim compliance',
      description: 'Which claims lack proof or are running out.',
      isPrivate: true,
    }));
  }
}
