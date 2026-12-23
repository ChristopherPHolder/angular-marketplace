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
import { ArticleRow } from '@marketplace/entities/article/ui';
import { KnowledgeStore } from '@marketplace/helpdesk/knowledge/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'scheduled', label: 'Scheduled' },
  { status: 'published', label: 'Online' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'helpdesk/knowledge',
    label: 'Knowledge articles',
    hint: 'Every help text, with its state.',
  },
  {
    path: 'helpdesk/knowledge/draft-an-article',
    label: 'Draft an article',
    hint: 'Write down an answer so nobody has to ask again.',
  },
  {
    path: 'helpdesk/knowledge/flag-an-outdated-article',
    label: 'Flag an outdated article',
    hint: 'Tell the editors that a text is no longer right.',
  },
];

/** How many questions an article answered before a ticket was opened. */
@Component({
  selector: 'helpdesk-deflection-page',
  imports: [
    ArticleRow,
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
  templateUrl: './deflection-page.html',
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
export class DeflectionPage {
  private readonly store = inject(KnowledgeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    scheduled: this.store.count({ status: 'scheduled' }),
    published: this.store.count({ status: 'published' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Deflection',
      description:
        'How many questions an article answered before a ticket was opened.',
      isPrivate: true,
    }));
  }
}
