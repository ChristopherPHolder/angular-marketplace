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
import { MessageTemplateRow } from '@marketplace/entities/message-template/ui';
import { MacrosStore } from '@marketplace/helpdesk/macros/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'Waiting for approval' },
  { status: 'active', label: 'Being sent' },
  { status: 'paused', label: 'Paused' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'helpdesk/macros',
    label: 'Saved replies',
    hint: 'Ready answers, grouped by subject.',
  },
  {
    path: 'helpdesk/macros/write-a-saved-reply',
    label: 'Write a saved reply',
    hint: 'Turn an answer you keep typing into one click.',
  },
  {
    path: 'helpdesk/macros/organise-reply-folders',
    label: 'Organise reply folders',
    hint: 'Keep replies where agents will look for them.',
  },
];

/** Which replies help, and which nobody picks. */
@Component({
  selector: 'helpdesk-reply-usage-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    MessageTemplateRow,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './reply-usage-page.html',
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
export class ReplyUsagePage {
  private readonly store = inject(MacrosStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Reply usage',
      description: 'Which replies help, and which nobody picks.',
      isPrivate: true,
    }));
  }
}
