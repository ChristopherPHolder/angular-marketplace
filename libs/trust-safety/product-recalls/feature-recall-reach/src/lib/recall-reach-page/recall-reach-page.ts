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
import { RecallRow } from '@marketplace/entities/recall/ui';
import { ProductRecallsStore } from '@marketplace/trust-safety/product-recalls/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'open', label: 'Running' },
  { status: 'done', label: 'Done' },
  { status: 'cancelled', label: 'Cancelled' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'trust-safety/product-recalls',
    label: 'Recall notices',
    hint: 'Recalls running now, with the risk of each.',
  },
  {
    path: 'trust-safety/product-recalls/publish-a-recall-warning',
    label: 'Publish a recall warning',
    hint: 'Describe the risk plainly and what owners should do.',
  },
  {
    path: 'trust-safety/product-recalls/notify-affected-buyers',
    label: 'Notify affected buyers',
    hint: 'Reach people who already have the product at home.',
  },
];

/** How many affected buyers we reached and how many returned it. */
@Component({
  selector: 'trust-safety-recall-reach-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RecallRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './recall-reach-page.html',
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
export class RecallReachPage {
  private readonly store = inject(ProductRecallsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    open: this.store.count({ status: 'open' }),
    done: this.store.count({ status: 'done' }),
    cancelled: this.store.count({ status: 'cancelled' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Recall reach',
      description:
        'How many affected buyers we reached and how many returned it.',
      isPrivate: true,
    }));
  }
}
