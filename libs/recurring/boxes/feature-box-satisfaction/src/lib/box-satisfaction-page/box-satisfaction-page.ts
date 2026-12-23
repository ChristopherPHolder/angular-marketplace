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
import { SubscriptionRow } from '@marketplace/entities/subscription/ui';
import { BoxesStore } from '@marketplace/recurring/boxes/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'trial', label: 'Trying it' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Paused' },
  { status: 'overdue', label: 'Payment failed' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'recurring/boxes',
    label: 'Subscription boxes',
    hint: 'Box subscriptions and their state.',
  },
  {
    path: 'recurring/boxes/plan-a-box-edition',
    label: 'Plan a box edition',
    hint: 'Choose the theme and contents of the next box.',
  },
  {
    path: 'recurring/boxes/choose-box-contents',
    label: 'Choose box contents',
    hint: 'Swap an item before the deadline.',
  },
];

/** How people rated past editions. */
@Component({
  selector: 'recurring-box-satisfaction-page',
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
  templateUrl: './box-satisfaction-page.html',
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
export class BoxSatisfactionPage {
  private readonly store = inject(BoxesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    trial: this.store.count({ status: 'trial' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
    overdue: this.store.count({ status: 'overdue' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Box satisfaction',
      description: 'How people rated past editions.',
      isPrivate: true,
    }));
  }
}
