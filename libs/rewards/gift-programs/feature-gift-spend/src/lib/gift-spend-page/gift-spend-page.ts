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
import { RewardRow } from '@marketplace/entities/reward/ui';
import { GiftProgramsStore } from '@marketplace/rewards/gift-programs/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/gift-programs',
    label: 'Corporate gift programs',
    hint: 'Companies with a budget for rewarding others.',
  },
  {
    path: 'rewards/gift-programs/set-up-a-gift-program',
    label: 'Set up a gift program',
    hint: 'Let your company give without choosing for each person.',
  },
  {
    path: 'rewards/gift-programs/send-gifts-in-bulk',
    label: 'Send gifts in bulk',
    hint: 'One list, many presents.',
  },
];

/** What was spent and what is still open. */
@Component({
  selector: 'rewards-gift-spend-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RewardRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './gift-spend-page.html',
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
export class GiftSpendPage {
  private readonly store = inject(GiftProgramsStore);

  protected readonly rewards = this.store.rewards(() => REQUEST);
  protected readonly total = computed(() =>
    this.rewards.hasValue() ? this.rewards.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Gift spend',
      description: 'What was spent and what is still open.',
      isPrivate: true,
    }));
  }
}
