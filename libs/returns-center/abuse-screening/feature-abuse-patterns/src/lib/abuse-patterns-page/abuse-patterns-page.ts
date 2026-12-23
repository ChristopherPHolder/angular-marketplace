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
import { AbuseScreeningStore } from '@marketplace/returns-center/abuse-screening/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'returns-center/abuse-screening',
    label: 'Flagged returners',
    hint: 'Accounts with unusual return patterns.',
  },
  {
    path: 'returns-center/abuse-screening/review-a-flagged-return',
    label: 'Review a flagged return',
    hint: 'Look before you judge.',
  },
  {
    path: 'returns-center/abuse-screening/set-return-limits',
    label: 'Set return limits',
    hint: 'Slow down abuse without punishing honest buyers.',
  },
];

/** Signals that turn out right, and those that don’t. */
@Component({
  selector: 'returns-center-abuse-patterns-page',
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
  templateUrl: './abuse-patterns-page.html',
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
export class AbusePatternsPage {
  private readonly store = inject(AbuseScreeningStore);

  protected readonly users = this.store.users(() => REQUEST);
  protected readonly total = computed(() =>
    this.users.hasValue() ? this.users.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Abuse patterns',
      description: 'Signals that turn out right, and those that don’t.',
      isPrivate: true,
    }));
  }
}
