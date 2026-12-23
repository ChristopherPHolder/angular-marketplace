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
import { QuotasStore } from '@marketplace/quoting/quotas/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'quoting/quotas',
    label: 'Sales quotas',
    hint: 'Targets and progress for every person.',
  },
  {
    path: 'quoting/quotas/set-a-quota',
    label: 'Set a quota',
    hint: 'Give a person or team a target.',
  },
];

/** Who is ahead and who needs help. */
@Component({
  selector: 'quoting-quota-attainment-page',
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
  templateUrl: './quota-attainment-page.html',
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
export class QuotaAttainmentPage {
  private readonly store = inject(QuotasStore);

  protected readonly users = this.store.users(() => REQUEST);
  protected readonly total = computed(() =>
    this.users.hasValue() ? this.users.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Quota attainment',
      description: 'Who is ahead and who needs help.',
      isPrivate: true,
    }));
  }
}
