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
import { UserRow } from '@marketplace/entities/user/ui';
import { ApprovalRulesStore } from '@marketplace/organization/approval-rules/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'organization/approval-rules',
    label: 'Approval rules',
    hint: 'Every rule, what it covers and who approves.',
  },
  {
    path: 'organization/approval-rules/write-an-approval-rule',
    label: 'Write an approval rule',
    hint: 'Say when somebody has to agree, and who.',
  },
  {
    path: 'organization/approval-rules/test-an-approval-rule',
    label: 'Test an approval rule',
    hint: 'Try a made-up purchase before real ones depend on the rule.',
  },
];

/** The people a request passes on its way. */
@Component({
  selector: 'organization-approval-paths-page',
  imports: [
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
    UserRow,
  ],
  templateUrl: './approval-paths-page.html',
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
export class ApprovalPathsPage {
  private readonly store = inject(ApprovalRulesStore);

  protected readonly users = this.store.users(() => REQUEST);
  protected readonly total = computed(() =>
    this.users.hasValue() ? this.users.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Approval paths',
      description: 'The people a request passes on its way.',
      isPrivate: true,
    }));
  }
}
