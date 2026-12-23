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
import { TrialsStore } from '@marketplace/recurring/trials/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'trial', label: 'Trying it' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Paused' },
  { status: 'overdue', label: 'Payment failed' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'recurring/trials',
    label: 'Free trials',
    hint: 'Trials running and ending soon.',
  },
  {
    path: 'recurring/trials/set-up-a-trial',
    label: 'Set up a trial',
    hint: 'Decide how trials work.',
  },
  {
    path: 'recurring/trials/extend-a-trial',
    label: 'Extend a trial',
    hint: 'Give somebody more time to decide.',
  },
];

/** From sign-up to paying. */
@Component({
  selector: 'recurring-trial-funnel-page',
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
  templateUrl: './trial-funnel-page.html',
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
export class TrialFunnelPage {
  private readonly store = inject(TrialsStore);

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
      title: 'Trial funnel',
      description: 'From sign-up to paying.',
      isPrivate: true,
    }));
  }
}
