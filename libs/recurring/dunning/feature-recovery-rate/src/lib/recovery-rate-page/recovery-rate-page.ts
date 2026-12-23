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
import { SubscriptionRow } from '@marketplace/entities/subscription/ui';
import { DunningStore } from '@marketplace/recurring/dunning/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'recurring/dunning',
    label: 'Failed renewals',
    hint: 'Payments that did not go through.',
  },
  {
    path: 'recurring/dunning/write-a-dunning-schedule',
    label: 'Write a dunning schedule',
    hint: 'Say when to retry and when to write.',
  },
  {
    path: 'recurring/dunning/offer-a-payment-pause',
    label: 'Offer a payment pause',
    hint: 'Keep a customer who cannot pay right now.',
  },
];

/** How much failed money is won back. */
@Component({
  selector: 'recurring-recovery-rate-page',
  imports: [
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
    SubscriptionRow,
    TextPipe,
  ],
  templateUrl: './recovery-rate-page.html',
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
export class RecoveryRatePage {
  private readonly store = inject(DunningStore);

  protected readonly subscriptions = this.store.subscriptions(() => REQUEST);
  protected readonly total = computed(() =>
    this.subscriptions.hasValue()
      ? this.subscriptions.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Recovery rate',
      description: 'How much failed money is won back.',
      isPrivate: true,
    }));
  }
}
