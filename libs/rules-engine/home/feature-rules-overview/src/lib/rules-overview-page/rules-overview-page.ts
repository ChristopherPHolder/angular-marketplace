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
import { ReleaseRow } from '@marketplace/entities/release/ui';
import { HomeStore } from '@marketplace/rules-engine/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rules-engine/home',
    label: 'Rule sets',
    hint: 'Rules that belong together and change together.',
  },
  {
    path: 'rules-engine/home/create-a-rule-set',
    label: 'Create a rule set',
    hint: 'Start a set for one decision the market has to make.',
  },
  {
    path: 'rules-engine/home/clone-a-rule-set',
    label: 'Clone a rule set',
    hint: 'Begin from a set that works, and adjust from there.',
  },
];

/** How many rules run, what changed lately, and what waits. */
@Component({
  selector: 'rules-engine-rules-overview-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ReleaseRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './rules-overview-page.html',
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
export class RulesOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly releases = this.store.releases(() => REQUEST);
  protected readonly total = computed(() =>
    this.releases.hasValue() ? this.releases.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Rules overview',
      description: 'How many rules run, what changed lately, and what waits.',
      isPrivate: true,
    }));
  }
}
