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
import { CarrierRow } from '@marketplace/entities/carrier/ui';
import { LabelsStore } from '@marketplace/returns-center/labels/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'returns-center/labels',
    label: 'Return labels',
    hint: 'Labels issued and whether they were used.',
  },
  {
    path: 'returns-center/labels/issue-a-return-label',
    label: 'Issue a return label',
    hint: 'A label by mail for somebody without a printer.',
  },
  {
    path: 'returns-center/labels/set-label-rules',
    label: 'Set label rules',
    hint: 'Decide when the label is free.',
  },
];

/** What return postage costs, by carrier and weight. */
@Component({
  selector: 'returns-center-label-cost-page',
  imports: [
    CarrierRow,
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
  templateUrl: './label-cost-page.html',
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
export class LabelCostPage {
  private readonly store = inject(LabelsStore);

  protected readonly carriers = this.store.carriers(() => REQUEST);
  protected readonly total = computed(() =>
    this.carriers.hasValue() ? this.carriers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Label cost',
      description: 'What return postage costs, by carrier and weight.',
      isPrivate: true,
    }));
  }
}
