import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import { RankingRulesStore } from '@marketplace/merchandising/ranking-rules/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'testing', label: 'Being tried' },
  { status: 'live', label: 'Live' },
  { status: 'off', label: 'Switched off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/ranking-rules',
    label: 'Ranking rules',
    hint: 'Boosts and penalties, in the order they are applied.',
  },
  {
    path: 'merchandising/ranking-rules/write-a-boost-rule',
    label: 'Write a boost rule',
    hint: 'Lift what deserves it, and say how much.',
  },
  {
    path: 'merchandising/ranking-rules/preview-a-ranking',
    label: 'Preview a ranking',
    hint: 'Try a search as a shopper, with your rules applied.',
  },
];

/** How much each rule moved clicks and sales. */
@Component({
  selector: 'merchandising-ranking-effect-page',
  imports: [
    BusinessRuleRow,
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
  templateUrl: './ranking-effect-page.html',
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
export class RankingEffectPage {
  private readonly store = inject(RankingRulesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    testing: this.store.count({ status: 'testing' }),
    live: this.store.count({ status: 'live' }),
    off: this.store.count({ status: 'off' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Ranking effect',
      description: 'How much each rule moved clicks and sales.',
      isPrivate: true,
    }));
  }
}
