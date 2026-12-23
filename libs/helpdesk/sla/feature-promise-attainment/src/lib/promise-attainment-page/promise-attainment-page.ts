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
import { PolicyRow } from '@marketplace/entities/policy/ui';
import { SlaStore } from '@marketplace/helpdesk/sla/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'published', label: 'Published' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'helpdesk/sla',
    label: 'Service promises',
    hint: 'The promises we make, by urgency.',
  },
  {
    path: 'helpdesk/sla/define-a-service-promise',
    label: 'Define a service promise',
    hint: 'Say how soon a ticket is answered and solved.',
  },
  {
    path: 'helpdesk/sla/set-business-hours',
    label: 'Set business hours',
    hint: 'The clock of a promise runs only while the desk is open.',
  },
];

/** How often we kept our word. */
@Component({
  selector: 'helpdesk-promise-attainment-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PolicyRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './promise-attainment-page.html',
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
export class PromiseAttainmentPage {
  private readonly store = inject(SlaStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    published: this.store.count({ status: 'published' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Promise attainment',
      description: 'How often we kept our word.',
      isPrivate: true,
    }));
  }
}
