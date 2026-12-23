import { Component, inject } from '@angular/core';
import { AssistantStore } from '@marketplace/communication/assistant/data-access';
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
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ConversationCard } from '@marketplace/entities/conversation/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'archived', label: 'Archived' },
  { status: 'blocked', label: 'Blocked' },
] as const;

/**
 * It knows your orders and our rules. A person takes over whenever you say so.
 */
@Component({
  selector: 'communication-assistant-page',
  imports: [
    Arrangement,
    ConversationCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './assistant-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    section {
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
export class AssistantPage {
  private readonly store = inject(AssistantStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    archived: this.store.count({ status: 'archived' }),
    blocked: this.store.count({ status: 'blocked' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Assistant',
      description:
        'It knows your orders and our rules. A person takes over whenever you say so.',
    }));
  }
}
