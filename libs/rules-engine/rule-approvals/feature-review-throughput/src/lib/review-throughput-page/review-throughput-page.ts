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
import { ApprovalRuleRow } from '@marketplace/entities/approval-rule/ui';
import { RuleApprovalsStore } from '@marketplace/rules-engine/rule-approvals/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'active', label: 'In force' },
  { status: 'paused', label: 'Paused' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rules-engine/rule-approvals',
    label: 'Rules awaiting approval',
    hint: 'Changes waiting for somebody to say yes.',
  },
  {
    path: 'rules-engine/rule-approvals/submit-a-rule-change',
    label: 'Submit a rule change',
    hint: 'Explain the change, so the reviewer doesn’t have to guess.',
  },
  {
    path: 'rules-engine/rule-approvals/comment-on-a-rule',
    label: 'Comment on a rule',
    hint: 'Ask or warn, without changing anything.',
  },
];

/** How long changes wait, and where they get stuck. */
@Component({
  selector: 'rules-engine-review-throughput-page',
  imports: [
    ApprovalRuleRow,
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
  templateUrl: './review-throughput-page.html',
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
export class ReviewThroughputPage {
  private readonly store = inject(RuleApprovalsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Review throughput',
      description: 'How long changes wait, and where they get stuck.',
      isPrivate: true,
    }));
  }
}
