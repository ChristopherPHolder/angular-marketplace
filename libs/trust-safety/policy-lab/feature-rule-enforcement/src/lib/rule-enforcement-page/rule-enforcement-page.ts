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
import { PolicyLabStore } from '@marketplace/trust-safety/policy-lab/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'published', label: 'Published' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'trust-safety/policy-lab',
    label: 'Community rules',
    hint: 'Every rule in force or in discussion.',
  },
  {
    path: 'trust-safety/policy-lab/draft-a-community-rule',
    label: 'Draft a community rule',
    hint: 'Write the rule, then say what it is meant to stop.',
  },
  {
    path: 'trust-safety/policy-lab/consult-on-a-change',
    label: 'Consult on a change',
    hint: 'Ask sellers and buyers before a rule changes.',
  },
];

/** Which rules are broken most and how they are enforced. */
@Component({
  selector: 'trust-safety-rule-enforcement-page',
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
  templateUrl: './rule-enforcement-page.html',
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
export class RuleEnforcementPage {
  private readonly store = inject(PolicyLabStore);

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
      title: 'Rule enforcement',
      description: 'Which rules are broken most and how they are enforced.',
      isPrivate: true,
    }));
  }
}
