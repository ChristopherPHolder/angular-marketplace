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
import { BirthdaysStore } from '@marketplace/rewards/birthdays/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/birthdays',
    label: 'Milestone rewards',
    hint: 'Presents for birthdays and anniversaries.',
  },
  {
    path: 'rewards/birthdays/create-a-milestone-reward',
    label: 'Create a milestone reward',
    hint: 'Choose an occasion and a present.',
  },
  {
    path: 'rewards/birthdays/exclude-members',
    label: 'Exclude members',
    hint: 'Some people would rather not be reminded.',
  },
];

/** How many open and use their present. */
@Component({
  selector: 'rewards-milestone-uptake-page',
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
  templateUrl: './milestone-uptake-page.html',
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
export class MilestoneUptakePage {
  private readonly store = inject(BirthdaysStore);

  protected readonly users = this.store.users(() => REQUEST);
  protected readonly total = computed(() =>
    this.users.hasValue() ? this.users.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Milestone uptake',
      description: 'How many open and use their present.',
      isPrivate: true,
    }));
  }
}
