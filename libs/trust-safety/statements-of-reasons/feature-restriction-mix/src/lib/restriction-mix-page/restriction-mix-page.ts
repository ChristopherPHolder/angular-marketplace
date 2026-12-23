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
import { DocumentRow } from '@marketplace/entities/document/ui';
import { StatementsOfReasonsStore } from '@marketplace/trust-safety/statements-of-reasons/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'final', label: 'Final' },
  { status: 'expired', label: 'Expired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'trust-safety/statements-of-reasons',
    label: 'Statements of reasons',
    hint: 'Every statement written, sent or waiting.',
  },
  {
    path: 'trust-safety/statements-of-reasons/write-a-statement',
    label: 'Write a statement',
    hint: 'State the facts and the rule, in words the person understands.',
  },
  {
    path: 'trust-safety/statements-of-reasons/template-a-statement',
    label: 'Template a statement',
    hint: 'Good wording written once saves time later.',
  },
];

/** Which restrictions we use, and how often a machine found the cause. */
@Component({
  selector: 'trust-safety-restriction-mix-page',
  imports: [
    DocumentRow,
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
  templateUrl: './restriction-mix-page.html',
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
export class RestrictionMixPage {
  private readonly store = inject(StatementsOfReasonsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    final: this.store.count({ status: 'final' }),
    expired: this.store.count({ status: 'expired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Restriction mix',
      description:
        'Which restrictions we use, and how often a machine found the cause.',
      isPrivate: true,
    }));
  }
}
