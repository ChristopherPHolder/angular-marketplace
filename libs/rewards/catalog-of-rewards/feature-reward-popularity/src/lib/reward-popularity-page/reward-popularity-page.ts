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
import { ItemRow } from '@marketplace/entities/item/ui';
import { CatalogOfRewardsStore } from '@marketplace/rewards/catalog-of-rewards/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/catalog-of-rewards',
    label: 'Rewards',
    hint: 'Everything members can exchange points for.',
  },
  {
    path: 'rewards/catalog-of-rewards/add-a-reward',
    label: 'Add a reward',
    hint: 'Put something new within reach of members.',
  },
  {
    path: 'rewards/catalog-of-rewards/restock-a-reward',
    label: 'Restock a reward',
    hint: 'Fill up a reward that ran out.',
  },
];

/** What members want, and what nobody touches. */
@Component({
  selector: 'rewards-reward-popularity-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ItemRow,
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
  templateUrl: './reward-popularity-page.html',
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
export class RewardPopularityPage {
  private readonly store = inject(CatalogOfRewardsStore);

  protected readonly items = this.store.items(() => REQUEST);
  protected readonly total = computed(() =>
    this.items.hasValue() ? this.items.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Reward popularity',
      description: 'What members want, and what nobody touches.',
      isPrivate: true,
    }));
  }
}
