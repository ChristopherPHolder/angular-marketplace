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
import { PartnerRewardsStore } from '@marketplace/rewards/partner-rewards/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/partner-rewards',
    label: 'Reward partners',
    hint: 'Who accepts and issues our points.',
  },
  {
    path: 'rewards/partner-rewards/add-a-reward-partner',
    label: 'Add a reward partner',
    hint: 'Invite a firm whose customers match ours.',
  },
  {
    path: 'rewards/partner-rewards/settle-with-a-partner',
    label: 'Settle with a partner',
    hint: 'Square what each side owes for a period.',
  },
];

/** Points that moved to and from partners. */
@Component({
  selector: 'rewards-partner-exchange-page',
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
  templateUrl: './partner-exchange-page.html',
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
export class PartnerExchangePage {
  private readonly store = inject(PartnerRewardsStore);

  protected readonly rewards = this.store.rewards(() => REQUEST);
  protected readonly total = computed(() =>
    this.rewards.hasValue() ? this.rewards.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Partner exchange',
      description: 'Points that moved to and from partners.',
      isPrivate: true,
    }));
  }
}
