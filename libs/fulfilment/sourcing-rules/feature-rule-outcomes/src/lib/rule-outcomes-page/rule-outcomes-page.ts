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
import { StoreRow } from '@marketplace/entities/store/ui';
import { SourcingRulesStore } from '@marketplace/fulfilment/sourcing-rules/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'fulfilment/sourcing-rules',
    label: 'Sourcing rules',
    hint: 'Priorities for choosing a location.',
  },
  {
    path: 'fulfilment/sourcing-rules/write-a-sourcing-rule',
    label: 'Write a sourcing rule',
    hint: 'Decide what matters when two places could ship.',
  },
  {
    path: 'fulfilment/sourcing-rules/simulate-sourcing',
    label: 'Simulate sourcing',
    hint: 'Try a rule on last month’s orders.',
  },
];

/** How far parcels travelled and what that cost, per rule. */
@Component({
  selector: 'fulfilment-rule-outcomes-page',
  imports: [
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
    StoreRow,
    TextPipe,
  ],
  templateUrl: './rule-outcomes-page.html',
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
export class RuleOutcomesPage {
  private readonly store = inject(SourcingRulesStore);

  protected readonly stores = this.store.stores(() => REQUEST);
  protected readonly total = computed(() =>
    this.stores.hasValue() ? this.stores.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Rule outcomes',
      description: 'How far parcels travelled and what that cost, per rule.',
      isPrivate: true,
    }));
  }
}
