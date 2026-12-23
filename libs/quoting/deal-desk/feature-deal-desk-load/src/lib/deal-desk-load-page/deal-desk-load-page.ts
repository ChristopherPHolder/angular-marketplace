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
import { ApprovalRuleRow } from '@marketplace/entities/approval-rule/ui';
import { DealDeskStore } from '@marketplace/quoting/deal-desk/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'quoting/deal-desk',
    label: 'Deal requests',
    hint: 'Deals waiting for the desk, oldest first.',
  },
  {
    path: 'quoting/deal-desk/submit-a-deal',
    label: 'Submit a deal',
    hint: 'Ask for terms outside the usual rules.',
  },
  {
    path: 'quoting/deal-desk/decide-on-a-deal',
    label: 'Decide on a deal',
    hint: 'Approve, change or refuse.',
  },
];

/** Volume, waiting time and who decides. */
@Component({
  selector: 'quoting-deal-desk-load-page',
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
  templateUrl: './deal-desk-load-page.html',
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
export class DealDeskLoadPage {
  private readonly store = inject(DealDeskStore);

  protected readonly approvalRules = this.store.approvalRules(() => REQUEST);
  protected readonly total = computed(() =>
    this.approvalRules.hasValue()
      ? this.approvalRules.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Deal desk load',
      description: 'Volume, waiting time and who decides.',
      isPrivate: true,
    }));
  }
}
