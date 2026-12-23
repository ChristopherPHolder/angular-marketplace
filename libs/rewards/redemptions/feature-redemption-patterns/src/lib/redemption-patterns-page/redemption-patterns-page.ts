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
import { RedemptionsStore } from '@marketplace/rewards/redemptions/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/redemptions',
    label: 'Redemptions',
    hint: 'Each exchange, with its state and value.',
  },
  {
    path: 'rewards/redemptions/reverse-a-redemption',
    label: 'Reverse a redemption',
    hint: 'Undo an exchange that shouldn’t have happened.',
  },
  {
    path: 'rewards/redemptions/set-redemption-limits',
    label: 'Set redemption limits',
    hint: 'Keep one busy account from emptying the shelf.',
  },
];

/** When members spend, and on what. */
@Component({
  selector: 'rewards-redemption-patterns-page',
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
  templateUrl: './redemption-patterns-page.html',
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
export class RedemptionPatternsPage {
  private readonly store = inject(RedemptionsStore);

  protected readonly rewards = this.store.rewards(() => REQUEST);
  protected readonly total = computed(() =>
    this.rewards.hasValue() ? this.rewards.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Redemption patterns',
      description: 'When members spend, and on what.',
      isPrivate: true,
    }));
  }
}
