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
import { HomeStore } from '@marketplace/rewards/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/home',
    label: 'Reward members',
    hint: 'Who collects, how much they hold and when it lapses.',
  },
  {
    path: 'rewards/home/credit-points-by-hand',
    label: 'Credit points by hand',
    hint: 'Make good on something the system missed.',
  },
  {
    path: 'rewards/home/expire-points-in-bulk',
    label: 'Expire points in bulk',
    hint: 'Clear old points, with warning given first.',
  },
];

/** Members, points issued and points used. */
@Component({
  selector: 'rewards-program-overview-page',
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
  templateUrl: './program-overview-page.html',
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
export class ProgramOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly rewards = this.store.rewards(() => REQUEST);
  protected readonly total = computed(() =>
    this.rewards.hasValue() ? this.rewards.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Program overview',
      description: 'Members, points issued and points used.',
      isPrivate: true,
    }));
  }
}
