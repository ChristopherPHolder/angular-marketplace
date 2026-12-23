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
import { TriggeredMessagesStore } from '@marketplace/personalization/triggered-messages/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'Waiting for approval' },
  { status: 'active', label: 'Being sent' },
  { status: 'paused', label: 'Paused' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'personalization/triggered-messages',
    label: 'Triggered messages',
    hint: 'Messages that send themselves.',
  },
  {
    path: 'personalization/triggered-messages/set-up-a-trigger',
    label: 'Set up a trigger',
    hint: 'When this happens, send that.',
  },
  {
    path: 'personalization/triggered-messages/set-sending-limits',
    label: 'Set sending limits',
    hint: 'Too many messages make people leave.',
  },
];

/** Sends, opens and sales for each trigger. */
@Component({
  selector: 'personalization-trigger-performance-page',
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
  templateUrl: './trigger-performance-page.html',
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
export class TriggerPerformancePage {
  private readonly store = inject(TriggeredMessagesStore);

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
      title: 'Trigger performance',
      description: 'Sends, opens and sales for each trigger.',
      isPrivate: true,
    }));
  }
}
