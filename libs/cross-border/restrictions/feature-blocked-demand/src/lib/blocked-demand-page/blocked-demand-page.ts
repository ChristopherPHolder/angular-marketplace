import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { RestrictionsStore } from '@marketplace/cross-border/restrictions/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CategoryRow } from '@marketplace/entities/category/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'cross-border/restrictions',
    label: 'Trade restrictions',
    hint: 'Bans and licences by country.',
  },
  {
    path: 'cross-border/restrictions/add-a-restriction',
    label: 'Add a restriction',
    hint: 'Stop a sale before it becomes a problem.',
  },
  {
    path: 'cross-border/restrictions/request-a-license-check',
    label: 'Request a license check',
    hint: 'Ask before guessing whether you may sell it.',
  },
];

/** What buyers wanted and could not buy. */
@Component({
  selector: 'cross-border-blocked-demand-page',
  imports: [
    CategoryRow,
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
  templateUrl: './blocked-demand-page.html',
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
export class BlockedDemandPage {
  private readonly store = inject(RestrictionsStore);

  protected readonly categories = this.store.categories(() => REQUEST);
  protected readonly total = computed(() =>
    this.categories.hasValue() ? this.categories.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Blocked demand',
      description: 'What buyers wanted and could not buy.',
      isPrivate: true,
    }));
  }
}
