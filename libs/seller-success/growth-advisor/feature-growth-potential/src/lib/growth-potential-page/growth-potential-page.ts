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
import { GoalRow } from '@marketplace/entities/goal/ui';
import { GrowthAdvisorStore } from '@marketplace/seller-success/growth-advisor/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-success/growth-advisor',
    label: 'Growth opportunities',
    hint: 'Listings with something to gain.',
  },
  {
    path: 'seller-success/growth-advisor/accept-a-suggestion',
    label: 'Accept a suggestion',
    hint: 'Turn a suggestion into a change.',
  },
  {
    path: 'seller-success/growth-advisor/dismiss-suggestions',
    label: 'Dismiss suggestions',
    hint: 'Hide advice that does not fit your shop.',
  },
];

/** How much more you could sell. */
@Component({
  selector: 'seller-success-growth-potential-page',
  imports: [
    EmptyState,
    ErrorMessage,
    GoalRow,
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
  templateUrl: './growth-potential-page.html',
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
    section,
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class GrowthPotentialPage {
  private readonly store = inject(GrowthAdvisorStore);

  protected readonly goals = this.store.goals(() => REQUEST);
  protected readonly total = computed(() =>
    this.goals.hasValue() ? this.goals.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Growth potential',
      description: 'How much more you could sell.',
      isPrivate: true,
    }));
  }
}
