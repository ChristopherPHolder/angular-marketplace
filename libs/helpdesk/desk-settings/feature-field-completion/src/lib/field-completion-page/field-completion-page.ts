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
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import { DeskSettingsStore } from '@marketplace/helpdesk/desk-settings/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'testing', label: 'Being tried' },
  { status: 'live', label: 'Live' },
  { status: 'off', label: 'Switched off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'helpdesk/desk-settings',
    label: 'Ticket forms',
    hint: 'The forms and rules in use.',
  },
  {
    path: 'helpdesk/desk-settings/build-a-ticket-form',
    label: 'Build a ticket form',
    hint: 'Ask the right questions before the ticket is opened.',
  },
  {
    path: 'helpdesk/desk-settings/add-a-ticket-rule',
    label: 'Add a ticket rule',
    hint: 'Set urgency or queue by itself when a ticket matches.',
  },
];

/** Which questions people answer, and which they skip. */
@Component({
  selector: 'helpdesk-field-completion-page',
  imports: [
    BusinessRuleRow,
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
  templateUrl: './field-completion-page.html',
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
export class FieldCompletionPage {
  private readonly store = inject(DeskSettingsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    testing: this.store.count({ status: 'testing' }),
    live: this.store.count({ status: 'live' }),
    off: this.store.count({ status: 'off' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Field completion',
      description: 'Which questions people answer, and which they skip.',
      isPrivate: true,
    }));
  }
}
