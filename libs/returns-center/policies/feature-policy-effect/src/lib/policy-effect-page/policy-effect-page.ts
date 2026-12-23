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
import { CategoryRow } from '@marketplace/entities/category/ui';
import { PoliciesStore } from '@marketplace/returns-center/policies/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'returns-center/policies',
    label: 'Return policies',
    hint: 'Rules for each category and market.',
  },
  {
    path: 'returns-center/policies/write-a-return-policy',
    label: 'Write a return policy',
    hint: 'Say in plain words what a buyer can expect.',
  },
  {
    path: 'returns-center/policies/preview-a-policy',
    label: 'Preview a policy',
    hint: 'Read it as a buyer before it counts.',
  },
];

/** How each policy moves return rates and sales. */
@Component({
  selector: 'returns-center-policy-effect-page',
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
  templateUrl: './policy-effect-page.html',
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
export class PolicyEffectPage {
  private readonly store = inject(PoliciesStore);

  protected readonly categories = this.store.categories(() => REQUEST);
  protected readonly total = computed(() =>
    this.categories.hasValue() ? this.categories.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Policy effect',
      description: 'How each policy moves return rates and sales.',
      isPrivate: true,
    }));
  }
}
