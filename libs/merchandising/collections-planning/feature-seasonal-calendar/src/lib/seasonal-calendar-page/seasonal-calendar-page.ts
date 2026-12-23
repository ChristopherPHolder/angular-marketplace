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
import { SeasonRow } from '@marketplace/entities/season/ui';
import { CollectionsPlanningStore } from '@marketplace/merchandising/collections-planning/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/collections-planning',
    label: 'Planned collections',
    hint: 'Collections being put together for later.',
  },
  {
    path: 'merchandising/collections-planning/plan-a-collection',
    label: 'Plan a collection',
    hint: 'Start a collection early, while there is still time to fill it.',
  },
  {
    path: 'merchandising/collections-planning/fill-a-collection-by-rules',
    label: 'Fill a collection by rules',
    hint: 'Let conditions choose the listings, instead of picking each one.',
  },
];

/** The seasons ahead, and what has to be ready for each. */
@Component({
  selector: 'merchandising-seasonal-calendar-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    SeasonRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './seasonal-calendar-page.html',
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
export class SeasonalCalendarPage {
  private readonly store = inject(CollectionsPlanningStore);

  protected readonly seasons = this.store.seasons(() => REQUEST);
  protected readonly total = computed(() =>
    this.seasons.hasValue() ? this.seasons.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Seasonal calendar',
      description: 'The seasons ahead, and what has to be ready for each.',
      isPrivate: true,
    }));
  }
}
