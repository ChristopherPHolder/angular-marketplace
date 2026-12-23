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
import { FormRow } from '@marketplace/entities/form/ui';
import { SellerSurveysStore } from '@marketplace/seller-relations/seller-surveys/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'open', label: 'Open' },
  { status: 'closed', label: 'Closed' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-relations/seller-surveys',
    label: 'Seller surveys',
    hint: 'Surveys running and finished.',
  },
  {
    path: 'seller-relations/seller-surveys/ask-sellers',
    label: 'Ask sellers',
    hint: 'Short surveys get answered.',
  },
  {
    path: 'seller-relations/seller-surveys/answer-seller-ideas',
    label: 'Answer seller ideas',
    hint: 'Say yes, not yet or no, and why.',
  },
];

/** How satisfied sellers are and what moves it. */
@Component({
  selector: 'seller-relations-seller-sentiment-page',
  imports: [
    EmptyState,
    ErrorMessage,
    FormRow,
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
  templateUrl: './seller-sentiment-page.html',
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
export class SellerSentimentPage {
  private readonly store = inject(SellerSurveysStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    open: this.store.count({ status: 'open' }),
    closed: this.store.count({ status: 'closed' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Seller sentiment',
      description: 'How satisfied sellers are and what moves it.',
      isPrivate: true,
    }));
  }
}
