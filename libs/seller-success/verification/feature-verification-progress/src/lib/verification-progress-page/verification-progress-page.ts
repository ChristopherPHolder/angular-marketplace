import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { SellerCard } from '@marketplace/entities/seller/ui';
import { VerificationStore } from '@marketplace/seller-success/verification/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-success/verification',
    label: 'Verification steps',
    hint: 'What still needs proof.',
  },
  {
    path: 'seller-success/verification/submit-business-proof',
    label: 'Submit business proof',
    hint: 'Upload a document that proves your business.',
  },
  {
    path: 'seller-success/verification/update-ownership-details',
    label: 'Update ownership details',
    hint: 'Tell us who owns the business.',
  },
];

/** How far you are and what holds payouts. */
@Component({
  selector: 'seller-success-verification-progress-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    SellerCard,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './verification-progress-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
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
export class VerificationProgressPage {
  private readonly store = inject(VerificationStore);

  protected readonly sellers = this.store.sellers(() => REQUEST);
  protected readonly total = computed(() =>
    this.sellers.hasValue() ? this.sellers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Verification progress',
      description: 'How far you are and what holds payouts.',
      isPrivate: true,
    }));
  }
}
