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
import { ConversationRow } from '@marketplace/entities/conversation/ui';
import { AccountContactsStore } from '@marketplace/organization/account-contacts/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'organization/account-contacts',
    label: 'Account contacts',
    hint: 'Who to call for orders, bills and problems.',
  },
  {
    path: 'organization/account-contacts/add-a-contact',
    label: 'Add a contact',
    hint: 'Tell us whom to reach for what.',
  },
  {
    path: 'organization/account-contacts/message-an-account-team',
    label: 'Message an account team',
    hint: 'Ask the people who know your account.',
  },
];

/** Recent conversations and open points with your account team. */
@Component({
  selector: 'organization-relationship-overview-page',
  imports: [
    ConversationRow,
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
  templateUrl: './relationship-overview-page.html',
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
export class RelationshipOverviewPage {
  private readonly store = inject(AccountContactsStore);

  protected readonly conversations = this.store.conversations(() => REQUEST);
  protected readonly total = computed(() =>
    this.conversations.hasValue()
      ? this.conversations.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Relationship overview',
      description:
        'Recent conversations and open points with your account team.',
      isPrivate: true,
    }));
  }
}
