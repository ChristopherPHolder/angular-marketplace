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
import { IncentivesStore } from '@marketplace/quoting/incentives/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'quoting/incentives',
    label: 'Sales incentives',
    hint: 'Money earned and paid under incentive plans.',
  },
  {
    path: 'quoting/incentives/create-an-incentive-plan',
    label: 'Create an incentive plan',
    hint: 'Say which results are rewarded.',
  },
  {
    path: 'quoting/incentives/dispute-an-incentive',
    label: 'Dispute an incentive',
    hint: 'Something looks wrong? Say what.',
  },
];

/** What you stand to earn if the deals close. */
@Component({
  selector: 'quoting-incentive-forecast-page',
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
  templateUrl: './incentive-forecast-page.html',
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
export class IncentiveForecastPage {
  private readonly store = inject(IncentivesStore);

  protected readonly goals = this.store.goals(() => REQUEST);
  protected readonly total = computed(() =>
    this.goals.hasValue() ? this.goals.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Incentive forecast',
      description: 'What you stand to earn if the deals close.',
      isPrivate: true,
    }));
  }
}
